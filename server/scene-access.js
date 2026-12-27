/**
 * 场景对话在详情页的可见性（与练习权限可分开）。
 * 当前上架的 100 个官方场景不在前端走此闸门；仅预留日后「仅服务端发布」的会员/新增内容。
 */

export function dialogueTierFor(scene) {
  return scene?.dialogueTier === "members" ? "members" : "public";
}

/** 日后：guest / 非会员不可看 members 档位 */
export function canViewSceneDialogue(user, scene) {
  const tier = dialogueTierFor(scene);
  if (tier === "public") return true;
  if (tier === "members") {
    return user?.plan === "member";
  }
  return false;
}

export function dialogueLockMessage(tier) {
  if (tier === "members") return "完整对话为会员内容，开通后可查看。";
  return "暂无权限查看对话详情。";
}