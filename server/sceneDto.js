import { dialogueTierFor } from "./scene-access.js";

export function analysisDefaultFor(scene) {
  return Boolean(scene.analysisDefault);
}

/** 仅服务端组详情对话，不下发完整 turns 给列表接口 */
export function buildDialogueLines(scene) {
  const npc = scene.name || "Speaker";
  const turns = scene.turns || [];
  if (!turns.length) {
    const lines = [];
    if (scene.opening) lines.push({ speaker: npc, role: "npc", text: scene.opening });
    if (scene.model0) lines.push({ speaker: "You", role: "learner", text: scene.model0 });
    return lines;
  }
  return turns.flatMap((turn) => [
    { speaker: npc, role: "npc", text: turn.q },
    { speaker: "You", role: "learner", text: turn.model },
  ]);
}

export function sceneListItem(scene) {
  return {
    id: scene.id,
    title: scene.title,
    titleZh: scene.titleZh,
    cat: scene.cat,
    level: scene.level || "",
    look: scene.look,
    voice: scene.voice,
    trait: scene.trait,
    traitZh: scene.traitZh,
    placeZh: scene.placeZh || "",
    scripted: Boolean(scene.scripted || scene.arc === "script"),
    analysisDefault: analysisDefaultFor(scene),
    beatCount: Array.isArray(scene.turns) ? scene.turns.length : 0,
    goalZh: scene.goalZh || "",
    name: scene.name || "",
    roleZh: scene.roleZh || "",
    vocab: (scene.vocab || []).map((item) => ({
      w: item.w,
      zh: item.zh,
      ipa: item.ipa || "",
    })),
  };
}

export function sceneDetail(scene) {
  const base = sceneListItem(scene);
  return {
    ...base,
    place: scene.place || "",
    name: scene.name || "",
    role: scene.role || "",
    roleZh: scene.roleZh || "",
    goalZh: scene.goalZh || "",
    bio: scene.bio || "",
    aside: scene.aside || "",
    opening: scene.opening || "",
    openingZh: scene.openingZh || "",
    hint0: scene.hint0 || "",
    vocab: (scene.vocab || []).map((item) => ({
      w: item.w,
      zh: item.zh,
      ipa: item.ipa || "",
    })),
  };
}