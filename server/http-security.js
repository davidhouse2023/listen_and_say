import fs from "node:fs";
import path from "node:path";

export function isSameOriginRequest(req, publicOrigin = "") {
  if (req.headers["sec-fetch-site"] === "cross-site") return false;
  const origin = req.headers.origin;
  if (!origin) return true; // Non-browser clients still require authentication.
  const expected = publicOrigin || `http://${req.headers.host}`;
  return origin === expected;
}

export function publicFilePath(root, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { return null; }
  if (rel === "/") rel = "/index.html";
  if (rel.includes("\\") || rel.includes("\0") || rel.split("/").some((part) => part.startsWith("."))) return null;
  const allowed = rel === "/index.html" || /^\/css\/[^/]+\.css$/.test(rel)
    || (/^\/js\/[^/]+\.js$/.test(rel) && rel !== "/js/scenarios.js")
    || /^\/assets\/[a-zA-Z0-9_/-]+\.(svg|png|jpg|jpeg|webp|ico)$/.test(rel);
  if (!allowed) return null;
  const candidate = path.resolve(root, `.${rel}`);
  try {
    const realRoot = fs.realpathSync(root);
    const realFile = fs.realpathSync(candidate);
    if (realFile !== candidate || !realFile.startsWith(realRoot + path.sep) || !fs.statSync(realFile).isFile()) return null;
    return realFile;
  } catch { return null; }
}

export function createRateLimiter({ max, windowMs, maxKeys = 10000 }) {
  const buckets = new Map();
  return (key, now = Date.now()) => {
    for (const [id, value] of buckets) if (value.until <= now) buckets.delete(id);
    let bucket = buckets.get(key);
    if (!bucket) {
      if (buckets.size >= maxKeys) return Math.ceil(windowMs / 1000);
      bucket = { count: 0, until: now + windowMs };
      buckets.set(key, bucket);
    }
    if (bucket.count >= max) return Math.max(1, Math.ceil((bucket.until - now) / 1000));
    bucket.count += 1;
    return 0;
  };
}

export async function readLimitedJson(req, maxBytes = 65536) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) throw Object.assign(new Error("请求内容过大"), { status: 413 });
    chunks.push(chunk);
  }
  try {
    const raw = Buffer.concat(chunks).toString("utf8");
    return raw ? JSON.parse(raw) : null;
  } catch {
    throw Object.assign(new Error("请求必须为有效 JSON"), { status: 400 });
  }
}
