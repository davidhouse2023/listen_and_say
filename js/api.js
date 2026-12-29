/**
 * 同源 API（npm start + Cookie 游客会话）
 */
const JSON_FETCH = { credentials: "include", headers: { Accept: "application/json" } };

export class ApiError extends Error {
  constructor(message, { status, code, body } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.body = body;
  }
}

async function readJson(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data?.message || data?.error || `HTTP ${res.status}`, {
      status: res.status,
      code: data?.error,
      body: data,
    });
  }
  return data;
}

export async function bootstrap() {
  const res = await fetch("/api/bootstrap", JSON_FETCH);
  return readJson(res);
}

async function postAuth(path, body = {}) {
  const res = await fetch(path, { ...JSON_FETCH, method: "POST", headers: { ...JSON_FETCH.headers, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return readJson(res);
}

export function registerAccount({ username, password }) {
  return postAuth("/api/auth/register", { username, password });
}

export function loginAccount({ username, password }) {
  return postAuth("/api/auth/login", { username, password });
}

export function logoutAccount() {
  return postAuth("/api/auth/logout");
}

export async function fetchSceneList() {
  const res = await fetch("/api/scenes", JSON_FETCH);
  const data = await readJson(res);
  return data.scenes || [];
}

export async function fetchSceneDetail(id) {
  const res = await fetch(`/api/scenes/${encodeURIComponent(id)}`, JSON_FETCH);
  return readJson(res);
}

export async function fetchPracticeAttempts() {
  const res = await fetch("/api/me/practice_attempts", JSON_FETCH);
  const data = await readJson(res);
  return data.attempts || [];
}

export async function deletePracticeAttempt(id) {
  const res = await fetch(`/api/me/practice_attempts/${encodeURIComponent(id)}`, { ...JSON_FETCH, method: "DELETE" });
  return readJson(res);
}

export async function fetchPracticeAttemptDetail(id) {
  const res = await fetch(`/api/me/practice_attempts/${encodeURIComponent(id)}`, JSON_FETCH);
  return readJson(res);
}

export async function patchProfile({ displayName }) {
  const res = await fetch("/api/me/profile", {
    ...JSON_FETCH,
    method: "PATCH",
    headers: { ...JSON_FETCH.headers, "Content-Type": "application/json" },
    body: JSON.stringify({ displayName }),
  });
  return readJson(res);
}

export async function createPracticeSession(sceneId, { analysisEnabled } = {}) {
  const body = { sceneId };
  if (typeof analysisEnabled === "boolean") body.analysisEnabled = analysisEnabled;
  const res = await fetch("/api/practice_sessions", {
    ...JSON_FETCH,
    method: "POST",
    headers: { ...JSON_FETCH.headers, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return readJson(res);
}

export async function patchPracticeSessionAnalysis(practiceSessionId, analysisEnabled) {
  const res = await fetch(
    `/api/practice_sessions/${encodeURIComponent(practiceSessionId)}`,
    {
      ...JSON_FETCH,
      method: "PATCH",
      headers: { ...JSON_FETCH.headers, "Content-Type": "application/json" },
      body: JSON.stringify({ analysisEnabled }),
    }
  );
  return readJson(res);
}

export async function postPracticeTurn(practiceSessionId, { userText, wantZh = false }) {
  const res = await fetch(
    `/api/practice_sessions/${encodeURIComponent(practiceSessionId)}/turns`,
    {
      ...JSON_FETCH,
      method: "POST",
      headers: { ...JSON_FETCH.headers, "Content-Type": "application/json" },
      body: JSON.stringify({ userText, wantZh }),
    }
  );
  return readJson(res);
}

export async function uploadAvatar(file) {
  const res = await fetch("/api/me/avatar", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": file.type || "application/octet-stream" },
    body: file,
  });
  return readJson(res);
}
