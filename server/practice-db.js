import { randomUUID } from "node:crypto";
function connFrom(db) {
  return db;
}

function parseMsgs(raw) {
  try {
    const list = JSON.parse(raw || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function parsePending(raw) {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function rowToSession(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    sceneId: row.scene_id,
    beatIndex: row.beat_index,
    beatsCompleted: row.beats_completed,
    pending: parsePending(row.pending_correction_json),
    analysisEnabled: Boolean(row.analysis_enabled),
    status: row.status,
    msgs: parseMsgs(row.msgs_json),
    startedAt: row.started_at,
    updatedAt: row.updated_at,
    finishedAt: row.finished_at,
  };
}

export function createPracticeSession(db, { userId, sceneId, analysisEnabled, openingMsg }) {
  const c = connFrom(db);
  const id = randomUUID();
  const now = Date.now();
  const msgs = openingMsg ? [openingMsg] : [];
  c.prepare(
    `INSERT INTO practice_sessions (
      id, user_id, scene_id, beat_index, beats_completed, pending_correction_json,
      analysis_enabled, status, msgs_json, started_at, updated_at
    ) VALUES (?, ?, ?, 0, 0, NULL, ?, 'active', ?, ?, ?)`
  ).run(id, userId, sceneId, analysisEnabled ? 1 : 0, JSON.stringify(msgs), now, now);
  return getPracticeSession(db, id);
}

export function getPracticeSession(db, id) {
  const row = connFrom(db)
    .prepare(`SELECT * FROM practice_sessions WHERE id = ?`)
    .get(id);
  return rowToSession(row);
}

export function getPracticeSessionForUser(db, id, userId) {
  const row = connFrom(db)
    .prepare(`SELECT * FROM practice_sessions WHERE id = ? AND user_id = ?`)
    .get(id, userId);
  return rowToSession(row);
}

export function updatePracticeSession(db, id, patch) {
  const c = connFrom(db);
  const now = Date.now();
  const parts = ["updated_at = ?"];
  const vals = [now];
  if (patch.beatIndex !== undefined) {
    parts.push("beat_index = ?");
    vals.push(patch.beatIndex);
  }
  if (patch.beatsCompleted !== undefined) {
    parts.push("beats_completed = ?");
    vals.push(patch.beatsCompleted);
  }
  if (patch.pending !== undefined) {
    parts.push("pending_correction_json = ?");
    vals.push(patch.pending ? JSON.stringify(patch.pending) : null);
  }
  if (patch.msgs !== undefined) {
    parts.push("msgs_json = ?");
    vals.push(JSON.stringify(patch.msgs));
  }
  if (patch.status !== undefined) {
    parts.push("status = ?");
    vals.push(patch.status);
  }
  if (patch.finishedAt !== undefined) {
    parts.push("finished_at = ?");
    vals.push(patch.finishedAt);
  }
  if (patch.analysisEnabled !== undefined) {
    parts.push("analysis_enabled = ?");
    vals.push(patch.analysisEnabled ? 1 : 0);
  }
  vals.push(id);
  c.prepare(`UPDATE practice_sessions SET ${parts.join(", ")} WHERE id = ?`).run(...vals);
  return getPracticeSession(db, id);
}