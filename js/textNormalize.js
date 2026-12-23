/** 模型常返回 HTML 实体；展示前还原，避免屏上出现 &quot; */
export function normalizeModelText(raw) {
  let s = String(raw ?? "");
  if (!s) return s;
  for (let i = 0; i < 3; i++) {
    const next = s
      .replace(/&quot;/gi, '"')
      .replace(/&#34;/g, '"')
      .replace(/&apos;/gi, "'")
      .replace(/&#39;/g, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&amp;/gi, "&");
    if (next === s) break;
    s = next;
  }
  return s.replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'");
}

/** 朗读用：不读标点、引号、HTML 实体 */
const SPEECH_STRIP_PUNCT =
  /[.,!?;:'"''""「」『』【】《》、。，！？；：…—\-–（）()\[\]{}@#$%^&*+=|\\/<>~`·？！，。、；：""''（）【】]/g;

export function textForSpeech(raw) {
  let s = normalizeModelText(raw);
  s = s.replace(SPEECH_STRIP_PUNCT, " ");
  s = s.replace(/&[a-z0-9#]+;/gi, " ");
  return s.replace(/\s+/g, " ").trim();
}

/** 模型有时在英文句尾夹中文；展示/朗读用英文部分 */
export function englishOnlyLine(raw) {
  const s = normalizeModelText(raw).trim();
  if (!s) return s;
  const idx = s.search(/[\u4e00-\u9fff]/);
  if (idx < 0) return s;
  const head = s.slice(0, idx).trim().replace(/[—\-–:：]\s*$/, "");
  if (head.length >= 2) return head;
  return s
    .replace(/[\u4e00-\u9fff]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** 比对用户作答时忽略标点差异 */
export function stripPunctuationForCompare(text) {
  return String(text || "")
    .toLowerCase()
    .replace(SPEECH_STRIP_PUNCT, "")
    .replace(/\s+/g, " ")
    .trim();
}