import { buildTurns } from "./arcs.js";
import { TRAIT_ZH } from "./scenarios.js";
import { normalizeVoiceTag } from "./voices.js";

const ID_PREFIX = "p-";

function vocabRows(vocab) {
  return (vocab || []).map((entry) => {
    const [w, zh, ipa] = Array.isArray(entry) ? entry : [entry.w, entry.zh, entry.ipa];
    return { w, zh, ipa: ipa || "" };
  });
}

function defaultProbes() {
  return [
    ["Could you say a bit more?", "再多说一点？", "Sure.", "Sure.", []],
    ["Anything else on your mind?", "还有别的想说的吗？", "No, that's all.", "No, that's all.", []],
  ];
}

export function isPersonalId(id) {
  return String(id || "").startsWith(ID_PREFIX);
}

export function newPersonalId() {
  return `${ID_PREFIX}${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function defaultPersonalRaw() {
  return {
    title: "Practice scene",
    titleZh: "",
    cat: "个人",
    arc: "daily",
    level: "A2",
    look: "bob",
    voice: "f-us",
    voiceName: "",
    trait: "warm",
    prop: "",
    place: "Here",
    placeZh: "",
    name: "Sam",
    role: "host",
    roleZh: "对话对象",
    topic: "this",
    goalZh: "",
    bio: "Someone you made for your own practice.",
    aside: "Say it your way.",
    bye: "Good luck next time.",
    opening: "",
    openingZh: "",
    model0: "",
    hint0: "",
    probes: defaultProbes(),
    vocab: [],
  };
}

export function normalizePersonalRaw(raw, id) {
  const merged = {
    ...defaultPersonalRaw(),
    ...raw,
    id: isPersonalId(id || raw.id) ? id || raw.id : newPersonalId(),
    probes: raw.probes?.length >= 2 ? raw.probes : defaultProbes(),
    vocab: raw.vocab || [],
  };
  if (!merged.hint0) merged.hint0 = merged.model0 || merged.hint0;
  merged.voice = normalizeVoiceTag(merged.voice);
  if (merged.voiceName) merged.voiceName = String(merged.voiceName).trim();
  else delete merged.voiceName;
  if (!merged.title) merged.title = merged.titleZh || "Practice scene";
  if (!merged.placeZh) merged.placeZh = merged.place || "这里";
  const scene = {
    ...merged,
    source: "personal",
    n: 0,
    traitZh: TRAIT_ZH[merged.trait] || TRAIT_ZH.warm,
    vocab: vocabRows(merged.vocab),
  };
  scene.turns = buildTurns(scene);
  return scene;
}

export function compilePersonalScenes(list) {
  return (list || []).map((raw) => normalizePersonalRaw(raw, raw.id));
}

export function parsePersonalImport(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("不是合法的 JSON");
  }
  const items = Array.isArray(data) ? data : [data];
  if (!items.length) throw new Error("文件里没有场景");
  const out = [];
  for (const item of items) {
    if (!item || typeof item !== "object") continue;
    const titleZh = String(item.titleZh || "").trim();
    const opening = String(item.opening || "").trim();
    const model0 = String(item.model0 || "").trim();
    if (!titleZh || !opening || !model0) {
      throw new Error("每个场景需要 titleZh、opening、model0");
    }
    const { id: _drop, turns: _t, source: _s, ...rest } = item;
    out.push(normalizePersonalRaw({ ...rest, titleZh, opening, model0 }, newPersonalId()));
  }
  if (!out.length) throw new Error("没有可导入的场景");
  return out.map(stripRuntime);
}

function stripRuntime(scene) {
  const { turns, n, traitZh, source, ...raw } = scene;
  return raw;
}

export function personalToStored(scene) {
  const { turns, n, traitZh, source, ...raw } = scene;
  return raw;
}