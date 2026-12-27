import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AVATAR_DIR = path.join(__dirname, "..", "data", "avatars");

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

const EXT = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function avatarDir() {
  fs.mkdirSync(AVATAR_DIR, { recursive: true });
  return AVATAR_DIR;
}

export function avatarPathFor(userId, ext) {
  const safe = String(userId).replace(/[^a-f0-9-]/gi, "");
  return path.join(avatarDir(), `${safe}.${ext}`);
}

export function findAvatarFile(userId) {
  for (const ext of ["jpg", "png", "webp"]) {
    const p = avatarPathFor(userId, ext);
    if (fs.existsSync(p)) return { path: p, ext, mime: `image/${ext === "jpg" ? "jpeg" : ext}` };
  }
  return null;
}

export function detectImageMime(buf) {
  if (!buf || buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "image/png";
  if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 && buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50)
    return "image/webp";
  return null;
}

export function validateAvatarUpload(contentType, buffer) {
  const len = buffer?.length || 0;
  if (len === 0) return { ok: false, message: "空文件" };
  if (len > MAX_BYTES) return { ok: false, message: "图片不能超过 2MB" };
  const detected = detectImageMime(buffer);
  if (!detected) return { ok: false, message: "仅支持 JPG、PNG、WebP" };
  const ct = String(contentType || "").split(";")[0].trim().toLowerCase();
  if (ct && ALLOWED.has(ct) && ct !== detected) {
    return { ok: false, message: "文件类型与内容不一致" };
  }
  return { ok: true, mime: detected, ext: EXT[detected] };
}

export function saveAvatar(userId, buffer, mime) {
  const v = validateAvatarUpload(mime, buffer);
  if (!v.ok) return v;
  for (const old of ["jpg", "png", "webp"]) {
    const p = avatarPathFor(userId, old);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
  const dest = avatarPathFor(userId, v.ext);
  fs.writeFileSync(dest, buffer);
  return { ok: true, ext: v.ext, mime: v.mime, updatedAt: Date.now() };
}

export { MAX_BYTES as AVATAR_MAX_BYTES };