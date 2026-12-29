/** 从练习 transcript 派生统计（列表/报告展示用） */

function tokenizeEnglish(text) {
  return String(text || "").match(/[A-Za-z][A-Za-z'-]*/g) || [];
}

/** 只统计用户发言；NPC 与纠错建议不计入词汇量。 */
export function userExpressionStats(transcript) {
  const seen = new Set();
  let wordCount = 0;
  let turnCount = 0;
  for (const msg of transcript || []) {
    if (msg.who !== "me") continue;
    turnCount++;
    for (const w of tokenizeEnglish(msg.text)) {
      wordCount++;
      seen.add(w.toLowerCase());
    }
  }
  return {
    userTurnCount: turnCount,
    userWordCount: wordCount,
    uniqueWordCount: seen.size,
    averageWordsPerTurn: turnCount ? Math.round(wordCount / turnCount * 10) / 10 : 0,
  };
}

function levenshtein(a, b) {
  const s = a.length;
  const t = b.length;
  if (!s) return t;
  if (!t) return s;
  const row = Array.from({ length: t + 1 }, (_, i) => i);
  for (let i = 1; i <= s; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= t; j++) {
      const tmp = row[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return row[t];
}

/** 逐轮纠错标记与 notes 分类计数是报告的唯一统计来源。 */
export function correctionStats(transcript) {
  const userMessages = (transcript || []).filter((msg) => msg.who === "me");
  let correctionCount = 0;
  let errorWordCount = 0;
  let grammarErrorCount = 0;
  let errorBreakdownAvailable = true;
  for (const msg of userMessages) {
    if (msg.correctionDetected !== true) continue;
    correctionCount++;
    const counts = msg.errorCounts;
    if (!Number.isInteger(counts?.wordErrorCount) || !Number.isInteger(counts?.grammarErrorCount)) {
      errorBreakdownAvailable = false;
      continue;
    }
    errorWordCount += counts.wordErrorCount;
    grammarErrorCount += counts.grammarErrorCount;
  }
  const correctionStatsAvailable = userMessages.length > 0 && userMessages.every((msg) => msg.correctionChecked === true);
  return { correctionCount, errorWordCount, grammarErrorCount, correctionStatsAvailable, errorBreakdownAvailable: correctionStatsAvailable && errorBreakdownAvailable };
}

/** 建议句相对用户原句的修改字符数；不等同于拼写错误数。 */
export function changedCharCount(transcript) {
  let total = 0;
  for (const msg of transcript || []) {
    if (msg.who !== "fix") continue;
    const original = String(msg.original || "").trim();
    const corrected = String(msg.corrected || "").trim();
    if (!original || !corrected) continue;
    total += levenshtein(original, corrected);
  }
  return total;
}
