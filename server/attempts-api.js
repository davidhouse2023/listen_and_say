import { sceneById } from "../js/scenarios.js";
import { correctionCount, typoCharCount, wordsMasteredCount } from "./attempt-stats.js";
import {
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
    wordsMastered: wordsMasteredCount(transcript),
    typoCharCount: typoCharCount(transcript),
    correctionCount: correctionCount(transcript),
  };
}

function formatTranscriptForClient(transcript, npcName) {
  const npc = npcName || "NPC";
  return (transcript || [])
    .filter((m) => m.who === "me" || m.who === "ai" || m.who === "fix")
    .map((m) => {
      if (m.who === "me") {
        return { role: "learner", speaker: "You", text: m.text || "", zh: m.zh || "" };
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
        };
      }
      return null;
    })
    .filter(Boolean);
}

function attemptSummary(attempt) {
  const scene = sceneMeta(attempt.sceneId);
  const stats = statsForTranscript(attempt.transcript);
  return {
    id: attempt.id,
    finishedAt: attempt.finishedAt,
    startedAt: attempt.startedAt,
    ...scene,
    beatsCompleted: attempt.beatsCompleted,
    beatCount: attempt.beatCount,
    userTurnCount: attempt.userTurnCount,
    ...stats,
  };
}

export function listAttemptsForUser(user) {
  const attempts = listPracticeAttemptsForUser(getDb(), user.id);
  return { attempts: attempts.map(attemptSummary) };
}

export function getAttemptDetailForUser(user, id) {
  const attempt = getPracticeAttemptForUser(getDb(), id, user.id);
  if (!attempt) return null;
  const scene = sceneById(attempt.sceneId);
  const meta = sceneMeta(attempt.sceneId);
  const stats = statsForTranscript(attempt.transcript);
  return {
    ...attemptSummary(attempt),
    dialogue: formatTranscriptForClient(attempt.transcript, scene?.name),
    transcript: undefined,
  };
}