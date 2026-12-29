import { handleUserTurn } from "../js/dialogue.js";
import { sceneIsScripted } from "../js/scriptContext.js";
import { sceneById } from "../js/scenarios.js";
import { formatTutorError, TutorError } from "../js/tutor.js";
import { analysisDefaultFor, sceneDetail } from "./sceneDto.js";
import { isZhipuConfigured, zhipuAiUnavailableMessage } from "./zhipu.js";
import {
  createPracticeSession,
  getPracticeSession,
  getPracticeSessionForUser,
  updatePracticeSession,
} from "./practice-db.js";
import { createPracticeAttempt } from "./practice-attempt-db.js";
import { getDb } from "./db.js";
import { isRegisteredUser } from "./auth.js";

/** 当前拍：给用户的英/中文作答提示（随开练与每轮 NPC 响应下发，剧本仅服务端持有） */
export function beatUiForClient(turn, index) {
  if (!turn) return null;
  const userHintEn = String(turn.hint || turn.model || "").trim();
  const userHintZh = String(turn.modelZh || "").trim();
  return {
    index,
    q: turn.q,
    zh: turn.zh,
    userHintEn,
    userHintZh,
    hint: userHintEn,
    modelZh: userHintZh,
  };
}

function requireRegistered(user) {
  if (isRegisteredUser(user)) return null;
  return {
    ok: false,
    status: 403,
    body: { error: "login_required", message: "请登录后使用发送与练习分析" },
  };
}

export function startPractice(user, sceneId, { analysisEnabled: analysisOverride } = {}) {
  const userId = user.id;
  const full = sceneById(sceneId);
  if (!full || !sceneIsScripted(full)) {
    return { ok: false, status: 400, body: { error: "invalid_scene", message: "仅支持官方 scripted 场景" } };
  }
  const turn0 = full.turns[0];
  if (!turn0) {
    return { ok: false, status: 400, body: { error: "invalid_scene", message: "场景无对话拍" } };
  }
  const analysisEnabled =
    typeof analysisOverride === "boolean" ? analysisOverride : analysisDefaultFor(full);
  const openingMsg = { who: "ai", text: turn0.q, zh: turn0.zh, analysisRecorded: analysisEnabled };
  const session = createPracticeSession(getDb(), {
    userId,
    sceneId,
    analysisEnabled,
    openingMsg,
  });
  const meta = sceneDetail(full);
  return {
    ok: true,
    status: 201,
    body: {
      practiceSessionId: session.id,
      analysisEnabled: session.analysisEnabled,
      beatCount: full.turns.length,
      scene: meta,
      beat: beatUiForClient(turn0, 0),
    },
  };
}

function appendMsgs(msgs, userText, result, analysisEnabled) {
  const recordedAt = Date.now();
  const next = [...msgs, {
    who: "me", text: userText, zh: "", correctionChecked: true,
    correctionDetected: Boolean(result.correctionDetected || result.fix),
    suggested: result.fix?.corrected || "",
    errorCounts: result.fix?.errorCounts || null,
    analysisRecorded: analysisEnabled,
    recordedAt,
  }];
  if (result.fix && (result.fix.corrected || result.fix.notes?.length)) {
    next.push({
      who: "fix",
      corrected: result.fix.corrected || "",
      notes: result.fix.notes || [],
      errorCounts: result.fix.errorCounts || null,
      original: result.fix.original || "",
      analysisRecorded: analysisEnabled,
    });
  }
  for (const line of result.aiMessages || []) {
    if (!String(line.text || "").trim()) continue;
    next.push({ who: "ai", text: line.text, zh: line.zh || "", analysisRecorded: analysisEnabled });
  }
  return next;
}

function turnResultForClient(result, aiError) {
  const payload = { ...result };
  if (aiError) payload.aiError = aiError;
  return payload;
}

export function patchPracticeAnalysis(user, sessionId, analysisEnabled) {
  const denied = requireRegistered(user);
  if (denied) return denied;
  const userId = user.id;
  const session = getPracticeSessionForUser(getDb(), sessionId, userId);
  if (!session) {
    return { ok: false, status: 404, body: { error: "not_found", message: "练习会话不存在" } };
  }
  if (session.status !== "active") {
    return { ok: false, status: 409, body: { error: "session_closed", message: "本局练习已结束" } };
  }
  const db = getDb();
  const msgs = session.msgs.map((msg) => ({ ...msg }));
  if (analysisEnabled && !session.analysisEnabled) {
    const lastAi = msgs.findLastIndex((msg) => msg.who === "ai");
    if (lastAi >= 0) msgs[lastAi].analysisRecorded = true;
  }
  updatePracticeSession(db, sessionId, { analysisEnabled: Boolean(analysisEnabled), msgs });
  return {
    ok: true,
    status: 200,
    body: { analysisEnabled: Boolean(analysisEnabled) },
  };
}

export async function submitTurn(user, sessionId, userText, { wantZh = false } = {}) {
  const denied = requireRegistered(user);
  if (denied) return denied;
  const userId = user.id;
  const session = getPracticeSessionForUser(getDb(), sessionId, userId);
  if (!session) {
    return { ok: false, status: 404, body: { error: "not_found", message: "练习会话不存在" } };
  }
  if (session.status !== "active") {
    return { ok: false, status: 409, body: { error: "session_closed", message: "本局练习已结束" } };
  }
  const full = sceneById(session.sceneId);
  if (!full) {
    return { ok: false, status: 500, body: { error: "scene_missing", message: "场景数据丢失" } };
  }

  const talk = {
    scene: full,
    beatIndex: session.beatIndex,
    beatsCompleted: session.beatsCompleted,
    pending: session.pending,
    msgs: session.msgs,
    aiUnavailableReason: "",
  };

  const useAi = isZhipuConfigured();
  let result;
  let aiError = "";
  try {
    result = await handleUserTurn(talk, userText, {
      wantZh,
      useAi,
      aiUnavailableReason: useAi ? "" : zhipuAiUnavailableMessage(),
    });
  } catch (err) {
    console.error("[practice turn]", err);
    const msg = formatTutorError(err instanceof TutorError ? err : new Error(String(err?.message || err)), {
      suffix: "请稍后重试。",
    });
    return { ok: false, status: 502, body: { error: "turn_failed", message: msg } };
  }

  if (result.aiError) aiError = result.aiError;

  const msgs = appendMsgs(session.msgs, userText, result, session.analysisEnabled);
  const patch = {
    beatIndex: result.beatIndex,
    beatsCompleted: result.beatsCompleted,
    pending: result.pending,
    msgs,
  };
  if (result.done) {
    patch.status = "finished";
    patch.finishedAt = Date.now();
  }
  const db = getDb();
  updatePracticeSession(db, sessionId, patch);

  let attemptId = null;
  if (result.done && msgs.some((msg) => msg.who === "me" && msg.analysisRecorded)) {
    const closed = getPracticeSession(db, sessionId);
    const attempt = createPracticeAttempt(db, closed, { beatCount: full.turns.length });
    attemptId = attempt.id;
  }

  const beat = beatUiForClient(full.turns[result.beatIndex], result.beatIndex);
  const body = { ...turnResultForClient(result, aiError), beat };
  if (attemptId) {
    body.attemptId = attemptId;
    body.analysisRecorded = true;
  }
  return {
    ok: true,
    status: 200,
    body,
  };
}
