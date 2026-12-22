import { scenes as eat } from "./catalog/eat.js";
import { scenes as shop } from "./catalog/shop.js";
import { scenes as go } from "./catalog/go.js";
import { scenes as neighbors } from "./catalog/neighbors.js";
import { scenes as desk } from "./catalog/desk.js";
import { scenes as doctor } from "./catalog/doctor.js";
import { scenes as travel } from "./catalog/travel.js";
import { scenes as friends } from "./catalog/friends.js";
import { scenes as errands } from "./catalog/errands.js";
import { scenes as daily } from "./catalog/daily.js";
import { buildTurns, arcNames } from "./arcs.js";

export const TRAIT_ZH = {
  warm: "语气热乎，会接你刚说的话",
  brisk: "干脆、礼貌，把事情往前推",
  playful: "轻轻开玩笑，但不跑题",
  calm: "慢、清楚，会等你说完",
  kind: "客气，出事时先把问题问清",
};

export const TRAIT_KEYS = ["warm", "brisk", "playful", "calm", "kind"];

export const TRAIT_SHORT = {
  warm: "热乎",
  brisk: "干脆",
  playful: "活泼",
  calm: "沉稳",
  kind: "客气",
};

const RAW = [...eat, ...shop, ...go, ...neighbors, ...desk, ...doctor, ...travel, ...friends, ...errands, ...daily];

export const SCENES = RAW.map((raw, index) => {
  const scene = {
    ...raw,
    id: String(index + 1).padStart(3, "0"),
    n: index,
    traitZh: TRAIT_ZH[raw.trait] || TRAIT_ZH.warm,
    vocab: (raw.vocab || []).map((entry) => {
      const [w, zh, ipa] = Array.isArray(entry) ? entry : [entry.w, entry.zh, entry.ipa];
      return { w, zh, ipa: ipa || "" };
    }),
  };
  if (Array.isArray(raw.turns) && raw.turns.length) {
    scene.turns = raw.turns.map((turn) => ({
      q: turn.q,
      zh: turn.zh,
      model: turn.model,
      modelZh: turn.modelZh || "",
      hint: turn.hint || turn.model,
      keywords: turn.keywords || [],
      fallback: turn.fallback,
      echo: Boolean(turn.echo),
    }));
  } else {
    scene.turns = buildTurns(scene);
  }
  if (!scene.opening && scene.turns[0]) {
    scene.opening = scene.turns[0].q;
    scene.openingZh = scene.turns[0].zh;
    scene.model0 = scene.turns[0].model;
    scene.hint0 = scene.turns[0].hint || scene.turns[0].model;
  }
  return scene;
});

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) || null;
}

export function sceneFromLists(id, personalScenes = []) {
  return sceneById(id) || personalScenes.find((scene) => scene.id === id) || null;
}

export function vocabLookup(word, sceneId, personalScenes = []) {
  const key = String(word || "").trim().toLowerCase();
  if (!key) return null;
  const find = (scene) => scene?.vocab?.find((item) => item.w.toLowerCase() === key) || null;
  if (sceneId) {
    const hit = find(sceneFromLists(sceneId, personalScenes));
    if (hit) return hit;
  }
  for (const scene of [...personalScenes, ...SCENES]) {
    const hit = find(scene);
    if (hit) return hit;
  }
  return null;
}

export function audit(scenes = SCENES) {
  const errors = [];
  const allowed = new Set(arcNames());
  const titles = new Set();
  if (scenes.length !== 100) errors.push(`count ${scenes.length}`);
  for (const scene of scenes) {
    if (titles.has(scene.titleZh)) errors.push(`dup ${scene.titleZh}`);
    titles.add(scene.titleZh);
    const scripted = scene.scripted || scene.arc === "script";
    if (!scripted && !allowed.has(scene.arc)) errors.push(`arc ${scene.titleZh}`);
    if (!scene.opening || !scene.model0 || !scene.bio || !scene.aside || !scene.bye) errors.push(`meta ${scene.titleZh}`);
    if (!scripted && (!scene.probes || scene.probes.length < 2)) errors.push(`probes ${scene.titleZh}`);
    const minTurns = scripted ? 4 : 8;
    if (!scene.turns || scene.turns.length < minTurns) errors.push(`turns ${scene.titleZh} ${scene.turns?.length}`);
    for (const turn of scene.turns || []) {
      if (!turn.q || !turn.zh || !turn.model) errors.push(`turn ${scene.titleZh}`);
    }
  }
  return errors;
}
