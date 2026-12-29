import { buildScriptPacket } from "./scriptContext.js";
import { englishOnlyLine, normalizeModelText, spokenOnlyLine } from "./textNormalize.js";
import { callNpcTutor, fetchAiHealth, formatTutorError, TutorError } from "./tutor.js";
import { translateTextsPreserving } from "./translate.js";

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
  const byeZh = String(scene.byeZh || "").trim();
  return [{ text: bye, zh: byeZh }];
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
  const line = String(b.q || "").trim();
  return {
    done: false,
    beatIndex: nextIndex,
    beatsCompleted: completed,
    phase: "question",
    pending: null,
    aiMessages: [{ text: line, zh: b.zh || "" }],
    speak: [line],
  };
}

/** 给大模型的近期对话（不含 fix/alert） */
export function buildRecentHistory(msgs) {
  return (msgs || [])
    .filter((m) => m.who === "me" || m.who === "ai")
    .slice(-16)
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
    const out = normalizeTutorDecision(raw, payload.userText, scene.name);
    if (!out.npcReply) throw new Error("模型未返回可播报的对话内容");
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

function normalizeTutorDecision(out, userText, npcName) {
  let hasLanguageIssues = Boolean(out.hasLanguageIssues);
  let suggested = englishOnlyLine(out.suggested);
  const npcReply = spokenOnlyLine(out.npcReply, npcName);
  const npcReplyZh = "";
  const notePayload = out.notes && typeof out.notes === "object" && !Array.isArray(out.notes) ? out.notes : null;
  const noteItems = notePayload?.explanations || out.notes;
  const notes = Array.isArray(noteItems)
    ? noteItems.slice(0, 3).map((n) =>
        n && typeof n === "object"
          ? { zh: normalizeModelText(n.zh).trim() }
          : n
      )
    : [];
  const errorCounts = notePayload ? {
    grammarErrorCount: Math.max(0, Math.floor(Number(notePayload.grammarErrorCount) || 0)),
    wordErrorCount: Math.max(0, Math.floor(Number(notePayload.wordErrorCount) || 0)),
  } : null;

  const learnerUnderstands = Boolean(out.learnerUnderstands);
  const hasQuestion = !learnerUnderstands && !hasLanguageIssues && !out.needEnglish;
  if (!hasLanguageIssues && !hasQuestion) {
    suggested = String(userText || "").trim();
  }
  let needEnglish = Boolean(out.needEnglish);
  const advanceBeat = learnerUnderstands && !hasLanguageIssues && !needEnglish;

  return {
    advanceBeat,
    hasQuestion,
    hasLanguageIssues,
    needEnglish,
    suggested,
    npcReply,
    npcReplyZh,
    notes,
    errorCounts,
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
    errorCounts: out.errorCounts,
    words: out.words || [],
    original: userText,
  };
}

function fallbackTutor(payload, scene, beat) {
  const { userText, pendingCorrection } = payload;
  const trait = scene.trait || "warm";

  if (looksLikeQuestion(userText)) {
    const meaning = beat?.zh || "";
    const sample = pendingCorrection?.suggested || beat?.model || beat?.hint || "";
    return {
      advanceBeat: false,
      learnerUnderstands: false,
      hasQuestion: true,
      hasLanguageIssues: false,
      needEnglish: false,
      suggested: sample,
      npcReply: meaning
        ? `This line means: ${meaning}. ${sample ? `You can say: ${sample}. ` : ""}What part is still hard?`
        : sample
          ? `You can say: ${sample}. What part is still hard?`
          : "What part is still hard?",
      npcReplyZh: meaning
        ? `这句的意思是：${meaning}${sample ? ` 可以说：${sample}。` : "。"}哪里还不清楚？`
        : sample
          ? `可以说：${sample}。哪里还不清楚？`
          : "哪里还不清楚？",
      notes: [],
      words: [],
    };
  }

  if (pendingCorrection) {
    const intent = classifyUnderstanding(userText);
    if (intent === "yes") {
      return {
        advanceBeat: true,
        learnerUnderstands: true,
        hasQuestion: false,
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
      hasQuestion: true,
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
      hasQuestion: false,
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
    hasQuestion: false,
    hasLanguageIssues: false,
    needEnglish: false,
    suggested: userText,
    npcReply: pick(PRAISE[trait] || PRAISE.warm, scene.n || 0),
    npcReplyZh: "",
    notes: [],
    words: [],
  };
}

function looksLikeQuestion(text) {
  const t = String(text || "").trim();
  if (!t) return false;
  if (/[?？]/.test(t)) return true;
  return /什么意思|啥意思|不懂|不明白|不清楚|为什么|怎么说|what does|what is|what's|why |i don't understand|don't understand/i.test(
    t
  );
}

function needEnglishReply(scene, beat, correction) {
  const sample = beat?.hint || beat?.model || "";
  const extra = sample ? ` You could say: ${sample}` : "";
  const line =
    correction?.empty
      ? `Say a little in English when you are ready.${extra}`
      : `I want to hear it in English.${extra}`;
  return {
    aiMessages: [{ text: line, zh: "" }],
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

function npcFromTutor(out) {
  const en = String(out.npcReply || "").trim();
  const zh = String(out.npcReplyZh || "").trim();
  const text = en || zh;
  return {
    aiMessages: text ? [{ text: en || zh, zh }] : [],
    speak: en ? [en] : [],
  };
}

async function fillZhTranslations(out, { wantZh, signal }) {
  if (!wantZh || !out) return out;
  const npcEn = String(out.npcReply || "").trim();
  try {
    const [npcZh] = await translateTextsPreserving([npcEn], { signal });
    if (npcEn && npcZh) out.npcReplyZh = npcZh;
  } catch (err) {
    if (LOG_NPC_TUTOR) console.warn("[口语对对练] 翻译失败，侧栏中文可能不准", err?.message || err);
  }
  return out;
}

async function zhForEnglishLine(en, { wantZh, signal }) {
  const text = String(en || "").trim();
  if (!wantZh || !text) return "";
  try {
    const [zh] = await translateTextsPreserving([text], { signal });
    return zh || "";
  } catch {
    return "";
  }
}

/** 为气泡补上侧栏中文（已有 zh 的跳过） */
async function fillMessageTranslations(messages, wantZh, signal) {
  if (!wantZh || !messages?.length) return;
  const toSend = [];
  const indices = [];
  messages.forEach((m, i) => {
    if (String(m.zh || "").trim()) return;
    const text = String(m.text || "").trim();
    if (!text) return;
    indices.push(i);
    toSend.push(text);
  });
  if (!toSend.length) return;
  try {
    const translated = await translateTextsPreserving(toSend, { signal });
    indices.forEach((msgIdx, j) => {
      if (translated[j]) messages[msgIdx].zh = translated[j];
    });
  } catch (err) {
    if (LOG_NPC_TUTOR) console.warn("[口语对对练] 气泡翻译失败", err?.message || err);
  }
}

/**
 * 每轮用户输入一律进大模型（失败则本地降级）。
 * 模型结合 recentHistory 与 userText 生成完整 NPC 回复，推进拍时在同一回复中提出下一问。
 */
export async function handleUserTurn(talk, userText, options = {}) {
  const scene = talk.scene;
  const beat = beatAt(scene, talk.beatIndex);
  const packet = buildScriptPacket(scene, talk.beatIndex);
  let useAi;
  if (options.useAi !== undefined) {
    useAi = Boolean(options.useAi);
    if (!useAi && options.aiUnavailableReason) {
      talk.aiUnavailableReason = options.aiUnavailableReason;
    }
  } else {
    useAi = await resolveUseAi(talk);
  }
  const wantZh = Boolean(options.wantZh);
  const signal = options.signal;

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

  if (out.tutorSource === "local") out.npcReplyZh = "";
  await fillZhTranslations(out, { wantZh, signal });

  if (out.needEnglish && out.correction) {
    const need = needEnglishReply(scene, beat, out.correction);
    const lineEn = need.aiMessages[0]?.text || "";
    const lineZh = await zhForEnglishLine(lineEn, { wantZh, signal });
    if (lineZh) need.aiMessages[0].zh = lineZh;
    return attachAiError({ ...base, ...need }, out);
  }
  if (out.needEnglish) {
    const fromModel = npcFromTutor(out);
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
    const lineZh = await zhForEnglishLine(line, { wantZh, signal });
    return attachAiError(
      {
        ...base,
        pending: talk.pending,
        aiMessages: [{ text: line, zh: lineZh }],
        speak: [line],
      },
      out
    );
  }

  let pending = talk.pending;
  if (out.hasQuestion || out.hasLanguageIssues) {
    pending = {
      suggested: out.suggested,
      notes: out.notes,
      npcReply: out.npcReply,
      npcReplyZh: out.npcReplyZh,
      hasQuestion: Boolean(out.hasQuestion),
    };
  } else if (out.advanceBeat) {
    pending = null;
  }

  const fix = grammarFixPayload(out, userText, beat);
  const npc = npcFromTutor(out);

  if (out.advanceBeat) {
    const adv = advanceAfterBeat(scene, talk.beatIndex, talk.beatsCompleted);
    const useModelEnding = adv.done && out.tutorSource === "model" && npc.aiMessages.length > 0;
    const aiMessages = adv.done
      ? useModelEnding ? [...npc.aiMessages] : [...adv.aiMessages]
      : out.tutorSource === "model" ? [...npc.aiMessages] : [{
          text: [npc.aiMessages[0]?.text, adv.aiMessages[0]?.text].filter(Boolean).join(" "),
          zh: [npc.aiMessages[0]?.zh, adv.aiMessages[0]?.zh].filter(Boolean).join(" "),
        }];
    const speak = aiMessages.map((line) => line.text).filter(Boolean);
    await fillMessageTranslations(aiMessages, wantZh, signal);
    return attachAiError(
      {
        ...base,
        ...adv,
        pending: null,
        aiMessages,
        speak,
        fix,
        correctionDetected: Boolean(out.hasLanguageIssues),
        countBeat: true,
        acceptedForm: String(out.suggested || "").trim(),
        rememberWords: out.words || [],
      },
      out
    );
  }

  const npcStay = npcFromTutor(out);
  await fillMessageTranslations(npcStay.aiMessages, wantZh, signal);

  return attachAiError(
    {
      ...base,
      beatIndex: talk.beatIndex,
      beatsCompleted: talk.beatsCompleted,
      pending,
      aiMessages: npcStay.aiMessages,
      speak: npcStay.speak,
      fix,
      correctionDetected: Boolean(out.hasLanguageIssues),
      rememberWords: out.words || [],
    },
    out
  );
}
