const PAST = {
  go: "went",
  see: "saw",
  eat: "ate",
  buy: "bought",
  come: "came",
  make: "made",
  take: "took",
  get: "got",
  have: "had",
  do: "did",
  meet: "met",
  leave: "left",
  feel: "felt",
  drink: "drank",
  give: "gave",
  say: "said",
  tell: "told",
  pay: "paid",
  sit: "sat",
  find: "found",
  know: "knew",
  think: "thought",
  run: "ran",
  write: "wrote",
  speak: "spoke",
  is: "was",
  am: "was",
  are: "were",
  buyed: "bought",
  goed: "went",
  eated: "ate",
  taked: "took",
  drinked: "drank",
  seed: "saw",
  comed: "came",
  maked: "made",
  feeled: "felt",
  telled: "told",
  payed: "paid",
  speaked: "spoke",
  writed: "wrote",
};

const THIRD = {
  go: "goes",
  want: "wants",
  like: "likes",
  need: "needs",
  live: "lives",
  work: "works",
  have: "has",
  do: "does",
  say: "says",
  know: "knows",
  think: "thinks",
  feel: "feels",
  look: "looks",
  come: "comes",
  take: "takes",
  make: "makes",
  get: "gets",
  see: "sees",
  ask: "asks",
  try: "tries",
  leave: "leaves",
  call: "calls",
  use: "uses",
  start: "starts",
  help: "helps",
  sound: "sounds",
  cost: "costs",
  seem: "seems",
  open: "opens",
  close: "closes",
};

const TYPO = {
  tommorrow: ["tomorrow", "明天"],
  tommorow: ["tomorrow", "明天"],
  tomorow: ["tomorrow", "明天"],
  resturant: ["restaurant", "餐馆"],
  restaraunt: ["restaurant", "餐馆"],
  becuase: ["because", "因为"],
  becasue: ["because", "因为"],
  beacuse: ["because", "因为"],
  freind: ["friend", "朋友"],
  peaple: ["people", "人们"],
  peopl: ["people", "人们"],
  beautifull: ["beautiful", "好看的"],
  intersting: ["interesting", "有意思的"],
  intresting: ["interesting", "有意思的"],
  reciept: ["receipt", "收据"],
  reciept: ["receipt", "收据"],
  recieve: ["receive", "收到"],
  seperate: ["separate", "分开的"],
  definately: ["definitely", "肯定"],
  recomend: ["recommend", "推荐"],
  avaliable: ["available", "有空的"],
  apointment: ["appointment", "预约"],
  confortable: ["comfortable", "舒服的"],
  nieghbor: ["neighbor", "邻居"],
  headacke: ["headache", "头疼"],
  stomache: ["stomach", "胃"],
  medecine: ["medicine", "药"],
  alergy: ["allergy", "过敏"],
  delious: ["delicious", "好吃的"],
  chocolat: ["chocolate", "巧克力"],
  sandwhich: ["sandwich", "三明治"],
  breakfest: ["breakfast", "早餐"],
  bathrom: ["bathroom", "洗手间"],
  librery: ["library", "图书馆"],
  pakage: ["package", "包裹"],
  scedule: ["schedule", "日程"],
  scheldule: ["schedule", "日程"],
  vegtable: ["vegetable", "蔬菜"],
  whith: ["with", "和"],
  teh: ["the", "这个"],
  taht: ["that", "那个"],
  adn: ["and", "和"],
  yuo: ["you", "你"],
  pls: ["please", "请"],
  plz: ["please", "请"],
  u: ["you", "你"],
  dont: ["don't", "不要 / 不"],
  cant: ["can't", "不能"],
  wont: ["won't", "不会"],
  im: ["I'm", "我是 / 我正在"],
  ive: ["I've", "我已经"],
  id: ["I'd", "我想 / 我会"],
  thats: ["that's", "那是"],
  whats: ["what's", "是什么"],
  youre: ["you're", "你是"],
};

const VOWEL_SOUND = /^(hour|honest|honor|heir)/i;
const CONSONANT_SOUND = /^(uni|use|user|ufo|euro|one|once)/i;
const TIME = /\b(yesterday|last night|last week|last weekend|last monday|last friday|ago)\b/i;
const MODAL = new Set(["will", "would", "can", "could", "should", "shall", "may", "might", "must", "to", "did", "didn't", "dont", "don't"]);
const ADVERB = new Set(["really", "just", "also", "always", "never", "still", "usually", "often", "already", "not"]);
const TINY = /^(yes|yeah|yep|no|nope|ok|okay|sure|thanks|thank you|hi|hello|hey)$/i;
const STOP = new Set(
  "i i'm im i'd i've id we you he she it they a an the to of for and or but so if my your our their is am are was were be do did does this that just really very please yeah yes no ok okay well um uh like want wanted get got have has had with on in at from".split(
    " "
  )
);

const PRAISE = {
  warm: ["I like that.", "That helps.", "Oh, nice.", "I'm with you."],
  brisk: ["Got it.", "Okay.", "Perfect.", "Right."],
  playful: ["Ha, okay.", "Oh, fun.", "Nice one.", "I like it."],
  calm: ["I see.", "All right.", "That makes sense.", "Thank you."],
  kind: ["That's fine.", "Thank you for saying.", "I'm glad you said.", "Of course."],
};

const ECHO = [
  ["Just so I get it: {detail}. Did I hear you right?", "我顺着你的话说一遍，听对了吗？", "Yes, that's what I meant.", "Yes, that's what I meant."],
  ["So you're saying {detail}. Is that it?", "你是这个意思，对吗？", "Yes, that's it.", "Yes, that's it."],
  ["Okay — {detail}. Anything I should change?", "好，有要改的地方吗？", "No, that sounds right.", "No, that sounds right."],
  ["I want to stay with what you said: {detail}. Close enough?", "我想接着你的话往下聊，差不多吗？", "Yes, close enough.", "Yes, close enough."],
];

function tidy(raw) {
  return String(raw || "")
    .replace(/\s+/g, " ")
    .replace(/\s+([?.!,])/g, "$1")
    .trim();
}

function tokenize(text) {
  return text.match(/[A-Za-z]+(?:'[A-Za-z]+)?|[0-9]+|[^A-Za-z0-9\s]/g) || [];
}

function joinTokens(tokens) {
  let out = "";
  for (const token of tokens) {
    if (!out) out = token;
    else if (/^[.,!?;:]$/.test(token)) out += token;
    else out += ` ${token}`;
  }
  return out;
}

function note(notes, words, item) {
  if (notes.length < 3) notes.push({ zh: item.zh, say: item.say });
  if (item.word) {
    words.push({ kind: "word", text: item.word, note: item.zh });
  }
}

export function extractDetail(text) {
  const weak = new Set(["right", "here", "there", "yes", "no", "ok", "okay", "thanks", "everything", "something", "just", "fine", "sure", "good", "work"]);
  let t = tidy(text).replace(/[.!?,]+/g, " ").replace(/\s+/g, " ").trim();
  t = t.replace(/^(yes|yeah|yep|no|nope|ok|okay|sure|well|um|uh)\b\s*/i, "");
  t = t.replace(/\b(please|thanks|thank you)\b/gi, "").replace(/\s+/g, " ").trim();
  if (!t || TINY.test(t)) return "";
  t = t.replace(/^(i am|i'm|i would|i'd|i will|i'll|we are|we're|i)\s+/i, "");
  t = t.replace(/^(really\s+)?(like|want|need|have|get|order)\s+/i, "");
  t = t.replace(/^(that|this|it)\s+(is|was)\s+/i, "");
  t = t.replace(/^(it|that|this)\s+/i, "");
  t = t.replace(/\s+/g, " ").trim();
  if (!t) return "";
  const parts = t.split(" ").filter(Boolean).slice(0, 6);
  if (parts.length === 1 && weak.has(parts[0].toLowerCase())) return "";
  let detail = parts.join(" ");
  if (!/^I\b/.test(detail)) detail = detail.charAt(0).toLowerCase() + detail.slice(1);
  return detail;
}

export function hasKeyword(text, keyword) {
  const kw = String(keyword || "").trim().toLowerCase();
  if (!kw) return false;
  if (kw === "to go") return /\bto go\b(?!\s+to\b)/i.test(text);
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`, "i").test(text);
}

function fixArticles(tokens, notes, words) {
  for (let i = 0; i < tokens.length - 1; i++) {
    if (!/^(a|an)$/i.test(tokens[i])) continue;
    const next = tokens[i + 1];
    if (!/^[A-Za-z]/.test(next)) continue;
    const wantsAn = VOWEL_SOUND.test(next) || (/^[aeiou]/i.test(next) && !CONSONANT_SOUND.test(next));
    const currentAn = tokens[i].toLowerCase() === "an";
    if (wantsAn && !currentAn) {
      tokens[i] = tokens[i] === "A" ? "An" : "an";
      note(notes, words, {
        zh: `${next} 的发音以元音开头，前面用 an。`,
        say: `Say an ${next}, not a ${next}.`,
        word: next,
      });
    } else if (!wantsAn && currentAn) {
      tokens[i] = tokens[i] === "An" ? "A" : "a";
      note(notes, words, {
        zh: `${next} 前面用 a。`,
        say: `Say a ${next}, not an ${next}.`,
        word: next,
      });
    }
  }
}

function applyPhraseFixes(text, notes, words) {
  const rules = [
    [/\bi very like\b/gi, "I really like", "very 不修饰 like，说 really like。", "Say really like, not very like.", "really"],
    [/\bvery like\b/gi, "really like", "very 不修饰 like，说 really like。", "Say really like, not very like.", "really"],
    [/\bvery love\b/gi, "really love", "very 不修饰 love，说 really love。", "Say really love.", "love"],
    [/\bvery enjoy\b/gi, "really enjoy", "very 不修饰 enjoy，说 really enjoy。", "Say really enjoy.", "enjoy"],
    [/\bmore better\b/gi, "better", "better 已经是比较级，前面不用 more。", "Say better, not more better.", "better"],
    [/\bmore easier\b/gi, "easier", "easier 本身就是比较级。", "Say easier, not more easier.", "easier"],
    [/\bmore cheaper\b/gi, "cheaper", "cheaper 本身就是比较级。", "Say cheaper, not more cheaper.", "cheaper"],
    [/\bmore bigger\b/gi, "bigger", "bigger 本身就是比较级。", "Say bigger, not more bigger.", "bigger"],
    [/\bi am agree\b/gi, "I agree", "agree 是动词，不说 I am agree。", "Say I agree.", "agree"],
    [/\bi'm agree\b/gi, "I agree", "agree 是动词，不说 I'm agree。", "Say I agree.", "agree"],
    [/\bi am not agree\b/gi, "I don't agree", "否定要说 I don't agree。", "Say I don't agree.", "agree"],
    [/\b(he|she|it) don't\b/gi, "$1 doesn't", "he / she / it 后面用 doesn't。", "Say doesn't.", "doesn't"],
    [/\b(he|she|it) dont\b/gi, "$1 doesn't", "he / she / it 后面用 doesn't。", "Say doesn't.", "doesn't"],
    [/\bi not ([a-z]+)/gi, "I don't $1", "否定实义动词要用 don't。", "Say I don't, not I not.", "don't"],
    [/\bi no ([a-z]+)/gi, "I don't $1", "I no 后面直接加动词不自然，用 I don't。", "Say I don't.", "don't"],
    [/\b(want|need|hope|plan|wish) (go|eat|buy|see|make|take|get|come|drink|have|do|meet|leave|speak|tell|pay|sit|find)\b/gi, "$1 to $2", "want、need、hope、plan 后面接动词时要加 to。", "Put to before the verb.", "to"],
    [/\b(can|could|should|will|would|must) to ([a-z]+)/gi, "$1 $2", "can、should、will 后面的动词不用加 to。", "Don't put to after can or will.", "can"],
    [/\bgo to home\b/gi, "go home", "home 在这里前面不加 to。", "Say go home.", "home"],
    [/\breturn back\b/gi, "go back", "return 已经有回来的意思，不必再加 back。", "Say go back.", "back"],
    [/\bdiscuss about\b/gi, "discuss", "discuss 后面直接接事情，不加 about。", "Say discuss, not discuss about.", "discuss"],
    [/\btoo much (expensive|big|small|hot|cold|spicy|sweet|late|early|tired|busy)\b/gi, "too $1", "too much 后面接名词；形容词前面用 too。", "Say too, not too much, before an adjective.", "too"],
    [/\binformations\b/gi, "information", "information 不可数，不加 s。", "Say information.", "information"],
    [/\badvices\b/gi, "advice", "advice 不可数，不加 s。", "Say advice.", "advice"],
    [/\bfurnitures\b/gi, "furniture", "furniture 不可数，不加 s。", "Say furniture.", "furniture"],
    [/\bi have (\d+) years old\b/gi, "I am $1 years old", "说年龄用 I am，不用 I have。", "Say I am, not I have, for age.", "years"],
    [/\bhow long time\b/gi, "how long", "how long 已经表示多久，不必再加 time。", "Say how long.", "long"],
    [/\bopen the light\b/gi, "turn on the light", "开灯说 turn on the light。", "Say turn on the light.", "light"],
    [/\bclose the light\b/gi, "turn off the light", "关灯说 turn off the light。", "Say turn off the light.", "light"],
    [/\beat medicine\b/gi, "take medicine", "吃药说 take medicine。", "Say take medicine.", "medicine"],
    [/\byesterday night\b/gi, "last night", "昨晚说 last night。", "Say last night.", "night"],
    [/\bin last (week|month|year|night)\b/gi, "last $1", "last week 这类前面不加 in。", "Don't put in before last week.", "last"],
    [/\bthanks you\b/gi, "thank you", "说 thank you。", "Say thank you.", "thank"],
    [/\blook forward to see\b/gi, "look forward to seeing", "look forward to 后面接动词 ing。", "Say looking forward to seeing.", "seeing"],
    [/\bchilds\b/gi, "children", "child 的复数是 children。", "Say children.", "children"],
    [/\bpeoples\b/gi, "people", "people 已经是复数。", "Say people.", "people"],
    [/\bi very (tired|hungry|busy|happy|sorry|late|thirsty|nervous|excited)\b/gi, "I'm really $1", "形容词前面需要 I'm。", "Say I'm really, not I very.", "I'm"],
    [/\bi (tired|hungry|busy|happy|sorry|late|thirsty|nervous|ready|fine|okay)\b/gi, "I'm $1", "描述自己的状态时，形容词前要有 I'm。", "Say I'm before the adjective.", "I'm"],
  ];

  let next = text;
  for (const [pattern, to, zh, say, word] of rules) {
    if (!pattern.test(next)) continue;
    next = next.replace(pattern, to);
    note(notes, words, { zh, say, word });
  }
  return next;
}

function fixTokens(tokens, notes, words, timeMarker) {
  for (let i = 0; i < tokens.length; i++) {
    const raw = tokens[i];
    const lower = raw.toLowerCase();
    if (TYPO[lower] && /^[A-Za-z']+$/.test(raw)) {
      const [better, zh] = TYPO[lower];
      if (better.toLowerCase() !== lower) {
        tokens[i] = better;
        note(notes, words, { zh: `${raw} 要写成 ${better}（${zh}）。`, say: `Say ${better}.`, word: better });
      }
    }
  }

  if (timeMarker) {
    for (let i = 0; i < tokens.length; i++) {
      const lower = tokens[i].toLowerCase();
      const prev = (tokens[i - 1] || "").toLowerCase();
      if (!PAST[lower] || MODAL.has(prev)) continue;
      if (["went", "saw", "ate", "bought", "came", "made", "took", "got", "had", "did", "was", "were"].includes(lower)) continue;
      if (lower.endsWith("ed") && !PAST[lower]) continue;
      const better = PAST[lower];
      if (better && better !== lower) {
        tokens[i] = better;
        note(notes, words, {
          zh: `句子里有过去的时间，${lower} 要改成 ${better}。`,
          say: `Say ${better}, because this is in the past.`,
          word: better,
        });
        break;
      }
    }
  }

  const subject = (tokens[0] || "").toLowerCase();
  if (["he", "she", "it"].includes(subject) && !timeMarker) {
    let verbAt = 1;
    while (ADVERB.has((tokens[verbAt] || "").toLowerCase())) verbAt += 1;
    const verb = (tokens[verbAt] || "").toLowerCase();
    const prev = (tokens[verbAt - 1] || "").toLowerCase();
    if (THIRD[verb] && !MODAL.has(prev) && !verb.endsWith("s")) {
      tokens[verbAt] = THIRD[verb];
      note(notes, words, {
        zh: `${tokens[0]} 后面的动词用 ${THIRD[verb]}。`,
        say: `Say ${THIRD[verb]}.`,
        word: THIRD[verb],
      });
    }
  }
  fixArticles(tokens, notes, words);
}

function capitalizeSentence(text) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** 上大模型纠错后再改为 true；关闭时不改写法、不向对话里拼纠错话术 */
export const LANGUAGE_COACH_ENABLED = false;

export function correctText(raw, beat, options = {}) {
  const rulesOn = options.rules === true || LANGUAGE_COACH_ENABLED;
  const original = tidy(raw);
  const notes = [];
  const words = [];
  if (!original) {
    return {
      original,
      corrected: "",
      meaningful: false,
      expanded: false,
      notes: rulesOn
        ? [{ zh: "先用英语说一点，一个词也可以。", say: "Say a few words in English." }]
        : [],
      words: [],
      empty: true,
      chinese: false,
    };
  }

  const chinese = /[\u4e00-\u9fff]/.test(original);
  if (chinese) {
    return {
      original,
      corrected: original,
      meaningful: false,
      expanded: false,
      notes: rulesOn ? [{ zh: "这轮试着用英语说。可以很短。", say: "Try that in English." }] : [],
      words: [],
      empty: false,
      chinese: true,
    };
  }

  if (!rulesOn) {
    return {
      original,
      corrected: original,
      meaningful: false,
      expanded: false,
      notes: [],
      words: [],
      empty: false,
      chinese: false,
    };
  }
  let working = original;
  working = working.replace(/\bi\b/g, "I");
  if (working !== original && !chinese) {
    note(notes, words, { zh: "英语里的 I 永远大写。", say: "Capital I.", word: "I" });
  }
  working = applyPhraseFixes(working, notes, words);
  const tokens = tokenize(working);
  fixTokens(tokens, notes, words, TIME.test(working));
  working = capitalizeSentence(joinTokens(tokens));

  const contentWords = original.split(/\s+/).filter(Boolean);
  const bare = contentWords.length <= 3 && !/^(i|we|he|she|they|it|it's|its|my|we|you)\b/i.test(original);
  let expanded = false;
  if (!chinese && bare && beat?.model && !TINY.test(original)) {
    const fragment = original.toLowerCase();
    const modelHasIt = beat.model.toLowerCase().includes(fragment.replace(/[.!?]/g, ""));
    const keyHit = (beat.keywords || []).some((keyword) => hasKeyword(original, keyword) || fragment.includes(String(keyword).toLowerCase()));
    if (modelHasIt || keyHit) {
      working = beat.model;
      expanded = true;
      notes.unshift({ zh: "词用对了。试着说成完整的一句。", say: "Good word. Here is a full sentence." });
    }
  }

  const meaningful = notes.length > 0 && working.toLowerCase() !== original.toLowerCase();
  const dedup = [];
  const seen = new Set();
  for (const item of words) {
    const key = item.text.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    dedup.push(item);
  }
  return {
    original,
    corrected: working,
    meaningful: meaningful || expanded || chinese,
    expanded,
    notes: notes.slice(0, 2),
    words: dedup,
    empty: false,
    chinese,
  };
}

function pick(list, n) {
  return list[Math.abs(n) % list.length];
}

export function fillQuestion(beat, detail) {
  if (!beat) return "";
  if (beat.q.includes("{detail}")) {
    if (!detail) return beat.fallback || beat.q.replace(/\{detail\}/g, "that");
    return beat.q.replaceAll("{detail}", detail);
  }
  return beat.q;
}

function bridge(trait, detail, correction, n, echoing) {
  const praise = pick(PRAISE[trait] || PRAISE.warm, n);
  if (correction.meaningful) {
    if (echoing || !detail) return "Thanks, I understand.";
    return `Thanks. So, ${detail}.`;
  }
  if (echoing || !detail || TINY.test(detail)) return praise;
  return `${praise} So, ${detail}.`;
}

export function isLearnerQuestion(text) {
  const t = tidy(text);
  return /^(what|where|when|why|how|do you|are you|can you|could you|would you)\b/i.test(t);
}

export function planConversationStep({ scene, asked, previousUser, userText, answerCount, trait }) {
  const askedSet = new Set(asked);
  const current = scene.turns[asked[asked.length - 1]] || scene.turns[0];
  const correction = correctText(userText, current);
  const source = correction.corrected || correction.original;
  const detail = extractDetail(source);
  const corpus = `${previousUser || ""} ${source}`;
  const skipped = [];
  let nextIndex = -1;

  if (!correction.empty && !correction.chinese && answerCount < 10) {
    if (scene.scripted || scene.arc === "script") {
      const cur = asked[asked.length - 1] ?? 0;
      nextIndex = cur + 1 < scene.turns.length ? cur + 1 : -1;
    } else {
      for (let i = 0; i < scene.turns.length; i++) {
        if (askedSet.has(i) || skipped.includes(i)) continue;
        const beat = scene.turns[i];
        if (beat.echo && (correction.meaningful || !detail)) {
          skipped.push(i);
          continue;
        }
        const keys = beat.keywords || [];
        if (keys.length && keys.some((keyword) => hasKeyword(corpus, keyword))) {
          skipped.push(i);
          continue;
        }
        nextIndex = i;
        break;
      }
    }
  }

  const done = correction.empty || correction.chinese ? false : nextIndex < 0 || answerCount >= 10;
  let characterLine = "";
  let questionZh = "";
  const scripted = scene.scripted || scene.arc === "script";
  if (done && !correction.empty && !correction.chinese) {
    characterLine = "";
    questionZh = "";
  } else if (correction.empty || correction.chinese) {
    if (LANGUAGE_COACH_ENABLED) {
      const sample = current?.model ? ` You could say: ${current.model}` : "";
      characterLine = `I want to hear it in English.${sample}`;
    } else if (correction.empty) {
      characterLine = current?.q || "Say a few words in English when you're ready.";
    } else {
      characterLine = current?.q || "Try that in English when you're ready.";
    }
    questionZh = current?.zh || "";
    nextIndex = -1;
  } else {
    const beat = scene.turns[nextIndex];
    const question = fillQuestion(beat, detail);
    if (scripted || !LANGUAGE_COACH_ENABLED) {
      characterLine = question;
    } else {
      const back = isLearnerQuestion(userText) && scene.aside ? `${scene.aside} ` : "";
      const tone = trait || scene.trait;
      characterLine = `${back}${bridge(tone, detail, correction, scene.n, beat.echo)} ${question}`.replace(/\s+/g, " ").trim();
    }
    questionZh = beat.zh;
  }

  return { correction, detail, nextIndex, skipped, done: done && !correction.empty && !correction.chinese, characterLine, questionZh };
}

export function echoBeat(n) {
  const [q, zh, model, hint] = ECHO[Math.abs(n) % ECHO.length];
  return {
    q,
    zh,
    model,
    hint,
    keywords: [],
    fallback: "Can you say the main point in one short sentence?",
    echo: true,
  };
}

export { PRAISE };
