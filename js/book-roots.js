// Explicit modern word-formation entries, not speculative etymological splits.
// No automatic prefix/suffix matching: an unknown word is intentionally unsupported.
const entries = [
  ["helpful", "help", "有帮助的", [["help", "词基：帮助"], ["-ful", "后缀：有……性质的"]], "help 加 -ful 形成形容词，表示有帮助的。"],
  ["unhelpful", "help", "没有帮助的", [["un-", "前缀：不"], ["help", "词基：帮助"], ["-ful", "后缀：有……性质的"]], "un- 否定 helpful，表示没有帮助的。"],
  ["helpless", "help", "无助的", [["help", "词基：帮助"], ["-less", "后缀：没有……的"]], "helpless 表示无助的，不等于 unhelpful（没有帮助的）。"],
  ["careful", "care", "小心的；仔细的", [["care", "词基：关心；注意"], ["-ful", "后缀：有……性质的"]], "careful 表示做事小心、注意细节。"],
  ["careless", "care", "粗心的", [["care", "词基：关心；注意"], ["-less", "后缀：没有……的"]], "care 加 -less，表示缺少注意，即粗心的。"],
  ["carefully", "care", "小心地；仔细地", [["careful", "词基：小心的"], ["-ly", "后缀：形成副词"]], "careful 加 -ly，说明动作进行的方式。"],
  ["useful", "use", "有用的", [["use", "词基：使用；用途"], ["-ful", "后缀：有……性质的"]], "useful 表示能派上用场的。"],
  ["useless", "use", "无用的", [["use", "词基：使用；用途"], ["-less", "后缀：没有……的"]], "useless 与 useful 意思相反。"],
  ["reuse", "use", "再次使用", [["re-", "前缀：再次"], ["use", "词基：使用"]], "re- 表示重复，reuse 就是再次使用。"],
  ["unhappy", "happy", "不开心的", [["un-", "前缀：不"], ["happy", "词基：开心的"]], "un- 否定 happy。"],
  ["happiness", "happy", "幸福；快乐", [["happy", "词基：开心的"], ["-ness", "后缀：状态或性质"]], "happy 加 -ness 变成名词，拼写时 y 变为 i。"],
  ["happily", "happy", "开心地", [["happy", "词基：开心的"], ["-ly", "后缀：形成副词"]], "happy 加 -ly 形成副词，拼写时 y 变为 i。"],
  ["teacher", "teach", "老师", [["teach", "词基：教"], ["-er", "后缀：做某事的人"]], "teach 加 -er，指教书的人。"],
  ["worker", "work", "工人；工作者", [["work", "词基：工作"], ["-er", "后缀：做某事的人"]], "work 加 -er，指工作的人。"],
  ["driver", "drive", "司机", [["drive", "词基：驾驶"], ["-er", "后缀：做某事的人"]], "drive 加 -er 时去掉词尾 e，成为 driver。"],
  ["visitor", "visit", "访客；游客", [["visit", "词基：参观；拜访"], ["-or", "后缀：做某事的人"]], "visit 加 -or，指来访或参观的人。"],
  ["payment", "pay", "付款；支付", [["pay", "词基：支付"], ["-ment", "后缀：行为或结果"]], "pay 加 -ment，形成表示支付行为或款项的名词。"],
  ["agreement", "agree", "协议；同意", [["agree", "词基：同意"], ["-ment", "后缀：行为或结果"]], "agree 加 -ment 形成名词。"],
  ["disagree", "agree", "不同意", [["dis-", "前缀：否定；相反"], ["agree", "词基：同意"]], "dis- 使 agree 的意思变为不同意。"],
  ["uncomfortable", "comfort", "不舒服的", [["un-", "前缀：不"], ["comfortable", "词基：舒服的"]], "un- 否定 comfortable，表示不舒服的。"],
  ["comfortable", "comfort", "舒服的；舒适的", [["comfort", "词基：舒适；安慰"], ["-able", "后缀：形成形容词"]], "comfortable 表示给人舒适感的，不能只按“能被安慰”理解。"],
  ["friendly", "friend", "友好的", [["friend", "词基：朋友"], ["-ly", "后缀：有……特点的"]], "这里 -ly 形成的是形容词，不是副词。"],
  ["friendship", "friend", "友谊", [["friend", "词基：朋友"], ["-ship", "后缀：关系或状态"]], "friendship 表示朋友之间的关系。"],
  ["rewrite", "write", "重写", [["re-", "前缀：再次"], ["write", "词基：写"]], "re- 表示再次，rewrite 就是重新写。"],
  ["writer", "write", "作家；作者", [["write", "词基：写"], ["-er", "后缀：做某事的人"]], "write 加 -er 时去掉词尾 e。"],
  ["reread", "read", "重读", [["re-", "前缀：再次"], ["read", "词基：读"]], "reread 表示再读一次。"],
  ["reader", "read", "读者", [["read", "词基：读"], ["-er", "后缀：做某事的人"]], "reader 指阅读的人。"],
  ["unfair", "fair", "不公平的", [["un-", "前缀：不"], ["fair", "词基：公平的"]], "这里 fair 的含义是公平的，un- 表示否定。"],
  ["impossible", "possible", "不可能的", [["im-", "前缀：不"], ["possible", "词基：可能的"]], "im- 是否定前缀的一种形式。"],
  ["politeness", "polite", "礼貌", [["polite", "词基：礼貌的"], ["-ness", "后缀：状态或性质"]], "polite 加 -ness，形成表示礼貌这一性质的名词。"],
  ["impolite", "polite", "不礼貌的", [["im-", "前缀：不"], ["polite", "词基：礼貌的"]], "im- 否定 polite，表示不礼貌的。"],
  ["quickly", "quick", "迅速地", [["quick", "词基：快的"], ["-ly", "后缀：形成副词"]], "quickly 说明动作进行得快。"],
  ["slowly", "slow", "慢慢地", [["slow", "词基：慢的"], ["-ly", "后缀：形成副词"]], "slowly 说明动作进行得慢。"],
];
const BASE_MEANINGS = { help: "帮助", care: "关心；注意", use: "使用", happy: "开心的", teach: "教", work: "工作", drive: "驾驶", visit: "参观；拜访", pay: "支付", agree: "同意", comfort: "舒适；安慰", friend: "朋友", write: "写", read: "读", fair: "公平的", possible: "可能的", polite: "礼貌的", quick: "快的", slow: "慢的" };
const lexicon = new Map(entries.map(([word, family, zh, parts, explanation]) => [word, { word, family, zh, parts, explanation }]));

export function rootEntry(word) {
  return lexicon.get(String(word || "").trim().toLowerCase()) || null;
}

export function rootWords(words) {
  return words.filter((word) => (word.kind || "word") === "word" && rootEntry(word.text));
}

export function relatedRootWords(word, bookWords = []) {
  const entry = rootEntry(word);
  if (!entry) return [];
  const known = new Set(bookWords.map((item) => item.text.toLowerCase()));
  const relatives = [{ word: entry.family, zh: BASE_MEANINGS[entry.family] }, ...[...lexicon.values()].filter((item) => item.family === entry.family)]
    .filter((item) => item.word !== entry.word)
    .map((item) => ({ word: item.word, zh: item.zh, inBook: known.has(item.word) }));
  return relatives.sort((a, b) => Number(b.inBook) - Number(a.inBook));
}
