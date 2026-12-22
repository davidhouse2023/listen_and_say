import { buildScriptPacket } from "./scriptContext.js";
import { normalizeModelText, stripPunctuationForCompare } from "./textNormalize.js";
import { callNpcTutor, fetchAiHealth, formatTutorError, TutorError } from "./tutor.js";

/** 控制台查看每轮 NPC 大模型 JSON；不需要时改为 false */
const LOG_NPC_TUTOR = true;
import { correctText, PRAISE } from "./coach.js";
import { classifyUnderstanding } from "./understand.js";

function pick(list, n) {
  return list[Math.abs(n || 0) % list.length];
}

function beatAt(scene, index) {
  return scene?.turns?.[index] || null;
}

function finishSceneMessages(scene) {
  const bye = String(scene.bye || "Good talk. See you.").trim();
  return [{ text: bye, zh: "这支签先到这里。" }];
}

function advanceAfterBeat(scene, beatIndex, beatsCompleted) {
  const nextIndex = beatIndex + 1;
  const completed = beatsCompleted + 1;
  if (nextIndex >= scene.turns.length) {
    return {
      done: true,
      beatIndex,
      beatsCompleted: completed,
      phase: "question",
      pending: null,
      aiMessages: finishSceneMessages(scene),
      speak: [String(scene.bye || "").trim()].filter(Boolean),
    };
  }
  const b = scene.turns[nextIndex];
  return {
    done: false,
    beatIndex: nextIndex,
    beatsCompleted: completed,
    phase: "question",
    pending: null,
    aiMessages: [{ text: b.q, zh: b.zh }],
    speak: [b.q],
  };
}

/** 给大模型的近期对话（不含 fix/alert） */
export function buildRecentHistory(msgs) {
  return (msgs || [])
    .filter((m) => m.who === "me" || m.who === "ai")
    .slice(-12)
    .map((m) => ({
      role: m.who === "me" ? "learner" : "npc",
      text: m.text,
      zh: m.zh || "",
    }));
}

async function resolveUseAi(talk) {
  talk.aiUnavailableReason = "";
  const health = await fetchAiHealth();
  talk.aiAvailable = Boolean(health.ai);
  if (!talk.aiAvailable) {
    talk.aiUnavailableReason =
      health.message ||
      "大模型未就绪：配置 .env 中的 ZHIPU_API_KEY，并用 npm start 启动服务。";
  }
  return talk.aiAvailable;
}

async function tutorOrFallback(payload, scene, beat, unavailableReason = "") {
  try {
    if (!payload.useAi) {
      throw new TutorError(unavailableReason || "大模型未配置或未启动代理。", {
        code: "ai_not_configured",
      });
    }
    const raw = await callNpcTutor(payload);
    const out = normalizeTutorDecision(raw, beat, payload.userText, payload.pendingCorrection);
    if (LOG_NPC_TUTOR) {
      console.groupCollapsed(
        `[口语对对练 NPC] beat ${payload.beatIndex} · 你说: ${payload.userText.slice(0, 80)}`
      );
      console.log("模型原始 JSON", raw);
      console.log("前端归一化后", out);
      console.groupEnd();
    }
    return { ...out, tutorSource: "model" };
  } catch (err) {
    const aiError = formatTutorError(err, { suffix: "已改用本地规则继续。" });
    const out = fallbackTutor(payload, scene, beat);
    if (LOG_NPC_TUTOR) {
      console.warn("[口语对对练 NPC] 降级为本地规则", {
        error: err?.message || err,
        userText: payload.userText,
        beatIndex: payload.beatIndex,
        out,
      });
    }
    return { ...out, tutorSource: "local", aiError };
  }
}

function normalizeTutorDecision(out, beat, userText, pendingCorrection) {
  const suggested = normalizeModelText(out.suggested).trim();
  const npcReply = normalizeModelText(out.npcReply).trim();
  const npcReplyZh = normalizeModelText(out.npcReplyZh).trim();
  const notes = Array.isArray(out.notes)
    ? out.notes.slice(0, 3).map((n) =>
        n && typeof n === "object"
          ? { ...n, zh: normalizeModelText(n.zh).trim(), word: n.word }
          : n
      )
    : [];

  let hasLanguageIssues = Boolean(out.hasLanguageIssues);
  let needEnglish = Boolean(out.needEnglish);
  let learnerUnderstands = Boolean(out.learnerUnderstands);
  let advanceBeat = Boolean(out.advanceBeat);

  if (suggested && userText && !pendingCorrection) {
    if (stripPunctuationForCompare(suggested) !== stripPunctuationForCompare(userText)) {
      hasLanguageIssues = true;
    }
  }

  if (hasLanguageIssues || needEnglish) {
    advanceBeat = false;
  } else if (pendingCorrection && learnerUnderstands) {
    advanceBeat = true;
  } else if (!pendingCorrection && out.advanceBeat === undefined) {
    advanceBeat = true;
  }

  return {
    advanceBeat,
    learnerUnderstands,
    hasLanguageIssues,
    needEnglish,
    suggested,
    npcReply,
    npcReplyZh,
    notes,
    words: [],
  };
}

function grammarFixPayload(out, userText, beat) {
  if (!out.hasLanguageIssues) return null;
  let corrected = String(out.suggested || "").trim();
  if (!corrected && out.tutorSource !== "model") {
    corrected =
      String(beat?.model || "").trim() || String(beat?.hint || "").trim();
  }
  if (!corrected) return null;
  const notes = [...(out.notes || [])].filter((n) => n && String(n.zh || "").trim());
  if (!notes.length && out.npcReplyZh) notes.push({ zh: out.npcReplyZh });
  if (out.aiError) notes.unshift({ zh: out.aiError });
  else if (out.tutorSource === "local") {
    notes.push({ zh: "（大模型未调用成功，以下为本地规则提示。）" });
  }
  return {
    corrected,
    notes: notes.slice(0, 4),
    words: out.words || [],
    original: userText,
  };
}

function fallbackTutor(payload, scene, beat) {
  const { userText, pendingCorrection } = payload;
  const trait = scene.trait || "warm";

  if (pendingCorrection) {
    const intent = classifyUnderstanding(userText);
    if (intent === "yes") {
      return {
        advanceBeat: true,
        learnerUnderstands: true,
        hasLanguageIssues: false,
        needEnglish: false,
        suggested: pendingCorrection.suggested || "",
        npcReply: pick(PRAISE[trait] || PRAISE.warm, scene.n || 0),
        npcReplyZh: "好的，我们继续。",
        notes: [],
        words: [],
      };
    }
    const s = pendingCorrection.suggested || beat?.model || "";
    return {
      advanceBeat: false,
      learnerUnderstands: false,
      hasLanguageIssues: false,
      needEnglish: false,
      suggested: s,
      npcReply: s
        ? `Let me say it again: "${s}". What part is still hard?`
        : "What part is still hard?",
      npcReplyZh: s
        ? `再说一下，可以说：${s}。哪里还不清楚？`
        : "哪里还不清楚？",
      notes: [],
      words: [],
    };
  }

  const correction = correctText(userText, beat, { rules: true });
  if (correction.chinese || correction.empty) {
    return { needEnglish: true, correction };
  }
  const changed =
    correction.corrected &&
    correction.corrected.toLowerCase() !== correction.original.toLowerCase() &&
    (correction.notes.length > 0 || correction.meaningful);
  if (changed) {
    const suggested = correction.corrected;
    const explain = correction.notes.map((n) => n.zh).filter(Boolean).join(" ");
    return {
      advanceBeat: false,
      learnerUnderstands: false,
      hasLanguageIssues: true,
      needEnglish: false,
      suggested,
      npcReply: `${correction.notes[0]?.say || "Try this"}: ${suggested}. Does that make sense?`,
      npcReplyZh:
        explain +
        (suggested ? ` 建议说：${suggested}。明白了吗？` : "明白了吗？"),
      notes: [],
      words: correction.words || [],
    };
  }
  return {
    advanceBeat: true,
    learnerUnderstands: true,
    hasLanguageIssues: false,
    needEnglish: false,
    suggested: userText,
    npcReply: pick(PRAISE[trait] || PRAISE.warm, scene.n || 0),
    npcReplyZh: "",
    notes: [],
    words: [],
  };
}

function needEnglishReply(scene, beat, correction) {
  const sample = beat?.hint || beat?.model || "";
  const extra = sample ? ` You could say: ${sample}` : "";
  const line =
    correction?.empty
      ? `Say a little in English when you are ready.${extra}`
      : `I want to hear it in English.${extra}`;
  return {
    aiMessages: [{ text: line, zh: correction?.notes?.[0]?.zh || beat?.zh || "请用英语回答。" }],
    speak: [line],
    phase: "question",
    pending: null,
    fix: null,
    rememberWords: [],
    done: false,
  };
}

function attachAiError(result, out) {
  if (out?.aiError) return { ...result, aiError: out.aiError };
  return result;
}

function hasLatinLetters(text) {
  return /[A-Za-z]/.test(String(text || ""));
}

/** 纠错：先读中文，再读英文建议。全程同一条 NPC 声线 */
function npcSpeakQueue(en, zh, suggested, teaching) {
  if (teaching) {
    const q = [];
    if (zh) q.push(zh);
    const english = hasLatinLetters(en) ? en : suggested;
    if (english) q.push(english);
    return q;
  }
  if (en) return [en];
  if (zh) return [zh];
  return [];
}

function npcFromTutor(out, { pending, hasLanguageIssues, advanceBeat }) {
  const en = String(out.npcReply || "").trim();
  const zh = String(out.npcReplyZh || "").trim();
  const suggested = String(out.suggested || "").trim();
  const clarifying =
    Boolean(pending) && !advanceBeat && !hasLanguageIssues && !out.needEnglish;
  const teaching = hasLanguageIssues || clarifying;
  const speak = npcSpeakQueue(en, zh, suggested, teaching);

  if (teaching) {
    const bubble = zh || en;
    return {
      aiMessages: bubble ? [{ text: bubble, zh: en && zh ? en : "" }] : [],
      speak,
    };
  }

  const bubble = en || zh;
  return {
    aiMessages: bubble ? [{ text: bubble, zh: zh && en ? zh : "" }] : [],
    speak,
  };
}

/**
 * 每轮用户输入一律进大模型（失败则本地降级），由模型决定是否纠错、是否听懂、是否进入下一拍。
 */
export async function handleUserTurn(talk, userText) {
  const scene = talk.scene;
  const beat = beatAt(scene, talk.beatIndex);
  const packet = buildScriptPacket(scene, talk.beatIndex);
  const useAi = await resolveUseAi(talk);

  const base = {
    beatIndex: talk.beatIndex,
    beatsCompleted: talk.beatsCompleted,
    phase: "question",
    pending: talk.pending,
    aiMessages: [],
    speak: [],
    fix: null,
    rememberWords: [],
    done: false,
    countBeat: false,
  };

  const out = await tutorOrFallback(
    {
      userText,
      packet,
      beatIndex: talk.beatIndex,
      pendingCorrection: talk.pending,
      recentHistory: buildRecentHistory(talk.msgs),
      useAi,
    },
    scene,
    beat,
    talk.aiUnavailableReason
  );

  if (out.needEnglish && out.correction) {
    return attachAiError({ ...base, ...needEnglishReply(scene, beat, out.correction) }, out);
  }
  if (out.needEnglish) {
    const fromModel = npcFromTutor(out, {
      pending: talk.pending,
      hasLanguageIssues: false,
      advanceBeat: false,
    });
    if (out.tutorSource === "model" && fromModel.speak.length) {
      return attachAiError(
        {
          ...base,
          pending: talk.pending,
          aiMessages: fromModel.aiMessages,
          speak: fromModel.speak,
        },
        out
      );
    }
    const line = beat?.hint
      ? `Try in English. For example: ${beat.hint}`
      : "Try that in English, please.";
    return attachAiError(
      {
        ...base,
        pending: talk.pending,
        aiMessages: [{ text: line, zh: "请用英语回答。" }],
        speak: [line],
      },
      out
    );
  }

  let pending = talk.pending;
  if (out.hasLanguageIssues) {
    pending = {
      suggested: out.suggested,
      notes: out.notes,
      npcReply: out.npcReply,
    };
  } else if (out.advanceBeat) {
    pending = null;
  }

  const fix = out.tutorSource === "model" ? null : grammarFixPayload(out, userText, beat);
  const npc = npcFromTutor(out, {
    pending: talk.pending,
    hasLanguageIssues: out.hasLanguageIssues,
    advanceBeat: true,
  });

  if (out.advanceBeat) {
    const adv = advanceAfterBeat(scene, talk.beatIndex, talk.beatsCompleted);
    const aiMessages = [...npc.aiMessages];
    const speak = [...npc.speak];
    aiMessages.push(...adv.aiMessages);
    speak.push(...adv.speak);
    return attachAiError(
      {
        ...base,
        ...adv,
        pending: null,
        aiMessages,
        speak,
        fix,
        countBeat: true,
        acceptedForm: String(out.suggested || "").trim(),
        rememberWords: out.words || [],
      },
      out
    );
  }

  const npcStay = npcFromTutor(out, {
    pending: talk.pending,
    hasLanguageIssues: out.hasLanguageIssues,
    advanceBeat: false,
  });

  return attachAiError(
    {
      ...base,
      beatIndex: talk.beatIndex,
      beatsCompleted: talk.beatsCompleted,
      pending,
      aiMessages: npcStay.aiMessages,
      speak: npcStay.speak,
      fix,
      rememberWords: out.words || [],
    },
    out
  );
}