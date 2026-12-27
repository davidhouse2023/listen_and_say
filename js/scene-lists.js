export function findSceneById(id, { personalScenes = [], officialScenes = [] } = {}) {
  if (!id) return null;
  return (
    officialScenes.find((scene) => scene.id === id) ||
    personalScenes.find((scene) => scene.id === id) ||
    null
  );
}

/** 在官方列表（仅词表）与个人场景里查词；不含剧本 turns */
export function vocabLookup(word, sceneId, { personalScenes = [], officialScenes = [] } = {}) {
  const key = String(word || "").trim().toLowerCase();
  if (!key) return null;
  const find = (scene) => scene?.vocab?.find((item) => item.w.toLowerCase() === key) || null;
  if (sceneId) {
    const hit = find(findSceneById(sceneId, { personalScenes, officialScenes }));
    if (hit) return hit;
  }
  for (const scene of [...personalScenes, ...officialScenes]) {
    const hit = find(scene);
    if (hit) return hit;
  }
  return null;
}