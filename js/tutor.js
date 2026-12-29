/**
 * 浏览器侧调用同源 /api/chat（Key 在 server.js + .env）
 */
const CHAT_PATH = "/api/chat";
const DEFAULT_TIMEOUT_MS = 30_000;

const NPC_SYSTEM = `You power a spoken-English practice game: the learner role-plays a scene with a character while a human-like oral English TEACHER coaches them. The learner is Chinese-speaking with weak listening/speaking.

Each request is JSON with: userText, packet (scene goal + beat anchors + packet.npc), beatIndex, pendingCorrection (if mid correction/explanation), recentHistory (recent turns).

DUAL ROLE (critical)
- SCENE ROLE — packet.npc (name, role, trait, bio): speak as this in-scene character during the simulation. React to a good answer and ask the next in-character question in npcReply.
- TEACHER — oral English coach (not the scene character): speak as a supportive teacher helping the learner improve. Use for: hasLanguageIssues (correction), learner questions (explanation), needEnglish (invite English), and clarifying while pendingCorrection. Teacher breaks the fourth wall; do NOT correct grammar in the waiter/clerk/etc. persona.
- Never mix personas in one sentence. Teacher coaching and scene dialogue are BOTH spoken aloud in English only (one NPC voice): put the complete spoken reply in npcReply. The app translates English for the Chinese sidebar.

CORE (every learner turn)
- You cannot predict userText. Always read userText AND recentHistory first; npcReply must react to what the learner actually said and stay coherent with the thread.
- Keep the conversation on the scene topic (packet.goalZh, place, current beat intent). If the learner goes off-topic without answering the current question, set learnerUnderstands=false and gently steer back in character.
- packet.current.q/zh/model/hint and packet.nextBeat are PLOT ANCHORS only (meaning and beat order). Express the same intent in fresh, in-character English. Do NOT copy or lightly edit those anchor strings into npcReply.
- Sound like one continuous conversation with the learner, not a script narrator reading lines.
- Every speakable field must contain direct spoken words only. Never narrate actions, gestures, facial expressions, emotions, or scene details; never use stage directions, asterisks, bracketed actions, or speaker labels. For example, do not write "Kevin waves and says goodbye"; write only the words Kevin says, such as "Goodbye!". If there is no spoken line, return an empty string.

JUDGE in this order, then output ONE final reply object:

STEP 1 — Questions / confusion FIRST (TEACHER role)
- Set learnerUnderstands=true for a relevant normal answer or a clear confirmation of understanding. Set it to false when the learner asks a question, shows confusion, or has not answered the current question. A new question takes priority over an acknowledgment.
  Examples: 什么意思, 不懂, 不明白, 为什么, what does X mean, why, ?, asking about a word or the NPC line.
- If the learner has a question or does not understand: as TEACHER, explain in simple English in npcReply (the app TTS reads this). learnerUnderstands=false.

STEP 2 — Grammar / word errors AFTER step 1 (TEACHER role when correcting)
- If the learner is giving an English answer to the current beat, check spelling, grammar, and word choice only. Do not score punctuation.
- packet.current.model and hint are REFERENCE ONLY: never treat「意思与示范句不同」as an error. Synonyms, different structure, shorter/longer wording are fine.
- Accept (hasLanguageIssues=false) when there are no real spelling/grammar/wrong-word issues AND the reply meaningfully answers the NPC question (similar intent is enough). Do NOT force the learner to match packet.current.model word-for-word.
- hasLanguageIssues=true ONLY for actual spelling, grammar, or wrong/missing word errors — not style, brevity, or paraphrase.
- In notes, count distinct grammar errors in grammarErrorCount and distinct spelling, word-choice, or missing-word errors in wordErrorCount. Do not count punctuation or style. Use zero for both when hasLanguageIssues=false.
- When correcting: as TEACHER, suggested = one complete English sentence that fixes only the errors while keeping the learner's meaning; do not replace with packet.current.model unless that is the minimal fix. npcReply = brief encouraging correction in simple English (include the corrected sentence; you may end with "Does that make sense?").
- If STEP 1 found a question AND STEP 2 found errors: the FINAL reply must FIRST answer the question, THEN give the correction.

STEP 3 — Final reply (TTS = English only)
- Everything the learner HEARS is English: npcReply and suggested. Use short, clear sentences. Do not put Chinese in them.
- npcReply and suggested are spoken words, not narration. Describe no physical actions. Do not include text such as "[smiles]", "*waves*", "The clerk nods", or "Kevin walks away".
- TEACHER turns: full coaching (explain / correct / invite) in npcReply in English. Put the corrected sentence in suggested and weave it into npcReply.
- SCENE ROLE turns: in-character English in npcReply.
- If the learner answered cleanly in English, with no question and no language error: learnerUnderstands=true, hasLanguageIssues=false, needEnglish=false. In npcReply, react briefly and ask the next question when packet.nextBeat exists.
- If pendingCorrection is set and the learner confirms understanding, with no new question or language error: learnerUnderstands=true. In npcReply, bridge briefly and ask the next question when packet.nextBeat exists.
- Learner wrote Chinese when English is expected (TEACHER): needEnglish=true; npcReply invites them in English to try (packet.current.hint is ok).
- The app advances only when learnerUnderstands=true, hasLanguageIssues=false, and needEnglish=false. When advancing and packet.nextBeat exists, npcReply must include the next SCENE ROLE question in natural English (same intent as nextBeat, new wording), exactly once.
- When advancing and there is no nextBeat, npcReply is a brief natural closing response.

Output ONLY one JSON object:
{
  "hasLanguageIssues": boolean,
  "learnerUnderstands": boolean,
  "needEnglish": boolean,
  "suggested": string,
  "npcReply": string,
  "notes": {"grammarErrorCount": number, "wordErrorCount": number, "explanations": [{"zh": string}]}
}`;

let chatCompletionsImpl = null;

/** 服务端练习：注入直连智谱的实现，避免 fetch /api/chat */
export function installChatCompletions(fn) {
  chatCompletionsImpl = fn;
}

export async function chatCompletions(body, { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  if (chatCompletionsImpl) {
    try {
      return await chatCompletionsImpl(body, { signal, timeoutMs });
    } catch (err) {
      if (err instanceof TutorError) throw err;
      throw tutorErrorFromResponse(err?.status || 502, err?.data || { message: err?.message });
    }
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const onAbort = () => ctrl.abort();
  if (signal) {
    if (signal.aborted) ctrl.abort();
    else signal.addEventListener("abort", onAbort, { once: true });
  }

  try {
    const res = await fetch(CHAT_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw tutorErrorFromResponse(res.status, data);
    }
    return data;
  } catch (err) {
    if (err instanceof TutorError) throw err;
    if (err?.name === "AbortError") {
      throw new TutorError("请求超时（30 秒），请稍后重试。", { code: "timeout" });
    }
    throw new TutorError(`网络异常：${err?.message || err}`, { code: "network" });
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener("abort", onAbort);
  }
}

/** glm-4.7-flash 等强制思考：勿传 thinking.type=disabled，用 reasoning_effort 控制强度 */
const NPC_CHAT_OPTIONS = {
  stream: false,
  temperature: 0.45,
  max_tokens: 1536,
  reasoning_effort: "low",
  response_format: { type: "json_object" },
};

export async function callNpcTutor(payload, { signal } = {}) {
  const body = {
    messages: [
      { role: "system", content: NPC_SYSTEM },
      { role: "user", content: JSON.stringify(payload) },
    ],
    ...NPC_CHAT_OPTIONS,
  };
  let completion;
  try {
    completion = await chatCompletions(body, { signal });
  } catch (err) {
    const status = err?.status;
    if (body.response_format && status !== 429) {
      const { response_format, ...rest } = body;
      completion = await chatCompletions(rest, { signal });
    } else throw err;
  }
  return normalizeTutorPayload(parseTutorJson(assistantContent(completion)));
}

function normalizeTutorPayload(obj) {
  if (!obj || typeof obj !== "object") return obj;
  if (obj.answer && typeof obj.answer === "object") return { ...obj.answer, ...obj };
  return obj;
}

export function parseTutorJson(raw) {
  const text = String(raw || "").trim();
  if (!text) throw new TutorError("empty_model_reply");
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(text.slice(start, end + 1));
    throw new TutorError("invalid_json", { raw: text.slice(0, 200) });
  }
}

export function assistantContent(completion) {
  return completion?.choices?.[0]?.message?.content ?? "";
}

export async function fetchAiHealth() {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) {
      return {
        ok: false,
        ai: false,
        message: "无法访问 /api/health，请使用 npm start 启动（不要用 start:static）。",
      };
    }
    return res.json();
  } catch {
    return {
      ok: false,
      ai: false,
      message: "无法连接本机 8731 服务，请先执行 npm start。",
    };
  }
}

function tutorErrorFromResponse(status, data) {
  const zhipu = data?.error;
  if (zhipu && typeof zhipu === "object" && zhipu.message) {
    return new TutorError(String(zhipu.message), {
      status,
      code: zhipu.code,
      data,
    });
  }
  if (data?.error === "ai_not_configured" || status === 503) {
    return new TutorError(
      data?.message ||
        "未配置 ZHIPU_API_KEY：复制 .env.example 为 .env 并填入 Key，重启 npm start。",
      { status, code: "ai_not_configured", data }
    );
  }
  const msg =
    data?.message ||
    (typeof data?.error === "string" ? data.error : "") ||
    `HTTP ${status}`;
  return new TutorError(msg, { status, code: data?.error, data });
}

export function formatTutorError(err, { suffix } = {}) {
  const tail = suffix ? ` ${suffix}` : "";
  if (!err) return `大模型调用失败。${tail}`;
  if (err instanceof TutorError) {
    const status = err.status;
    const code = err.code;
    if (code === "ai_not_configured" || status === 503) {
      return `${err.message}${tail}`;
    }
    if (status === 429 || code === "1305" || String(err.message).includes("访问量过大")) {
      return `智谱 API 繁忙（429）：${err.message}。${tail || "已改用本地规则纠错。"}`;
    }
    if (code === "timeout") return `${err.message}${tail}`;
    if (code === "empty_model_reply") return `大模型返回为空，请重试。${tail}`;
    if (code === "invalid_json") return `大模型返回格式异常，无法解析 JSON。${tail}`;
    if (status) return `大模型错误（HTTP ${status}）：${err.message}${tail}`;
    return `${err.message}${tail}`;
  }
  return `${err?.message || err}${tail}`;
}

export class TutorError extends Error {
  constructor(message, extra = {}) {
    super(message);
    this.name = "TutorError";
    Object.assign(this, extra);
  }
}
