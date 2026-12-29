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

/** Remove common stage directions and narrator sentences from lines that will be spoken aloud. */
export function spokenOnlyLine(raw, npcName = "") {
  let text = normalizeModelText(raw)
    .replace(/\[[^\]]{0,240}\]|\([^)]{0,240}\)/g, " ")
    .replace(/\*{1,2}[^*\n]{1,240}\*{1,2}/g, " ")
    .replace(/\*{1,2}/g, "")
    .trim();
  if (!text) return "";

  const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const name = String(npcName || "").trim();
  const actors = [
    name ? escapeRegExp(name) : "",
    "he",
    "she",
    "they",
    "the (?:npc|character|waiter|waitress|clerk|shopkeeper|doctor|driver|teacher|man|woman|person)",
    "[A-Z][A-Za-z'-]{1,24}",
  ].filter(Boolean).join("|");
  const actions = "waves?|smiles?|nods?|laughs?|chuckles?|shrugs?|bows?|turns?|walks?|leaves?|looks?|points?|gestures?|raises?|takes?|gives?|opens?|closes?|stands?|sits?|reaches?|steps?|moves?|pauses?|winks?|sighs?|grins?|frowns?|blinks?|says?|asks?|replies?|whispers?|shouts?|calls?|continues?|is waving|is smiling|is nodding|is walking|is leaving|is looking|is pointing";
  const narrationStart = new RegExp(`^(?:${actors})\\s+(?:${actions})\\b`, "i");
  const sentences = text.split(/(?<=[.!?])\s+|[\r\n]+/).map((part) => part.trim()).filter(Boolean);
  const spoken = [];
  for (let sentence of sentences) {
    const quotes = [...sentence.matchAll(/[“\"]([^”\"]{1,240})[”\"]/g)].map((match) => match[1].trim()).filter(Boolean);
    if (narrationStart.test(sentence)) {
      if (quotes.length) spoken.push(...quotes);
      else {
        const colon = sentence.indexOf(":");
        if (colon >= 0 && /\b(?:says?|asks?|replies?|whispers?|shouts?)\b/i.test(sentence.slice(0, colon))) {
          spoken.push(sentence.slice(colon + 1).trim());
        }
      }
      continue;
    }
    sentence = sentence.replace(/^(?:npc|teacher|narrator)\s*:\s*/i, "");
    if (name) sentence = sentence.replace(new RegExp(`^${escapeRegExp(name)}\\s*:\\s*`, "i"), "");
    if (sentence) spoken.push(sentence);
  }
  return englishOnlyLine(spoken.join(" ").replace(/\s+/g, " ").trim());
}

/** 比对用户作答时忽略标点差异 */
export function stripPunctuationForCompare(text) {
  return String(text || "")
    .toLowerCase()
    .replace(SPEECH_STRIP_PUNCT, "")
    .replace(/\s+/g, " ")
    .trim();
}
