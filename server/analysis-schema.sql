-- 用户勾选「记录练习分析」且会话正常结束时写入（报告生成后续再做）

CREATE TABLE IF NOT EXISTS practice_attempts (
  id TEXT PRIMARY KEY NOT NULL,
  practice_session_id TEXT NOT NULL UNIQUE REFERENCES practice_sessions(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scene_id TEXT NOT NULL,
  beat_count INTEGER NOT NULL DEFAULT 0,
  beats_completed INTEGER NOT NULL DEFAULT 0,
  user_turn_count INTEGER NOT NULL DEFAULT 0,
  transcript_json TEXT NOT NULL DEFAULT '[]',
  started_at INTEGER NOT NULL,
  finished_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_practice_attempts_user ON practice_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_practice_attempts_scene ON practice_attempts(scene_id);