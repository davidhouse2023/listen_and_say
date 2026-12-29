// Local-calendar scheduling avoids changing review dates across daylight-saving transitions.
export const REVIEW_DAYS = [1, 3, 7, 14, 30];

export function reviewState(word) {
  const raw = word.review || {};
  const stage = Number.isInteger(raw.stage) ? Math.max(0, Math.min(5, raw.stage)) : 0;
  const lastReviewedAt = Number.isFinite(raw.lastReviewedAt) && raw.lastReviewedAt > 0 ? raw.lastReviewedAt : 0;
  const dueAt = Number.isFinite(raw.dueAt) && raw.dueAt > 0 ? raw.dueAt : 0;
  return { stage, lastReviewedAt, dueAt, lastRating: raw.lastRating || "" };
}

export function reviewCounts(words, now = Date.now()) {
  const eligible = words.filter((word) => (word.kind || "word") === "word");
  return {
    fresh: eligible.filter((word) => !reviewState(word).lastReviewedAt).length,
    due: eligible.filter((word) => {
      const review = reviewState(word);
      return review.lastReviewedAt && review.dueAt <= now;
    }).length,
  };
}

export function selectReviewWords(words, now = Date.now(), limit = 10) {
  const eligible = words.filter((word) => (word.kind || "word") === "word");
  const due = eligible.filter((word) => {
    const review = reviewState(word);
    return review.lastReviewedAt && review.dueAt <= now;
  }).sort((a, b) => reviewState(a).dueAt - reviewState(b).dueAt);
  const fresh = eligible.filter((word) => !reviewState(word).lastReviewedAt)
    .sort((a, b) => (a.at || 0) - (b.at || 0));
  const upcoming = eligible.filter((word) => {
    const review = reviewState(word);
    return review.lastReviewedAt && review.dueAt > now;
  }).sort((a, b) => reviewState(a).dueAt - reviewState(b).dueAt);
  return [...due, ...fresh, ...upcoming].slice(0, Math.max(0, limit));
}

export function scheduleReview(word, rating, now = Date.now()) {
  if (!["forgot", "vague", "remembered"].includes(rating)) throw new Error("无效的复习评级");
  const previous = reviewState(word);
  const stage = rating === "forgot" ? 0 : rating === "remembered" ? Math.min(5, previous.stage + 1) : previous.stage;
  const days = rating === "remembered" ? REVIEW_DAYS[Math.max(0, stage - 1)] : 1;
  const due = new Date(now);
  due.setDate(due.getDate() + days);
  due.setHours(0, 0, 0, 0);
  return { stage, lastReviewedAt: now, dueAt: due.getTime(), lastRating: rating };
}

export function createReviewSession(words, random = Math.random) {
  const queue = words.flatMap((word) => [
    { id: word.id, direction: "en-zh", retry: false },
    { id: word.id, direction: "zh-en", retry: false },
  ]);
  for (let i = queue.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }
  return {
    ids: words.map((word) => word.id), queue, index: 0,
    revealed: false, draft: "", spellingCorrect: null,
    directionResults: {}, results: {}, baseReviews: {}, spokenIndex: -1,
  };
}

export function checkReviewSpelling(answer, expected) {
  const normalize = (value) => String(value || "").trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
  return normalize(answer) === normalize(expected);
}

export function combinedReviewRating(session, rating) {
  const current = session.queue[session.index];
  const previous = session.directionResults[current.id] || {};
  const ranks = { forgot: 0, vague: 1, remembered: 2 };
  return [...Object.values(previous), rating].reduce((weakest, value) => ranks[value] < ranks[weakest] ? value : weakest, "remembered");
}

// A same-session retry is practice only: it must not promote the scheduled interval.
export function advanceReview(session, rating) {
  if (!["forgot", "vague", "remembered"].includes(rating) || !session.revealed) return false;
  const current = session.queue[session.index];
  if (!current) return false;
  if (!current.retry) {
    session.results[current.id] = combinedReviewRating(session, rating);
    session.directionResults[current.id] = { ...session.directionResults[current.id], [current.direction]: rating };
    if (rating === "forgot") {
      session.queue.splice(Math.min(session.index + 4, session.queue.length), 0, { ...current, retry: true });
    }
  }
  session.index += 1;
  session.revealed = false;
  session.draft = "";
  session.spellingCorrect = null;
  return true;
}
