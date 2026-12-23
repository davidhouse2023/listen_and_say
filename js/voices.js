/**
 * Browser TTS voice tags for scenes (`voice`) and optional fixed name (`voiceName`).
 *
 * Tags:
 *   f-us, m-us, f-gb, m-gb — US / GB, female / male leaning
 *   f-au, m-au — Australian English
 *   f-ie, m-ie — Irish English (when OS provides)
 *
 * `voiceName`: substring or full name from speechSynthesis.getVoices() (e.g. "Samantha", "Daniel").
 * Per-scene `sceneId` rotates preferred names within a tag so the same label can sound different.
 */

/** @type {Record<string, { lang: string, names: string[] }>} */
export const VOICE_TAGS = {
  "f-us": {
    lang: "en-US",
    names: ["Samantha", "Victoria", "Susan", "Zira", "Jenny", "Aria", "Allison", "Ava"],
  },
  "m-us": {
    lang: "en-US",
    names: ["Aaron", "Guy", "David", "Mark", "Matthew", "Tom", "Jason", "Davis"],
  },
  "f-gb": {
    lang: "en-GB",
    names: ["Kate", "Serena", "Martha", "Libby", "Sonia", "Hazel", "Ellie"],
  },
  "m-gb": {
    lang: "en-GB",
    names: ["Daniel", "Arthur", "Ryan", "Thomas", "Oliver", "George", "Malcolm"],
  },
  "f-au": {
    lang: "en-AU",
    names: ["Karen", "Catherine", "Natasha", "Tessa"],
  },
  "m-au": {
    lang: "en-AU",
    names: ["Gordon", "Lee", "William"],
  },
  "f-ie": {
    lang: "en-IE",
    names: ["Moira", "Niamh"],
  },
  "m-ie": {
    lang: "en-IE",
    names: ["Eamon", "Connor"],
  },
};

export const VOICE_TAG_IDS = Object.freeze(Object.keys(VOICE_TAGS));

export function normalizeVoiceTag(pref) {
  const key = String(pref || "").trim();
  return key && VOICE_TAGS[key] ? key : "f-us";
}

function hashSeed(text) {
  let h = 0;
  const s = String(text || "");
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function langPrefix(lang) {
  return String(lang || "en-US").toLowerCase().slice(0, 5);
}

const DISALLOWED_EN_LOCALES = new Set([
  "en-in",
  "en-ph",
  "en-pk",
  "en-ng",
  "en-ke",
  "en-za",
  "en-sg",
]);

function voiceLangCode(voice) {
  return String(voice?.lang || "")
    .replace("_", "-")
    .toLowerCase();
}

function isAllowedEnglishVoice(voice) {
  const code = voiceLangCode(voice);
  if (!code.startsWith("en")) return false;
  if (DISALLOWED_EN_LOCALES.has(code)) return false;
  if (/\bindia\b|\bindian\b|hindi/i.test(voice.name || "")) return false;
  return true;
}

function voiceMatchesLang(voice, lang) {
  if (!isAllowedEnglishVoice(voice)) return false;
  const pref = langPrefix(lang);
  const v = voiceLangCode(voice);
  return v.startsWith(pref) || (pref.startsWith("en-us") && v.startsWith("en-us"));
}

function findByName(voices, name, lang) {
  const needle = String(name || "").trim();
  if (!needle) return null;
  const exact = voices.find((v) => v.name === needle && voiceMatchesLang(v, lang));
  if (exact) return exact;
  const lower = needle.toLowerCase();
  return voices.find(
    (v) => voiceMatchesLang(v, lang) && v.name.toLowerCase().includes(lower)
  );
}

function rotatedNames(names, sceneId) {
  if (!names.length || !sceneId) return names;
  const offset = hashSeed(sceneId) % names.length;
  return [...names.slice(offset), ...names.slice(0, offset)];
}

export function utteranceLang(voiceTag) {
  const tag = VOICE_TAGS[normalizeVoiceTag(voiceTag)];
  return tag.lang;
}

/** 同一人设的英语声线和中文声线。英文用英语这条，中文用中文这条。 */
const BILINGUAL_PERSONAS = {
  f: ["Flo", "Shelley", "Sandy"],
  m: ["Eddy", "Reed", "Rocko"],
};

function personaBase(name) {
  return String(name || "")
    .replace(/\s*\(.*\)\s*$/, "")
    .trim();
}

function personaVoices(voices, name) {
  return voices.filter((voice) => personaBase(voice.name) === name);
}

export function pickUnifiedNpcVoice(voiceTag, opts = {}) {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  if (!voices.length) return null;

  const tag = normalizeVoiceTag(voiceTag);
  const wantEn = utteranceLang(tag).toLowerCase();
  const gender = tag.startsWith("m-") ? "m" : "f";
  for (const name of rotatedNames(BILINGUAL_PERSONAS[gender], opts.sceneId)) {
    const pack = personaVoices(voices, name);
    const en =
      pack.find((voice) => voiceLangCode(voice).startsWith(wantEn)) ||
      pack.find((voice) => voiceLangCode(voice).startsWith("en-gb")) ||
      pack.find((voice) => voiceLangCode(voice).startsWith("en"));
    const zh = pack.find((voice) => voiceLangCode(voice).startsWith("zh-cn"));
    if (en && zh) return { en, zh, persona: name };
  }

  const fallback = pickBrowserVoice(voiceTag, opts) || pickChineseVoice();
  return fallback ? { en: fallback, zh: pickChineseVoice() || fallback, persona: "" } : null;
}

/**
 * @param {string} voiceTag scene.voice
 * @param {{ voiceName?: string, sceneId?: string }} [opts]
 */
export function pickBrowserVoice(voiceTag, opts = {}) {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  if (!voices.length) return null;

  const tagKey = normalizeVoiceTag(voiceTag);
  const tag = VOICE_TAGS[tagKey];

  const fixed = findByName(voices, opts.voiceName, tag.lang);
  if (fixed) return fixed;

  for (const name of rotatedNames(tag.names, opts.sceneId)) {
    const hit = findByName(voices, name, tag.lang);
    if (hit) return hit;
  }

  const allowed = voices.filter(isAllowedEnglishVoice);
  const byLang =
    allowed.find((v) => voiceMatchesLang(v, tag.lang)) ||
    allowed.find((v) => voiceLangCode(v).startsWith(langPrefix(tag.lang))) ||
    allowed.find((v) => voiceLangCode(v).startsWith("en-us")) ||
    allowed.find((v) => voiceLangCode(v).startsWith("en-gb")) ||
    allowed[0];

  return byLang || null;
}

const ZH_CN_VOICE_NAMES = [
  "Tingting",
  "Ting-Ting",
  "婷婷",
  "Shelley",
  "Eddy",
  "Flo",
  "Huihui",
  "Yaoyao",
  "Xiaoxiao",
  "Yunxi",
  "Yunyang",
  "Microsoft Huihui",
  "Microsoft Yaoyao",
  "Microsoft Xiaoxiao",
  "Google 普通话",
];

function isMainlandChineseVoice(voice) {
  const code = voiceLangCode(voice);
  if (code.startsWith("zh-hk") || code.startsWith("zh-tw") || code.startsWith("zh-mo")) {
    return false;
  }
  const name = String(voice.name || "");
  if (/sin-ji|meijia|cantonese|hong kong|taiwan|粤|臺|台灣|香港/i.test(name)) return false;
  return code.startsWith("zh-cn") || code === "zh" || code.startsWith("zh");
}

export function textLooksChinese(text) {
  const s = String(text || "");
  if (!s.trim()) return false;
  const han = s.match(/[\u4e00-\u9fff]/g);
  return (han?.length || 0) >= 4 || (han?.length || 0) / s.length > 0.15;
}

let cachedZhVoice = null;

export function pickChineseVoice() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  if (!voices.length) return cachedZhVoice;

  const zh = voices.filter(isMainlandChineseVoice);
  const cn = zh.filter((v) => voiceLangCode(v).startsWith("zh-cn"));

  for (const name of ZH_CN_VOICE_NAMES) {
    const lower = name.toLowerCase();
    const pool = cn.length ? cn : zh;
    const hit =
      pool.find((v) => v.name === name) ||
      pool.find((v) => v.name.toLowerCase().includes(lower));
    if (hit) {
      cachedZhVoice = hit;
      return hit;
    }
  }
  cachedZhVoice = cn[0] || zh[0] || null;
  return cachedZhVoice;
}

export function clearVoiceCache() {
  cachedZhVoice = null;
}