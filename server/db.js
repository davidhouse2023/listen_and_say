import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import { guestDisplayName } from "./guest-profile.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");
const DB_PATH = path.join(DATA_DIR, "app.sqlite");
const SCHEMA_PATH = path.join(__dirname, "schema.sql");
const PRACTICE_SCHEMA_PATH = path.join(__dirname, "practice-schema.sql");
const ANALYSIS_SCHEMA_PATH = path.join(__dirname, "analysis-schema.sql");

const SESSION_DAYS = 400;

let db = null;

function ensureDb() {
  if (db) return db;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(fs.readFileSync(SCHEMA_PATH, "utf8"));
  db.exec(fs.readFileSync(PRACTICE_SCHEMA_PATH, "utf8"));
  db.exec(fs.readFileSync(ANALYSIS_SCHEMA_PATH, "utf8"));
  migrateUsers(db);
  return db;
}

function migrateUsers(conn) {
  const cols = conn.prepare("PRAGMA table_info(users)").all();
  const names = new Set(cols.map((c) => c.name));
  if (!names.has("display_name")) {
    conn.exec(`ALTER TABLE users ADD COLUMN display_name TEXT NOT NULL DEFAULT ''`);
  }
  if (!names.has("has_custom_avatar")) {
    conn.exec(`ALTER TABLE users ADD COLUMN has_custom_avatar INTEGER NOT NULL DEFAULT 0`);
  }
  if (!names.has("avatar_updated_at")) {
    conn.exec(`ALTER TABLE users ADD COLUMN avatar_updated_at INTEGER NOT NULL DEFAULT 0`);
  }
  if (!names.has("plan")) {
    conn.exec(`ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free'`);
  }
  if (!names.has("username")) conn.exec("ALTER TABLE users ADD COLUMN username TEXT");
  if (!names.has("password_hash")) conn.exec("ALTER TABLE users ADD COLUMN password_hash TEXT");
  conn.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username ON users(username) WHERE username IS NOT NULL");
  conn.exec("UPDATE users SET display_name = username WHERE username IS NOT NULL AND display_name <> username");
  conn.prepare("UPDATE users SET display_name = ? WHERE kind = 'guest' AND (display_name IS NULL OR display_name <> ?)")
    .run(guestDisplayName(), guestDisplayName());
  const stale = conn
    .prepare(`SELECT id FROM users WHERE display_name = '' OR display_name IS NULL`)
    .all();
  const upd = conn.prepare(`UPDATE users SET display_name = ? WHERE id = ?`);
  for (const row of stale) {
    upd.run(guestDisplayName(), row.id);
  }
}

export function sessionMaxAgeMs() {
  return SESSION_DAYS * 24 * 60 * 60 * 1000;
}

function rowToUser(row) {
  if (!row) return null;
  let prefs = {};
  try {
    prefs = JSON.parse(row.prefs_json || "{}");
  } catch {
    prefs = {};
  }
  return {
    id: row.id,
    kind: row.kind,
    username: row.username || "",
    passwordHash: row.password_hash || "",
    displayName: row.kind === "guest" ? guestDisplayName() : row.username || row.display_name || guestDisplayName(),
    hasCustomAvatar: Boolean(row.has_custom_avatar),
    avatarUpdatedAt: row.avatar_updated_at || 0,
    plan: row.plan || "free",
    syncVersion: row.sync_version,
    prefs,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function getAuthSession(sessionId) {
  if (!sessionId) return null;
  const row = ensureDb()
    .prepare(
      `SELECT id, user_id AS userId, expires_at AS expiresAt, created_at AS createdAt, updated_at AS updatedAt
       FROM auth_sessions WHERE id = ?`
    )
    .get(sessionId);
  if (!row) return null;
  if (row.expiresAt < Date.now()) {
    ensureDb().prepare("DELETE FROM auth_sessions WHERE id = ?").run(sessionId);
    return null;
  }
  return row;
}

export function touchAuthSession(sessionId) {
  const conn = ensureDb();
  const now = Date.now();
  const expiresAt = now + sessionMaxAgeMs();
  const info = conn
    .prepare("UPDATE auth_sessions SET expires_at = ?, updated_at = ? WHERE id = ?")
    .run(expiresAt, now, sessionId);
  if (!info.changes) return null;
  return getAuthSession(sessionId);
}

export function getUser(userId) {
  const row = ensureDb()
    .prepare(
      `SELECT id, kind, username, password_hash, display_name, has_custom_avatar, avatar_updated_at, plan, sync_version, prefs_json, created_at, updated_at
       FROM users WHERE id = ?`
    )
    .get(userId);
  return rowToUser(row);
}

export function updateUserDisplayName(userId, displayName) {
  const conn = ensureDb();
  const now = Date.now();
  conn
    .prepare(
      `UPDATE users SET display_name = ?, sync_version = sync_version + 1, updated_at = ? WHERE id = ?`
    )
    .run(displayName, now, userId);
  return getUser(userId);
}

export function updateUserAccountName(userId, username) {
  const conn = ensureDb();
  const now = Date.now();
  conn.prepare("UPDATE users SET username = ?, display_name = ?, sync_version = sync_version + 1, updated_at = ? WHERE id = ? AND kind <> 'guest'").run(username, username, now, userId);
  return getUser(userId);
}

export function touchUserAvatar(userId, updatedAt) {
  const conn = ensureDb();
  const now = Date.now();
  conn
    .prepare(
      `UPDATE users SET has_custom_avatar = 1, avatar_updated_at = ?, sync_version = sync_version + 1, updated_at = ?
       WHERE id = ?`
    )
    .run(updatedAt, now, userId);
  return getUser(userId);
}

export function createGuestUser() {
  const conn = ensureDb();
  const id = randomUUID();
  const now = Date.now();
  const displayName = guestDisplayName();
  conn
    .prepare(
      `INSERT INTO users (id, kind, display_name, has_custom_avatar, avatar_updated_at, sync_version, prefs_json, created_at, updated_at)
       VALUES (?, 'guest', ?, 0, 0, 1, '{}', ?, ?)`
    )
    .run(id, displayName, now, now);
  return getUser(id);
}

export function createAuthSession(userId) {
  const conn = ensureDb();
  const id = randomUUID();
  const now = Date.now();
  conn
    .prepare(
      `INSERT INTO auth_sessions (id, user_id, expires_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(id, userId, now + sessionMaxAgeMs(), now, now);
  return getAuthSession(id);
}

export function registerGuestUser(userId, username, passwordHash, displayName) {
  const conn = ensureDb();
  const now = Date.now();
  const result = conn.prepare(`UPDATE users SET kind = 'member', username = ?, password_hash = ?, display_name = ?, sync_version = sync_version + 1, updated_at = ? WHERE id = ? AND kind = 'guest'`).run(username, passwordHash, displayName, now, userId);
  return result.changes ? getUser(userId) : null;
}

export function findUserByUsername(username) {
  const row = ensureDb().prepare("SELECT id, kind, username, password_hash, display_name, has_custom_avatar, avatar_updated_at, plan, sync_version, prefs_json, created_at, updated_at FROM users WHERE username = ?").get(username);
  return rowToUser(row);
}

export function deleteAuthSession(sessionId) {
  ensureDb().prepare("DELETE FROM auth_sessions WHERE id = ?").run(sessionId);
}

export function getDb() {
  return ensureDb();
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}
