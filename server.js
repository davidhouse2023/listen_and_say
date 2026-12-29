/**
 * 本地开发：静态资源 + 智谱代理（同一端口 8731）
 * Key 只读项目根 .env，浏览器请求 /api/chat 不带 Authorization。
 */
import "./server/load-env.js";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bootstrapPayload, isRegisteredUser, requireUser, resolveGuestUser, registerAccount, loginAccount, logoutAccount } from "./server/auth.js";
import { getSceneDetailForUser, listScenes } from "./server/scenes-api.js";
import {
  handleGetAvatar,
  handlePatchProfile,
  handlePostAvatar,
} from "./server/profile.js";
import { AVATAR_MAX_BYTES } from "./server/avatars.js";
import { deleteAttemptForUser, getAttemptDetailForUser, listAttemptsForUser } from "./server/attempts-api.js";
import { patchPracticeAnalysis, startPractice, submitTurn } from "./server/practice-service.js";
import { zhipuChatCompletions } from "./server/zhipu.js";
import { installChatCompletions } from "./js/tutor.js";
import { getDb, closeDb } from "./server/db.js";
import { PRODUCTION, PUBLIC_ORIGIN } from "./server/deployment.js";
import { isSameOriginRequest, publicFilePath, createRateLimiter, readLimitedJson } from "./server/http-security.js";

installChatCompletions((body) => zhipuChatCompletions(body));
getDb();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const HOST = process.env.HOST || (PRODUCTION ? "0.0.0.0" : "127.0.0.1");
const PORT = Number(process.env.PORT || 8731);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".md": "text/markdown; charset=utf-8",
};

const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY || "";
const ZHIPU_BASE_URL =
  process.env.ZHIPU_BASE_URL || "https://open.bigmodel.cn/api/paas/v4/chat/completions";
const ZHIPU_MODEL = process.env.ZHIPU_MODEL || "glm-4.7-flash";
const ZHIPU_TEMPERATURE = Number(process.env.ZHIPU_TEMPERATURE ?? 0.4);
const MYMEMORY_URL = "https://api.mymemory.translated.net/get";
const MYMEMORY_DE = process.env.MYMEMORY_CONTACT_EMAIL || "";
const MYMEMORY_MAX_CHARS = 480;
const COOKIE_SECURE =
  process.env.COOKIE_SECURE === "1" || process.env.NODE_ENV === "production";

const apiLimit = createRateLimiter({ max: 240, windowMs: 60000 });
const authLimit = createRateLimiter({ max: 20, windowMs: 900000 });
const aiLimit = createRateLimiter({ max: 20, windowMs: 60000 });
const aiDailyLimit = createRateLimiter({ max: 200, windowMs: 86400000 });
const globalAiLimit = createRateLimiter({ max: 2000, windowMs: 86400000 });

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  res.setHeader("X-Frame-Options", "DENY");
  if (PRODUCTION) res.setHeader("Strict-Transport-Security", "max-age=31536000");
  try {
    if (url.pathname.startsWith("/api/")) {
      res.setHeader("Cache-Control", "no-store");
      if (!["GET", "HEAD"].includes(req.method) && !isSameOriginRequest(req, PUBLIC_ORIGIN)) {
        sendJson(res, 403, { error: "forbidden", message: "不允许跨站请求" });
        return;
      }
      // Do not trust arbitrary X-Forwarded-For headers. The edge IP limit is deliberately conservative.
      const ip = req.socket.remoteAddress || "unknown";
      if (url.pathname !== "/api/health" && rateDenied(res, apiLimit(ip))) return;
      if (/^\/api\/auth\/(login|register)$/.test(url.pathname) && rateDenied(res, authLimit(ip))) return;
      const expensive = req.method === "POST" && (url.pathname === "/api/chat" || url.pathname === "/api/translate" || /^\/api\/practice_sessions\/[^/]+\/turns$/.test(url.pathname));
      if (expensive) {
        const user = requireUser(req);
        if (!isRegisteredUser(user)) {
          sendJson(res, 403, { error: "login_required", message: "请登录后使用 AI 与翻译" });
          return;
        }
        if (rateDenied(res, aiLimit(user.id)) || rateDenied(res, aiDailyLimit(user.id)) || rateDenied(res, globalAiLimit("all"))) return;
      }
    }
    if (req.method === "GET" && url.pathname === "/api/health") {
      sendJson(res, 200, {
        ok: true,
        ai: Boolean(ZHIPU_API_KEY),
        translate: true,
        translateEngine: "mymemory",
        session: true,
        message: ZHIPU_API_KEY
          ? ""
          : "未配置 ZHIPU_API_KEY：复制 .env.example 为 .env 并填入 Key，然后重启 npm start。",
      });
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/bootstrap") {
      const { user, isNew } = resolveGuestUser(req, res, { cookieSecure: COOKIE_SECURE });
      sendJson(res, 200, bootstrapPayload(user, { isNew }));
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/auth/register") {
      const body = await readJsonBody(req);
      const out = registerAccount(req, res, body, { cookieSecure: COOKIE_SECURE });
      sendJson(res, out.status, out.body);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/auth/login") {
      const body = await readJsonBody(req);
      const out = loginAccount(req, res, body, { cookieSecure: COOKIE_SECURE });
      sendJson(res, out.status, out.body);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/auth/logout") {
      sendJson(res, 200, logoutAccount(req, res, { cookieSecure: COOKIE_SECURE }));
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/scenes") {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先访问 /api/bootstrap 或打开站点以建立游客会话。" });
        return;
      }
      sendJson(res, 200, { scenes: listScenes() });
      return;
    }
    const sceneMatch = req.method === "GET" && url.pathname.match(/^\/api\/scenes\/([^/]+)$/);
    if (sceneMatch) {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const detail = getSceneDetailForUser(user, decodeURIComponent(sceneMatch[1]));
      if (!detail) {
        sendJson(res, 404, { error: "not_found", message: "场景不存在" });
        return;
      }
      sendJson(res, 200, detail);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/practice_sessions") {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const body = await readJsonBody(req);
      const sceneId = String(body?.sceneId || "").trim();
      if (!sceneId) {
        sendJson(res, 400, { error: "invalid_body", message: "需要 sceneId" });
        return;
      }
      const analysisEnabled =
        typeof body?.analysisEnabled === "boolean" ? body.analysisEnabled : undefined;
      const out = startPractice(user, sceneId, { analysisEnabled });
      sendJson(res, out.status, out.body);
      return;
    }
    const practicePatchMatch =
      req.method === "PATCH" && url.pathname.match(/^\/api\/practice_sessions\/([^/]+)$/);
    if (practicePatchMatch) {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const body = await readJsonBody(req);
      if (typeof body?.analysisEnabled !== "boolean") {
        sendJson(res, 400, { error: "invalid_body", message: "需要 analysisEnabled 布尔值" });
        return;
      }
      const out = patchPracticeAnalysis(
        user,
        decodeURIComponent(practicePatchMatch[1]),
        body.analysisEnabled
      );
      sendJson(res, out.status, out.body);
      return;
    }
    const turnMatch =
      req.method === "POST" && url.pathname.match(/^\/api\/practice_sessions\/([^/]+)\/turns$/);
    if (turnMatch) {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const body = await readJsonBody(req);
      const userText = String(body?.userText ?? "").trim();
      if (!userText || userText.length > 4000) {
        sendJson(res, 400, { error: "invalid_body", message: "需要 userText" });
        return;
      }
      const wantZh = Boolean(body?.wantZh);
      const out = await submitTurn(user, decodeURIComponent(turnMatch[1]), userText, { wantZh });
      sendJson(res, out.status, out.body);
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/me/practice_attempts") {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      sendJson(res, 200, listAttemptsForUser(user));
      return;
    }
    const attemptDeleteMatch =
      req.method === "DELETE" && url.pathname.match(/^\/api\/me\/practice_attempts\/([^/]+)$/);
    if (attemptDeleteMatch) {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立会话。" });
        return;
      }
      const deleted = deleteAttemptForUser(user, decodeURIComponent(attemptDeleteMatch[1]));
      if (!deleted) {
        sendJson(res, 404, { error: "not_found", message: "报告不存在或已删除" });
        return;
      }
      sendJson(res, 200, { deleted: true });
      return;
    }
    const attemptDetailMatch =
      req.method === "GET" && url.pathname.match(/^\/api\/me\/practice_attempts\/([^/]+)$/);
    if (attemptDetailMatch) {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const detail = getAttemptDetailForUser(user, decodeURIComponent(attemptDetailMatch[1]));
      if (!detail) {
        sendJson(res, 404, { error: "not_found", message: "报告不存在" });
        return;
      }
      sendJson(res, 200, detail);
      return;
    }
    if (req.method === "PATCH" && url.pathname === "/api/me/profile") {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const body = await readJsonBody(req);
      const out = handlePatchProfile(req, user.id, body);
      sendJson(res, out.status, out.body);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/me/avatar") {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      let buffer;
      try {
        buffer = await readRawBody(req, AVATAR_MAX_BYTES);
      } catch (err) {
        sendJson(res, err?.code === "too_large" ? 413 : 400, {
          error: err?.code || "invalid_body",
          message: err?.message || "读取上传失败",
        });
        return;
      }
      const out = handlePostAvatar(buffer, req.headers["content-type"], user.id);
      sendJson(res, out.status, out.body);
      return;
    }
    if (req.method === "GET" && url.pathname === "/api/me/avatar") {
      const user = requireUser(req);
      if (!user) {
        sendJson(res, 401, { error: "unauthorized", message: "请先建立游客会话。" });
        return;
      }
      const out = handleGetAvatar(user.id, res);
      if (out.stream) {
        res.statusCode = 200;
        res.setHeader("Content-Type", out.stream.mime);
        res.setHeader("Cache-Control", "private, max-age=3600");
        fs.createReadStream(out.stream.path).pipe(res);
        return;
      }
      sendJson(res, out.status, out.body);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/chat") {
      await handleChat(req, res);
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/translate") {
      await handleTranslate(req, res);
      return;
    }
    if (req.method === "GET" || req.method === "HEAD") {
      serveStatic(req, res, url.pathname);
      return;
    }
    sendJson(res, 405, { error: "method_not_allowed" });
  } catch (err) {
    console.error(err);
    const status = err?.status || 500;
    sendJson(res, status, { error: status === 500 ? "internal_error" : "invalid_body", message: status === 500 && PRODUCTION ? "服务暂时不可用" : String(err?.message || err) });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`draw-english  http://${HOST}:${PORT}/`);
  if (!ZHIPU_API_KEY) {
    console.warn("未配置 ZHIPU_API_KEY（.env），/api/chat 不可用。复制 .env.example → .env 后填入 Key。");
  } else {
    console.log(`智谱代理已启用，模型默认 ${ZHIPU_MODEL}`);
  }
});

async function handleTranslate(req, res) {
  const body = await readJsonBody(req);
  const texts = Array.isArray(body?.texts)
    ? body.texts.map((t) => String(t || "").trim()).filter(Boolean)
    : [];
  if (!texts.length) {
    sendJson(res, 400, { error: "invalid_body", message: "需要非空 texts 数组" });
    return;
  }
  if (texts.some((text) => text.length > 2000)) {
    sendJson(res, 400, { error: "invalid_body", message: "每条文本最多 2000 字符" });
    return;
  }
  if (texts.length > 8) {
    sendJson(res, 400, { error: "invalid_body", message: "单次最多 8 条" });
    return;
  }

  try {
    const translations = await Promise.all(texts.map((t) => translateEnZhMyMemory(t)));
    sendJson(res, 200, { translations });
  } catch (err) {
    sendJson(res, 502, {
      error: "translate_failed",
      message: String(err?.message || err),
    });
  }
}

function splitForMyMemory(text, maxLen = MYMEMORY_MAX_CHARS) {
  const s = String(text || "").trim();
  if (s.length <= maxLen) return [s];
  const parts = [];
  let rest = s;
  while (rest.length > maxLen) {
    let cut = rest.lastIndexOf(". ", maxLen);
    if (cut < maxLen * 0.4) cut = rest.lastIndexOf(" ", maxLen);
    if (cut < maxLen * 0.4) cut = maxLen;
    parts.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) parts.push(rest);
  return parts.filter(Boolean);
}

function cleanMyMemoryTranslated(raw) {
  return String(raw || "")
    .replace(/MYMEMORY WARNING[^.]*\./gi, "")
    .trim();
}

async function translateEnZhMyMemory(text) {
  const chunks = splitForMyMemory(text);
  const out = [];
  for (const chunk of chunks) {
    const url = new URL(MYMEMORY_URL);
    url.searchParams.set("q", chunk);
    url.searchParams.set("langpair", "en|zh-CN");
    if (MYMEMORY_DE) url.searchParams.set("de", MYMEMORY_DE);

    const upstreamRes = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const data = await upstreamRes.json().catch(() => ({}));
    if (!upstreamRes.ok) {
      throw new Error(data?.responseDetails || `MyMemory HTTP ${upstreamRes.status}`);
    }
    if (Number(data?.responseStatus) === 403) {
      throw new Error(data?.responseDetails || "MyMemory 配额或请求受限");
    }
    const piece = cleanMyMemoryTranslated(data?.responseData?.translatedText);
    if (!piece) throw new Error("MyMemory 返回为空");
    out.push(piece);
  }
  return out.join("");
}

async function handleChat(req, res) {
  if (!ZHIPU_API_KEY) {
    sendJson(res, 503, {
      error: "ai_not_configured",
      message: "在项目根目录创建 .env 并设置 ZHIPU_API_KEY，然后重启 npm start。",
    });
    return;
  }

  const body = await readJsonBody(req);
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    sendJson(res, 400, { error: "invalid_body", message: "需要 messages 数组" });
    return;
  }

  const upstream = {
    model: ZHIPU_MODEL,
    messages: body.messages,
    stream: Boolean(body.stream),
    temperature: body.temperature ?? ZHIPU_TEMPERATURE,
  };
  if (body.response_format) upstream.response_format = body.response_format;
  if (body.thinking) upstream.thinking = body.thinking;
  if (body.reasoning_effort) upstream.reasoning_effort = body.reasoning_effort;
  if (body.max_tokens != null) upstream.max_tokens = body.max_tokens;
  if (body.top_p != null) upstream.top_p = body.top_p;
  if (body.request_id) upstream.request_id = body.request_id;

  upstream.max_tokens = Math.max(1, Math.min(2048, Number(body.max_tokens) || 1536));
  const upstreamRes = await fetch(ZHIPU_BASE_URL, {
    signal: AbortSignal.timeout(60000),
    method: "POST",
    headers: {
      Authorization: `Bearer ${ZHIPU_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(upstream),
  });

  const text = await upstreamRes.text();
  res.statusCode = upstreamRes.status;
  res.setHeader("Content-Type", upstreamRes.headers.get("content-type") || "application/json; charset=utf-8");
  res.end(text);
}

function serveStatic(req, res, pathname) {
  const filePath = publicFilePath(ROOT, pathname);
  if (!filePath) { res.statusCode = 404; res.end("Not Found"); return; }
  res.setHeader("Content-Type", MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream");
  if (req.method === "HEAD") { res.end(); return; }
  const stream = fs.createReadStream(filePath);
  stream.on("error", () => res.destroy());
  stream.pipe(res);
}

function readJsonBody(req) { return readLimitedJson(req); }

function rateDenied(res, retryAfter) {
  if (!retryAfter) return false;
  res.setHeader("Retry-After", String(retryAfter));
  sendJson(res, 429, { error: "rate_limited", message: "请求过于频繁，请稍后重试" });
  return true;
}

process.on("SIGTERM", () => {
  server.close(() => { closeDb(); process.exit(0); });
  setTimeout(() => process.exit(1), 10000).unref();
});

function readRawBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (c) => {
      total += c.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error("图片不能超过 2MB"), { code: "too_large" }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}
