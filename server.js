/**
 * 本地开发：静态资源 + 智谱代理（同一端口 8731）
 * Key 只读项目根 .env，浏览器请求 /api/chat 不带 Authorization。
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const HOST = "127.0.0.1";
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

loadEnvFile(path.join(ROOT, ".env"));

const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY || "";
const ZHIPU_BASE_URL =
  process.env.ZHIPU_BASE_URL || "https://open.bigmodel.cn/api/paas/v4/chat/completions";
const ZHIPU_MODEL = process.env.ZHIPU_MODEL || "glm-4.7-flash";
const ZHIPU_TEMPERATURE = Number(process.env.ZHIPU_TEMPERATURE ?? 0.4);
const MYMEMORY_URL = "https://api.mymemory.translated.net/get";
const MYMEMORY_DE = process.env.MYMEMORY_CONTACT_EMAIL || "";
const MYMEMORY_MAX_CHARS = 480;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${HOST}:${PORT}`);
  try {
    if (req.method === "GET" && url.pathname === "/api/health") {
      sendJson(res, 200, {
        ok: true,
        ai: Boolean(ZHIPU_API_KEY),
        translate: true,
        translateEngine: "mymemory",
        message: ZHIPU_API_KEY
          ? ""
          : "未配置 ZHIPU_API_KEY：复制 .env.example 为 .env 并填入 Key，然后重启 npm start。",
      });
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
    sendJson(res, 500, { error: "internal_error", message: String(err?.message || err) });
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

function loadEnvFile(filePath) {
  try {
    const text = fs.readFileSync(filePath, "utf8");
    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) process.env[key] = val;
    }
  } catch {
    /* 无 .env 时忽略 */
  }
}

async function handleTranslate(req, res) {
  const body = await readJsonBody(req);
  const texts = Array.isArray(body?.texts)
    ? body.texts.map((t) => String(t || "").trim()).filter(Boolean)
    : [];
  if (!texts.length) {
    sendJson(res, 400, { error: "invalid_body", message: "需要非空 texts 数组" });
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

    const upstreamRes = await fetch(url);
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
    model: body.model || ZHIPU_MODEL,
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

  const upstreamRes = await fetch(ZHIPU_BASE_URL, {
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
  let rel = decodeURIComponent(pathname);
  if (rel === "/") rel = "/index.html";
  const safe = path.normalize(rel).replace(/^(\.\.(\/|\\|$))+/, "");
  const filePath = path.join(ROOT, safe);
  if (!filePath.startsWith(ROOT)) {
    sendJson(res, 403, { error: "forbidden" });
    return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.statusCode = 404;
    res.end("Not Found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : null);
      } catch (e) {
        reject(e);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}