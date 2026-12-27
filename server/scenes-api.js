import { SCENES, sceneById } from "../js/scenarios.js";
import {
  buildDialogueLines,
  sceneDetail,
  sceneListItem,
} from "./sceneDto.js";
import {
  canViewSceneDialogue,
  dialogueLockMessage,
  dialogueTierFor,
} from "./scene-access.js";

export function listScenes() {
  return SCENES.map(sceneListItem);
}

/** 详情：元数据始终返回；对话脚本按权限（会员档等）决定是否包含 */
export function getSceneDetailForUser(user, id) {
  const scene = sceneById(id);
  if (!scene) return null;
  const tier = dialogueTierFor(scene);
  const canViewDialogue = canViewSceneDialogue(user, scene);
  const base = sceneDetail(scene);
  const payload = {
    ...base,
    dialogueTier: tier,
    canViewDialogue,
    dialogue: null,
    dialogueLockMessage: canViewDialogue ? "" : dialogueLockMessage(tier),
  };
  if (canViewDialogue) {
    payload.dialogue = buildDialogueLines(scene);
  }
  return payload;
}

export function getScenePublic(id) {
  return getSceneDetailForUser(null, id);
}