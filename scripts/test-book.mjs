import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";
import assert from "node:assert/strict";
import { reviewState, reviewCounts, selectReviewWords, scheduleReview, createReviewSession, advanceReview, checkReviewSpelling, combinedReviewRating } from "../js/book-review.js";
import { rootEntry, rootWords, relatedRootWords } from "../js/book-roots.js";
import { loadState, addEntries } from "../js/store.js";
const now = new Date(2026, 11, 29, 22).getTime();
const word = (id, review) => ({ id, text: id, review });

test("旧词和非法调度字段兼容，短语不参与复习", () => {
  assert.equal(reviewState(word("old")).stage, 0);
  assert.deepEqual(reviewCounts([word("old"), { kind: "phrase", text: "hello there" }], now), { fresh: 1, due: 0 });
  assert.equal(reviewState(word("bad", { stage: 99, dueAt: "invalid" })).stage, 5);
});
test("到期词优先、新词其次、未到期词补满一轮", () => {
  const words = [word("new"), word("later", { lastReviewedAt: 1, dueAt: now + 1 }), word("due2", { lastReviewedAt: 1, dueAt: now - 1 }), word("due1", { lastReviewedAt: 1, dueAt: now - 2 })];
  assert.deepEqual(selectReviewWords(words, now, 2).map((w) => w.id), ["due1", "due2"]);
  assert.deepEqual(selectReviewWords(words, now).map((w) => w.id), ["due1", "due2", "new", "later"]);
});
test("全部未到期仍可随时开始，完成后可再开一轮，空词本不选词", () => {
  const words = Array.from({ length: 12 }, (_, i) => word(`word-${i}`, { lastReviewedAt: now - 1, dueAt: now + (12 - i) * 1000 }));
  assert.deepEqual(reviewCounts(words, now), { fresh: 0, due: 0 });
  const selected = selectReviewWords(words, now);
  assert.equal(selected.length, 10);
  assert.equal(selected[0].id, "word-11");
  assert.equal(new Set(selected.map((w) => w.id)).size, 10);
  selected.forEach((w) => { w.review = scheduleReview(w, "remembered", now); });
  assert.equal(selectReviewWords(words, now).length, 10);
  assert.deepEqual(selectReviewWords([], now), []);
  assert.deepEqual(selectReviewWords([{ kind: "phrase", text: "a phrase" }], now), []);
  assert.deepEqual(selectReviewWords(words, now, 0), []);
});
test("未到期词本按钮可用并能开练，空词本按钮禁用", () => {
  const source = fs.readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  const start = source.indexOf("function bookHtml()");
  const end = source.indexOf("function startBookRoots()", start);
  assert.ok(start >= 0 && end > start);
  const store = { words: [word("future", { lastReviewedAt: now, dueAt: Date.now() + 86400000 })] };
  const ui = { bookStudy: null, bookReview: null, bookRootStudy: null };
  const context = vm.createContext({
    store, ui, reviewState, reviewCounts, selectReviewWords, createReviewSession,
    rootWords: () => [], bookEntryMeta: () => ({ ipa: "", zh: "测试" }),
    esc: (value) => String(value ?? ""), earIconSVG: () => "", trashIconSVG: () => "", pageHeader: () => "",
    stopSpeaking() {}, render() {}, showToast() {},
  });
  vm.runInContext(source.slice(start, end), context);
  let html = vm.runInContext("bookHtml()", context);
  assert.doesNotMatch(html.match(/<button[^>]*data-act="book-review-start"[^>]*>/)[0], /disabled/);
  vm.runInContext("startBookReview()", context);
  assert.equal(ui.bookStudy, "review");
  assert.equal(ui.bookReview.queue[0].id, "future");
  ui.bookStudy = null; store.words = [];
  html = vm.runInContext("bookHtml()", context);
  assert.match(html.match(/<button[^>]*data-act="book-review-start"[^>]*>/)[0], /disabled/);
});

test("记住按 1、3、7、14、30 天推进，忘记重置，模糊不推进", () => {
  let w = word("test");
  for (const days of [1, 3, 7, 14, 30, 30]) {
    w.review = scheduleReview(w, "remembered", now);
    const due = new Date(now); due.setDate(due.getDate() + days); due.setHours(0, 0, 0, 0);
    assert.equal(w.review.dueAt, due.getTime());
  }
  assert.equal(scheduleReview(w, "vague", now).stage, 5);
  assert.equal(scheduleReview(w, "forgot", now).stage, 0);
  assert.throws(() => scheduleReview(w, "invalid", now));
});
test("必须揭示答案；忘记仅补练一次，补练不覆盖首次评级", () => {
  const session = createReviewSession([word("one")], () => 0.99);
  assert.equal(advanceReview(session, "forgot"), false);
  session.revealed = true; advanceReview(session, "forgot");
  assert.equal(session.queue.length, 3);
  assert.equal(session.queue[2].retry, true);
  session.revealed = true; advanceReview(session, "remembered");
  session.revealed = true; advanceReview(session, "remembered");
  assert.equal(session.queue.length, 3);
  assert.equal(session.results.one, "forgot");
});
test("每词两方向全覆盖，洗牌改变顺序，两个方向取较弱评级", () => {
  const words = [word("one"), word("two")];
  const original = createReviewSession(words, () => 0.99);
  const shuffled = createReviewSession(words, () => 0);
  assert.equal(shuffled.queue.length, 4);
  assert.notDeepEqual(shuffled.queue, original.queue);
  assert.deepEqual(shuffled.queue.map((q) => `${q.id}:${q.direction}`).sort(), ["one:en-zh", "one:zh-en", "two:en-zh", "two:zh-en"]);
  original.revealed = true; advanceReview(original, "vague");
  assert.equal(combinedReviewRating(original, "remembered"), "vague");
  original.revealed = true; advanceReview(original, "remembered");
  assert.equal(original.results.one, "vague");
  assert.equal(original.draft, "");
});
test("拼写校验忽略大小写及首尾空格，不忽略拼写错误", () => {
  assert.equal(checkReviewSpelling(" HELPFUL ", "helpful"), true);
  assert.equal(checkReviewSpelling("helpfull", "helpful"), false);
  assert.equal(checkReviewSpelling("", "helpful"), false);
  assert.equal(checkReviewSpelling("can’t", "can't"), true);
});
test("自动朗读每题一次，重绘不重播，离开学习页不播放", () => {
  const source = fs.readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  const start = source.indexOf("function autoSpeakBookWord()");
  const end = source.indexOf("function revealBookReview", start);
  const session = createReviewSession([word("one")]);
  const ui = { view: "book", bookStudy: "review", bookReview: session };
  let calls = 0;
  const context = vm.createContext({ ui, store: { words: [word("one")] }, playBookWord: () => { calls += 1; } });
  vm.runInContext(source.slice(start, end), context);
  vm.runInContext("autoSpeakBookWord(); autoSpeakBookWord()", context);
  assert.equal(calls, 1);
  session.index += 1;
  vm.runInContext("autoSpeakBookWord()", context);
  assert.equal(calls, 2);
  ui.view = "home"; session.spokenIndex = -1;
  vm.runInContext("autoSpeakBookWord()", context);
  assert.equal(calls, 2);
});

test("双向题保存不连续升档，拼写错误强制按忘记保存", () => {
  const source = fs.readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  const start = source.indexOf("function rateBookWord(rating)");
  const end = source.indexOf("function playBookWord", start);
  const w = word("one");
  const session = createReviewSession([w], () => 0.99);
  session.baseReviews.one = reviewState(w);
  const store = { words: [w] };
  const context = vm.createContext({ ui: { bookStudy: "review", bookReview: session }, store,
    combinedReviewRating, scheduleReview, advanceReview, saveState() {}, stopSpeaking() {}, render() {}, showToast() {}, console });
  vm.runInContext(source.slice(start, end), context);
  session.revealed = true;
  vm.runInContext('rateBookWord("remembered")', context);
  assert.equal(store.words[0].review.stage, 1);
  session.revealed = true; session.spellingCorrect = true;
  vm.runInContext('rateBookWord("remembered")', context);
  assert.equal(store.words[0].review.stage, 1);
  const another = createReviewSession([store.words[0]], () => 0.99);
  another.baseReviews.one = reviewState(store.words[0]);
  context.ui.bookReview = another;
  another.revealed = true;
  vm.runInContext('rateBookWord("remembered")', context);
  another.revealed = true; another.spellingCorrect = false;
  vm.runInContext('rateBookWord("remembered")', context);
  assert.equal(store.words[0].review.stage, 0);
  assert.equal(store.words[0].review.lastRating, "forgot");
});

test("双向题面隐藏答案，中文题保留输入并揭示校验结果", () => {
  const source = fs.readFileSync(new URL("../js/app.js", import.meta.url), "utf8");
  const start = source.indexOf("function revealBookReview(");
  const end = source.indexOf("function bookRootDetailHtml", start);
  const w = { ...word("helpful"), text: "helpful", zh: "有帮助的", sceneTitle: "测试来源场景" };
  const session = createReviewSession([w], () => 0.99);
  session.baseReviews[w.id] = reviewState(w);
  const ui = { bookStudy: "review", bookReview: session };
  const context = vm.createContext({ ui, store: { words: [w] }, checkReviewSpelling, combinedReviewRating, scheduleReview,
    bookEntryMeta: () => ({ zh: "", ipa: "" }), rootEntry: () => null,
    esc: (value) => String(value ?? ""), escAttr: (value) => String(value ?? ""), earIconSVG: () => "", render() {}, showToast() {} });
  vm.runInContext(source.slice(start, end), context);
  let html = vm.runInContext("bookReviewCardHtml(store.words[0], ui.bookReview, ui.bookReview.queue[0])", context);
  assert.match(html, /看英文 · 猜中文/);
  assert.doesNotMatch(html, /有帮助的/);
  session.index = 1; session.draft = "HELPFUL";
  html = vm.runInContext("bookReviewCardHtml(store.words[0], ui.bookReview, ui.bookReview.queue[1])", context);
  assert.match(html, /有帮助的/);
  assert.match(html, /value="HELPFUL"/);
  assert.doesNotMatch(html, /<h2[^>]*>helpful<\/h2>/);
  vm.runInContext("revealBookReview({ checkSpelling: true })", context);
  assert.equal(session.spellingCorrect, true);
  html = vm.runInContext("bookReviewCardHtml(store.words[0], ui.bookReview, ui.bookReview.queue[1])", context);
  assert.match(html, /拼写正确/);
  assert.match(html, /readonly/);
  assert.ok(html.indexOf('class="book-study-word"') < html.indexOf('class="book-study-answer"'));
  assert.doesNotMatch(html, /两个方向按较弱结果|book-spelling-form/);
  assert.equal((html.match(/data-act="book-rate"/g) || []).length, 3);
  assert.match(html, /明天复习 · 本轮补练/);
  assert.match(html, /有点模糊<small>明天复习/);
  assert.match(html, /记住了<small>1 天后复习/);
  session.revealed = false; session.draft = "wrong";
  vm.runInContext("revealBookReview({ checkSpelling: true })", context);
  assert.equal(session.spellingCorrect, false);
  html = vm.runInContext("bookReviewCardHtml(store.words[0], ui.bookReview, ui.bookReview.queue[1])", context);
  assert.equal((html.match(/data-act="book-rate"/g) || []).length, 3);
  // assert.match(html, /拼写有误，请对照正确答案/);
  assert.match(html, /value="wrong"/);
  assert.equal(session.draft, "wrong");
  assert.match(html, /正确答案：<b>helpful<\/b>/);
  assert.doesNotMatch(html, /来源场景/);
  assert.doesNotMatch(html, /下一题/);
});

test("词根仅精确匹配，已收录同族词优先", () => {
  assert.equal(rootEntry(" HELPFUL ").family, "help");
  for (const w of ["uncle", "restaurant", "helpfulish", "water"]) assert.equal(rootEntry(w), null);
  assert.equal(rootWords([{ text: "teacher" }, { text: "water" }]).length, 1);
  assert.equal(relatedRootWords("helpful", [{ text: "helpless" }])[0].word, "helpless");
});
test("旧 localStorage 数据加载无损，新增词仍去重保存", () => {
  let saved = JSON.stringify({ words: [{ id: "legacy", text: "helpful", familiar: true }], prefs: { zh: true } });
  globalThis.localStorage = { getItem: () => saved, setItem: (_, value) => { saved = value; } };
  const state = loadState();
  assert.equal(state.words[0].familiar, true);
  assert.equal(reviewCounts(state.words, now).fresh, 1);
  assert.equal(addEntries(state, [{ text: "HELPFUL" }]).length, 0);
  assert.equal(addEntries(state, [{ text: "teacher", zh: "老师", note: "词根词缀学习" }]).length, 1);
  assert.equal(JSON.parse(saved).words.length, 2);
  delete globalThis.localStorage;
});
