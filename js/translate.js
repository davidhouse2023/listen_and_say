/**
 * 英文台词 → 侧栏中文（不走口语大模型）
 * 1. Chrome 138+ 内置 Translator API（端侧，需用户曾交互）
 * 2. 回退：同源 /api/translate → MyMemory 免费机翻
 */
const TRANSLATE_PATH = "/api/translate";
const DEFAULT_TIMEOUT_MS = 20_000;

let browserTranslatorPromise = null;

async function browserTranslator() {
  const T = globalThis.Translator;
  if (!T) return null;
  if (!browserTranslatorPromise) {
    browserTranslatorPromise = (async () => {
      try {
        const avail = await T.availability({ sourceLanguage: "en", targetLanguage: "zh" });
        if (avail === "unavailable") return null;
        return await T.create({ sourceLanguage: "en", targetLanguage: "zh" });
      } catch {
        return null;
      }
    })();
  }
  return browserTranslatorPromise;
}

async function translateOneInBrowser(text) {
  const translator = await browserTranslator();
  if (!translator) return "";
  const out = await translator.translate(text);
  return String(out || "").trim();
}

async function translateViaServer(texts, { signal, timeoutMs }) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const onAbort = () => ctrl.abort();
  if (signal) {
    if (signal.aborted) ctrl.abort();
    else signal.addEventListener("abort", onAbort, { once: true });
  }

  try {
    const res = await fetch(TRANSLATE_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg =
        data?.message ||
        (typeof data?.error === "string" ? data.error : "") ||
        `HTTP ${res.status}`;
      throw new Error(msg);
    }
    const out = Array.isArray(data.translations) ? data.translations : [];
    return texts.map((_, i) => String(out[i] ?? "").trim());
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener("abort", onAbort);
  }
}

export async function translateTexts(texts, { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const list = (texts || []).map((t) => String(t || "").trim()).filter(Boolean);
  if (!list.length) return [];

  const options = { signal, timeoutMs };
  const hasBrowser = Boolean(globalThis.Translator);
  if (hasBrowser) {
    const out = [];
    let needServer = [];
    let needServerIdx = [];
    for (let i = 0; i < list.length; i++) {
      try {
        const zh = await translateOneInBrowser(list[i]);
        if (zh) out[i] = zh;
        else {
          needServer.push(list[i]);
          needServerIdx.push(i);
        }
      } catch {
        needServer.push(list[i]);
        needServerIdx.push(i);
      }
    }
    if (needServer.length) {
      const serverOut = await translateViaServer(needServer, options);
      needServerIdx.forEach((idx, j) => {
        out[idx] = serverOut[j] || "";
      });
    }
    return list.map((_, i) => out[i] || "");
  }

  return translateViaServer(list, options);
}

/** 与输入等长；空字符串不送译，结果位保持 "" */
export async function translateTextsPreserving(texts, options) {
  const src = texts || [];
  const slots = [];
  const toSend = [];
  src.forEach((t, i) => {
    const s = String(t || "").trim();
    if (!s) return;
    slots.push(i);
    toSend.push(s);
  });
  if (!toSend.length) return src.map(() => "");
  const translated = await translateTexts(toSend, options);
  const result = src.map(() => "");
  slots.forEach((idx, j) => {
    result[idx] = translated[j] || "";
  });
  return result;
}
