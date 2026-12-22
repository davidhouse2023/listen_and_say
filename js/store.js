const KEY = "draw-english-v1";

const EMPTY = {
  words: [],
  done: [],
  personalScenes: [],
  prefs: { subtitles: true, zh: false, tip: true, speakRate: 1 },
};

export function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "");
    return {
      words: Array.isArray(parsed.words) ? parsed.words : [],
      done: Array.isArray(parsed.done) ? parsed.done : [],
      personalScenes: Array.isArray(parsed.personalScenes) ? parsed.personalScenes : [],
      prefs: { ...EMPTY.prefs, ...(parsed.prefs || {}) },
    };
  } catch {
    return { words: [], done: [], personalScenes: [], prefs: { ...EMPTY.prefs } };
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function addEntries(state, entries) {
  const known = new Set(state.words.map((item) => item.text.toLowerCase()));
  const added = [];
  for (const entry of entries) {
    const text = String(entry.text || "").trim();
    if (!text || known.has(text.toLowerCase())) continue;
    known.add(text.toLowerCase());
    const item = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      kind: entry.kind || "word",
      text,
      zh: entry.zh || "",
      ipa: entry.ipa || "",
      note: entry.note || "",
      sceneId: entry.sceneId || "",
      sceneTitle: entry.sceneTitle || "",
      at: Date.now(),
      familiar: false,
    };
    state.words.unshift(item);
    added.push(item);
  }
  if (added.length) saveState(state);
  return added;
}

export function toggleFamiliar(state, id) {
  const item = state.words.find((word) => word.id === id);
  if (!item) return;
  item.familiar = !item.familiar;
  saveState(state);
}

export function removeWord(state, id) {
  state.words = state.words.filter((word) => word.id !== id);
  saveState(state);
}

export function markDone(state, sceneId) {
  if (!state.done.includes(sceneId)) {
    state.done.push(sceneId);
    saveState(state);
  }
}

export function savePersonalScene(state, raw) {
  const list = state.personalScenes || [];
  const id = String(raw.id || "");
  const idx = list.findIndex((item) => item.id === id);
  const entry = { ...raw, id: id || `${Date.now().toString(36)}` };
  if (idx >= 0) list[idx] = entry;
  else list.unshift(entry);
  state.personalScenes = list;
  saveState(state);
  return entry;
}

export function removePersonalScene(state, id) {
  state.personalScenes = (state.personalScenes || []).filter((item) => item.id !== id);
  saveState(state);
}

export function appendPersonalScenes(state, raws) {
  const list = state.personalScenes || [];
  for (const raw of raws) list.unshift(raw);
  state.personalScenes = list;
  saveState(state);
}
