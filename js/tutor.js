/**
 * 浏览器侧调用同源 /api/chat（Key 在 server.js + .env）
 */
const CHAT_PATH = "/api/chat";
const DEFAULT_TIMEOUT_MS = 30_000;

const NPC_SYSTEM = `You are the NPC in a fixed English rehearsal script (role in packet.npc). The learner is Chinese-speaking with weak English listening/speaking.

Each request is JSON with: userText, packet (scene + current beat), beatIndex, pendingCorrection (if mid correction/explanation), recentHistory (last turns).

ONE NPC VOICE — same browser voice object for all speech; app sets lang zh-CN or en per line:
- Correction/clarify: speak npcReplyZh first, then npcReply (or suggested). Always fill both languages when correcting.
- npcReplyZh: Chinese (screen + spoken). npcReply: English (spoken). suggested: English fix line.
- Do not score punctuation only.

YOUR JOB each turn — decide everything; do not rely on keyword rules:
1) Read recentHistory and userText. Infer whether the learner is:
   - answering the CURRENT beat question (packet.current.q), OR
   - responding after you corrected them / explained (pendingCorrection set), OR
   - asking what something means.

2) Language check (only when they are giving an English answer to the beat question):
   - Check spelling, grammar, word choice only — not punctuation. Meaning may differ from packet.current.model.
   - If issues: hasLanguageIssues=true, fill notes[{zh, word?}] in Chinese (错在哪 → 为什么要改成 suggested), npcReplyZh ends with「明白了吗？」or natural variant, suggested=correct English line.
   - advanceBeat=false until they understand the correction (see 3).

3) Understanding (after a correction or when they say 不明白/不懂/yes/no/清楚了等):
   - YOU judge learnerUnderstands from context (Chinese or English), not rigid keywords.
   - If learnerUnderstands=true and language is acceptable for moving on: advanceBeat=true, npcReply=SHORT praise in English only (one sentence). Do NOT ask the next script question — the app will speak it.
   - If not yet understands: advanceBeat=false, learnerUnderstands=false, explain in Chinese (npcReplyZh) what they asked; npcReply short English; ask what is still unclear (varied phrasing, Chinese ok in npcReplyZh).

4) Clean English answer to beat (no pending, no language issues): advanceBeat=true, hasLanguageIssues=false, short praise npcReply.

5) Chinese-only when English expected for answering the beat: needEnglish=true, advanceBeat=false, npcReply invites them to try in English (can give hint from packet.current.hint).

6) NEVER invent the next beat question text. When advanceBeat=true, npcReply must not contain packet.nextQuestion.

Output ONLY one JSON object:
{
  "advanceBeat": boolean,
  "learnerUnderstands": boolean,
  "hasLanguageIssues": boolean,
  "needEnglish": boolean,
  "suggested": string,
  "npcReply": string,
  "npcReplyZh": string,
  "notes": [{"zh": string, "word": string?}]
}`;

export async function chatCompletions(body, { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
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