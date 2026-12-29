import {
  createAuthSession,
  createGuestUser,
  getAuthSession,
  getUser,
  sessionMaxAgeMs,
  touchAuthSession,
  findUserByUsername,
  registerGuestUser,
  deleteAuthSession,
} from "./db.js";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { publicProfile } from "./profile.js";
import { normalizeAccountName } from "./account-name.js";

const COOKIE_NAME = "de_session";

export function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of String(header).split(";")) {
    const i = part.indexOf("=");
    if (i === -1) continue;
    const key = part.slice(0, i).trim();
    const val = part.slice(i + 1).trim();
    if (key) {
      try { out[key] = decodeURIComponent(val); } catch { /* Ignore malformed cookies. */ }
    }
  }
  return out;
}

export function readSessionId(req) {
  return parseCookies(req.headers.cookie)[COOKIE_NAME] || "";
}

function cookieFlags(secure) {
  const maxAge = Math.floor(sessionMaxAgeMs() / 1000);
  const base = `${COOKIE_NAME}=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
  return secure ? `${base}; Secure` : base;
}

export function setSessionCookie(res, sessionId, { secure = false } = {}) {
  res.setHeader("Set-Cookie", cookieFlags(secure).replace("%s", encodeURIComponent(sessionId)));
}

export function resolveGuestUser(req, res, { cookieSecure = false } = {}) {
  const existingId = readSessionId(req);
  if (existingId) {
    const session = getAuthSession(existingId);
    if (session) {
      touchAuthSession(existingId);
      const user = getUser(session.userId);
      if (user) return { user, sessionId: existingId, isNew: false };
    }
  }
  const user = createGuestUser();
  const session = createAuthSession(user.id);
  setSessionCookie(res, session.id, { secure: cookieSecure });
  return { user, sessionId: session.id, isNew: true };
}

export function requireUser(req) {
  const sessionId = readSessionId(req);
  if (!sessionId) return null;
  const session = getAuthSession(sessionId);
  if (!session) return null;
  touchAuthSession(sessionId);
  return getUser(session.userId) || null;
}

/** 正式登录用户（非游客）；游客不可发消息、练习分析、生词本等 */
export function isRegisteredUser(user) {
  return Boolean(user && user.kind !== "guest");
}

export function bootstrapPayload(user, { isNew = false } = {}) {
  const devGuestFull =
    process.env.ALLOW_GUEST_PRACTICE === "1" && user?.kind === "guest";
  const loggedIn = isRegisteredUser(user) || devGuestFull;
  return { ...publicProfile(user), isNew, loggedIn };
}

export function registerAccount(req, res, body, { cookieSecure = false } = {}) {
  const sessionId = readSessionId(req);
  const session = getAuthSession(sessionId);
  const guest = session ? getUser(session.userId) : null;
  if (!guest || guest.kind !== "guest") return { status: 409, body: { error: "already_registered", message: "请先退出当前账号，再创建新账号。" } };
  const accountName = normalizeAccountName(body?.username);
  const username = accountName.username;
  const password = String(body?.password || "");
  if (!accountName.ok) return { status: 400, body: { error: "invalid_username", message: accountName.message } };
  if (password.length < 8 || password.length > 128) return { status: 400, body: { error: "invalid_password", message: "密码长度需为 8–128 位。" } };
  if (findUserByUsername(username)) return { status: 409, body: { error: "username_taken", message: "这个账号名已被使用。" } };
  const salt = randomBytes(16).toString("hex");
  const passwordHash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
  const user = registerGuestUser(guest.id, username, passwordHash, username);
  if (!user) return { status: 409, body: { error: "already_registered", message: "当前会话已变化，请刷新后重试。" } };
  deleteAuthSession(sessionId);
  setSessionCookie(res, createAuthSession(user.id).id, { secure: cookieSecure });
  return { status: 200, body: { ...publicProfile(user), loggedIn: true } };
}

export function loginAccount(req, res, body, { cookieSecure = false } = {}) {
  const username = normalizeAccountName(body?.username).username;
  const password = String(body?.password || "");
  if (password.length < 8 || password.length > 128) return { status: 401, body: { error: "invalid_credentials", message: "账号名或密码不正确。" } };
  const user = findUserByUsername(username);
  let valid = false;
  if (user?.passwordHash) {
    const [salt, expectedHex] = user.passwordHash.split(":");
    const expected = Buffer.from(expectedHex || "", "hex");
    const actual = scryptSync(password, salt, 64);
    valid = expected.length === actual.length && timingSafeEqual(expected, actual);
  }
  if (!valid) return { status: 401, body: { error: "invalid_credentials", message: "账号名或密码不正确。" } };
  const sessionId = readSessionId(req);
  if (sessionId && getAuthSession(sessionId)) deleteAuthSession(sessionId);
  setSessionCookie(res, createAuthSession(user.id).id, { secure: cookieSecure });
  return { status: 200, body: { ...publicProfile(user), loggedIn: true } };
}

export function logoutAccount(req, res, { cookieSecure = false } = {}) {
  const sessionId = readSessionId(req);
  if (sessionId) deleteAuthSession(sessionId);
  const guest = createGuestUser();
  const session = createAuthSession(guest.id);
  setSessionCookie(res, session.id, { secure: cookieSecure });
  return { ...publicProfile(guest), loggedIn: false };
}
