import { randomUUID } from "node:crypto";

function countUserTurns(msgs) {
  return (msgs || []).filter((m) => m.who === "me").length;
}

export function createPracticeAttempt(db, session, { beatCount }) {
  const c = db;
  const id = randomUUID();
  const now = Date.now();
  const finishedAt = session.finishedAt || now;
  const transcript = (session.msgs || []).filter((msg) => msg.analysisRecorded);
  const firstUserTurn = transcript.find((msg) => msg.who === "me");
  const startedAt = firstUserTurn?.recordedAt || session.startedAt;
  c.prepare(
    `INSERT INTO practice_attempts (
      id, practice_session_id, user_id, scene_id, beat_count, beats_completed,
      user_turn_count, transcript_json, started_at, finished_at, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    session.id,
    session.userId,
    session.sceneId,
    beatCount,
    session.beatsCompleted,
    countUserTurns(transcript),
    JSON.stringify(transcript),
    startedAt,
    finishedAt,
    now
  );
  return { id, practiceSessionId: session.id };
}

export function listPracticeAttemptsForUser(db, userId, { limit = 50 } = {}) {
  const cap = Math.min(Math.max(1, limit), 100);
  const rows = db
    .prepare(
      `SELECT * FROM practice_attempts WHERE user_id = ? ORDER BY finished_at DESC LIMIT ?`
    )
    .all(userId, cap);
  return rows.map((row) => rowToAttempt(row));
}

function rowToAttempt(row) {
  if (!row) return null;
  let transcript = [];
  try {
    transcript = JSON.parse(row.transcript_json || "[]");
  } catch {
    transcript = [];
  }
  return {
    id: row.id,
    practiceSessionId: row.practice_session_id,
    sceneId: row.scene_id,
    beatCount: row.beat_count,
    beatsCompleted: row.beats_completed,
    userTurnCount: row.user_turn_count,
    transcript,
    startedAt: row.started_at,
    finishedAt: row.finished_at,
    createdAt: row.created_at,
  };
}

export function deletePracticeAttemptForUser(db, id, userId) {
  return db.prepare("DELETE FROM practice_attempts WHERE id = ? AND user_id = ?")
    .run(id, userId).changes > 0;
}

export function getPracticeAttemptForUser(db, id, userId) {
  const row = db
    .prepare(`SELECT * FROM practice_attempts WHERE id = ? AND user_id = ?`)
    .get(id, userId);
  return rowToAttempt(row);
}
