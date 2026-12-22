import { echoBeat } from "./coach.js";

function beat(q, zh, model, hint, keywords = [], extra = {}) {
  return {
    q,
    zh,
    model,
    hint: hint || model,
    keywords,
    fallback: extra.fallback || q,
    echo: Boolean(extra.echo),
  };
}

function fromTuple(tuple, extra = {}) {
  if (!tuple) return null;
  const [q, zh, model, hint, keywords] = tuple;
  return beat(q, zh, model, hint, keywords || [], extra);
}

function vary(n, list) {
  return list[Math.abs(n || 0) % list.length];
}

function lastWord(phrase) {
  const parts = String(phrase || "")
    .replace(/[?.!,]/g, "")
    .trim()
    .split(/\s+/);
  return (parts[parts.length - 1] || "that").toLowerCase();
}

function echo(s) {
  return echoBeat(s.n || 0);
}

function closer(n, lines) {
  return vary(n, lines);
}

function drink(s) {
  const food = s.food || "a small snack";
  const foodKey = lastWord(food);
  return [
    echo(s),
    vary(s.n, [
      beat("Do you want that hot or iced?", "要热的还是冰的？", "I'd like it iced.", "I'd like it hot. / I'd like it iced.", ["hot", "iced", "warm"]),
      beat("Should I make it hot, or put ice in it?", "做成热的，还是加冰？", "Please put ice in it.", "Please put ice in it.", ["hot", "ice", "iced", "warm"]),
    ]),
    fromTuple(s.probes[0]),
    vary(s.n, [
      beat("What size should I make it?", "做多大杯？", "A medium, please.", "A small / medium / large, please.", ["small", "medium", "large"]),
      beat("Small, medium, or large?", "小杯、中杯，还是大杯？", "Medium, please.", "Small / medium / large, please.", ["small", "medium", "large"]),
    ]),
    fromTuple(s.twist) ||
      beat("Do you want milk in it?", "要加奶吗？", "Just a little milk, please.", "A little milk, please. / No milk, thanks.", ["milk", "oat", "soy", "black", "dairy"]),
    fromTuple(s.probes[1]),
    vary(s.n, [
      beat("Is this for here, or takeaway?", "在这儿喝，还是带走？", "For here, please.", "For here, please. / Takeaway, please.", ["for here", "takeaway", "take away", "to go"]),
      beat("Are you staying with us, or heading out?", "坐下来喝，还是带走？", "I'm heading out.", "I'm heading out. / I'll stay.", ["stay", "heading", "takeaway", "for here", "to go"]),
    ]),
    beat(
      `Do you want ${food} with that, or just the drink?`,
      "要不要再加一点吃的？",
      "Just the drink, thanks.",
      "Just the drink, thanks. / Yes, I'll take one.",
      [foodKey, "just the drink"]
    ),
    closer(s.n, [
      beat("Anything else I can get you?", "还要别的吗？", "That's everything, thanks.", "That's everything, thanks.", []),
      beat("Should I ring this up?", "我现在给你结账可以吗？", "Yes, please.", "Yes, please.", []),
    ]),
  ];
}

function dine(s) {
  const dish = s.dish || s.topic || "today's special";
  return [
    echo(s),
    vary(s.n, [
      beat("How many people are with you?", "你们几位？", "Just two, please.", "Just two. / It's just me.", ["one", "two", "three", "four", "just me", "alone"]),
      beat("Is it just you, or is someone joining?", "就你一位，还是还有人？", "Someone is joining me.", "Someone is joining me.", ["joining", "alone", "just me", "two", "friend"]),
    ]),
    fromTuple(s.probes[0]),
    beat(
      `Do you already know you want ${dish}, or should I suggest something?`,
      "已经想好了，还是要我推荐？",
      `I'd like ${dish}.`,
      "I'd like … / What do you suggest?",
      [lastWord(dish), "suggest", "recommend"]
    ),
    fromTuple(s.twist) ||
      beat("Any allergies I should tell the kitchen?", "厨房需要知道的过敏吗？", "No allergies.", "No allergies. / I'm allergic to …", ["allerg", "peanut", "none", "no allergies"]),
    fromTuple(s.probes[1]),
    vary(s.n, [
      beat("Still water, or sparkling?", "要无气的水，还是气泡水？", "Still water, please.", "Still water. / Sparkling, please.", ["still", "sparkling", "tap"]),
      beat("Can I get you a drink while you look?", "先给你上一杯喝的吗？", "Just water, please.", "Just water, please.", ["water", "tea", "wine", "beer", "drink"]),
    ]),
    beat("Would you like the checks together, or separate?", "账单合在一起，还是分开？", "Together, please.", "Together, please. / Separate, please.", ["together", "separate", "split"]),
    closer(s.n, [
      beat("Save any room for dessert?", "还留肚子吃甜点吗？", "Not this time, thanks.", "Not this time. / Yes, what do you have?", []),
      beat("Anything else before I send this in?", "下单前还有要加的吗？", "No, that's the order.", "No, that's the order.", []),
    ]),
  ];
}

function fix(s) {
  const item = s.topic || "the order";
  return [
    echo(s),
    beat(`Tell me about ${item}. What landed in front of you?`, "你拿到的是什么？", `I got ${item}.`, "I got …", [lastWord(item)]),
    fromTuple(s.probes[0]),
    fromTuple(s.twist) ||
      beat("What's wrong with it?", "问题出在哪儿？", "It's not what I ordered.", "It's cold. / It's not what I ordered.", ["cold", "wrong", "sweet", "missing", "spicy", "stale"]),
    fromTuple(s.probes[1]),
    beat("When did you notice?", "你什么时候发现的？", "Just now.", "Just now. / A few minutes ago.", ["now", "minute", "ago", "just"]),
    beat("What would you like me to do?", "你希望我怎么处理？", s.outcome || "Could you remake it, please?", "Could you remake it? / I'd like a refund.", ["remake", "refund", "exchange", "replace", "discount", "new"]),
    beat("Do you still have the receipt?", "小票还在吗？", "Yes, here it is.", "Yes, here it is. / I don't have it on me.", ["receipt", "here", "don't", "email"]),
    closer(s.n, [
      beat("I'll fix that. Anything else that felt off?", "我会处理。还有别的不顺吗？", "No, that was the only thing.", "No, that was the only thing.", []),
      beat("Give me a minute and I'll make it right. Can you wait here?", "给我一点时间，你在这儿等可以吗？", "Yes, I can wait.", "Yes, I can wait.", []),
    ]),
  ];
}

function shop(s) {
  const item = s.topic || "this";
  return [
    echo(s),
    beat(`Who is ${item} for?`, "这是给谁的？", "It's for me.", "It's for me. / It's a gift.", ["me", "gift", "friend", "mom", "dad", "sister", "brother"]),
    fromTuple(s.probes[0]),
    fromTuple(s.sizeBeat) ||
      beat("What size are you looking for?", "你找哪个尺码？", s.sizeModel || "A medium, if you have it.", "A medium. / I'm not sure of the size.", ["small", "medium", "large", "size", "sure"]),
    fromTuple(s.twist) ||
      beat("Any color you have in mind?", "有想好的颜色吗？", "Navy, if you have it.", "Navy. / Something dark.", ["navy", "black", "blue", "white", "red", "green", "color"]),
    fromTuple(s.probes[1]),
    beat("Do you want to try it on?", "要试一下吗？", "Yes, where's the fitting room?", "Yes, where's the fitting room?", ["try", "fitting", "no thanks", "later"]),
    beat("Do you have a budget I should stay inside?", "有预算上限吗？", "Around fifty dollars.", "Around … dollars.", ["dollar", "budget", "cheap", "under", "around"]),
    closer(s.n, [
      beat("Want me to hold one while you look around?", "要我先帮你留一件吗？", "Yes, please hold it.", "Yes, please hold it.", []),
      beat("Should I bring a second option, just in case?", "要不要再拿一个备选？", "Yes, one more option, please.", "Yes, one more option.", []),
    ]),
  ];
}

function returns(s) {
  const item = s.topic || "this";
  return [
    echo(s),
    beat(`What's going on with ${item}?`, "这件是什么情况？", s.reasonModel || "It doesn't fit.", "It doesn't fit. / It was a gift.", ["fit", "gift", "broken", "small", "large", "wrong", "changed"]),
    fromTuple(s.probes[0]),
    beat("When did you buy it?", "什么时候买的？", "Last Saturday.", "Last Saturday. / Yesterday.", ["yesterday", "last", "saturday", "week", "today", "monday"]),
    fromTuple(s.twist) ||
      beat("Do you have the receipt, or the card you used?", "有小票，或者当时的卡吗？", "I have the receipt.", "I have the receipt.", ["receipt", "card", "email", "phone"]),
    fromTuple(s.probes[1]),
    beat("Would you like an exchange, or a refund?", "换货，还是退款？", "A refund, please.", "An exchange, please. / A refund, please.", ["exchange", "refund"]),
    beat("Is it unworn, with the tags still on?", "还没穿过、吊牌还在吗？", "Yes, the tags are still on.", "Yes, the tags are still on.", ["tag", "unworn", "wore", "used"]),
    closer(s.n, [
      beat("Do you want the refund on the same card?", "退回原来的卡吗？", "Yes, the same card.", "Yes, the same card.", []),
      beat("Anything else you're returning today?", "今天还有别的要退吗？", "No, just this.", "No, just this.", []),
    ]),
  ];
}

function route(s) {
  const place = s.topic || "there";
  return [
    echo(s),
    beat(`You're heading to ${place}. Walking, or by transit?`, "走路去，还是坐车？", "By transit, please.", "I'm walking. / By transit.", ["walk", "transit", "bus", "train", "subway", "taxi", "drive"]),
    fromTuple(s.probes[0]),
    beat("About how soon do you need to be there?", "你大概多久之内要到？", "In about twenty minutes.", "In about twenty minutes. / I'm not in a rush.", ["minute", "hour", "rush", "soon", "o'clock"]),
    fromTuple(s.twist) ||
      beat("Do you already have a ticket or a pass?", "票或交通卡已经有了吗？", "I still need a ticket.", "I still need a ticket. / I have a pass.", ["ticket", "pass", "card", "need"]),
    fromTuple(s.probes[1]),
    beat("Want the step with the fewest changes?", "要换乘最少的走法吗？", "Yes, the simplest way.", "Yes, the simplest way.", ["simple", "fewest", "change", "direct"]),
    beat("Should I name a landmark so it's easier to spot?", "要我说一个好认的地标吗？", "Yes, a landmark would help.", "Yes, a landmark would help.", ["landmark", "sign", "station", "exit"]),
    closer(s.n, [
      beat("Want me to say the whole route one more time, slowly?", "要我再慢慢说一遍路线吗？", "Yes, one more time, please.", "Yes, one more time, please.", []),
      beat("Got it from here, or shall I walk you to the platform?", "你自己能找到，还是我带你到站台？", "I can find it from here.", "I can find it from here.", []),
    ]),
  ];
}

function neighbor(s) {
  const topic = s.topic || "this";
  return [
    echo(s),
    beat(`So this is about ${topic}. When did it start?`, "这是从什么时候开始的？", s.whenModel || "Last night.", "Last night. / This morning.", ["night", "morning", "today", "yesterday", "week"]),
    fromTuple(s.probes[0]),
    beat("How urgent is it?", "有多急？", "It's pretty urgent.", "It's pretty urgent. / It can wait until tomorrow.", ["urgent", "wait", "tomorrow", "now", "soon"]),
    fromTuple(s.twist) ||
      beat("What do you need from me?", "你需要我做什么？", s.needModel || "Could you take a look?", "Could you take a look? / I just wanted you to know.", ["look", "know", "help", "borrow", "hold", "fix"]),
    fromTuple(s.probes[1]),
    beat("Is anyone else affected, or just you?", "还有别人受影响吗？", "Just me, I think.", "Just me. / The neighbors upstairs, too.", ["just me", "upstairs", "neighbor", "everyone"]),
    beat("When are you home if I need to come by?", "如果我得过来，你什么时候在家？", "I'll be home after six.", "I'll be home after six.", ["home", "six", "evening", "afternoon", "morning"]),
    closer(s.n, [
      beat("Want to exchange numbers in case this happens again?", "要不要留个电话，免得下次再说？", "Sure, I'll give you my number.", "Sure, I'll give you my number.", []),
      beat("Anything I should bring when I come over?", "我过来时要带什么吗？", "Just yourself is fine.", "Just yourself is fine.", []),
    ]),
  ];
}

function work(s) {
  const topic = s.topic || "this";
  return [
    echo(s),
    beat(`You need ${topic}. When do you need an answer?`, "你什么时候需要答复？", s.whenModel || "By this afternoon, if possible.", "By this afternoon. / Before Friday.", ["today", "afternoon", "tomorrow", "friday", "monday", "week"]),
    fromTuple(s.probes[0]),
    beat("What's the reason, in one sentence?", "用一句话说原因？", s.reasonModel || "I have a doctor's appointment.", "I have a doctor's appointment.", ["because", "appointment", "family", "sick", "deadline", "meeting"]),
    fromTuple(s.twist) ||
      beat("Who else should I tell?", "还要告诉谁？", "Please tell the team.", "Please tell the team. / Just you is enough.", ["team", "manager", "just you", "class", "group"]),
    fromTuple(s.probes[1]),
    beat("If this doesn't work, what's your backup?", "如果行不通，你的备选是什么？", "I can come in on Monday instead.", "I can come in on Monday instead.", ["instead", "monday", "backup", "later", "online"]),
    beat("Do you want this in writing, or is a quick yes enough?", "要写成文字，还是口头答应就行？", "A quick yes is enough.", "A quick yes is enough. / Please send it in writing.", ["writing", "email", "yes", "enough"]),
    closer(s.n, [
      beat("Anything you want me to double-check before I agree?", "答应之前，还有要我核对的吗？", "No, that's the whole ask.", "No, that's the whole ask.", []),
      beat("Should we tell the others now, or after it's settled?", "现在告诉其他人，还是定了再说？", "After it's settled.", "After it's settled.", []),
    ]),
  ];
}

function clinic(s) {
  const topic = s.topic || "this";
  return [
    echo(s),
    beat(`Tell me about ${topic}. When did it start?`, "从什么时候开始的？", s.whenModel || "It started yesterday.", "It started yesterday. / Two days ago.", ["yesterday", "ago", "morning", "night", "week", "today"]),
    fromTuple(s.probes[0]),
    beat("How bad is it, on a normal day?", "平时有多严重？", "It's a dull pain, but I can walk.", "It's a dull pain. / It really hurts.", ["pain", "hurts", "mild", "bad", "fine", "worse"]),
    fromTuple(s.twist) ||
      beat("Have you taken anything for it?", "你已经吃过什么药吗？", "Just some water. Nothing else.", "I took a painkiller. / Nothing yet.", ["painkiller", "medicine", "nothing", "water", "ibuprofen"]),
    fromTuple(s.probes[1]),
    beat("Any allergies, especially to medicine?", "有药物过敏吗？", "I'm allergic to penicillin.", "I'm allergic to penicillin. / No allergies.", ["allerg", "penicillin", "none", "no allergies"]),
    beat("Do you prefer a morning visit, or later in the day?", "想约早上，还是晚一点？", "Morning works better.", "Morning works better. / Later is better.", ["morning", "afternoon", "later", "evening"]),
    closer(s.n, [
      beat("Is there anything else your body has been doing?", "身体还有别的反应吗？", "No, that's the main thing.", "No, that's the main thing.", []),
      beat("Do you want the next available slot, even if it's soon?", "最早的号也可以吗，哪怕很近？", "Yes, the next one is fine.", "Yes, the next one is fine.", []),
    ]),
  ];
}

function trip(s) {
  const topic = s.topic || "the stay";
  return [
    echo(s),
    beat(`Let's sort out ${topic}. For how many people?`, "几位？", "Two adults.", "Two adults. / Just me.", ["one", "two", "three", "adult", "just me", "child"]),
    fromTuple(s.probes[0]),
    beat("What day, or what time, are we talking about?", "哪一天，或几点？", s.whenModel || "Tomorrow morning.", "Tomorrow morning. / Friday night.", ["today", "tomorrow", "morning", "night", "friday", "monday"]),
    fromTuple(s.twist) ||
      beat("Any preference I should know before I book it?", "预订前有什么偏好吗？", "A quiet room, if you have one.", "A quiet room. / Near the elevator is fine.", ["quiet", "high", "low", "window", "late", "early"]),
    fromTuple(s.probes[1]),
    beat("What name should I put on it?", "写谁的名字？", "Put it under Lin.", "Put it under …", ["name", "under", "lin", "my name"]),
    beat("Card, or pay when you arrive?", "现在刷卡，还是到了再付？", "I'll pay when I arrive.", "I'll pay when I arrive. / Card is fine.", ["card", "arrive", "cash", "pay"]),
    closer(s.n, [
      beat("Want a written confirmation?", "要一份书面确认吗？", "Yes, please send it.", "Yes, please send it.", []),
      beat("Anything else I can set up while you're here?", "人在这儿，还要我顺便安排别的吗？", "No, that's all for now.", "No, that's all for now.", []),
    ]),
  ];
}

function friend(s) {
  const topic = s.topic || "the plan";
  return [
    echo(s),
    beat(`So, ${topic}. What day works for you?`, "你哪天方便？", s.whenModel || "Saturday afternoon.", "Saturday afternoon. / I'm free tonight.", ["saturday", "sunday", "tonight", "tomorrow", "weekend", "friday"]),
    fromTuple(s.probes[0]),
    beat("Where should we do it?", "在哪儿？", s.whereModel || "Somewhere close to the station.", "Somewhere close to the station. / My place is fine.", ["station", "place", "home", "cafe", "park", "your place", "my place"]),
    fromTuple(s.twist) ||
      beat("Is anyone else coming?", "还有别人一起来吗？", "Just us two.", "Just us. / I might bring a friend.", ["just us", "friend", "two", "alone", "bring"]),
    fromTuple(s.probes[1]),
    beat("Should anybody bring something?", "需要谁带东西吗？", "I can bring a salad.", "I can bring a salad. / Nothing, I've got it.", ["bring", "salad", "nothing", "drinks", "dessert"]),
    beat("If you're running late, how should I reach you?", "如果你要迟到，我怎么联系你？", "Text me.", "Text me. / Just call.", ["text", "call", "message"]),
    closer(s.n, [
      beat("Want to lock this in, or leave it loose?", "就这么定了，还是先松着？", "Let's lock it in.", "Let's lock it in.", []),
      beat("Anything you're hoping we don't do?", "有什么是你不想做的吗？", "No loud places, please.", "No loud places, please.", []),
    ]),
  ];
}

function service(s) {
  const topic = s.topic || "this";
  return [
    echo(s),
    beat(`You need help with ${topic}. What exactly should we do?`, "具体要我们做什么？", s.askModel || "I'd like you to take a look.", "I'd like you to take a look.", ["look", "fix", "send", "cut", "clean", "refund", "card", "install"]),
    fromTuple(s.probes[0]),
    beat("When did this start, or when do you need it done?", "什么时候开始的，或者什么时候要好？", s.whenModel || "As soon as you can.", "As soon as you can. / It started this morning.", ["soon", "today", "morning", "tomorrow", "week", "friday"]),
    fromTuple(s.twist) ||
      beat("Have you tried anything already?", "你已经试过什么办法吗？", "I restarted it. That didn't help.", "I restarted it. / I haven't tried anything.", ["restart", "tried", "haven't", "nothing", "washed"]),
    fromTuple(s.probes[1]),
    beat("Are you worried about the price?", "你在意价格吗？", "Please tell me before it gets expensive.", "Please tell me before it gets expensive.", ["price", "expensive", "cost", "cheap", "budget"]),
    beat("What's the best way to reach you?", "怎么联系你最方便？", "A text is best.", "A text is best. / Call my phone.", ["text", "call", "email", "phone"]),
    closer(s.n, [
      beat("Want me to repeat what I'm going to do?", "要我把接下来要做的事再说一遍吗？", "Yes, please repeat it.", "Yes, please repeat it.", []),
      beat("Is there a second thing while I have you?", "既然来了，还有第二件事吗？", "No, just this.", "No, just this.", []),
    ]),
  ];
}

function daily(s) {
  const topic = s.topic || "this";
  return [
    echo(s),
    fromTuple(s.lead) ||
      beat(`Let's talk about ${topic}. Is this your first time?`, "这是你第一次吗？", s.firstModel || "Yes, it's my first time.", "Yes, it's my first time. / No, I've done it before.", ["first", "before", "new", "again"]),
    fromTuple(s.probes[0]),
    beat("What do you want out of it?", "你希望得到什么？", s.wantModel || "I just need a little help.", "I just need a little help.", ["help", "learn", "photo", "quiet", "quick", "easy"]),
    fromTuple(s.twist) ||
      beat("Do you want the short version, or the careful one?", "要简短的说法，还是仔细的？", "The short version, please.", "The short version. / The careful one, please.", ["short", "careful", "slow"]),
    fromTuple(s.probes[1]),
    beat("Are you in a hurry?", "你赶时间吗？", "A little, yes.", "A little. / No, I have time.", ["hurry", "time", "rush", "little"]),
    beat("Want me to show you, or just tell you?", "要我示范，还是只说给你听？", "Please show me.", "Please show me. / Just tell me.", ["show", "tell"]),
    closer(s.n, [
      beat("Anything else before you go?", "走之前还有别的吗？", "No, that's all. Thank you.", "No, that's all. Thank you.", []),
      beat("Want me to stay nearby in case you get stuck?", "要我在旁边，免得你卡住吗？", "Yes, please stay nearby.", "Yes, please stay nearby.", []),
    ]),
  ];
}

const ARCS = { drink, dine, fix, shop, returns, route, neighbor, work, clinic, trip, friend, service, daily };

export function buildTurns(scene) {
  const arc = ARCS[scene.arc] || daily;
  const follow = arc(scene).filter(Boolean).slice(0, 9);
  return [
    {
      q: scene.opening,
      zh: scene.openingZh,
      model: scene.model0,
      hint: scene.hint0,
      keywords: [],
      fallback: scene.opening,
    },
    ...follow,
  ].slice(0, 10);
}

export function arcNames() {
  return Object.keys(ARCS);
}
