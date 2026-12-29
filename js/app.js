import { reviewState, selectReviewWords, scheduleReview, createReviewSession, advanceReview, checkReviewSpelling, combinedReviewRating } from "./book-review.js";
import { rootEntry, rootWords, relatedRootWords } from "./book-roots.js";
import { findSceneById, vocabLookup } from "./scene-lists.js";
import { defaultLearnerAvatarSVG, portraitSVG } from "./characters.js";
import { planConversationStep, LANGUAGE_COACH_ENABLED } from "./coach.js";
import { handleUserTurn } from "./dialogue.js";
import { sceneIsScripted } from "./scriptContext.js";
import { fetchAiHealth, formatTutorError } from "./tutor.js";
import {
  compilePersonalScenes,
  defaultPersonalRaw,
  normalizePersonalRaw,
  newPersonalId,
  parsePersonalImport,
  personalToStored,
} from "./personal.js";
import {
  loadState,
  saveState,
  addEntries,
  removeWord,
  markDone,
  savePersonalScene,
  removePersonalScene,
  appendPersonalScenes,
} from "./store.js";
import { textForSpeech } from "./textNormalize.js";
import { translateTexts } from "./translate.js";
import {
  pickUnifiedNpcVoice,
  textLooksChinese,
  utteranceLang,
  normalizeVoiceTag,
} from "./voices.js";
import {
  bootstrap,
  createPracticeSession,
  deletePracticeAttempt,
  fetchPracticeAttemptDetail,
  fetchPracticeAttempts,
  fetchSceneDetail,
  fetchSceneList,
  patchPracticeSessionAnalysis,
  patchProfile,
  postPracticeTurn,
  uploadAvatar,
  registerAccount,
  loginAccount,
  logoutAccount,
} from "./api.js";

const app = document.querySelector("#app");
const store = loadState();
const SEND_LOGIN_HINT = "登录后可发送";
const MEMBER_ANALYSIS_HINT = "会员登录可用";
const BOOK_ADD_LOGIN_HINT = "登录后可加入生词本";
const ui = {
  bookStudy: null,
  bookReview: null,
  bookRootStudy: null,
  view: "home",
  drawing: false,
  scene: null,
  query: "",
  listTab: "beginner",
  sceneCategory: "",
  categoryFilterOpen: false,
  personalForm: false,
  returnTo: null,
  talkDetail: false,
  speedMenu: false,
  /** @type {{ userId: string, kind: string, displayName: string, hasCustomAvatar: boolean, avatarUrl: string | null, syncVersion: number } | null} */
  server: null,
  serverBootError: "",
  profileOpen: false,
  profileNameEditing: false,
  profileNameDraft: "",
  profileNameSaving: false,
  authMode: "register",
  authBusy: false,
  officialScenes: null,
  sceneDetailId: null,
  sceneDetailLoad: "idle",
  sceneDetailData: null,
  sceneDetailError: "",
  practiceReports: null,
  practiceReportsLoad: "idle",
  practiceReportsError: "",
  reportMenu: null,
  reportDeleting: false,
  reportQuery: "",
  reportSort: "desc",
  reportId: null,
  reportDetail: null,
  reportDetailLoad: "idle",
  reportDetailError: "",
};

const talk = freshTalk();
let sharedAudioCtx = null;

function freshTalk() {
  return {
    scene: null,
    asked: [],
    answers: 0,
    previousUser: "",
    msgs: [],
    speaking: false,
    speakGen: 0,
    done: false,
    sessionWords: [],
    recog: null,
    trait: "warm",
    answerDraft: "",
    beatIndex: 0,
    phase: "question",
    beatsCompleted: 0,
    pending: null,
    llmBusy: false,
    aiAvailable: false,
    aiUnavailableReason: "",
    ttsVoice: null,
    practiceSessionId: null,
    analysisEnabled: false,
    /** 服务端练习：当前拍 UI 锚点（hint / modelZh / zh），不含完整 turns */
    beatAnchor: null,
    analysisAttemptId: null,
    /** @type {null | 'analyzing' | 'ready'} */
    analysisRecordPhase: null,
  };
}

function userHasSpokenInTalk() {
  return talk.msgs.some((m) => m.who === "me");
}

function showTalkAnalysisToggle() {
  return (
    talk.practiceSessionId &&
    !talk.done &&
    sceneIsScripted(talk.scene) &&
    !isPersonalScene(talk.scene)
  );
}

function talkAnalysisRecordPhase() {
  if (!talk.practiceSessionId || !sceneIsScripted(talk.scene) || isPersonalScene(talk.scene)) {
    return "hidden";
  }
  if (talk.analysisRecordPhase === "ready" && talk.analysisAttemptId) return "ready";
  if (talk.analysisRecordPhase === "analyzing") return "analyzing";
  if (talk.done && talk.analysisEnabled && talk.llmBusy) return "analyzing";
  if (talk.analysisEnabled && !talk.done) return "recording";
  if (talk.done || showTalkAnalysisToggle()) return "setup";
  return "hidden";
}

function talkAnalysisControlHtml() {
  const phase = talkAnalysisRecordPhase();
  if (phase === "hidden") return "";

  if (userLoggedIn() && phase === "ready" && talk.analysisAttemptId) {
    return `<button type="button" class="ghost tiny analysis-status-btn" data-act="report-view" data-id="${esc(talk.analysisAttemptId)}">查看分析报告</button>`;
  }
  if (userLoggedIn() && phase === "analyzing") {
    return `<span class="analysis-status analysis-status--busy" aria-live="polite" aria-busy="true">练习情况分析中</span>`;
  }
  if (userLoggedIn() && phase === "recording") {
    return `<span class="analysis-status analysis-status--recording">开始记录</span>`;
  }
  if (!userLoggedIn() && phase === "setup") {
    const label = "开启本局练习分析";
    return `<button type="button" class="analysis-switch analysis-switch--inline analysis-switch--locked talk-top-analysis" title="${escAttr(MEMBER_ANALYSIS_HINT)}" data-act="analysis-member-hint" ${talk.done ? "disabled" : ""}>
    <span class="analysis-switch-title">${esc(label)}</span>
    <span class="analysis-switch-control">
      <span class="analysis-switch-input analysis-switch-input--fake" aria-hidden="true"></span>
      <span class="analysis-switch-track" aria-hidden="true"></span>
    </span>
  </button>`;
  }
  const label = "开启本局练习分析";
  const title = talk.done ? "本局对话已结束，无法再开启练习分析" : "开启后从当前轮次开始记录；仅本局";
  return `<label class="analysis-switch analysis-switch--inline talk-top-analysis${talk.done ? " analysis-switch--disabled" : ""}" title="${escAttr(title)}">
    <span class="analysis-switch-title">${esc(label)}</span>
    <span class="analysis-switch-control">
      <input type="checkbox" class="analysis-switch-input" data-act="analysis-toggle" role="switch" aria-label="${escAttr(label)}" ${talk.analysisEnabled ? "checked" : ""} ${talk.done ? "disabled" : ""} />
      <span class="analysis-switch-track" aria-hidden="true"></span>
    </span>
  </label>`;
}

function goToReportDetail(attemptId) {
  if (!attemptId) return;
  ui.view = "reports";
  closePracticeReportDetail();
  render();
  void openPracticeReport(attemptId);
}

function escAttr(value) {
  return esc(value).replaceAll('"', "&quot;");
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function vocabHit(word, scene) {
  const key = String(word || "").toLowerCase();
  return scene?.vocab?.find((item) => item.w.toLowerCase() === key) || null;
}

function personalScenes() {
  return compilePersonalScenes(store.personalScenes);
}

function listLookupCtx() {
  return { personalScenes: personalScenes(), officialScenes: officialCatalog() };
}

function isPersonalScene(scene) {
  return Boolean(scene?.id && personalScenes().some((p) => p.id === scene.id));
}

function resolveScene(id) {
  const official = officialSceneById(id);
  if (official) return official;
  return findSceneById(id, listLookupCtx());
}

function officialCatalog() {
  return ui.officialScenes?.length ? ui.officialScenes : [];
}

const SCENE_TABS = [
  { id: "beginner", label: "初级", levels: ["A1", "A2", "初级"] },
  { id: "intermediate", label: "中级", levels: ["B1", "B2", "中级"] },
  { id: "advanced", label: "高级", levels: ["C1", "C2", "高级"] },
  { id: "toefl", label: "托福", levels: ["TOEFL", "托福"] },
  { id: "ielts", label: "雅思", levels: ["IELTS", "雅思"] },
];

function sceneTabForLevel(scene) {
  const level = String(scene.level || "A1").trim().toUpperCase();
  return SCENE_TABS.find((tab) => tab.levels.includes(level));
}

function sceneDifficultyLabel(scene) {
  return sceneTabForLevel(scene)?.label || "未分类";
}

function officialScenesForList() {
  const tab = SCENE_TABS.find((item) => item.id === ui.listTab) || SCENE_TABS[0];
  return officialCatalog().filter((scene) => sceneTabForLevel(scene)?.id === tab.id);
}

function officialSceneById(id) {
  const api = ui.officialScenes?.find((s) => s.id === id);
  if (!api) return null;
  return {
    ...api,
    scripted: Boolean(api.scripted ?? true),
    arc: "script",
    vocab: api.vocab || [],
    turns: [],
  };
}

function sceneFromApiMeta(meta, beatCount) {
  const vocab = (meta.vocab || []).map((item) =>
    Array.isArray(item)
      ? { w: item[0], zh: item[1], ipa: item[2] || "" }
      : { w: item.w, zh: item.zh, ipa: item.ipa || "" }
  );
  return {
    id: meta.id,
    title: meta.title,
    titleZh: meta.titleZh,
    cat: meta.cat,
    level: meta.level,
    look: meta.look,
    voice: meta.voice,
    trait: meta.trait,
    traitZh: meta.traitZh,
    place: meta.place,
    placeZh: meta.placeZh,
    name: meta.name,
    role: meta.role,
    roleZh: meta.roleZh,
    goalZh: meta.goalZh,
    bio: meta.bio,
    aside: meta.aside,
    opening: meta.opening,
    openingZh: meta.openingZh,
    vocab,
    scripted: true,
    arc: "script",
    beatCount: beatCount ?? meta.beatCount,
    turns: [],
  };
}

function meaning(word, scene) {
  return vocabHit(word, scene)?.zh || vocabLookup(word, scene?.id, listLookupCtx())?.zh || "";
}

function wordIpa(word, scene) {
  return vocabHit(word, scene)?.ipa || vocabLookup(word, scene?.id, listLookupCtx())?.ipa || "";
}

function enrichBookEntry(entry) {
  if ((entry.kind || "word") !== "word") return entry;
  const hit = vocabLookup(entry.text, entry.sceneId, listLookupCtx());
  return {
    ...entry,
    zh: entry.zh || hit?.zh || "",
    ipa: entry.ipa || hit?.ipa || "",
  };
}

function bookEntryMeta(item) {
  const hit = vocabLookup(item.text, item.sceneId, listLookupCtx());
  const ipa = item.ipa || hit?.ipa || "";
  const manual =
    item.note === "本场景的词" || item.note === "你在句子里点过，标成不熟";
  const zh = hit?.zh || (manual || item.note === "词根词缀学习" ? item.zh || "" : "") || rootEntry(item.text)?.zh || "";
  return { ipa, zh };
}

function wordHtml(text, scene) {
  return String(text || "")
    .split(/([A-Za-z][A-Za-z'-]*)/g)
    .map((part) => {
      if (!/^[A-Za-z]/.test(part)) return esc(part);
      const hit = vocabHit(part, scene);
      const zh = hit?.zh || "";
      const ipa = hit?.ipa || "";
      const popIpa = ipa ? `<span class="w-pop-ipa">${esc(ipa)}</span>` : "";
      const popZh = zh ? `<span class="w-pop-zh">${esc(zh)}</span>` : `<span class="w-pop-zh w-pop-muted">暂无释义</span>`;
      return `<button type="button" class="w" data-act="save-word" data-word="${esc(part)}">${esc(part)}<span class="w-pop" role="tooltip">${popIpa}${popZh}</span></button>`;
    })
    .join("");
}

const phoneticCache = new Map();

async function lookupPhonetic(word) {
  const key = String(word || "").toLowerCase();
  if (phoneticCache.has(key)) return phoneticCache.get(key);
  phoneticCache.set(key, "");
  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`
    );
    if (!res.ok) return "";
    const data = await res.json();
    const ph =
      data[0]?.phonetics?.find((item) => item.text)?.text || data[0]?.phonetic || "";
    phoneticCache.set(key, ph);
    return ph;
  } catch {
    return "";
  }
}

function ensurePopPhonetic(btn) {
  if (!btn || btn.querySelector(".w-pop-ipa") || btn.dataset.phoneticPending === "1") return;
  const word = btn.dataset.word;
  if (!word) return;
  const key = word.toLowerCase();
  if (phoneticCache.has(key)) {
    const ph = phoneticCache.get(key);
    if (ph) prependPopIpa(btn, ph);
    return;
  }
  btn.dataset.phoneticPending = "1";
  lookupPhonetic(word).then((ph) => {
    delete btn.dataset.phoneticPending;
    if (ph && btn.isConnected) prependPopIpa(btn, ph);
  });
}

function prependPopIpa(btn, ph) {
  if (btn.querySelector(".w-pop-ipa")) return;
  const pop = btn.querySelector(".w-pop");
  if (!pop) return;
  const span = document.createElement("span");
  span.className = "w-pop-ipa";
  span.textContent = ph;
  pop.prepend(span);
  if (btn === activeWordBtn) showFloatWordTip(btn);
}

let activeWordBtn = null;

function floatWordTipEl() {
  let el = document.getElementById("word-float-tip");
  if (!el) {
    el = document.createElement("div");
    el.id = "word-float-tip";
    el.className = "w-pop w-pop-float";
    el.hidden = true;
    document.body.appendChild(el);
  }
  return el;
}

function hideFloatWordTip() {
  activeWordBtn = null;
  const el = document.getElementById("word-float-tip");
  if (el) el.hidden = true;
}

function showFloatWordTip(btn) {
  const pop = btn.querySelector(".w-pop");
  if (!pop) return;
  const el = floatWordTipEl();
  el.innerHTML = pop.innerHTML;
  el.hidden = false;
  const gap = 8;
  const r = btn.getBoundingClientRect();
  el.style.left = `${r.left + r.width / 2}px`;
  el.style.top = `${r.top - gap}px`;
  el.style.transform = "translate(-50%, -100%)";
  const tip = el.getBoundingClientRect();
  if (tip.top < 8) {
    el.style.top = `${r.bottom + gap}px`;
    el.style.transform = "translate(-50%, 0)";
  }
}

function onWordPointerEnter(btn) {
  activeWordBtn = btn;
  ensurePopPhonetic(btn);
  showFloatWordTip(btn);
}

function onWordPointerLeave(btn) {
  if (activeWordBtn !== btn) return;
  hideFloatWordTip();
}

let toastTimer = 0;
function showToast(text) {
  let el = document.querySelector("#app-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "app-toast";
    el.className = "app-toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("show"), 2400);
}

function tubeArtSVG() {
  const ink = "#5f4636";
  const markInk = "#a89582";
  const stick = (x, rot, h) => {
    const w = 16;
    const roof = 13;
    const body = h - roof;
    const tx = x;
    const mid = x + w / 2;
    const base = 120;
    const top = base - h;
    const markY = base - body + 9;
    return `<g class="stick" transform="rotate(${rot} ${mid} ${base})" style="--r:${rot}deg">
      <path d="M ${tx} ${base - body} L ${mid} ${top} L ${tx + w} ${base - body}
        L ${tx + w} ${base} L ${tx} ${base} Z" fill="#ecd7ad" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="${mid}" cy="${markY}" r="4.8" fill="#ecd7ad" stroke="${markInk}" stroke-width="0.9"/>
      <text x="${mid}" y="${markY + 0.3}" text-anchor="middle" dominant-baseline="central" font-size="6.5" font-weight="600" fill="${markInk}" font-family="var(--serif)">签</text>
    </g>`;
  };
  const planks = Array.from({ length: 6 }, (_, i) => {
    const t = i / 5;
    const x1 = 52 + t * 58;
    const x2 = 48 + t * 52;
    return `<line x1="${x1}" y1="128" x2="${x2}" y2="242" stroke="${ink}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`;
  }).join("");
  return `<svg class="tube-art" viewBox="0 -8 220 288" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <ellipse class="tube-ground" cx="110" cy="272" rx="74" ry="8" fill="rgba(95,70,54,0.2)"/>
    <g class="tube-sticks">
      ${stick(44, -18, 84)}
      ${stick(62, -12, 90)}
      ${stick(80, -6, 94)}
      ${stick(98, 0, 98)}
      ${stick(116, 6, 94)}
      ${stick(134, 12, 90)}
      ${stick(152, 18, 84)}
    </g>
    <path d="M 34 106 Q 110 88 186 106 L 182 126 Q 110 118 38 126 Z" fill="#c8614a" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M 38 126 L 48 244 Q 110 256 172 244 L 182 126 Q 110 118 38 126 Z" fill="#b0a193" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
    ${planks}
    <path d="M 48 238 Q 110 248 172 238" fill="none" stroke="#8f7f72" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    <ellipse cx="110" cy="122" rx="58" ry="7" fill="#7d6d60" opacity="0.35"/>
    <g transform="translate(110 178)">
      <rect x="-20" y="-20" width="40" height="40" rx="2" fill="#c4452d" stroke="${ink}" stroke-width="2.5" transform="rotate(45)"/>
      <text text-anchor="middle" dominant-baseline="central" y="1" font-size="20" font-weight="700" fill="#3d2918" font-family="var(--serif)">练</text>
    </g>
  </svg>`;
}

function micIconSVG() {
  return `<svg class="mic-icon" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/>
    <path d="M6 11a6 6 0 0012 0M12 17v3M9 20h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

function earIconSVG() {
  return `<svg class="ear-icon" viewBox="0 0 1024 1024" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M801.95 307.37c-21.31-100.3-95.85-164.12-136.55-186.02-0.89-0.48-1.83-0.91-2.78-1.27-138.44-52.47-246.8-50-322.01 7.35-126.55 96.45-107.93 310.32-107.07 319.37 1.21 12.79 12.71 22.24 25.29 20.94 12.77-1.21 22.15-12.53 20.94-25.29-0.18-1.97-17.28-197.09 88.99-278.1 61.39-46.8 154.2-47.27 275.92-1.42 31.77 17.64 94.27 71.38 111.86 154.08 17.02 80.1-11.29 168.52-84.17 262.83-0.54 0.7-1.04 1.42-1.5 2.18-14.77 24.41-25.18 59.01-37.23 99.07-32.86 109.32-64.38 192.4-144.15 190.57-39.03-1.09-67.19-11.81-83.68-31.84-23.81-28.9-17.32-69.82-17.28-70.12 2.25-12.62-6.17-24.67-18.8-26.91-12.52-2.25-24.67 6.18-26.91 18.8-0.45 2.49-10.43 61.66 26.76 107.28 25.4 31.17 65.3 47.71 118.62 49.19 1.56 0.05 3.07 0.08 4.6 0.08 118.06-0.02 156.89-129.09 185.33-223.68 10.49-34.86 20.39-67.83 31.85-87.36 80.95-105.17 111.89-206.02 91.97-299.73z" fill="currentColor"/>
    <path d="M686.49 439.2c12.55 2.4 24.73-5.96 27.07-18.58 0.94-5.06 22.27-124.88-48.51-200.53-44.06-47.12-112.45-65.64-203.15-54.92-1.45 0.17-2.89 0.47-4.28 0.91-28.22 8.9-77.09 48.45-97.39 108.46-13.06 38.62-18.31 99.36 30.87 169.3 2.77 3.93 6.67 6.91 11.19 8.51 29.07 10.43 46.06-18.12 59.68-41.06 22.6-38.02 32.39-45.94 48.04-38.58 34.86 16.57 64.23 51.74 65.47 78.42 0.36 7.8-1.09 19.32-17.72 29.2-70.31 41.78-97.85 111.67-100.18 163.12-0.92 20.15-8.5 31.73-14.69 35.52-1.44 0.88-2.52 1.18-3.33 1.24-8-11.9-20.1-58.55-26.68-103.65-1.84-12.7-13.71-21.51-26.32-19.64-12.7 1.84-21.48 13.63-19.64 26.32 11.93 82.01 29.34 128.76 51.73 138.93a49.55 49.55 0 0 0 20.62 4.49c9.51 0 19.08-2.72 27.86-8.09 21.57-13.21 35.34-40.51 36.82-73.03 1.71-37.56 23.02-92.91 77.52-125.28 27.42-16.3 41.77-41.62 40.39-71.29-2.06-44.15-40.72-93.87-91.94-118.21-57.93-27.47-90.4 27.38-107.89 56.81-1.65 2.8-3.61 6.11-5.59 9.31-19.92-36.49-24.04-72.54-12.23-107.46 14.97-44.25 50.94-72.51 65.65-78.44 73.86-8.18 128.05 5.44 161.13 40.66 54.55 58.11 37.23 158.72 36.91 160.51-2.33 12.6 6 24.71 18.59 27.05z" fill="currentColor"/>
  </svg>`;
}

function trashIconSVG() {
  return `<svg class="trash-icon" viewBox="0 0 1024 1024" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M256 298.666667h512v554.666666H256V298.666667z m85.333333 85.333333v384h341.333334V384H341.333333z m42.666667 85.333333h85.333333v213.333334H384v-213.333334z m170.666667 0h85.333333v213.333334h-85.333333v-213.333334zM213.333333 298.666667h597.333334v85.333333H213.333333V298.666667z m170.666667-128h256v85.333333H384V170.666667z" fill="currentColor"/>
  </svg>`;
}

function drawnStickHtml(scene) {
  return `<div class="drawn" data-stick aria-label="${esc(scene.cat)}签 ${esc(scene.titleZh)}">
    <span class="drawn-cat">${esc(scene.cat)}签</span>
    <span class="drawn-title">${esc(scene.titleZh)}</span>
  </div>`;
}

function captureAnswerDraft() {
  const input = app.querySelector("input[name=answer]");
  if (input) talk.answerDraft = input.value;
}

function render() {
  closeReportMenu();
  hideFloatWordTip();
  if (ui.view === "talk") captureAnswerDraft();
  let main = "";
  if (ui.view === "home") main = homeHtml();
  else if (ui.view === "list") main = listHtml();
  else if (ui.view === "book") main = bookHtml();
  else if (ui.view === "reports") main = reportsHtml();
  else main = talkHtml();
  app.innerHTML = main + profileOverlayHtml();
  if (ui.view === "book") {
    requestAnimationFrame(() => {
      hydrateBookPhonetics();
      app.querySelector("[data-book-answer]:not([readonly])")?.focus({ preventScroll: true });
      autoSpeakBookWord();
    });
  }
  if (ui.view === "talk" && ui.talkDetail) {
    requestAnimationFrame(() => {
      const thread = app.querySelector("#thread");
      if (thread) thread.scrollTop = thread.scrollHeight;
    });
  }
}

function hydrateBookPhonetics() {
  app.querySelectorAll("[data-book-ipa]").forEach((el) => {
    if (el.textContent.trim()) return;
    const word = el.dataset.word || "";
    if (!word || /\s/.test(word)) return;
    lookupPhonetic(word).then((ph) => {
      if (ph && el.isConnected) el.textContent = ph;
    });
  });
}

function userAvatarHtml(server, { title = "" } = {}) {
  if (!server) return "";
  const inner = server.avatarUrl
    ? `<img class="user-avatar-img" src="${escAttr(server.avatarUrl)}" alt="" width="80" height="80" />`
    : defaultLearnerAvatarSVG();
  const t = title ? ` title="${escAttr(title)}"` : "";
  return `<span class="user-chip-avatar"${t} aria-hidden="true">${inner}</span>`;
}

function userLoggedIn() {
  return Boolean(ui.server?.loggedIn);
}

function requireLoginToSend({ toast = true } = {}) {
  if (userLoggedIn()) return true;
  if (toast) showToast(SEND_LOGIN_HINT);
  return false;
}

function requireLoginToAddWord({ toast = true } = {}) {
  if (userLoggedIn()) return true;
  if (toast) showToast(BOOK_ADD_LOGIN_HINT);
  return false;
}

function applyServerProfile(data) {
  if (!data?.userId) return;
  ui.server = {
    userId: data.userId,
    kind: data.kind,
    username: data.username || "",
    loggedIn: Boolean(data.loggedIn),
    displayName: data.kind === "guest" ? "游客" : data.displayName || "游客",
    hasCustomAvatar: Boolean(data.hasCustomAvatar),
    avatarUrl: data.avatarUrl || null,
    syncVersion: data.syncVersion ?? 1,
  };
}

function profileOverlayHtml() {
  if (!ui.profileOpen || !ui.server) return "";
  const s = ui.server;
  const guest = s.kind === "guest";
  const authFields = guest ? `<label class="profile-label" for="auth-password">密码</label>
      <input class="profile-input" id="auth-password" name="password" type="password" autocomplete="${ui.authMode === "login" ? "current-password" : "new-password"}" minlength="8" maxlength="128" placeholder="至少 8 位" />` : "";
  return `<div id="profile-overlay" class="profile-overlay" role="dialog" aria-modal="true" aria-labelledby="profile-title">
    <button type="button" class="profile-backdrop" data-act="profile-close" aria-label="关闭"></button>
    <div class="profile-card">
      <button type="button" class="profile-close" data-act="profile-close" aria-label="关闭个人资料">×</button>
      <h2 id="profile-title" class="profile-title">${guest ? (ui.authMode === "login" ? "登录账号" : "创建账号") : "我的资料"}</h2>
      <button type="button" class="profile-avatar-btn" data-act="profile-pick-avatar" aria-label="上传头像">
        ${userAvatarHtml(s, { title: "点击更换头像" })}
        <span class="profile-avatar-hint">点击头像可更换</span>
      </button>
      <input type="file" id="profile-avatar-input" accept="image/jpeg,image/png,image/webp" hidden />
      <label class="profile-label" for="profile-display-name">账号名</label>
      <div class="profile-name-row">
        <input class="profile-input" id="profile-display-name" name="username" autocomplete="username" maxlength="48" placeholder="3–24 个中英文、数字或下划线" value="${escAttr(guest ? "" : ui.profileNameEditing ? ui.profileNameDraft : (s.username || s.displayName))}" ${!guest && (!ui.profileNameEditing || ui.profileNameSaving) ? "readonly" : ""} ${!guest && ui.profileNameEditing ? 'aria-describedby="profile-name-hint"' : ""} />
        ${guest ? "" : `<button type="button" class="profile-name-edit" data-act="profile-name-edit" ${ui.profileNameEditing || ui.profileNameSaving ? "disabled" : ""}>修改</button>`}
      </div>
      ${!guest && ui.profileNameEditing ? `<p id="profile-name-hint" class="profile-note quiet" aria-live="polite">${ui.profileNameSaving ? "正在保存…" : "修改后按回车保存"}</p>` : ""}
      ${authFields}
      ${guest ? `<p class="profile-note quiet">账号名会同时作为昵称显示。注册后，当前游客的服务端练习数据会保留到新账号。</p>` : ""}
      <div class="profile-actions">
        ${guest ? `<button type="button" class="ghost" data-act="auth-mode">${ui.authMode === "login" ? "创建新账号" : "已有账号？登录"}</button>
        <button type="button" class="solid" data-act="auth-submit" ${ui.authBusy ? "disabled" : ""}>${ui.authMode === "login" ? "登录" : "注册"}</button>` : `<button type="button" class="ghost" data-act="auth-logout">退出登录</button>`}
      </div>
    </div>
  </div>`;
}

function userNavHtml({ compact = false } = {}) {
  const s = ui.server;
  if (s) {
    return `<button type="button" class="user-chip user-chip--avatar-only${compact ? " user-chip--compact" : ""} user-chip--btn" data-act="profile-open" title="编辑资料" aria-label="编辑个人资料">
      ${userAvatarHtml(s)}
    </button>`;
  }
  if (ui.serverBootError) {
    return `<div class="user-chip user-chip--warn" title="${esc(ui.serverBootError)}"><span class="user-chip-text"><b>未连线</b><span>请 npm start</span></span></div>`;
  }
  return `<div class="user-chip user-chip--pending" aria-busy="true"><span class="user-chip-text"><b>…</b><span>登录中</span></span></div>`;
}

const PRIMARY_TABS = [
  { id: "home", label: "首页" },
  { id: "list", label: "场景" },
  { id: "book", label: "生词本" },
  { id: "reports", label: "报告" },
];

function primaryTabsHtml(active) {
  return `<nav class="main-tabs" aria-label="主导航">${PRIMARY_TABS.map((tab, i) => `${i ? '<span class="main-tabs-separator" aria-hidden="true">｜</span>' : ""}<button type="button" class="main-tab ${active === tab.id ? "main-tab--active" : ""}" data-act="${tab.id}" ${active === tab.id ? 'aria-current="page"' : ""}>${tab.label}</button>`).join("")}</nav>`;
}

function pageHeader(title, subtitle, active) {
  return `<header class="topbar">
    <div class="brand"><b>${title}</b><span>${subtitle}</span></div>
    ${primaryTabsHtml(active)}
    <nav class="nav">${userNavHtml()}</nav>
  </header>`;
}

function homeHtml() {
  const scene = ui.scene;
  return `<div class="home">
    ${pageHeader("听你说", "摇一支，开口说，练起来", "home")}
    <div class="stage">
      <div class="table"></div>
      <div class="tube-block">
        <button class="tube ${ui.drawing ? "shaking" : ""}" data-act="draw" aria-label="摇一摇签筒">
          <span class="tube-pivot">${tubeArtSVG()}</span>
        </button>
        <p class="tap-hint">小主请抽签，点击摇一摇～</p>
      </div>
      ${scene && !ui.drawing ? `<div class="draw-stack">${drawnStickHtml(scene)}<section class="panel home-panel">
        <button type="button" class="home-panel-close" data-act="dismiss-draw" aria-label="关闭">×</button>
        ${resultHtml(scene)}
      </section></div>` : ""}
    </div>
  </div>`;
}

function resultHtml(scene) {
  return `<div class="kicker"><span class="pill">${esc(scene.cat)}签</span><span class="result-level">难度：${esc(sceneDifficultyLabel(scene))}</span></div>
    <div class="result">
      <div>${portraitSVG(scene, false)}</div>
      <div class="result-body">
        <h2>${esc(scene.titleZh)}</h2>
        <dl class="result-meta">
          <div><dt>出场人物</dt><dd>${esc(scene.name)}（${esc(scene.roleZh)}）</dd></div>
          <div><dt>场景</dt><dd>${esc(scene.placeZh)}</dd></div>
          <div><dt>对话梗概</dt><dd>${esc(scene.goalZh)}</dd></div>
        </dl>
        <div class="actions">
          <button class="solid" data-act="start">开始对话</button>
          <button class="ghost" data-act="draw">再摇一支</button>
        </div>
      </div>
    </div>`;
}

function sceneVocabChipsHtml(scene) {
  return (scene.vocab || [])
    .map((item) => `<span class="chip">${esc(item.w)} ${esc(item.zh)}</span>`)
    .join("");
}

function sceneDialogueLinesHtml(lines) {
  if (!lines?.length) return `<p class="quiet">—</p>`;
  const body = lines
    .map((line) => {
      const who = line.role === "learner" ? "You" : esc(line.speaker || "Speaker");
      const cls = line.role === "learner" ? "script-line script-you" : "script-line";
      return `<p class="${cls}"><b>${who}:</b> ${esc(line.text)}</p>`;
    })
    .join("");
  return `<div class="scene-script-en">${body}</div>`;
}

function sceneDialogueFromScene(scene) {
  const npc = scene.name || "Speaker";
  const turns = scene.turns || [];
  if (turns.length) {
    const lines = turns.flatMap((turn) => [
      { speaker: npc, role: "npc", text: turn.q },
      { speaker: "You", role: "learner", text: turn.model },
    ]);
    return sceneDialogueLinesHtml(lines);
  }
  const lines = [
    scene.opening && { speaker: npc, role: "npc", text: scene.opening },
    scene.model0 && { speaker: "You", role: "learner", text: scene.model0 },
  ].filter(Boolean);
  return sceneDialogueLinesHtml(lines);
}

function sceneDetailPanelHtmlFromApi(data) {
  const vocabScene = { vocab: data.vocab || [] };
  const dialogueBlock =
    data.canViewDialogue && data.dialogue?.length
      ? sceneDialogueLinesHtml(data.dialogue)
      : `<p class="scene-detail-locked">${esc(data.dialogueLockMessage || "对话详情暂不可查看。")}</p>`;
  return `<div class="scene-detail-stack" data-scene-detail>
    <button type="button" class="scene-detail-backdrop" data-act="scene-detail-close" aria-label="关闭"></button>
    <section class="panel scene-detail-panel">
      <button type="button" class="home-panel-close" data-act="scene-detail-close" aria-label="关闭">×</button>
      <div class="result-body scene-detail-body">
        <h2>${esc(data.titleZh)}</h2>
        <dl class="result-meta">
          <div><dt>出场人物</dt><dd>${esc(data.name)}（${esc(data.roleZh)}）</dd></div>
          <div><dt>场景</dt><dd>${esc(data.placeZh)}</dd></div>
          <div><dt>对话梗概</dt><dd>${esc(data.goalZh)}</dd></div>
        </dl>
        ${data.vocab?.length ? `<p class="scene-detail-label">场景词汇</p><div class="chips">${sceneVocabChipsHtml(vocabScene)}</div>` : ""}
        <p class="scene-detail-label">对话详情</p>
        ${dialogueBlock}
      </div>
      <div class="scene-detail-foot">
        <button type="button" class="solid" data-act="pick" data-id="${esc(data.id)}">开始练习</button>
      </div>
    </section>
  </div>`;
}

function sceneDetailPanelHtmlPersonalSimple(scene) {
  const npc = scene.name || "Speaker";
  const turns = scene.turns || [];
  let dialogue;
  if (turns.length) {
    dialogue = turns.flatMap((turn) => [
      { speaker: npc, role: "npc", text: turn.q },
      { speaker: "You", role: "learner", text: turn.model },
    ]);
  } else {
    dialogue = [
      scene.opening && { speaker: npc, role: "npc", text: scene.opening },
      scene.model0 && { speaker: "You", role: "learner", text: scene.model0 },
    ].filter(Boolean);
  }
  return sceneDetailPanelHtmlFromApi({
    id: scene.id,
    titleZh: scene.titleZh,
    name: scene.name,
    roleZh: scene.roleZh,
    placeZh: scene.placeZh,
    goalZh: scene.goalZh,
    vocab: scene.vocab,
    canViewDialogue: true,
    dialogue,
  });
}

function sceneDetailOverlayHtml() {
  if (!ui.sceneDetailId) return "";
  const personal = personalScenes().find((s) => s.id === ui.sceneDetailId);
  if (personal) return sceneDetailPanelHtmlPersonalSimple(personal);
  if (ui.sceneDetailLoad === "loading") {
    return `<div class="scene-detail-stack" data-scene-detail>
      <button type="button" class="scene-detail-backdrop" data-act="scene-detail-close" aria-label="关闭"></button>
      <section class="panel scene-detail-panel scene-detail-panel--loading"><p class="quiet">加载场景详情…</p></section>
    </div>`;
  }
  if (ui.sceneDetailLoad === "error") {
    return `<div class="scene-detail-stack" data-scene-detail>
      <button type="button" class="scene-detail-backdrop" data-act="scene-detail-close" aria-label="关闭"></button>
      <section class="panel scene-detail-panel"><p class="scene-detail-locked">${esc(ui.sceneDetailError)}</p>
      <button type="button" class="ghost" data-act="scene-detail-close">关闭</button></section>
    </div>`;
  }
  if (ui.sceneDetailLoad === "ready" && ui.sceneDetailData) {
    return sceneDetailPanelHtmlFromApi(ui.sceneDetailData);
  }
  return "";
}

function sceneCardHtml(scene, { personal = false } = {}) {
  const mark = store.done.includes(scene.id) ? `<span class="done-mark">练过</span>` : "";
  const isOfficial = !personal && scene.source !== "personal";
  const del = personal
    ? `<button type="button" class="scene-card-del" data-act="personal-delete" data-id="${esc(scene.id)}" aria-label="删除">×</button>`
    : "";
  if (isOfficial) {
    return `<div class="scene-card-wrap">
      <div class="scene-card scene-card-official">
        <div class="scene-card-head">
          <button type="button" class="scene-card-tap" data-act="scene-detail" data-id="${esc(scene.id)}">
            <b>${esc(scene.titleZh)}</b>
          </button>
          <button type="button" class="scene-card-practice tiny solid" data-act="pick" data-id="${esc(scene.id)}">练习</button>
        </div>
        <button type="button" class="scene-card-tap scene-card-rest" data-act="scene-detail" data-id="${esc(scene.id)}">
          <em>${esc(scene.title)}</em>
          <div class="quiet">${esc(scene.name)} · ${esc(scene.roleZh)} ${mark}</div>
        </button>
      </div>
    </div>`;
  }
  return `<div class="scene-card-wrap">
    <button type="button" class="scene-card" data-act="pick" data-id="${esc(scene.id)}">
      <b>${esc(scene.titleZh)}</b>
      <em>${esc(scene.title)}</em>
      <div class="quiet">${esc(scene.name)} · ${esc(scene.roleZh)} ${mark}</div>
    </button>
    ${del}
  </div>`;
}

function sceneListBlocks(scenes, q) {
  const groups = new Map();
  for (const scene of scenes) {
    const blob = `${scene.title} ${scene.titleZh} ${scene.name} ${scene.placeZh} ${scene.goalZh}`.toLowerCase();
    if (q && !blob.includes(q)) continue;
    const cat = scene.cat || "其他";
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(scene);
  }
  return [...groups.entries()]
    .map(([cat, items]) => {
      const cards = items.map((scene) => sceneCardHtml(scene, { personal: scene.source === "personal" })).join("");
      return `<section class="group"><h3>${esc(cat)}</h3><div class="cards">${cards}</div></section>`;
    })
    .join("");
}

function personalFormHtml() {
  return `<form class="personal-form panel" data-act="personal-save">
    <h3>创建个人场景</h3>
    <p class="quiet">填好开场和示范句就能开练；其余会用默认值补齐。</p>
    <label>中文标题<input name="titleZh" required placeholder="例如：在咖啡店点单" /></label>
    <label>英文标题<input name="title" placeholder="Order at the cafe" /></label>
    <label>对话梗概<input name="goalZh" placeholder="你想练成的目标（中文）" /></label>
    <label>出场人物<input name="name" placeholder="Mia" value="Sam" /></label>
    <label>人物身份<input name="roleZh" placeholder="咖啡师" value="对话对象" /></label>
    <label>场景地点<input name="placeZh" placeholder="街角咖啡馆" /></label>
    <label>对方开场（英文）<textarea name="opening" rows="2" required placeholder="Morning. What can I get you?"></textarea></label>
    <label>对方开场（中文）<textarea name="openingZh" rows="2" placeholder="早。今天想喝点什么？"></textarea></label>
    <label>示范回答（英文）<textarea name="model0" rows="2" required placeholder="Can I get an oat latte, please?"></textarea></label>
    <div class="actions">
      <button class="solid" type="submit">保存并开始用</button>
      <button class="ghost" type="button" data-act="personal-cancel">取消</button>
    </div>
  </form>`;
}

function listPersonalBody(q) {
  const mine = personalScenes();
  if (ui.personalForm) return personalFormHtml();
  const toolbar = `<div class="list-personal-toolbar">
      <button type="button" class="solid tiny" data-act="personal-create">创建场景</button>
      <button type="button" class="ghost tiny" data-act="personal-import">导入 JSON</button>
      <input type="file" id="personal-import-input" accept="application/json,.json" hidden />
    </div>`;
  const blocks = sceneListBlocks(mine, q);
  const empty = `<p class="empty">还没有个人场景。可以创建，或导入与官方格式相近的 JSON（需含 titleZh、opening、model0）。</p>`;
  return `${toolbar}${blocks || empty}`;
}

function listHtml() {
  const q = ui.query.trim().toLowerCase();
  const tabScenes = officialScenesForList();
  const categories = [...new Set(tabScenes.map((scene) => scene.cat || "其他"))];
  const selectedCategory = categories.includes(ui.sceneCategory) ? ui.sceneCategory : "";
  const blocks = sceneListBlocks(tabScenes.filter((scene) => !selectedCategory || (scene.cat || "其他") === selectedCategory), q);
  let body;
  if (!ui.server) {
    body = `<p class="empty">请用 npm start 打开站点以加载官方场景。</p>`;
  } else if (ui.officialScenes === null) {
    body = `<p class="quiet">加载官方场景…</p>`;
  } else {
    body = blocks || `<p class="empty">${q || selectedCategory ? "没有找到匹配的场景。" : "这个分类暂时没有场景。"}</p>`;
  }
  return `<div class="home">
    ${pageHeader("全部场景", "点卡片看设定，点「练习」开练", "list")}
    <div class="list-wrap">
      <div class="list-tabs" role="tablist">
        ${SCENE_TABS.map((tab) => `<button type="button" class="tiny toggle" role="tab" aria-selected="${ui.listTab === tab.id}" aria-pressed="${ui.listTab === tab.id}" data-act="list-tab" data-tab="${tab.id}">${tab.label}</button>`).join("")}
      </div>
      <div class="list-tools">
        <input class="search" data-search aria-label="搜索场景" placeholder="搜场景、人物、地点" value="${esc(ui.query)}" />
        <div class="category-filter">
          <button type="button" class="category-filter-trigger" data-act="category-filter-toggle" aria-label="选择场景分类${selectedCategory ? `，当前：${escAttr(selectedCategory)}` : ""}" title="选择场景分类" aria-expanded="${ui.categoryFilterOpen}" aria-haspopup="true">▾</button>
          ${ui.categoryFilterOpen ? `<div class="category-filter-menu" aria-label="场景分类">
            <button type="button" data-act="category-filter-pick" data-category="" aria-pressed="${!selectedCategory}">全部分类</button>
            ${categories.map((cat) => `<button type="button" data-act="category-filter-pick" data-category="${escAttr(cat)}" aria-pressed="${selectedCategory === cat}">${esc(cat)}</button>`).join("")}
          </div>` : ""}
        </div>
      </div>
      ${body}
    </div>
    ${sceneDetailOverlayHtml()}
  </div>`;
}

function formatReportTime(ms) {
  if (!ms) return "—";
  try {
    return new Date(ms).toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(ms);
  }
}

function reportDialogueHtml(dialogue) {
  if (!dialogue?.length) return `<p class="quiet">暂无对话记录。</p>`;
  return `<div class="report-dialogue">${dialogue
    .filter((line) => line.role !== "correction")
    .map((line) => {
      const cls =
        line.role === "learner" ? "report-line report-line-you" : "report-line report-line-npc";
      const zh = line.zh ? `<span class="zh">${esc(line.zh)}</span>` : "";
      return `<article class="${cls}"><b>${esc(line.speaker)}</b><p>${esc(line.text)}</p>${zh}</article>`;
    })
    .join("")}</div>`;
}

function reportDetailBody(data) {
  // 用户词汇可从原始发言复算；纠错只使用保存的结构化事件。
  const learnerLines = (data.dialogue || []).filter((line) => line.role === "learner");
  const learnerWords = learnerLines.flatMap((line) => String(line.text || "").match(/[A-Za-z][A-Za-z'-]*/g) || []);
  const userTurnCount = learnerLines.length;
  const uniqueWordCount = new Set(learnerWords.map((word) => word.toLowerCase())).size;
  const statsReady = data.statsVersion === 3 && data.correctionStatsAvailable;
  const errorBreakdownReady = statsReady && data.errorBreakdownAvailable;
  const correctionCountDisplay = statsReady ? data.correctionCount : "—";
  const errorWordCountDisplay = errorBreakdownReady ? data.errorWordCount : "—";
  const grammarErrorCountDisplay = errorBreakdownReady ? data.grammarErrorCount : "—";
  const statsHint = data.statsVersion !== 3
    ? "当前服务仍在使用旧版报告接口。请重启 npm start 后完成一局新练习。"
    : "这份旧报告没有保存逐轮纠错结果，无法准确回算。新练习会自动记录。";
  const durationMinutes = Math.max(0, Math.round((Number(data.finishedAt) - Number(data.startedAt)) / 60000));
  const durationText = Number.isFinite(durationMinutes) ? `${Math.floor(durationMinutes / 60) ? `${Math.floor(durationMinutes / 60)}小时` : ""}${durationMinutes % 60 || !durationMinutes ? `${durationMinutes % 60}分钟` : ""}` : "—";
  const accuracyRate = statsReady && userTurnCount > 0
    ? Math.min(100, Math.max(0, (userTurnCount - data.correctionCount) / userTurnCount * 100)) : null;
  const grade = accuracyRate === null ? "—"
    : accuracyRate >= 90 ? "A" : accuracyRate >= 80 ? "B" : accuracyRate >= 70 ? "C" : accuracyRate >= 60 ? "D" : "E";
  return `<div class="report-detail" aria-label="练习分析报告">
    <section class="report-page report-page-stats" aria-label="统计信息">
    <p class="report-page-kicker"><span>练习分析报告</span><span class="report-page-time">${esc(formatReportTime(data.finishedAt))}</span></p>
    <h2>${esc(data.titleZh)}</h2>
    <dl class="result-meta report-scene-meta" aria-label="对话设定">
      <div><dt>出场人物</dt><dd>${esc(data.name || "—")}${data.roleZh ? `（${esc(data.roleZh)}）` : ""}</dd></div>
      <div><dt>场景</dt><dd>${esc(data.placeZh || "—")}</dd></div>
      <div><dt>对话梗概</dt><dd>${esc(data.goalZh || "—")}</dd></div>
    </dl>
    ${statsReady ? "" : `<p class="quiet">${esc(statsHint)}</p>`}
    <dl class="report-stats" aria-label="练习指标">
      <div><dt>练习用时</dt><dd>${esc(durationText)}</dd></div>
      <div><dt>你的发言</dt><dd>${esc(userTurnCount)} 轮</dd></div>
      <div><dt>词汇量</dt><dd>${esc(uniqueWordCount)}</dd></div>
      <div><dt>纠错次数</dt><dd>${esc(correctionCountDisplay)}${statsReady ? " 次" : ""}</dd></div>
      <div><dt>单词错误项数</dt><dd>${esc(errorWordCountDisplay)}</dd></div>
      <div><dt>语法错误项数</dt><dd>${esc(grammarErrorCountDisplay)}</dd></div>
      <div><dt>发音建议</dt><dd>—</dd></div>
    </dl>
    <div class="report-grade report-grade--${grade.toLowerCase()}" aria-label="未纠错轮次占比评级 ${esc(grade)}">
      <span>当前评级</span><strong>${esc(grade)}</strong>
      ${accuracyRate === null ? "" : `<small>${esc(Math.round(accuracyRate))}%</small>`}
    </div>
    </section>
    <section class="report-page report-page-dialogue" aria-label="对话详情">
    <h3 class="report-section-title">对话详情</h3>
    ${reportDialogueHtml(data.dialogue)}
    </section>
  </div>`;
}

function reportsHtml() {
  let body = "";
  if (!ui.server) {
    body = `<p class="empty">请用 npm start 打开站点后查看分析报告。</p>`;
  } else if (ui.reportId) {
    if (ui.reportDetailLoad === "loading") {
      body = `<p class="quiet">加载报告…</p>`;
    } else if (ui.reportDetailLoad === "error") {
      body = `<p class="empty">${esc(ui.reportDetailError)}</p>`;
    } else if (ui.reportDetail) {
      body = reportDetailBody(ui.reportDetail);
    }
  } else if (ui.practiceReportsLoad === "loading") {
    body = `<p class="quiet">加载报告列表…</p>`;
  } else if (ui.practiceReportsLoad === "error") {
    body = `<p class="empty">${esc(ui.practiceReportsError)}</p>`;
  } else if (!ui.practiceReports?.length) {
    body = `<p class="empty">还没有报告。在官方场景对话页打开「开启本局练习分析」，练完一整幕后会自动保存。</p>`;
  } else {
    const query = ui.reportQuery.trim().toLowerCase();
    const reports = ui.practiceReports
      .filter((item) => String(item.titleZh || "").toLowerCase().includes(query))
      .sort((a, b) => ui.reportSort === "asc"
        ? Number(a.finishedAt || 0) - Number(b.finishedAt || 0)
        : Number(b.finishedAt || 0) - Number(a.finishedAt || 0));
    body = `<div class="report-list-tools">
      <span class="report-count">报告总数： ${reports.length}份</span>
      <label class="report-search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        <input data-report-search aria-label="搜索分析报告" placeholder="搜索题目" value="${escAttr(ui.reportQuery)}" />
      </label>
      <button type="button" class="report-sort" data-act="report-sort" aria-label="按时间排序，当前${ui.reportSort === "asc" ? "最早在前" : "最新在前"}，点击切换" title="${ui.reportSort === "asc" ? "最早在前" : "最新在前"}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ui.reportSort === "asc" ? "M12 19V5m0 0-6 6m6-6 6 6" : "M12 5v14m0 0-6-6m6 6 6-6"}"/></svg>
      </button>
    </div>${reports.length ? `<ul class="report-list">${reports
      .map(
        (item) => `<li>
      <button type="button" class="report-card" data-act="report-open" data-id="${esc(item.id)}" title="点击查看，右键可删除报告">
        <img class="report-card-icon" src="/assets/report-chart.svg" alt="" aria-hidden="true" />
        <span class="report-card-content">
          <b>${esc(item.titleZh)}</b>
          <span class="report-card-meta">使用词汇 ${esc(item.uniqueWordCount ?? item.wordsMastered ?? "—")} · 纠错 ${item.statsVersion === 3 && item.correctionStatsAvailable ? `${esc(item.correctionCount)} 次` : "-"}</span>
        </span>
        <span class="report-card-time">${esc(formatReportTime(item.finishedAt))}</span>
      </button>
    </li>`
      )
      .join("")}</ul>` : '<p class="empty">没有找到匹配的报告。</p>'}`;
  }
  return `<div class="home">
    ${pageHeader("分析报告", "开启分析并完成整幕练习后生成", "reports")}
    <div class="book-wrap report-wrap ${ui.reportId && ui.reportDetail ? "report-wrap-detail" : ""}">
      ${ui.reportId ? '<button type="button" class="ghost report-back" data-act="report-back">← 返回报告列表</button>' : ""}
      ${body}
    </div>
  </div>`;
}

function closeReportMenu({ restoreFocus = false } = {}) {
  const card = ui.reportMenu?.card;
  document.getElementById("report-context-menu")?.remove();
  ui.reportMenu = null;
  if (restoreFocus && card?.isConnected) card.focus({ preventScroll: true });
}

function openReportMenu(card, x, y) {
  closeReportMenu();
  if (ui.view !== "reports" || ui.reportId || ui.reportDeleting) return;
  const report = ui.practiceReports?.find((item) => item.id === card.dataset.id);
  if (!report) return;
  ui.reportMenu = { id: report.id, card };
  const menu = document.createElement("div");
  menu.id = "report-context-menu";
  menu.className = "report-context-menu";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", "报告操作");
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("role", "menuitem");
  button.textContent = "删除报告";
  button.addEventListener("click", () => { void removePracticeReport(report.id); });
  menu.appendChild(button);
  document.body.appendChild(menu);
  const rect = menu.getBoundingClientRect();
  menu.style.left = `${Math.max(8, Math.min(x, window.innerWidth - rect.width - 8))}px`;
  menu.style.top = `${Math.max(8, Math.min(y, window.innerHeight - rect.height - 8))}px`;
  button.focus({ preventScroll: true });
}

async function removePracticeReport(id) {
  if (ui.reportDeleting) return;
  const report = ui.practiceReports?.find((item) => item.id === id);
  closeReportMenu({ restoreFocus: true });
  if (!report || !window.confirm(`确定删除「${report.titleZh || "这份报告"}」吗？删除后无法恢复。`)) return;
  ui.reportDeleting = true;
  try {
    await deletePracticeAttempt(id);
    ui.practiceReports = (ui.practiceReports || []).filter((item) => item.id !== id);
    if (ui.reportId === id) closePracticeReportDetail();
    if (talk.analysisAttemptId === id) talk.analysisAttemptId = null;
    render();
    showToast("报告已删除");
  } catch (err) {
    if (err?.status === 404) {
      ui.practiceReports = (ui.practiceReports || []).filter((item) => item.id !== id);
      render();
      showToast("这份报告已不存在，列表已更新");
    } else {
      showToast(err?.message || "删除失败，请稍后重试");
    }
  } finally {
    ui.reportDeleting = false;
  }
}

app.addEventListener("contextmenu", (event) => {
  const card = event.target.closest(".report-card");
  if (!card || ui.view !== "reports" || ui.reportId) return;
  event.preventDefault();
  const rect = card.getBoundingClientRect();
  openReportMenu(card, event.clientX || rect.left + 16, event.clientY || rect.top + 16);
});
app.addEventListener("keydown", (event) => {
  const card = event.target.closest(".report-card");
  if (card && (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))) {
    event.preventDefault();
    const rect = card.getBoundingClientRect();
    openReportMenu(card, rect.left + 16, rect.top + 16);
  }
});
document.addEventListener("pointerdown", (event) => {
  if (ui.reportMenu && !event.target.closest("#report-context-menu")) closeReportMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && ui.reportMenu) {
    event.preventDefault();
    closeReportMenu({ restoreFocus: true });
  } else if (event.key === "Tab" && ui.reportMenu) closeReportMenu({ restoreFocus: true });
});
window.addEventListener("scroll", () => { if (ui.reportMenu) closeReportMenu(); }, true);
window.addEventListener("resize", () => closeReportMenu());
window.addEventListener("blur", () => closeReportMenu());

async function loadPracticeReportsList() {
  ui.practiceReportsLoad = "loading";
  ui.practiceReportsError = "";
  render();
  try {
    ui.practiceReports = await fetchPracticeAttempts();
    ui.practiceReportsLoad = "ready";
  } catch (err) {
    ui.practiceReports = null;
    ui.practiceReportsLoad = "error";
    ui.practiceReportsError = err?.message || "加载失败";
  }
  render();
}

async function openPracticeReport(id) {
  ui.reportId = id;
  ui.reportDetail = null;
  ui.reportDetailLoad = "loading";
  ui.reportDetailError = "";
  render();
  try {
    ui.reportDetail = await fetchPracticeAttemptDetail(id);
    ui.reportDetailLoad = "ready";
  } catch (err) {
    ui.reportDetailLoad = "error";
    ui.reportDetailError = err?.message || "加载失败";
  }
  render();
}

function closePracticeReportDetail() {
  ui.reportId = null;
  ui.reportDetail = null;
  ui.reportDetailLoad = "idle";
  ui.reportDetailError = "";
}

function bookHtml() {
  if (ui.bookStudy) return bookStudyHtml();
  const words = store.words.filter((item) => (item.kind || "word") === "word");
  const roots = rootWords(words);
  const continuing = ui.bookReview && ui.bookReview.index < ui.bookReview.queue.length;
  const rootContinuing = ui.bookRootStudy && ui.bookRootStudy.index < ui.bookRootStudy.ids.length;
  const rows = words
    .map((item) => {
      const { ipa, zh } = bookEntryMeta(item);
      const zhClass = zh ? "word-book-zh" : "word-book-zh muted";
      const zhText = zh || "暂无释义";
      return `<div class="word-row">
        <div>
          <div class="word-book-head">
            <b>${esc(item.text)}</b>
            <span class="word-book-ipa" data-book-ipa data-word="${esc(item.text)}">${esc(ipa)}</span>
          </div>
          <div class="${zhClass}">${esc(zhText)}</div>
        </div>
        <div class="actions">
          <button type="button" class="tiny icon-btn" data-act="speak-word" data-word="${esc(item.text)}" aria-label="听发音">${earIconSVG()}</button>
          <button type="button" class="tiny icon-btn icon-btn-danger" data-act="remove-word" data-id="${esc(item.id)}" aria-label="删掉">${trashIconSVG()}</button>
        </div>
      </div>`;
    })
    .join("");
  return `<div class="home">
    ${pageHeader("生词本", `共 ${words.length} 个词 · 英文、音标、中文释义`, "book")}
    <div class="book-wrap">
      <div class="book-review-cards" aria-label="复习方法">
        <section class="book-review-card">
          <div class="book-method-kicker">每天 5 分钟 · 主动回忆</div>
          <h2>间隔重复复习法</h2>
          <p>按逐渐拉长的间隔回顾生词，巩固记忆。</p>
          <button type="button" class="solid" data-act="book-review-start" ${!words.length ? "disabled" : ""}>${continuing ? "继续本轮复习" : "开始复习"}</button>
          <p class="book-method-note">${words.length ? "随时可以复习，每轮最多 10 个词，双向题目随机出现。" : "先收录生词，就可以开始复习。"}</p>
        </section>
        <section class="book-review-card">
          <div class="book-method-kicker">拆词理解 · 同族联想</div>
          <h2>词根词缀复习法</h2>
          <p>拆解词根与词缀，串联相关词汇。</p>
          <button type="button" class="ghost" data-act="book-roots-start" ${!roots.length && !rootContinuing ? "disabled" : ""}>${rootContinuing ? "继续词根学习" : "开始学习"}</button>
          <p class="book-method-note">${roots.length ? "使用校验词库，不对未知单词强行拆解。" : "当前没有匹配的构词资料，其他词仍可间隔复习。"}</p>
        </section>
      </div>
      ${rows || `<p class="empty">这里还是空的。在对话中点击单词，登录后即可收进生词本。</p>`}
    </div>
  </div>`;
}

function startBookReview(ids = null) {
  if (ids || !ui.bookReview || ui.bookReview.index >= ui.bookReview.queue.length) {
    const words = ids
      ? store.words.filter((word) => ids.includes(word.id) && (word.kind || "word") === "word").slice(0, 10)
      : selectReviewWords(store.words);
    if (!words.length) return showToast("生词本暂无可复习的词，请先收录生词");
    ui.bookReview = createReviewSession(words);
    ui.bookReview.baseReviews = Object.fromEntries(words.map((word) => [word.id, reviewState(word)]));
  }
  stopSpeaking();
  ui.bookReview.spokenIndex = -1;
  ui.bookStudy = "review";
  render();
}

function startBookRoots() {
  if (!ui.bookRootStudy || ui.bookRootStudy.index >= ui.bookRootStudy.ids.length) {
    const words = rootWords(store.words).sort((a, b) => rootEntry(a.text).family.localeCompare(rootEntry(b.text).family));
    if (!words.length) return showToast("当前生词暂无匹配的构词资料");
    ui.bookRootStudy = { ids: words.slice(0, 10).map((word) => word.id), index: 0, revealed: false };
  }
  stopSpeaking();
  ui.bookStudy = "roots";
  render();
}

function rateBookWord(rating) {
  const session = ui.bookReview;
  if (ui.bookStudy !== "review" || !session?.revealed) return;
  const current = session.queue[session.index];
  const word = store.words.find((item) => item.id === current?.id);
  if (!word || !["forgot", "vague", "remembered"].includes(rating)) return;
  if (current.direction === "zh-en" && session.spellingCorrect !== true) rating = "forgot";
  if (!current.retry) {
    const combined = combinedReviewRating(session, rating);
    const review = scheduleReview({ ...word, review: session.baseReviews[word.id] }, combined);
    // Save before advancing: a failed write must not discard the answer.
    const nextWords = store.words.map((item) => item.id === word.id
      ? { ...item, review, familiar: review.stage >= 5 } : item);
    try {
      saveState({ ...store, words: nextWords });
    } catch (err) {
      console.warn("复习进度保存失败", err);
      showToast("无法保存进度，请检查浏览器存储空间后重试");
      return;
    }
    store.words = nextWords;
  }
  advanceReview(session, rating);
  stopSpeaking();
  render();
}

function playBookWord(text) {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
    showToast("浏览器不支持自动朗读，可以继续答题");
    return;
  }
  stopSpeaking();
  const utterance = new SpeechSynthesisUtterance(text);
  heldUtterance = utterance;
  const voice = window.speechSynthesis.getVoices().find((item) => /^en[-_]/i.test(item.lang));
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || "en-US";
  utterance.rate = speakRate();
  utterance.onerror = (event) => {
    if (!["canceled", "interrupted"].includes(event.error)) showToast("朗读未成功，可点击听发音重试");
  };
  window.speechSynthesis.speak(utterance);
}

function autoSpeakBookWord() {
  if (ui.view !== "book" || ui.bookStudy !== "review") return;
  const session = ui.bookReview;
  const current = session?.queue[session.index];
  const word = store.words.find((item) => item.id === current?.id);
  if (!word || session.spokenIndex === session.index) return;
  session.spokenIndex = session.index;
  playBookWord(word.text);
}

function revealBookReview({ checkSpelling = false } = {}) {
  const session = ui.bookReview;
  const current = session?.queue[session.index];
  const word = store.words.find((item) => item.id === current?.id);
  if (ui.bookStudy !== "review" || !word || session.revealed) return;
  if (current.direction === "zh-en") {
    session.spellingCorrect = checkSpelling && checkReviewSpelling(session.draft, word.text);
  }
  session.revealed = true;
  render();
}

function bookReviewCardHtml(word, session, current) {
  const meta = bookEntryMeta(word);
  const zh = meta.zh || word.zh || rootEntry(word.text)?.zh || "暂无释义";
  const spelling = current.direction === "zh-en";
  const stage = session.baseReviews[word.id]?.stage || 0;
  const days = [1, 3, 7, 14, 30][Math.min(4, stage)];
  return `<section class="book-study-card">
    <div class="book-study-top"><span class="pill">${spelling ? "看中文 · 输入英文" : "看英文 · 猜中文"}${current.retry ? " · 补练" : ""}</span><span class="quiet">第 ${session.index + 1} / ${session.queue.length} 题</span></div>
    <progress class="book-study-progress" max="${session.queue.length}" value="${session.index}" aria-label="本轮答题进度"></progress>
    ${spelling ? `<form id="book-check-form" data-act="book-check" class="book-study-word"><input id="book-answer" class="book-study-english-input" data-book-answer aria-label="请输入对应的英文单词" value="${escAttr(session.draft)}" autocomplete="off" autocapitalize="none" spellcheck="false" ${session.revealed ? "readonly" : ""} /><button type="button" class="ghost icon-btn" data-act="speak-word" data-word="${esc(word.text)}" aria-label="听发音">${earIconSVG()}</button></form>`
      : `<div class="book-study-word"><h2 tabindex="-1" data-study-focus>${esc(word.text)}</h2><button type="button" class="ghost icon-btn" data-act="speak-word" data-word="${esc(word.text)}" aria-label="听发音">${earIconSVG()}</button></div>`}
    ${spelling || session.revealed ? `<div class="book-study-answer" aria-live="polite">
      ${session.revealed ? `<span class="word-book-ipa" data-book-ipa data-word="${esc(word.text)}">${esc(meta.ipa)}</span>` : ""}<p>${esc(zh)}</p>
      ${session.revealed && spelling ? `<p>正确答案：<b>${esc(word.text)}</b></p>${session.spellingCorrect ? '<small class="book-answer-correct">拼写正确</small>' : ""}` : ""}
      </div>` : ""}
    ${session.revealed ? `${rootEntry(word.text) ? `<details class="book-root-peek"><summary>看看怎么构成</summary>${bookRootDetailHtml(word)}</details>` : ""}
      <div class="book-study-actions"><button type="button" class="ghost book-rating-forgot" data-act="book-rate" data-rating="forgot">忘记了<small>${current.retry ? "结束补练" : "明天复习 · 本轮补练"}</small></button><button type="button" class="ghost" data-act="book-rate" data-rating="vague">有点模糊<small>${current.retry ? "结束补练" : "明天复习"}</small></button><button type="button" class="solid" data-act="book-rate" data-rating="remembered">记住了<small>${current.retry ? "结束补练" : `${days} 天后复习`}</small></button></div>`
      : `<p class="book-study-prompt">${spelling ? "先根据中文输入英文，准备好再查看答案。" : "先在心里回忆这个词的意思，准备好再查看答案。"}</p><div class="book-study-actions">${spelling ? '<button type="submit" form="book-check-form" class="solid">查看答案</button>' : '<button type="button" class="solid" data-act="book-reveal">查看答案</button>'}</div>`}
  </section>`;
}

function bookRootDetailHtml(word) {
  const entry = rootEntry(word.text);
  if (!entry) return "";
  return `<section class="book-root-detail" aria-label="构词拆解">
    <h3>拆开理解</h3>
    <div class="book-root-parts">${entry.parts.map(([part, meaning]) => `<div><b>${esc(part)}</b><span>${esc(meaning)}</span></div>`).join('<span class="book-root-plus" aria-hidden="true">+</span>')}</div>
    <p>${esc(entry.explanation)}</p>
    <h3>同族联想</h3>
    <ul class="book-relatives">${relatedRootWords(word.text, store.words).map((item) => `<li>
      <span><b>${esc(item.word)}</b><small>${esc(item.zh)}</small></span>
      ${item.inBook ? '<span class="book-included">已在生词本</span>' : `<button type="button" class="tiny" data-act="book-root-add" data-word="${esc(item.word)}">加入生词本</button>`}
    </li>`).join("")}</ul>
  </section>`;
}

function bookStudySummaryHtml(mode, session) {
  const words = session.ids.map((id) => store.words.find((word) => word.id === id)).filter(Boolean);
  const results = Object.values(session.results || {});
  const remembered = results.filter((rating) => rating === "remembered").length;
  const weak = words.filter((word) => session.results?.[word.id] && session.results[word.id] !== "remembered");
  return `<section class="book-study-card book-study-summary">
    <div class="book-method-kicker">${mode === "review" ? "本轮复习完成" : "本轮构词学习完成"}</div>
    <h2 tabindex="-1" data-study-focus>${mode === "review" ? "又巩固了一点" : "把单词串起来了"}</h2>
    <div class="book-summary-stats"><div><b>${mode === "review" ? results.length : words.length}</b><span>${mode === "review" ? "复习词数" : "学习词数"}</span></div>
      ${mode === "review" ? `<div><b>${remembered}</b><span>记住了</span></div><div><b>${weak.length}</b><span>仍需巩固</span></div>` : ""}</div>
    ${weak.length ? `<h3>下次重点巩固</h3><div class="chips">${weak.map((word) => `<span class="chip">${esc(word.text)}</span>`).join("")}</div>` : ""}
    <div class="book-study-actions">
      ${mode === "roots" && words.length ? '<button type="button" class="solid" data-act="book-root-review">复习这组生词</button>' : ""}
      <button type="button" class="ghost" data-act="book-study-exit">返回生词本</button>
    </div>
  </section>`;
}

function bookStudyHtml() {
  const mode = ui.bookStudy;
  const session = mode === "review" ? ui.bookReview : ui.bookRootStudy;
  if (!session) { ui.bookStudy = null; return bookHtml(); }
  const queue = mode === "review" ? session.queue : session.ids.map((id) => ({ id }));
  // A word removed while a round is paused must not leave an unanswerable card.
  while (session.index < queue.length && !store.words.some((word) => word.id === queue[session.index].id)) {
    session.index += 1;
    session.revealed = false;
    if (mode === "review") {
      session.draft = "";
      session.spellingCorrect = null;
    }
  }
  const current = queue[session.index];
  const word = store.words.find((item) => item.id === current?.id);
  let body;
  if (!word) body = bookStudySummaryHtml(mode, session);
  else if (mode === "review") body = bookReviewCardHtml(word, session, current);
  else {
    const meta = bookEntryMeta(word);
    const zh = meta.zh || rootEntry(word.text)?.zh || "暂无释义";
    body = `<section class="book-study-card">
      <div class="book-study-top"><span class="pill">先猜含义，再看拆解</span><span class="quiet">${session.index + 1} / ${queue.length}</span></div>
      <progress class="book-study-progress" max="${queue.length}" value="${session.index}" aria-label="本轮学习进度"></progress>
      <div class="book-study-word"><h2 tabindex="-1" data-study-focus>${esc(word.text)}</h2><button type="button" class="ghost icon-btn" data-act="speak-word" data-word="${esc(word.text)}" aria-label="听发音">${earIconSVG()}</button></div>
      ${session.revealed ? `<div class="book-study-answer" aria-live="polite"><span class="word-book-ipa" data-book-ipa data-word="${esc(word.text)}">${esc(meta.ipa)}</span><p>${esc(zh)}</p></div>
        ${bookRootDetailHtml(word)}
        <div class="book-study-actions"><button type="button" class="solid" data-act="book-root-next">下一个词</button></div>`
        : '<p class="book-study-prompt">试着回忆词义，想想它由哪些部分构成。</p><div class="book-study-actions"><button type="button" class="solid" data-act="book-reveal">查看含义与拆解</button></div>'}
    </section>`;
  }
  return `<div class="home">${pageHeader(mode === "review" ? "间隔重复复习" : "词根词缀学习", "理解词义，主动回忆，一点点巩固", "book")}
    <div class="book-wrap book-study-wrap"><button type="button" class="ghost book-study-back" data-act="book-study-exit">← 返回生词本</button>${body}</div></div>`;
}

function lastAiLine() {
  for (let i = talk.msgs.length - 1; i >= 0; i--) {
    if (talk.msgs[i].who === "ai") return talk.msgs[i];
  }
  return null;
}

function displayedSpeakLines(msg) {
  if (!msg) return [];
  const text = String(msg.text || "").trim();
  return text ? [text] : [];
}

function composerAnswerFieldHtml() {
  if (talk.llmBusy) {
    return `<div class="composer-field composer-field-loading" aria-busy="true" aria-label="正在调用大模型纠错"><span class="composer-loading-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>`;
  }
  if (talk.speaking) {
    return `<div class="composer-field composer-field-loading" aria-busy="true" aria-label="对方正在说话"><span class="composer-loading-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>`;
  }
  if (talk.done) {
    return `<input name="answer" class="composer-field composer-field-done" autocomplete="off" placeholder="${esc(TALK_DONE_PLACEHOLDER)}" value="" disabled readonly />`;
  }
  const placeholder = userLoggedIn()
    ? answerInputPlaceholder()
    : talk.done
      ? TALK_DONE_PLACEHOLDER
      : `${answerInputPlaceholder()}（${SEND_LOGIN_HINT}）`;
  return `<input name="answer" class="composer-field" autocomplete="off" placeholder="${esc(placeholder)}" value="${escAttr(talk.answerDraft)}" />`;
}

const SPEAK_RATES = [0.5, 1, 1.5];

function speakRate() {
  const rate = Number(store.prefs.speakRate);
  return SPEAK_RATES.includes(rate) ? rate : 1;
}

function speedPickerHtml() {
  const active = speakRate();
  const options = SPEAK_RATES.map((rate) => {
    const selected = active === rate;
    return `<button type="button" class="speed-option" role="option" data-act="pick-rate" data-rate="${rate}" aria-selected="${selected}">${rate}x</button>`;
  }).join("");
  return `<div class="speed-pick">
    <button type="button" class="tiny speed-select" data-act="speed-toggle" aria-label="朗读倍速" aria-haspopup="listbox" aria-expanded="${ui.speedMenu}">${active}x</button>
    ${ui.speedMenu ? `<div class="speed-menu" role="listbox" aria-label="朗读倍速">${options}</div>` : ""}
  </div>`;
}

function talkDetailHtml(scene, parts) {
  return `<div class="talk-drawer-pane">
      <div class="talk-drawer-head">
        <h3>对话详情</h3>
        <button type="button" class="ghost tiny" data-act="talk-detail-close" aria-label="关闭">关闭</button>
      </div>
      <div class="talk-drawer-kicker"><span class="pill">${esc(scene.cat)}签</span><span class="result-level">难度：${esc(sceneDifficultyLabel(scene))}</span></div>
      <h4 class="talk-drawer-title">${esc(scene.titleZh)}</h4>
      <dl class="result-meta talk-drawer-meta">
        <div><dt>出场人物</dt><dd>${esc(scene.name)}（${esc(scene.roleZh)}）</dd></div>
        <div><dt>场景</dt><dd>${esc(scene.placeZh)}</dd></div>
        <div><dt>对话梗概</dt><dd>${esc(scene.goalZh)}</dd></div>
      </dl>
      <div class="talk-drawer-log">
        <div class="talk-drawer-log-head">
          <span class="quiet">对话记录</span>
          <button type="button" class="tiny toggle" aria-pressed="${store.prefs.zh}" data-act="zh">中文 ${store.prefs.zh ? "开" : "关"}</button>
        </div>
        <div class="thread talk-drawer-thread" id="thread">${parts.thread}</div>
      </div>
    </div>
    <p class="talk-drawer-foot">悬停查看音标以及单词释义，点击加入生词本</p>`;
}

function talkHtml() {
  const scene = talk.scene;
  if (!scene) return "";
  const thread = talk.msgs.filter((msg) => msg.who !== "ok" && msg.who !== "fix").map(msgHtml).join("");
  const drawerOpen = ui.talkDetail;
  const replayLine = lastAiLine()?.text || "";
  const detail = talkDetailHtml(scene, { thread });
  const composerLocked = talk.speaking || talk.done || talk.llmBusy;
  return `<div class="talk">
    <section class="talk-main">
      <header class="talk-top">
        <div class="talk-top-lead">
          <button class="ghost" data-act="back">返回</button>
          <span class="talk-top-title">${esc(scene.titleZh)}</span>
        </div>
        <div class="pips" aria-label="已完成 ${pipDone()} / ${pipTotal()} 拍">${pips()}</div>
        <div class="talk-top-right">
          ${talkAnalysisControlHtml()}
          <button type="button" class="ghost tiny" data-act="again">重新开始</button>
          <button type="button" class="ghost tiny" data-act="talk-detail" aria-expanded="${drawerOpen}">对话详情</button>
        </div>
      </header>
      <div class="talk-stage">
        <div class="talk-hero talk-hero-solo">
          <h2 class="talk-name">${esc(scene.name)}</h2>
          <div class="talk-portrait-wrap">
            ${
              talk.llmBusy
                ? `<div class="talk-thinking" aria-live="polite" aria-busy="true" aria-label="思考中"><span class="talk-thinking-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>`
                : ""
            }
            <div class="character talk-portrait ${talk.speaking ? "speaking" : ""} ${talk.llmBusy ? "thinking" : ""}">${portraitSVG(scene, talk.speaking)}</div>
          </div>
          <div class="talk-hero-actions">
            <button type="button" class="tiny talk-replay" data-act="replay-last" ${replayLine ? "" : "disabled"}>再听一遍</button>
            ${speedPickerHtml()}
          </div>
        </div>
        <div class="talk-mic-dock">
          <button
            type="button"
            class="solid mic-orb"
            data-act="mic"
            aria-pressed="${talk.recog ? "true" : "false"}"
            aria-label="${talk.recog ? "正在听，点一下结束" : "点一下说话"}"
            ${composerLocked ? "disabled" : ""}
          >${micIconSVG()}</button>
        </div>
        <div class="talk-compose-wrap">
          <form class="composer talk-composer" data-act="send">
            <div class="composer-send-row">
              ${composerAnswerFieldHtml()}
              <button class="solid" type="submit" ${composerLocked ? "disabled" : ""}>发送</button>
            </div>
            <button type="button" class="ghost tiny composer-hint" data-act="hint" ${composerLocked ? "disabled" : ""}>示范表达</button>
          </form>
        </div>
      </div>
    </section>
    <button type="button" class="talk-backdrop ${drawerOpen ? "open" : ""}" data-act="talk-detail-close" aria-label="关闭对话详情" tabindex="${drawerOpen ? "0" : "-1"}"></button>
    <aside class="talk-drawer ${drawerOpen ? "open" : ""}" aria-hidden="${drawerOpen ? "false" : "true"}">${detail}</aside>
  </div>`;
}

function pipTotal() {
  if (sceneIsScripted(talk.scene)) {
    return talk.scene.beatCount || talk.scene.turns?.length || 1;
  }
  return 10;
}

function pipDone() {
  if (sceneIsScripted(talk.scene)) return talk.beatsCompleted;
  return talk.answers;
}

function pips() {
  const total = pipTotal();
  const done = pipDone();
  return Array.from({ length: total }, (_, i) => `<i class="${i < done ? "on" : ""}"></i>`).join("");
}

async function ensureThreadZhTranslations() {
  for (const msg of talk.msgs) {
    if (Date.now() < translationRetryAt) break;
    if (msg.who === "me" || msg.who === "ai") await attachMsgZhIfNeeded(msg);
  }
}

const translatingMessages = new WeakSet();
let translationRetryAt = 0;
async function attachMsgZhIfNeeded(msg) {
  if (!store.prefs.zh || !msg || Date.now() < translationRetryAt) return;
  const text = String(msg.text || "").trim();
  if (!text || String(msg.zh || "").trim() || textLooksChinese(text) || translatingMessages.has(msg)) return;
  translatingMessages.add(msg);
  try {
    const [zh] = await translateTexts([text]);
    if (zh && String(msg.text || "").trim() === text) {
      msg.zh = zh;
      if (ui.view === "talk") render();
    }
  } catch (err) {
    translationRetryAt = Date.now() + 60_000;
    console.warn("对话翻译失败", err);
  } finally {
    translatingMessages.delete(msg);
  }
}

function msgHtml(msg) {
  const npc = talk.scene?.name || "对方";
  if (msg.who === "me") {
    const zh = store.prefs.zh && msg.zh ? `<span class="zh">${esc(msg.zh)}</span>` : "";
    return `<article class="log-item log-me"><header class="log-who">我</header><div class="bubble me">${wordHtml(msg.text, talk.scene)}${zh}</div></article>`;
  }
  if (msg.who === "alert") {
    return `<article class="log-item log-alert" role="alert"><header class="log-who">大模型</header><div class="alert-box">${esc(msg.zh || msg.text || "")}</div></article>`;
  }
  if (msg.who === "fix") {
    const lines = (msg.notes || []).map((note) => `<p>${esc(note.zh)}</p>`).join("");
    const counts = msg.errorCounts ? `<p>语法错误 ${esc(msg.errorCounts.grammarErrorCount)} 项 · 单词错误 ${esc(msg.errorCounts.wordErrorCount)} 项</p>` : "";
    const from = msg.original
      ? `<p class="fix-from">你说的：<span>${esc(msg.original)}</span></p>`
      : "";
    return `<article class="log-item log-fix"><header class="log-who">纠错</header><div class="fix">${from}<p class="fix-label">建议说法</p><strong>${esc(msg.corrected)}</strong>${counts}${lines}</div></article>`;
  }
  const zh = store.prefs.zh && msg.zh ? `<span class="zh">${esc(msg.zh)}</span>` : "";
  return `<article class="log-item log-ai"><header class="log-who">${esc(npc)}</header><div class="bubble">${wordHtml(msg.text, talk.scene)}${zh}</div></article>`;
}

function fillHintInput() {
  const beat = currentBeat();
  const model = String(beat?.userHintEn || beat?.hint || beat?.model || "").trim();
  if (!model) return;
  const input = app.querySelector("input[name=answer]");
  if (!input || input.disabled) return;
  talk.answerDraft = model;
  input.value = model;
  input.focus();
}

function beatFromServerAnchor(anchor) {
  if (!anchor) return null;
  const userHintEn = String(anchor.userHintEn || anchor.hint || "").trim();
  const userHintZh = String(anchor.userHintZh || anchor.modelZh || "").trim();
  return {
    ...anchor,
    userHintEn,
    userHintZh,
    hint: userHintEn,
    modelZh: userHintZh,
    model: userHintEn,
  };
}

/** 在线官方练习：提示仅来自最近一次开练/回合接口里的 beat */
function currentBeat() {
  if (sceneIsScripted(talk.scene)) {
    if (talk.practiceSessionId) return beatFromServerAnchor(talk.beatAnchor);
    return talk.scene?.turns?.[talk.beatIndex] || null;
  }
  const index = talk.asked[talk.asked.length - 1];
  return talk.scene?.turns?.[index];
}

function composerZhHintText() {
  if (talk.done || talk.llmBusy || talk.speaking) return "";
  const zh = String(currentBeat()?.userHintZh || currentBeat()?.modelZh || "").trim();
  if (!zh) return "";
  return `你可以用英语说「${zh}」`;
}

const TALK_DONE_PLACEHOLDER = "对话完结啦，你可以挑战其他签或者选择重新开始";

function answerInputPlaceholder() {
  if (talk.done) return TALK_DONE_PLACEHOLDER;
  const hint = composerZhHintText();
  if (hint) return hint;
  return "用英语回答。短一点也没关系。";
}

function closeSceneDetail() {
  ui.sceneDetailId = null;
  ui.sceneDetailLoad = "idle";
  ui.sceneDetailData = null;
  ui.sceneDetailError = "";
}

async function openOfficialSceneDetail(id) {
  ui.sceneDetailId = id;
  ui.sceneDetailLoad = "loading";
  ui.sceneDetailData = null;
  ui.sceneDetailError = "";
  render();
  if (!ui.server) {
    if (ui.sceneDetailId !== id) return;
    ui.sceneDetailLoad = "error";
    ui.sceneDetailError = "官方场景详情需通过 npm start 连接服务端。";
    render();
    return;
  }
  try {
    const data = await fetchSceneDetail(id);
    if (ui.sceneDetailId !== id) return;
    ui.sceneDetailData = data;
    ui.sceneDetailLoad = "ready";
  } catch (err) {
    if (ui.sceneDetailId !== id) return;
    ui.sceneDetailLoad = "error";
    ui.sceneDetailError = err?.message || "加载场景详情失败。";
  }
  render();
}

function captureReturnState() {
  return {
    view: ui.view,
    listTab: ui.listTab,
    sceneCategory: ui.sceneCategory,
    sceneDetailId: ui.sceneDetailId,
    personalForm: ui.personalForm,
    query: ui.query,
    scene: ui.scene,
    drawing: ui.drawing,
  };
}

function goBack() {
  stopSpeaking();
  ui.talkDetail = false;
  const back = ui.returnTo;
  ui.returnTo = null;
  if (!back?.view || back.view === "talk") {
    show("home");
    return;
  }
  ui.listTab = back.listTab === "personal" ? "beginner" : back.listTab ?? "beginner";
  ui.sceneCategory = back.sceneCategory ?? "";
  ui.categoryFilterOpen = false;
  ui.sceneDetailId = back.sceneDetailId ?? null;
  ui.personalForm = back.personalForm ?? false;
  ui.query = back.query ?? "";
  ui.scene = back.scene ?? null;
  ui.drawing = Boolean(back.drawing);
  show(back.view);
}

function show(view) {
  closeReportMenu();
  ui.view = view;
  if (view !== "talk") {
    stopSpeaking();
    ui.talkDetail = false;
    ui.speedMenu = false;
  }
  if (view !== "list") {
    ui.personalForm = false;
    closeSceneDetail();
  }
  if (view !== "reports") {
    closePracticeReportDetail();
    ui.practiceReportsLoad = "idle";
  }
  render();
  if (view === "reports" && ui.server && !ui.reportId) {
    void loadPracticeReportsList();
  }
}

function savePersonalFromForm(form) {
  const fd = new FormData(form);
  const raw = {
    ...defaultPersonalRaw(),
    titleZh: String(fd.get("titleZh") || "").trim(),
    title: String(fd.get("title") || "").trim(),
    goalZh: String(fd.get("goalZh") || "").trim(),
    name: String(fd.get("name") || "").trim(),
    roleZh: String(fd.get("roleZh") || "").trim(),
    placeZh: String(fd.get("placeZh") || "").trim(),
    place: String(fd.get("placeZh") || "").trim() || "Here",
    opening: String(fd.get("opening") || "").trim(),
    openingZh: String(fd.get("openingZh") || "").trim(),
    model0: String(fd.get("model0") || "").trim(),
  };
  if (!raw.titleZh || !raw.opening || !raw.model0) {
    showToast("请填写中文标题、英文开场和示范回答");
    return;
  }
  const scene = normalizePersonalRaw(raw, newPersonalId());
  savePersonalScene(store, personalToStored(scene));
  ui.personalForm = false;
  ui.listTab = "personal";
  render();
  showToast(`已保存：${raw.titleZh}`);
}

async function importPersonalFile(file) {
  if (!file) return;
  try {
    const raws = parsePersonalImport(await file.text());
    appendPersonalScenes(store, raws);
    ui.listTab = "personal";
    ui.personalForm = false;
    render();
    showToast(`已导入 ${raws.length} 个场景`);
  } catch (error) {
    showToast(error?.message || "导入失败");
  }
}

function pickScene(exceptId) {
  const pool = officialCatalog().filter((scene) => scene.id !== exceptId);
  return pool[Math.floor(Math.random() * pool.length)];
}

function audioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
  return sharedAudioCtx;
}

async function wakeAudio() {
  const ctx = audioContext();
  if (!ctx) return null;
  if (ctx.state === "suspended") await ctx.resume();
  return ctx;
}

/** 竹签相碰：短、脆、偏高频 */
function playBambooClack(ctx, when, volume) {
  const len = Math.floor(ctx.sampleRate * 0.014);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const decay = Math.exp(-i / (len * 0.08));
    data[i] = (Math.random() * 2 - 1) * decay;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 2100 + Math.random() * 900;
  filter.Q.value = 1.35;
  const clickGain = ctx.createGain();
  clickGain.gain.value = volume * 1.15;
  src.connect(filter);
  filter.connect(clickGain);
  clickGain.connect(ctx.destination);
  src.start(when);

  const ping = ctx.createOscillator();
  const pingGain = ctx.createGain();
  ping.type = "triangle";
  const startHz = 1350 + Math.random() * 550;
  ping.frequency.setValueAtTime(startHz, when);
  ping.frequency.exponentialRampToValueAtTime(720, when + 0.014);
  pingGain.gain.setValueAtTime(0.0001, when);
  pingGain.gain.exponentialRampToValueAtTime(volume * 0.55, when + 0.001);
  pingGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.028);
  ping.connect(pingGain);
  pingGain.connect(ctx.destination);
  ping.start(when);
  ping.stop(when + 0.032);
}

function playStickSlideOut(ctx, when) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(520, when);
  osc.frequency.exponentialRampToValueAtTime(320, when + 0.06);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.22, when + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.09);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(when);
  osc.stop(when + 0.1);
}

async function shakeDrawSound() {
  const ctx = await wakeAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const beats = [0, 0.09, 0.15, 0.23, 0.3, 0.4, 0.48, 0.57, 0.64];
  for (let i = 0; i < beats.length; i++) {
    const vol = 0.17 + (i % 2) * 0.05 + Math.random() * 0.03;
    playBambooClack(ctx, t0 + beats[i] + Math.random() * 0.012, vol);
    if (Math.random() > 0.4) {
      playBambooClack(ctx, t0 + beats[i] + 0.022 + Math.random() * 0.018, vol * 0.72);
    }
  }
  playStickSlideOut(ctx, t0 + 0.72);
}

function dismissDraw() {
  ui.scene = null;
  ui.drawing = false;
  render();
}

function draw() {
  if (ui.drawing) return;
  ui.drawing = true;
  ui.view = "home";
  render();
  void shakeDrawSound();
  window.setTimeout(() => {
    ui.scene = pickScene(ui.scene?.id);
    ui.drawing = false;
    render();
  }, 720);
}

function begin(scene) {
  if (sceneIsScripted(scene) && !isPersonalScene(scene)) {
    if (!ui.server) {
      showToast("官方场景请用 npm start 打开站点后再练习。");
      return;
    }
    void beginScriptedOnline(scene);
    return;
  }
  beginLocal(scene);
}

function beginLocal(scene) {
  stopSpeaking();
  if (talk.recog) {
    talk.recog.stop();
    talk.recog = null;
  }
  if (ui.view !== "talk") {
    ui.returnTo = captureReturnState();
  }
  Object.assign(talk, freshTalk());
  talk.scene = scene;
  talk.trait = scene.trait;
  talk.ttsVoice = pickNpcTtsVoice(scene);
  ui.scene = scene;
  talk.asked = [0];
  talk.beatIndex = 0;
  talk.phase = "question";
  talk.beatsCompleted = 0;
  talk.pending = null;
  talk.aiAvailable = false;
  const opening = scene.turns[0];
  talk.msgs.push({ who: "ai", text: opening.q, zh: opening.zh });
  closeSceneDetail();
  ui.view = "talk";
  speakLines([opening.q]);
  void refreshTalkAi({ announce: sceneIsScripted(scene) });
}

async function beginScriptedOnline(scene) {
  stopSpeaking();
  if (talk.recog) {
    talk.recog.stop();
    talk.recog = null;
  }
  if (ui.view !== "talk") {
    ui.returnTo = captureReturnState();
  }
  Object.assign(talk, freshTalk());
  ui.scene = scene;
  closeSceneDetail();
  ui.view = "talk";
  talk.llmBusy = true;
  talk.aiAvailable = false;
  render();
  try {
    const data = await createPracticeSession(scene.id);
    talk.practiceSessionId = data.practiceSessionId;
    talk.analysisEnabled = Boolean(data.analysisEnabled);
    talk.scene = sceneFromApiMeta(data.scene, data.beatCount);
    talk.trait = talk.scene.trait;
    talk.ttsVoice = pickNpcTtsVoice(talk.scene);
    talk.beatIndex = 0;
    talk.phase = "question";
    talk.beatsCompleted = 0;
    talk.pending = null;
    talk.beatAnchor = data.beat;
    talk.msgs.push({ who: "ai", text: data.beat.q, zh: data.beat.zh });
    speakLines([data.beat.q]);
    await refreshTalkAi({ announce: true });
    if (store.prefs.zh) void ensureThreadZhTranslations();
  } catch (err) {
    console.error(err);
    talk.msgs.push({
      who: "alert",
      zh: err?.message || "无法开始练习，请确认已用 npm start 打开并已登录游客。",
    });
    render();
  } finally {
    talk.llmBusy = false;
    if (ui.view === "talk") render();
  }
}

async function refreshTalkAi({ announce } = {}) {
  const health = await fetchAiHealth();
  talk.aiAvailable = Boolean(health.ai);
  talk.aiUnavailableReason = talk.aiAvailable
    ? ""
    : health.message ||
      "大模型未就绪：配置 .env 中的 ZHIPU_API_KEY，并用 npm start 启动。";
  if (announce && !talk.aiAvailable && talk.aiUnavailableReason) {
    talk.msgs.push({ who: "alert", zh: talk.aiUnavailableReason });
  }
  if (ui.view === "talk") render();
}

function applyScriptTurn(result) {
  talk.beatIndex = result.beatIndex;
  talk.beatsCompleted = result.beatsCompleted;
  talk.phase = result.phase;
  talk.pending = result.pending;
  if (result.beat) talk.beatAnchor = result.beat;

  if (result.aiError) {
    talk.msgs.push({ who: "alert", zh: result.aiError });
  }

  if (result.fix && (result.fix.corrected || result.fix.notes?.length)) {
    talk.msgs.push({
      who: "fix",
      corrected: result.fix.corrected || "",
      notes: result.fix.notes || [],
      errorCounts: result.fix.errorCounts || null,
      original: result.fix.original || "",
    });
    if (result.fix.words?.length) remember(result.fix.words);
    else if (result.rememberWords?.length) remember(result.rememberWords);
  } else if (result.rememberWords?.length) {
    remember(result.rememberWords);
  }

  const spoken = [];
  for (const line of result.aiMessages || []) {
    if (!String(line.text || "").trim()) continue;
    let zh = String(line.zh || "").trim();
    if (!zh && store.prefs.zh && talk.beatAnchor?.zh) {
      const en = String(line.text || "").trim();
      const q = String(talk.beatAnchor.q || "").trim();
      if (en === q || en === String(talk.beatAnchor.hint || "").trim()) zh = talk.beatAnchor.zh;
    }
    const msg = { who: "ai", text: line.text, zh };
    talk.msgs.push(msg);
    spoken.push(...displayedSpeakLines(msg));
  }

  if (result.countBeat) {
    talk.answers = talk.beatsCompleted;
    talk.previousUser =
      `${talk.previousUser} ${result.fix?.corrected || result.acceptedForm || ""}`.trim();
  }

  if (result.done) {
    talk.done = true;
    talk.answerDraft = "";
    talk.phase = "question";
    if (talk.recog) {
      talk.recog.stop();
      talk.recog = null;
    }
    markDone(store, talk.scene.id);
    if (result.attemptId) {
      const attemptId = result.attemptId;
      talk.analysisAttemptId = attemptId;
      talk.analysisRecordPhase = "analyzing";
      render();
      window.setTimeout(() => {
        if (talk.analysisAttemptId === attemptId) {
          talk.analysisRecordPhase = "ready";
          if (ui.view === "talk") render();
        }
      }, 900);
    } else {
      talk.analysisRecordPhase = null;
    }
  }

  if (spoken.length) speakLines(spoken);
  else render();
}

function remember(entries) {
  if (!requireLoginToAddWord()) return;
  const added = addEntries(
    store,
    entries.map((entry) =>
      enrichBookEntry({
        ...entry,
        sceneId: talk.scene.id,
        sceneTitle: talk.scene.titleZh,
      })
    )
  );
  talk.sessionWords.push(...added);
}

function onAnswer(text) {
  if (!requireLoginToSend()) return;
  if (!text || talk.speaking || talk.done || talk.llmBusy) return;
  talk.msgs.push({ who: "me", text });
  void attachMsgZhIfNeeded(talk.msgs[talk.msgs.length - 1]);

  if (sceneIsScripted(talk.scene) && talk.practiceSessionId) {
    talk.llmBusy = true;
    talk.answerDraft = "";
    render();
    void (async () => {
      try {
        const result = await postPracticeTurn(talk.practiceSessionId, {
          userText: text,
          wantZh: store.prefs.zh,
        });
        applyScriptTurn(result);
        if (store.prefs.zh) void ensureThreadZhTranslations();
      } catch (err) {
        console.error(err);
        talk.msgs.push({
          who: "alert",
          zh: err?.message || formatTutorError(err, { suffix: "请重试或检查终端里的 npm start / .env。" }),
        });
        render();
      } finally {
        talk.llmBusy = false;
        render();
      }
    })();
    return;
  }

  if (sceneIsScripted(talk.scene)) {
    talk.llmBusy = true;
    talk.answerDraft = "";
    render();
    void (async () => {
      try {
        const result = await handleUserTurn(talk, text, { wantZh: store.prefs.zh });
        applyScriptTurn(result);
        if (store.prefs.zh) void ensureThreadZhTranslations();
      } catch (err) {
        console.error(err);
        talk.msgs.push({
          who: "alert",
          zh: formatTutorError(err, { suffix: "请重试或检查终端里的 npm start / .env。" }),
        });
        render();
      } finally {
        talk.llmBusy = false;
        render();
      }
    })();
    return;
  }

  onAnswerLegacy(text);
}

function onAnswerLegacy(text) {
  const step = planConversationStep({
    scene: talk.scene,
    asked: talk.asked,
    previousUser: talk.previousUser,
    userText: text,
    answerCount: talk.answers + 1,
    trait: talk.trait,
  });
  const correction = step.correction;
  if (LANGUAGE_COACH_ENABLED && correction.meaningful) {
    talk.msgs.push({ who: "fix", corrected: correction.corrected, notes: correction.notes });
    remember(correction.words);
    if (correction.expanded) {
      remember([{ kind: "sentence", text: correction.corrected, zh: "把短答说成完整的一句", note: currentBeat()?.hint || "" }]);
    }
  }

  const lines = [];
  if (LANGUAGE_COACH_ENABLED && correction.meaningful && correction.corrected && !correction.chinese) {
    const say = correction.notes[0]?.say || "Try it this way.";
    lines.push(`${say} ${correction.corrected}`);
  }
  if (String(step.characterLine || "").trim()) {
    lines.push(step.characterLine);
    talk.msgs.push({ who: "ai", text: step.characterLine, zh: step.questionZh });
  }

  if (!correction.empty && !correction.chinese) {
    talk.answers += 1;
    talk.previousUser = `${talk.previousUser} ${correction.corrected || text}`;
    talk.asked.push(...step.skipped);
    if (step.nextIndex >= 0) talk.asked.push(step.nextIndex);
    if (step.done) {
      talk.done = true;
      talk.answerDraft = "";
      if (talk.recog) {
        talk.recog.stop();
        talk.recog = null;
      }
      markDone(store, talk.scene.id);
    }
  }
  if (lines.length) speakLines(lines);
  else render();
}

function pickNpcTtsVoice(scene) {
  if (!scene) return null;
  return (
    pickUnifiedNpcVoice(scene.voice, {
      voiceName: scene.voiceName,
      sceneId: scene.id,
    }) || null
  );
}

function languageRuns(text) {
  const src = String(text || "").trim();
  if (!src) return [];
  const runs = [];
  let buf = "";
  let mode = null;
  const kind = (ch) => (/[\u4e00-\u9fff]/.test(ch) ? "zh" : /[A-Za-z]/.test(ch) ? "en" : null);
  for (const ch of src) {
    const next = kind(ch);
    if (next && mode && next !== mode) {
      const spoken = buf.trim();
      if (spoken) runs.push({ mode, text: spoken });
      buf = ch;
      mode = next;
      continue;
    }
    if (next && !mode) mode = next;
    buf += ch;
  }
  const spoken = buf.trim();
  if (spoken && mode) runs.push({ mode, text: spoken });
  return runs;
}

function speechTimeoutMs(spoken, rate, isZh) {
  const len = String(spoken || "").length;
  const per = isZh ? 280 : 95;
  return Math.min(180_000, Math.max(5000, (1500 + len * per) / rate));
}

/** 长回复按句切开，避免浏览器 TTS 读到一半就停（英文含 . 断句） */
function splitForSpeech(text) {
  const src = String(text || "").trim();
  if (!src) return [];
  const sentences = src
    .split(/(?<=[.!?。！？；;:：,，\n])/)
    .map((part) => part.trim())
    .filter(Boolean);
  const chunks = [];
  for (const sentence of sentences.length ? sentences : [src]) {
    if (sentence.length <= 72) {
      chunks.push(sentence);
      continue;
    }
    const bits = sentence
      .split(/(?<=[，,、：:])/)
      .map((part) => part.trim())
      .filter(Boolean);
    let buf = "";
    for (const bit of bits.length ? bits : [sentence]) {
      if (buf && (buf + bit).length > 72) {
        chunks.push(buf);
        buf = bit;
      } else {
        buf += bit;
      }
    }
    if (buf) chunks.push(buf);
  }
  return chunks;
}

function speechPauseMs(text, { betweenLines = false } = {}) {
  const en = !textLooksChinese(String(text || ""));
  if (betweenLines) return en ? 520 : 160;
  if (/[:：]\s*$/.test(String(text || ""))) return 500;
  if (/[,，]\s*$/.test(String(text || ""))) return en ? 180 : 120;
  return en ? 340 : 90;
}

let heldUtterance = null;

function speak(text, gen) {
  return new Promise((resolve) => {
    if (!text || !window.speechSynthesis || gen !== talk.speakGen) {
      resolve();
      return;
    }
    const spoken = textForSpeech(text);
    if (!spoken) {
      resolve();
      return;
    }
    const utter = new SpeechSynthesisUtterance(spoken);
    heldUtterance = utter;
    const rate = speakRate();
    const isZh = textLooksChinese(spoken);
    utter.rate = rate;
    const prefLang = utteranceLang(normalizeVoiceTag(talk.scene?.voice));
    const pack = talk.ttsVoice || pickNpcTtsVoice(talk.scene);
    const voice = isZh ? pack?.zh || pack?.en : pack?.en || pack?.zh;
    if (voice) utter.voice = voice;
    utter.lang = isZh ? voice?.lang || "zh-CN" : voice?.lang || prefLang;
    let ended = false;
    let started = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      window.clearTimeout(timer);
      window.clearInterval(watch);
      resolve();
    };
    const timer = window.setTimeout(() => {
      if (gen !== talk.speakGen) {
        finish();
        return;
      }
      window.speechSynthesis.cancel();
      finish();
    }, speechTimeoutMs(spoken, rate, isZh));
    const watch = window.setInterval(() => {
      if (gen !== talk.speakGen) {
        finish();
        return;
      }
      if (window.speechSynthesis.speaking) started = true;
      else if (started) finish();
    }, 200);
    utter.onend = finish;
    utter.onerror = finish;
    window.speechSynthesis.speak(utter);
  });
}

async function speakLines(lines) {
  const gen = ++talk.speakGen;
  talk.speaking = true;
  window.speechSynthesis?.cancel();
  render();
  await new Promise((resolve) => window.setTimeout(resolve, 80));
  for (const line of lines) {
    if (gen !== talk.speakGen) break;
    const chunks = splitForSpeech(line).flatMap((chunk) => languageRuns(chunk));
    for (const chunk of chunks) {
      if (gen !== talk.speakGen) break;
      await speak(chunk.text, gen);
      if (gen !== talk.speakGen) break;
      await new Promise((resolve) =>
        window.setTimeout(resolve, speechPauseMs(chunk.text, { betweenLines: false }))
      );
    }
    if (gen !== talk.speakGen) break;
    await new Promise((resolve) =>
      window.setTimeout(resolve, speechPauseMs(line, { betweenLines: true }))
    );
    try {
      window.speechSynthesis?.resume?.();
    } catch {
      /* ignore */
    }
  }
  if (gen !== talk.speakGen) return;
  talk.speaking = false;
  render();
  app.querySelector("input[name=answer]")?.focus();
}

function stopSpeaking() {
  talk.speakGen += 1;
  talk.speaking = false;
  window.speechSynthesis?.cancel();
}

function keepVocab() {
  if (!requireLoginToAddWord()) return;
  if (!talk.scene) return;
  remember(talk.scene.vocab.map((item) => ({ kind: "word", text: item.w, zh: item.zh, note: "本场景的词" })));
  render();
}

function saveWord(word) {
  if (!requireLoginToAddWord()) return;
  const clean = String(word || "").trim();
  if (!clean) return;
  const scene = talk.scene || ui.scene;
  const hit = vocabHit(clean, scene) || vocabLookup(clean, scene?.id, listLookupCtx());
  const added = addEntries(
    store,
    [
      enrichBookEntry({
        kind: "word",
        text: clean,
        zh: hit?.zh || "",
        ipa: hit?.ipa || "",
        note: "你在句子里点过，标成不熟",
        sceneId: scene?.id,
        sceneTitle: scene?.titleZh,
      }),
    ]
  );
  if (added.length) {
    talk.sessionWords.push(...added);
    const label = hit?.zh || "";
    showToast(label ? `已加入生词本：${clean}（${label}）` : `已加入生词本：${clean}`);
  } else {
    showToast(`生词本里已有：${clean}`);
  }
}

function toggleMic() {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) {
    window.alert("这个浏览器没有语音识别，直接打字就行。");
    return;
  }
  if (talk.recog) {
    talk.recog.stop();
    talk.recog = null;
    render();
    return;
  }
  const recog = new Rec();
  recog.lang = "en-US";
  recog.interimResults = true;
  recog.onresult = (event) => {
    let text = "";
    for (let i = 0; i < event.results.length; i++) text += event.results[i][0].transcript;
    talk.answerDraft = text;
    const input = app.querySelector("input[name=answer]");
    if (input) input.value = text;
  };
  recog.onend = () => {
    talk.recog = null;
    render();
  };
  recog.onerror = () => {
    talk.recog = null;
    render();
  };
  talk.recog = recog;
  recog.start();
  render();
}

app.addEventListener("click", (event) => {
  if (ui.speedMenu && !event.target.closest(".speed-pick")) {
    ui.speedMenu = false;
    if (!event.target.closest("[data-act]")) {
      render();
      return;
    }
  }
  const node = event.target.closest("[data-act]");
  if (!node) return;
  const act = node.dataset.act;
  if (act === "draw") draw();
  else if (act === "dismiss-draw") dismissDraw();
  else if (act === "back") goBack();
  else if (act === "home") show("home");
  else if (act === "list") {
    ui.listTab = "beginner";
    ui.personalForm = false;
    show("list");
  }
  else if (act === "book") {
    ui.bookStudy = null;
    show("book");
  }
  else if (act === "book-review-start") startBookReview();
  else if (act === "book-roots-start") startBookRoots();
  else if (act === "book-study-exit") {
    ui.bookStudy = null;
    stopSpeaking();
    render();
  } else if (act === "book-reveal") {
    if (ui.bookStudy === "review") revealBookReview();
    else {
      if (ui.bookRootStudy) ui.bookRootStudy.revealed = true;
      render();
    }
  } else if (act === "book-rate") rateBookWord(node.dataset.rating);
  else if (act === "book-root-next") {
    if (ui.bookStudy === "roots" && ui.bookRootStudy?.revealed) {
      ui.bookRootStudy.index += 1;
      ui.bookRootStudy.revealed = false;
      stopSpeaking();
      render();
    }
  } else if (act === "book-root-review") {
    if (ui.bookRootStudy) startBookReview(ui.bookRootStudy.ids);
  } else if (act === "book-root-add") {
    if (!requireLoginToAddWord()) return;
    const related = relatedRootWords(
      store.words.find((word) => word.id === (ui.bookStudy === "review" ? ui.bookReview?.queue[ui.bookReview.index]?.id : ui.bookRootStudy?.ids[ui.bookRootStudy.index]))?.text,
      store.words
    ).find((word) => word.word === node.dataset.word);
    if (!related) return;
    try {
      const nextStore = { ...store, words: [...store.words] };
      const added = addEntries(nextStore, [{ text: related.word, zh: related.zh, note: "词根词缀学习" }]);
      store.words = nextStore.words;
      showToast(added.length ? `已加入生词本：${related.word}` : "生词本里已有这个词");
      render();
    } catch (err) {
      console.warn("同族词保存失败", err);
      showToast("无法保存，请检查浏览器存储空间");
    }
  }
  else if (act === "reports") show("reports");
  else if (act === "report-back") {
    closePracticeReportDetail();
    if (ui.practiceReportsLoad !== "ready") void loadPracticeReportsList();
    else render();
  } else if (act === "report-open") {
    void openPracticeReport(node.dataset.id);
  } else if (act === "report-sort") {
    ui.reportSort = ui.reportSort === "desc" ? "asc" : "desc";
    render();
  } else if (act === "report-view") {
    goToReportDetail(node.dataset.id);
  }
  else if (act === "start" && ui.scene) begin(ui.scene);
  else if (act === "scene-detail") {
    const id = node.dataset.id;
    if (personalScenes().some((s) => s.id === id)) {
      ui.sceneDetailId = id;
      ui.sceneDetailLoad = "idle";
      ui.sceneDetailData = null;
      ui.sceneDetailError = "";
      render();
    } else {
      void openOfficialSceneDetail(id);
    }
  } else if (act === "scene-detail-close") {
    closeSceneDetail();
    render();
  } else if (act === "pick") {
    const scene = resolveScene(node.dataset.id);
    if (scene) begin(scene);
  } else if (act === "list-tab") {
    ui.listTab = SCENE_TABS.some((tab) => tab.id === node.dataset.tab) ? node.dataset.tab : "beginner";
    ui.sceneCategory = "";
    ui.categoryFilterOpen = false;
    ui.personalForm = false;
    closeSceneDetail();
    render();
  } else if (act === "category-filter-toggle") {
    ui.categoryFilterOpen = !ui.categoryFilterOpen;
    render();
  } else if (act === "category-filter-pick") {
    ui.sceneCategory = node.dataset.category || "";
    ui.categoryFilterOpen = false;
    render();
  } else if (act === "personal-create") {
    ui.listTab = "personal";
    ui.personalForm = true;
    render();
  } else if (act === "personal-cancel") {
    ui.personalForm = false;
    render();
  } else if (act === "personal-import") {
    app.querySelector("#personal-import-input")?.click();
  } else if (act === "personal-delete") {
    event.stopPropagation();
    removePersonalScene(store, node.dataset.id);
    render();
    showToast("已删除");
  }
  else if (act === "again" && talk.scene) begin(talk.scene);
  else if (act === "analysis-member-hint") {
    showToast(MEMBER_ANALYSIS_HINT);
  } else if (act === "analysis-toggle") {
    if (!userLoggedIn()) {
      showToast(MEMBER_ANALYSIS_HINT);
      return;
    }
    if (!showTalkAnalysisToggle() || !talk.practiceSessionId) return;
    const enabled = node.checked;
    talk.analysisEnabled = enabled;
    render();
    void patchPracticeSessionAnalysis(talk.practiceSessionId, enabled).then(() => {
      if (enabled) showToast("从当前轮次开始记录");
    }).catch((err) => {
      console.warn("[analysis toggle]", err);
      talk.analysisEnabled = !enabled;
      showToast(err?.message || "无法更新分析开关");
      render();
    });
  } else if (act === "zh") {
    store.prefs.zh = !store.prefs.zh;
    saveState(store);
    render();
    if (store.prefs.zh) void ensureThreadZhTranslations();
  } else if (act === "hint") fillHintInput();
  else if (act === "mic") toggleMic();
  else if (act === "replay" || act === "replay-last") {
    const lines =
      act === "replay-last"
        ? displayedSpeakLines(lastAiLine())
        : [node.dataset.text || ""].filter((s) => String(s).trim());
    if (lines.length) speakLines(lines);
  } else if (act === "save-word") saveWord(node.dataset.word);
  else if (act === "keep-vocab") keepVocab();
  else if (act === "speak-word") {
    if (ui.view === "book") playBookWord(node.dataset.word || "");
    else speakLines([node.dataset.word || ""]);
  }
  else if (act === "remove-word") {
    removeWord(store, node.dataset.id);
    render();
  } else if (act === "talk-detail") {
    ui.speedMenu = false;
    ui.talkDetail = true;
    render();
    if (store.prefs.zh) void ensureThreadZhTranslations();
  } else if (act === "talk-detail-close") {
    ui.talkDetail = false;
    render();
  } else if (act === "speed-toggle") {
    ui.speedMenu = !ui.speedMenu;
    render();
  } else if (act === "pick-rate") {
    const rate = Number(node.dataset.rate);
    if (SPEAK_RATES.includes(rate)) {
      store.prefs.speakRate = rate;
      saveState(store);
    }
    ui.speedMenu = false;
    render();
  } else if (act === "profile-open") {
    if (ui.server) {
      ui.profileOpen = true;
      ui.profileNameEditing = false;
      ui.profileNameDraft = "";
      render();
    }
  } else if (act === "profile-close") {
    ui.profileOpen = false;
    ui.profileNameEditing = false;
    ui.profileNameDraft = "";
    render();
  } else if (act === "profile-pick-avatar") {
    app.querySelector("#profile-avatar-input")?.click();
  } else if (act === "profile-name-edit") {
    if (!userLoggedIn() || ui.profileNameEditing || ui.profileNameSaving) return;
    ui.profileNameEditing = true;
    ui.profileNameDraft = ui.server.username || ui.server.displayName;
    render();
    app.querySelector("#profile-display-name")?.focus();
  } else if (act === "auth-mode") {
    ui.authMode = ui.authMode === "login" ? "register" : "login";
    render();
  } else if (act === "auth-submit") {
    void submitAuth();
  } else if (act === "auth-logout") {
    void signOut();
  }
});

app.addEventListener("submit", (event) => {
  const bookForm = event.target.closest("form[data-act=book-check]");
  if (bookForm) {
    event.preventDefault();
    if (ui.bookReview) ui.bookReview.draft = bookForm.querySelector("[data-book-answer]").value;
    revealBookReview({ checkSpelling: true });
    return;
  }
  const form = event.target.closest("form[data-act=send]");
  if (form) {
    event.preventDefault();
    const input = form.elements.answer;
    const text = input.value.trim();
    talk.answerDraft = "";
    input.value = "";
    onAnswer(text);
    return;
  }
  const personal = event.target.closest("form[data-act=personal-save]");
  if (!personal) return;
  event.preventDefault();
  savePersonalFromForm(personal);
});

app.addEventListener(
  "pointerenter",
  (event) => {
    const btn = event.target.closest("button.w[data-word]");
    if (!btn) return;
    onWordPointerEnter(btn);
  },
  true
);

app.addEventListener(
  "pointerleave",
  (event) => {
    const btn = event.target.closest("button.w[data-word]");
    if (!btn) return;
    onWordPointerLeave(btn);
  },
  true
);

app.addEventListener(
  "scroll",
  (event) => {
    if (!activeWordBtn || !event.target.closest(".talk-drawer-thread")) return;
    showFloatWordTip(activeWordBtn);
  },
  true
);

app.addEventListener("change", (event) => {
  if (event.target.id === "personal-import-input") {
    importPersonalFile(event.target.files?.[0]);
    event.target.value = "";
  }
  if (event.target.id === "profile-avatar-input") {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void uploadProfileAvatar(file);
  }
});

async function saveProfileName() {
  if (!ui.profileOpen || !userLoggedIn() || !ui.profileNameEditing || ui.profileNameSaving) return;
  const name = ui.profileNameDraft;
  ui.profileNameSaving = true;
  render();
  try {
    const data = await patchProfile({ displayName: name });
    applyServerProfile(data);
    ui.profileNameEditing = false;
    ui.profileNameDraft = "";
    showToast("账号名已保存");
  } catch (err) {
    showToast(err?.message || "保存失败");
  } finally {
    ui.profileNameSaving = false;
    render();
    if (ui.profileOpen && ui.profileNameEditing) app.querySelector("#profile-display-name")?.focus();
  }
}

async function submitAuth() {
  const username = app.querySelector("#profile-display-name")?.value || "";
  const password = app.querySelector("#auth-password")?.value || "";
  ui.authBusy = true;
  render();
  try {
    const data = ui.authMode === "login"
      ? await loginAccount({ username, password })
      : await registerAccount({ username, password });
    applyServerProfile(data);
    ui.profileOpen = false;
    ui.authBusy = false;
    showToast(ui.authMode === "login" ? "登录成功" : "账号创建成功");
    render();
  } catch (err) {
    ui.authBusy = false;
    showToast(err?.message || "操作失败");
    render();
  }
}

async function signOut() {
  try {
    const data = await logoutAccount();
    applyServerProfile(data);
    ui.authMode = "register";
    ui.profileOpen = false;
    showToast("已退出登录");
    render();
  } catch (err) {
    showToast(err?.message || "退出失败");
  }
}

async function uploadProfileAvatar(file) {
  try {
    const data = await uploadAvatar(file);
    applyServerProfile(data);
    showToast("头像已更新");
    render();
  } catch (err) {
    showToast(err?.message || "上传失败");
  }
}

app.addEventListener("keydown", (event) => {
  if (event.target.id !== "profile-display-name" || event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
  if (!userLoggedIn() || !ui.profileNameEditing) return;
  event.preventDefault();
  ui.profileNameDraft = event.target.value;
  void saveProfileName();
});

app.addEventListener("input", (event) => {
  if (event.target.matches("[data-book-answer]")) {
    if (ui.bookStudy === "review" && ui.bookReview && !ui.bookReview.revealed) ui.bookReview.draft = event.target.value;
    return;
  }
  if (event.target.id === "profile-display-name" && ui.profileNameEditing) {
    ui.profileNameDraft = event.target.value;
    return;
  }
  if (event.target.matches("[data-report-search]")) {
    ui.reportQuery = event.target.value;
    const caret = event.target.selectionStart;
    render();
    const next = app.querySelector("[data-report-search]");
    if (next) {
      next.focus();
      next.setSelectionRange(caret, caret);
    }
    return;
  }
  if (!event.target.matches("[data-search]")) return;
  ui.query = event.target.value;
  const caret = event.target.selectionStart;
  render();
  const next = app.querySelector("[data-search]");
  if (next) {
    next.focus();
    next.setSelectionRange(caret, caret);
  }
});

async function initServerSession() {
  try {
    const data = await bootstrap();
    applyServerProfile(data);
    ui.serverBootError = "";
    try {
      ui.officialScenes = await fetchSceneList();
    } catch (listErr) {
      console.warn("[draw-english] scene list", listErr);
      ui.officialScenes = null;
    }
  } catch (err) {
    ui.server = null;
    ui.serverBootError =
      err?.message || "无法连接服务端会话（请用 npm start 打开站点，不要用纯静态服务器）。";
    console.warn("[draw-english] bootstrap failed", err);
  }
}

try {
  window.speechSynthesis?.getVoices?.();
  window.speechSynthesis?.addEventListener?.("voiceschanged", () => {
    if (talk.scene) talk.ttsVoice = pickNpcTtsVoice(talk.scene);
  });
  render();
  void initServerSession().then(() => render());
} catch (error) {
  const root = document.querySelector("#app");
  if (root) root.textContent = "页面没有画出来：" + (error && error.message ? error.message : error);
}
