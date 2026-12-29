import { sceneById } from "../js/scenarios.js";
import { changedCharCount, correctionStats, userExpressionStats } from "./attempt-stats.js";
import {
  deletePracticeAttemptForUser,
  getPracticeAttemptForUser,
  listPracticeAttemptsForUser,
} from "./practice-attempt-db.js";
import { getDb } from "./db.js";

function sceneMeta(sceneId) {
  const scene = sceneById(sceneId);
  if (!scene) {
    return {
      sceneId,
      titleZh: sceneId,
      name: "",
      placeZh: "",
    };
  }
  return {
    sceneId: scene.id,
    titleZh: scene.titleZh,
    name: scene.name,
    placeZh: scene.placeZh || "",
  };
}

function statsForTranscript(transcript) {
  return {
    ...userExpressionStats(transcript),
    changedCharCount: changedCharCount(transcript),
    ...correctionStats(transcript),
  };
}

function formatTranscriptForClient(transcript, npcName) {
  const npc = npcName || "NPC";
  return (transcript || [])
    .filter((m) => m.who === "me" || m.who === "ai" || m.who === "fix")
    .map((m) => {
      if (m.who === "me") {
        return { role: "learner", speaker: "You", text: m.text || "", zh: m.zh || "", correctionChecked: m.correctionChecked === true, correctionDetected: m.correctionDetected === true, suggested: m.suggested || "" };
      }
      if (m.who === "ai") {
        return { role: "npc", speaker: npc, text: m.text || "", zh: m.zh || "" };
      }
      if (m.who === "fix") {
        return {
          role: "correction",
          speaker: "纠错",
          text: m.corrected || "",
          original: m.original || "",
          notes: (m.notes || []).map((n) => n.zh).filter(Boolean),
          errorCounts: m.errorCounts || null,
        };
      }
      return null;
    })
    .filter(Boolean);
}

function attemptSummary(attempt) {
  const scene = sceneMeta(attempt.sceneId);
  return {
    statsVersion: 3,
    id: attempt.id,
    finishedAt: attempt.finishedAt,
    startedAt: attempt.startedAt,
    ...scene,
    beatsCompleted: attempt.beatsCompleted,
    beatCount: attempt.beatCount,
    ...statsForTranscript(attempt.transcript),
  };
}

export function listAttemptsForUser(user) {
  const attempts = listPracticeAttemptsForUser(getDb(), user.id);
  return { attempts: attempts.map(attemptSummary) };
}

export function deleteAttemptForUser(user, id) {
  return deletePracticeAttemptForUser(getDb(), id, user.id);
}

export function getAttemptDetailForUser(user, id) {
  const attempt = getPracticeAttemptForUser(getDb(), id, user.id);
  if (!attempt) return null;
  const scene = sceneById(attempt.sceneId);
  return {
    ...attemptSummary(attempt),
    roleZh: scene?.roleZh || "",
    goalZh: scene?.goalZh || "",
    dialogue: formatTranscriptForClient(attempt.transcript, scene?.name),
    transcript: undefined,
  };
}
