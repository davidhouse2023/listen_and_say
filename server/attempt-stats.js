/** 从练习 transcript 派生统计（列表/报告展示用） */

function tokenizeEnglish(text) {
  return String(text || "").match(/[A-Za-z][A-Za-z'-]*/g) || [];
}

/** 用户发言中去重后的英文词数 */
export function wordsMasteredCount(transcript) {
  const seen = new Set();
  for (const msg of transcript || []) {
    if (msg.who !== "me") continue;
    for (const w of tokenizeEnglish(msg.text)) {
      seen.add(w.toLowerCase());
    }
  }
  return seen.size;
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

/** 纠错条目中原文与建议句的编辑距离之和，近似「错别字数」 */
export function typoCharCount(transcript) {
  let total = 0;
  for (const msg of transcript || []) {
    if (msg.who !== "fix") continue;
    const original = String(msg.original || "").trim();
    const corrected = String(msg.corrected || "").trim();
    if (!original && !corrected) continue;
    total += levenshtein(original, corrected);
  }
  return total;
}

export function correctionCount(transcript) {
  return (transcript || []).filter((m) => m.who === "fix").length;
}