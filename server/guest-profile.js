const ADJ = ["爱开口", "慢慢来", "勤练习", "敢说话", "在路上", "今日练", "小声说", "大声答"];
const NOUN = ["小鹿", "银杏", "阿桔", "毛豆", "汤圆", "海风", "竹影", "晨读"];

function hash(str) {
  let h = 2166136261;
  for (const ch of String(str)) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return h >>> 0;
}

function pick(list, n) {
  return list[Math.abs(n) % list.length];
}

export function guestDisplayName(userId) {
  const h = hash(userId);
  return `${pick(ADJ, h)}的${pick(NOUN, h >>> 8)}`;
}