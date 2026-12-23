import { SCENES, sceneFromLists, vocabLookup, TRAIT_ZH, TRAIT_KEYS, TRAIT_SHORT } from "./scenarios.js";
import { portraitSVG } from "./characters.js";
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

const app = document.querySelector("#app");
const store = loadState();
const ui = {
  view: "home",
  drawing: false,
  scene: null,
  query: "",
  listTab: "official",
  personalForm: false,
  listSceneDetail: null,
  returnTo: null,
  talkDetail: false,
  speedMenu: false,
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
  };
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

function resolveScene(id) {
  return sceneFromLists(id, personalScenes());
}

function meaning(word, scene) {
  return vocabHit(word, scene)?.zh || vocabLookup(word, scene?.id, personalScenes())?.zh || "";
}

function wordIpa(word, scene) {
  return vocabHit(word, scene)?.ipa || vocabLookup(word, scene?.id, personalScenes())?.ipa || "";
}

function enrichBookEntry(entry) {
  if ((entry.kind || "word") !== "word") return entry;
  const hit = vocabLookup(entry.text, entry.sceneId, personalScenes());
  return {
    ...entry,
    zh: entry.zh || hit?.zh || "",
    ipa: entry.ipa || hit?.ipa || "",
  };
}

function bookEntryMeta(item) {
  const hit = vocabLookup(item.text, item.sceneId, personalScenes());
  const ipa = item.ipa || hit?.ipa || "";
  const manual =
    item.note === "本场景的词" || item.note === "你在句子里点过，标成不熟";
  const zh = hit?.zh || (manual ? item.zh || "" : "");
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
  hideFloatWordTip();
  if (ui.view === "talk") captureAnswerDraft();
  if (ui.view === "home") app.innerHTML = homeHtml();
  else if (ui.view === "list") app.innerHTML = listHtml();
  else if (ui.view === "book") app.innerHTML = bookHtml();
  else app.innerHTML = talkHtml();
  if (ui.view === "book") {
    requestAnimationFrame(() => hydrateBookPhonetics());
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

function homeHtml() {
  const scene = ui.scene;
  return `<div class="home">
    <header class="topbar">
      <div class="brand"><b>听你说</b><span>摇一支，开口说，练起来</span></div>
      <nav class="nav">
        <button class="ghost" data-act="list">全部场景</button>
        <button class="ghost" data-act="book">生词本</button>
      </nav>
    </header>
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
  return `<div class="kicker"><span class="pill">${esc(scene.cat)}签</span><span class="result-level">难度：${esc(scene.level)}</span></div>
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

function sceneDialogueEnHtml(scene) {
  const npc = scene.name || "Speaker";
  const turns = scene.turns || [];
  if (!turns.length) {
    const bits = [];
    if (scene.opening) bits.push(`<p class="script-line"><b>${esc(npc)}:</b> ${esc(scene.opening)}</p>`);
    if (scene.model0) bits.push(`<p class="script-line script-you"><b>You:</b> ${esc(scene.model0)}</p>`);
    return bits.length ? `<div class="scene-script-en">${bits.join("")}</div>` : `<p class="quiet">—</p>`;
  }
  const lines = turns.flatMap((turn) => [
    `<p class="script-line"><b>${esc(npc)}:</b> ${esc(turn.q)}</p>`,
    `<p class="script-line script-you"><b>You:</b> ${esc(turn.model)}</p>`,
  ]);
  return `<div class="scene-script-en">${lines.join("")}</div>`;
}

function sceneDetailPanelHtml(scene) {
  return `<div class="scene-detail-stack" data-scene-detail>
    <button type="button" class="scene-detail-backdrop" data-act="scene-detail-close" aria-label="关闭"></button>
    <section class="panel scene-detail-panel">
      <button type="button" class="home-panel-close" data-act="scene-detail-close" aria-label="关闭">×</button>
      <div class="result-body scene-detail-body">
        <h2>${esc(scene.titleZh)}</h2>
        <dl class="result-meta">
          <div><dt>出场人物</dt><dd>${esc(scene.name)}（${esc(scene.roleZh)}）</dd></div>
          <div><dt>场景</dt><dd>${esc(scene.placeZh)}</dd></div>
          <div><dt>对话梗概</dt><dd>${esc(scene.goalZh)}</dd></div>
        </dl>
        ${scene.vocab?.length ? `<p class="scene-detail-label">场景词汇</p><div class="chips">${sceneVocabChipsHtml(scene)}</div>` : ""}
        <p class="scene-detail-label">对话详情</p>
        ${sceneDialogueEnHtml(scene)}
      </div>
      <div class="scene-detail-foot">
        <button type="button" class="solid" data-act="pick" data-id="${esc(scene.id)}">开始练习</button>
      </div>
    </section>
  </div>`;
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
  const official = ui.listTab === "official";
  const blocks = official ? sceneListBlocks(SCENES, q) : "";
  const body = official ? blocks || `<p class="empty">没有找到。</p>` : listPersonalBody(q);
  const subtitle = official ? "点卡片看设定，点右上角「练习」开练" : "自己创建或导入的场景";
  const detailScene =
    official && ui.listSceneDetail ? resolveScene(ui.listSceneDetail) : null;
  const detail = detailScene ? sceneDetailPanelHtml(detailScene) : "";
  return `<div class="home">
    <header class="topbar">
      <div class="brand"><b>全部场景</b><span>${subtitle}</span></div>
      <button class="ghost" data-act="home">返回</button>
    </header>
    <div class="list-wrap">
      ${!ui.personalForm ? `<input class="search" data-search placeholder="搜场景、人物、地点" value="${esc(ui.query)}" />` : ""}
      <div class="list-tabs" role="tablist">
        <button type="button" class="tiny toggle" role="tab" aria-pressed="${official}" data-act="list-tab" data-tab="official">官方</button>
        <button type="button" class="tiny toggle" role="tab" aria-pressed="${!official}" data-act="list-tab" data-tab="personal">个人</button>
      </div>
      ${body}
    </div>
    ${detail}
  </div>`;
}

function bookHtml() {
  const words = store.words.filter((item) => (item.kind || "word") === "word");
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
    <header class="topbar">
      <div class="brand"><b>生词本</b><span>共 ${words.length} 个词 · 英文、音标、中文释义</span></div>
      <button class="ghost" data-act="home">返回</button>
    </header>
    <div class="book-wrap">
      ${rows || `<p class="empty">这里还是空的。摇一支签，说错或点一个词，它就会留下。</p>`}
    </div>
  </div>`;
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
  return `<input name="answer" class="composer-field" autocomplete="off" placeholder="${esc(answerInputPlaceholder())}" value="${escAttr(talk.answerDraft)}" />`;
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

function traitPickerHtml(scene) {
  const active = talk.trait || scene.trait;
  const options = TRAIT_KEYS.map((key) => {
    const label =
      key === scene.trait ? `默认风格（${TRAIT_SHORT[key]}）` : `${TRAIT_SHORT[key]} · ${TRAIT_ZH[key]}`;
    return `<option value="${key}" ${active === key ? "selected" : ""}>${esc(label)}</option>`;
  }).join("");
  return `<section class="trait-pick">
    <label class="trait-label" for="trait-select">对方风格设置</label>
    <select id="trait-select" class="trait-select" data-act="pick-trait">${options}</select>
  </section>`;
}

function talkDetailHtml(scene, parts) {
  return `<div class="talk-drawer-pane">
      <div class="talk-drawer-head">
        <h3>对话详情</h3>
        <button type="button" class="ghost tiny" data-act="talk-detail-close" aria-label="关闭">关闭</button>
      </div>
      <div class="talk-drawer-kicker"><span class="pill">${esc(scene.cat)}签</span><span class="result-level">难度：${esc(scene.level)}</span></div>
      <h4 class="talk-drawer-title">${esc(scene.titleZh)}</h4>
      <dl class="result-meta talk-drawer-meta">
        <div><dt>出场人物</dt><dd>${esc(scene.name)}（${esc(scene.roleZh)}）</dd></div>
        <div><dt>场景</dt><dd>${esc(scene.placeZh)}</dd></div>
        <div><dt>对话梗概</dt><dd>${esc(scene.goalZh)}</dd></div>
      </dl>
      ${traitPickerHtml(scene)}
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
  const thread = talk.msgs.filter((msg) => msg.who !== "ok").map(msgHtml).join("");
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
          <button type="button" class="ghost tiny" data-act="again">重新开始</button>
          <button type="button" class="ghost tiny" data-act="talk-detail" aria-expanded="${drawerOpen}">对话详情</button>
        </div>
      </header>
      <div class="talk-stage">
        <div class="talk-hero talk-hero-solo">
          <h2 class="talk-name">${esc(scene.name)}</h2>
          <div class="character talk-portrait ${talk.speaking ? "speaking" : ""}">${portraitSVG(scene, talk.speaking)}</div>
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
  if (sceneIsScripted(talk.scene)) return talk.scene.turns?.length || 1;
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
  const targets = [];
  const texts = [];
  for (const m of talk.msgs) {
    if (m.who !== "me" && m.who !== "ai") continue;
    const text = String(m.text || "").trim();
    if (!text || String(m.zh || "").trim() || textLooksChinese(text)) continue;
    targets.push(m);
    texts.push(text);
  }
  if (!texts.length) return;
  try {
    const translated = await translateTexts(texts);
    targets.forEach((m, i) => {
      if (translated[i]) m.zh = translated[i];
    });
    if (ui.view === "talk") render();
  } catch (err) {
    console.warn("对话中文翻译失败", err);
  }
}

async function attachMsgZhIfNeeded(msg) {
  if (!store.prefs.zh || !msg) return;
  const text = String(msg.text || "").trim();
  if (!text || String(msg.zh || "").trim() || textLooksChinese(text)) return;
  try {
    const [zh] = await translateTexts([text]);
    if (zh) {
      msg.zh = zh;
      if (ui.view === "talk") render();
    }
  } catch (err) {
    console.warn("用户句翻译失败", err);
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
    const from = msg.original
      ? `<p class="fix-from">你说的：<span>${esc(msg.original)}</span></p>`
      : "";
    return `<article class="log-item log-fix"><header class="log-who">纠错</header><div class="fix">${from}<p class="fix-label">建议说法</p><strong>${esc(msg.corrected)}</strong>${lines}</div></article>`;
  }
  const zh = store.prefs.zh && msg.zh ? `<span class="zh">${esc(msg.zh)}</span>` : "";
  return `<article class="log-item log-ai"><header class="log-who">${esc(npc)}</header><div class="bubble">${wordHtml(msg.text, talk.scene)}${zh}</div></article>`;
}

function fillHintInput() {
  const model = String(currentBeat()?.model || "").trim();
  if (!model) return;
  const input = app.querySelector("input[name=answer]");
  if (!input || input.disabled) return;
  talk.answerDraft = model;
  input.value = model;
  input.focus();
}

function currentBeat() {
  if (sceneIsScripted(talk.scene)) {
    return talk.scene?.turns?.[talk.beatIndex];
  }
  const index = talk.asked[talk.asked.length - 1];
  return talk.scene?.turns[index];
}

const TALK_DONE_PLACEHOLDER = "对话完结啦，你可以挑战其他签或者选择重新开始";

function answerInputPlaceholder() {
  if (talk.done) return TALK_DONE_PLACEHOLDER;
  const zh = String(currentBeat()?.modelZh || "").trim();
  if (zh) return `你可以用英语说"${zh}"`;
  return "用英语回答。短一点也没关系。";
}

function captureReturnState() {
  return {
    view: ui.view,
    listTab: ui.listTab,
    listSceneDetail: ui.listSceneDetail,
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
  ui.listTab = back.listTab ?? "official";
  ui.listSceneDetail = back.listSceneDetail ?? null;
  ui.personalForm = back.personalForm ?? false;
  ui.query = back.query ?? "";
  ui.scene = back.scene ?? null;
  ui.drawing = Boolean(back.drawing);
  show(back.view);
}

function show(view) {
  ui.view = view;
  if (view !== "talk") {
    stopSpeaking();
    ui.talkDetail = false;
    ui.speedMenu = false;
  }
  if (view !== "list") {
    ui.personalForm = false;
    ui.listSceneDetail = null;
  }
  render();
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
  const pool = SCENES.filter((scene) => scene.id !== exceptId);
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
  ui.listSceneDetail = null;
  ui.view = "talk";
  speakLines([opening.q]);
  void refreshTalkAi({ announce: sceneIsScripted(scene) });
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

  if (result.aiError) {
    talk.msgs.push({ who: "alert", zh: result.aiError });
  }

  if (result.fix && (result.fix.corrected || result.fix.notes?.length)) {
    talk.msgs.push({
      who: "fix",
      corrected: result.fix.corrected || "",
      notes: result.fix.notes || [],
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
    const msg = { who: "ai", text: line.text, zh: line.zh || "" };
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
  }

  if (spoken.length) speakLines(spoken);
  else render();
}

function remember(entries) {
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
  if (!text || talk.speaking || talk.done || talk.llmBusy) return;
  talk.msgs.push({ who: "me", text });
  void attachMsgZhIfNeeded(talk.msgs[talk.msgs.length - 1]);

  if (sceneIsScripted(talk.scene)) {
    talk.llmBusy = true;
    talk.answerDraft = "";
    render();
    void (async () => {
      try {
        const result = await handleUserTurn(talk, text, { wantZh: store.prefs.zh });
        applyScriptTurn(result);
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
    .split(/(?<=[.!?。！？；;\n])/)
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
  if (!talk.scene) return;
  remember(talk.scene.vocab.map((item) => ({ kind: "word", text: item.w, zh: item.zh, note: "本场景的词" })));
  render();
}

function saveWord(word) {
  const clean = String(word || "").trim();
  if (!clean) return;
  const scene = talk.scene || ui.scene;
  const hit = vocabHit(clean, scene) || vocabLookup(clean, scene?.id, personalScenes());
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
  else if (act === "list") show("list");
  else if (act === "book") show("book");
  else if (act === "start" && ui.scene) begin(ui.scene);
  else if (act === "scene-detail") {
    ui.listSceneDetail = node.dataset.id;
    render();
  } else if (act === "scene-detail-close") {
    ui.listSceneDetail = null;
    render();
  } else if (act === "pick") {
    const scene = resolveScene(node.dataset.id);
    if (scene) begin(scene);
  } else if (act === "list-tab") {
    ui.listTab = node.dataset.tab === "personal" ? "personal" : "official";
    ui.personalForm = false;
    ui.listSceneDetail = null;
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
  else if (act === "zh") {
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
  else if (act === "speak-word") speakLines([node.dataset.word || ""]);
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
  }
});

app.addEventListener("submit", (event) => {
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
    return;
  }
  const sel = event.target.closest("select[data-act=pick-trait]");
  if (!sel) return;
  const key = sel.value;
  if (TRAIT_KEYS.includes(key)) {
    talk.trait = key;
    render();
  }
});

app.addEventListener("input", (event) => {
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

try {
  window.speechSynthesis?.getVoices?.();
  window.speechSynthesis?.addEventListener?.("voiceschanged", () => {
    if (talk.scene) talk.ttsVoice = pickNpcTtsVoice(talk.scene);
  });
  render();
} catch (error) {
  const root = document.querySelector("#app");
  if (root) root.textContent = "页面没有画出来：" + (error && error.message ? error.message : error);
}
