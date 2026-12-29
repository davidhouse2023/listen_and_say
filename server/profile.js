import { AVATAR_MAX_BYTES, saveAvatar, findAvatarFile } from "./avatars.js";
import { findUserByUsername, getUser, updateUserAccountName, updateUserDisplayName, touchUserAvatar } from "./db.js";
import { normalizeAccountName } from "./account-name.js";
import { guestDisplayName } from "./guest-profile.js";

const DISPLAY_NAME_MAX = 24;

export function normalizeDisplayName(raw) {
  const s = String(raw ?? "").trim().replace(/\s+/g, " ");
  if (!s) return { ok: false, message: "昵称不能为空" };
  if (s.length > DISPLAY_NAME_MAX) return { ok: false, message: `昵称最多 ${DISPLAY_NAME_MAX} 个字` };
  return { ok: true, displayName: s };
}

export function avatarUrlFor(user) {
  if (!user?.hasCustomAvatar) return null;
  const t = user.avatarUpdatedAt || 0;
  return `/api/me/avatar?v=${t}`;
}

export function publicProfile(user) {
  return {
    userId: user.id,
    kind: user.kind,
    username: user.username || "",
    displayName: user.kind === "guest" ? guestDisplayName() : user.displayName,
    hasCustomAvatar: Boolean(user.hasCustomAvatar),
    avatarUrl: avatarUrlFor(user),
    syncVersion: user.syncVersion,
    prefs: user.prefs || {},
  };
}

export function handlePatchProfile(_req, userId, body) {
  const user = getUser(userId);
  if (!user) return { status: 404, body: { error: "not_found" } };
  if (user.kind !== "guest") {
    const accountName = normalizeAccountName(body?.displayName);
    if (!accountName.ok) return { status: 400, body: { error: "invalid_username", message: accountName.message } };
    const username = accountName.username;
    const taken = findUserByUsername(username);
    if (taken && taken.id !== userId) return { status: 409, body: { error: "username_taken", message: "这个账号名已被使用。" } };
    const updated = updateUserAccountName(userId, username);
    return { status: 200, body: publicProfile(updated) };
  }
  const updated = updateUserDisplayName(userId, guestDisplayName());
  return { status: 200, body: publicProfile(updated) };
}

export function handlePostAvatar(buffer, contentType, userId) {
  const user = getUser(userId);
  if (!user) return { status: 404, body: { error: "not_found" } };
  if (!buffer?.length) return { status: 400, body: { error: "invalid_avatar", message: "空文件" } };
  const saved = saveAvatar(userId, buffer, contentType || "");
  if (!saved.ok) return { status: 400, body: { error: "invalid_avatar", message: saved.message } };

  const updated = touchUserAvatar(userId, saved.updatedAt);
  return { status: 200, body: publicProfile(updated) };
}

export function handleGetAvatar(userId, res) {
  const hit = findAvatarFile(userId);
  if (!hit) {
    return { status: 404, body: { error: "not_found" } };
  }
  return { status: 200, stream: hit };
}
