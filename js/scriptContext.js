/** 拼装固定剧本上下文，供大模型参考（不代替 turns 推进剧情） */
export function buildScriptPacket(scene, beatIndex) {
  const turns = scene?.turns || [];
  const beat = turns[beatIndex];
  const next = turns[beatIndex + 1];
  return {
    sceneId: scene.id,
    titleZh: scene.titleZh,
    goalZh: scene.goalZh,
    place: scene.place,
    placeZh: scene.placeZh,
    npc: {
      name: scene.name,
      role: scene.role,
      trait: scene.trait,
      bio: scene.bio,
    },
    beatIndex,
    beatTotal: turns.length,
    current: beat
      ? {
          q: beat.q,
          zh: beat.zh,
          model: beat.model,
          hint: beat.hint,
        }
      : null,
    nextQuestion: next ? next.q : null,
    vocab: (scene.vocab || []).slice(0, 14).map((v) => v.w),
  };
}

export function sceneIsScripted(scene) {
  return Boolean(scene?.scripted || scene?.arc === "script");
}