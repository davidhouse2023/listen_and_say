/** Generated from content/scenes/neighbors.md — run: node scripts/compile-neighbors.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "long",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Morning greeting",
    titleZh: "早上遇见邻居问好",
    place: "Apartment hallway",
    placeZh: "楼道",
    name: "Chen",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "在楼道与邻居问早、聊天气和早餐并道别。",
    bio: "Mrs. Chen lives on the same floor and always says hello in the morning.",
    aside: "Tell me if you try the new breakfast shop downstairs.",
    bye: "Have a nice day.",
    opening: "Good morning! You are early today.",
    openingZh: "早上好！你今天挺早的。",
    model0: "Good morning! Yes, I'm going to work.",
    hint0: "Good morning! Yes, I'm going to work.",
    vocab: [
      [
        "Good morning",
        "早上好"
      ],
      [
        "warm coat",
        "厚外套"
      ],
      [
        "breakfast",
        "早饭"
      ],
      [
        "downstairs",
        "楼下"
      ],
      [
        "Have a nice day",
        "祝你今天顺利"
      ]
    ],
    turns: [
      {
        "q": "Good morning! You are early today.",
        "zh": "早上好！你今天挺早的。",
        "model": "Good morning! Yes, I'm going to work.",
        "modelZh": "早上好！是啊，我去上班。",
        "hint": "Good morning! Yes, I'm going to work.",
        "keywords": []
      },
      {
        "q": "The weather is cold today.",
        "zh": "今天天气很冷。",
        "model": "Yes, I put on a warm coat.",
        "modelZh": "是啊，我穿了厚外套。",
        "hint": "Yes, I put on a warm coat.",
        "keywords": []
      },
      {
        "q": "Have you had breakfast?",
        "zh": "你吃早饭了吗？",
        "model": "Not yet. I'll buy something on the way.",
        "modelZh": "还没有，路上买点。",
        "hint": "Not yet. I'll buy something on the way.",
        "keywords": []
      },
      {
        "q": "There is a new breakfast shop downstairs.",
        "zh": "楼下新开了一家早餐店。",
        "model": "Really? I'll try it tomorrow.",
        "modelZh": "真的吗？我明天去试试。",
        "hint": "Really? I'll try it tomorrow.",
        "keywords": []
      },
      {
        "q": "Have a nice day.",
        "zh": "祝你今天顺利。",
        "model": "You too. Goodbye.",
        "modelZh": "你也是，再见。",
        "hint": "You too. Goodbye.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "buzz",
    voice: "m-ie",
    trait: "kind",
    prop: "",
    title: "New neighbor intro",
    titleZh: "新邻居自我介绍",
    place: "Doorway",
    placeZh: "家门口",
    name: "Liu",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "新搬家后与隔壁邻居认识、致谢并约午饭后帮忙搬箱子。",
    bio: "Mr. Liu lives next door and welcomes people who just moved in.",
    aside: "Ask anytime — carrying one box is easy after lunch.",
    bye: "I can help you after lunch.",
    opening: "Hello. Are you the new neighbor?",
    openingZh: "你好，你是新搬来的邻居吗？",
    model0: "Yes, I moved in yesterday.",
    hint0: "Yes, I moved in yesterday.",
    vocab: [
      [
        "moved in",
        "搬来"
      ],
      [
        "next door",
        "隔壁"
      ],
      [
        "Nice to meet you",
        "很高兴认识你"
      ],
      [
        "help",
        "帮忙"
      ],
      [
        "kind",
        "真好"
      ]
    ],
    turns: [
      {
        "q": "Hello. Are you the new neighbor?",
        "zh": "你好，你是新搬来的邻居吗？",
        "model": "Yes, I moved in yesterday.",
        "modelZh": "是的，我昨天搬来的。",
        "hint": "Yes, I moved in yesterday.",
        "keywords": []
      },
      {
        "q": "Welcome! I live next door.",
        "zh": "欢迎！我住在隔壁。",
        "model": "Nice to meet you. My family moved here too.",
        "modelZh": "很高兴认识你，我家人也一起搬来了。",
        "hint": "Nice to meet you. My family moved here too.",
        "keywords": []
      },
      {
        "q": "My name is Liu. I live with my wife.",
        "zh": "我姓刘，和爱人一起住。",
        "model": "Nice to meet you, Mr. Liu.",
        "modelZh": "很高兴认识你，刘先生。",
        "hint": "Nice to meet you, Mr. Liu.",
        "keywords": []
      },
      {
        "q": "Do you need any help with your things?",
        "zh": "需要帮忙搬东西吗？",
        "model": "Thank you. I have a big box to move.",
        "modelZh": "谢谢，我有个大箱子要搬。",
        "hint": "Thank you. I have a big box to move.",
        "keywords": []
      },
      {
        "q": "I can help you after lunch.",
        "zh": "我午饭后可以帮你。",
        "model": "That's very kind of you.",
        "modelZh": "你真好。",
        "hint": "That's very kind of you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "bob",
    voice: "f-us",
    trait: "calm",
    prop: "glasses",
    title: "Borrow scissors",
    titleZh: "找邻居借剪刀",
    place: "Neighbor's door",
    placeZh: "邻居家门口",
    name: "Huang",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "向邻居借剪刀剪纸，承诺小心使用并明天归还。",
    bio: "Mrs. Huang lends small things to neighbors when they ask politely.",
    aside: "Return it tomorrow — the blades are sharp.",
    bye: "OK. Goodbye.",
    opening: "Hello! What can I do for you?",
    openingZh: "你好！有什么事吗？",
    model0: "Hi, can I borrow your scissors?",
    hint0: "Hi, can I borrow your scissors?",
    vocab: [
      [
        "borrow",
        "借"
      ],
      [
        "scissors",
        "剪刀"
      ],
      [
        "sharp",
        "锋利"
      ],
      [
        "return",
        "还"
      ],
      [
        "careful",
        "小心"
      ]
    ],
    turns: [
      {
        "q": "Hello! What can I do for you?",
        "zh": "你好！有什么事吗？",
        "model": "Hi, can I borrow your scissors?",
        "modelZh": "你好，我可以借你的剪刀用一下吗？",
        "hint": "Hi, can I borrow your scissors?",
        "keywords": []
      },
      {
        "q": "Sure. What do you need it for?",
        "zh": "当然可以，你用来做什么？",
        "model": "I want to cut some paper for my son.",
        "modelZh": "我想给我儿子剪纸。",
        "hint": "I want to cut some paper for my son.",
        "keywords": []
      },
      {
        "q": "Here you are. It is very sharp.",
        "zh": "给你，很锋利的。",
        "model": "I'll be careful. Thank you.",
        "modelZh": "我会小心的，谢谢。",
        "hint": "I'll be careful. Thank you.",
        "keywords": []
      },
      {
        "q": "Please return it tomorrow.",
        "zh": "明天还给我就行。",
        "model": "No problem. I will.",
        "modelZh": "没问题，我会的。",
        "hint": "No problem. I will.",
        "keywords": []
      },
      {
        "q": "OK. Goodbye.",
        "zh": "好，再见。",
        "model": "Goodbye. Thanks again.",
        "modelZh": "再见，再次感谢。",
        "hint": "Goodbye. Thanks again.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "cap",
    voice: "m-gb",
    trait: "kind",
    prop: "",
    title: "Music too loud",
    titleZh: "楼上噪音太大",
    place: "Hallway",
    placeZh: "楼道",
    name: "Sun",
    role: "neighbor upstairs",
    roleZh: "楼上邻居",
    goalZh: "礼貌请楼上邻居把音乐调小，说明宝宝在睡觉。",
    bio: "Mr. Sun did not realize the music carried downstairs.",
    aside: "Say if it is still loud — I will turn it down right away.",
    bye: "Thank you. Good night.",
    opening: "Hi, is everything OK?",
    openingZh: "你好，一切都好吗？",
    model0: "Hi, the music is a little loud.",
    hint0: "Hi, the music is a little loud.",
    vocab: [
      [
        "loud",
        "大声"
      ],
      [
        "turn it down",
        "调小一点"
      ],
      [
        "sorry",
        "抱歉"
      ],
      [
        "baby",
        "宝宝"
      ],
      [
        "Good night",
        "晚安"
      ]
    ],
    turns: [
      {
        "q": "Hi, is everything OK?",
        "zh": "你好，一切都好吗？",
        "model": "Hi, the music is a little loud.",
        "modelZh": "你好，音乐有点大声。",
        "hint": "Hi, the music is a little loud.",
        "keywords": []
      },
      {
        "q": "Oh, I'm sorry. I didn't know.",
        "zh": "哦，抱歉，我不知道。",
        "model": "It's OK. Could you turn it down?",
        "modelZh": "没事，可以调小一点吗？",
        "hint": "It's OK. Could you turn it down?",
        "keywords": []
      },
      {
        "q": "Sure, right away.",
        "zh": "好的，马上。",
        "model": "Thank you. My baby is sleeping.",
        "modelZh": "谢谢，我的宝宝在睡觉。",
        "hint": "Thank you. My baby is sleeping.",
        "keywords": []
      },
      {
        "q": "I'm so sorry about that.",
        "zh": "真是抱歉。",
        "model": "No problem. Have a good evening.",
        "modelZh": "没关系，晚上愉快。",
        "hint": "No problem. Have a good evening.",
        "keywords": []
      },
      {
        "q": "Thank you. Good night.",
        "zh": "谢谢，晚安。",
        "model": "Good night.",
        "modelZh": "晚安。",
        "hint": "Good night.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "hijab",
    voice: "f-ie",
    trait: "warm",
    prop: "",
    title: "Keep my package",
    titleZh: "请邻居代收快递",
    place: "Doorway",
    placeZh: "家门口",
    name: "Zhou",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "出门时请邻居代收快递并说明快递员会电话联系。",
    bio: "Mrs. Zhou is often home and happy to sign for a neighbor's delivery.",
    aside: "Leave your phone on — the courier may call when I answer.",
    bye: "Don't worry. Go ahead.",
    opening: "Hi, are you going out?",
    openingZh: "你好，你要出门吗？",
    model0: "Yes, I'll be out this afternoon.",
    hint0: "Yes, I'll be out this afternoon.",
    vocab: [
      [
        "package",
        "快递"
      ],
      [
        "courier",
        "快递员"
      ],
      [
        "keep it safe",
        "收好"
      ],
      [
        "going out",
        "出门"
      ],
      [
        "See you later",
        "回头见"
      ]
    ],
    turns: [
      {
        "q": "Hi, are you going out?",
        "zh": "你好，你要出门吗？",
        "model": "Yes, I'll be out this afternoon.",
        "modelZh": "是的，我下午要出门。",
        "hint": "Yes, I'll be out this afternoon.",
        "keywords": []
      },
      {
        "q": "Do you need me to do anything?",
        "zh": "需要我帮忙做什么吗？",
        "model": "Could you keep my package for me?",
        "modelZh": "能帮我代收一下快递吗？",
        "hint": "Could you keep my package for me?",
        "keywords": []
      },
      {
        "q": "Of course. I'm at home all day.",
        "zh": "当然可以，我一整天都在家。",
        "model": "That's great. The courier will call you.",
        "modelZh": "太好了，快递员会给你打电话。",
        "hint": "That's great. The courier will call you.",
        "keywords": []
      },
      {
        "q": "No problem. I'll keep it safe.",
        "zh": "没问题，我会收好的。",
        "model": "Thank you so much.",
        "modelZh": "太感谢你了。",
        "hint": "Thank you so much.",
        "keywords": []
      },
      {
        "q": "Don't worry. Go ahead.",
        "zh": "别担心，你去吧。",
        "model": "Thank you. See you later.",
        "modelZh": "谢谢，回头见。",
        "hint": "Thank you. See you later.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "pony",
    voice: "f-gb",
    trait: "playful",
    prop: "",
    title: "Share oranges",
    titleZh: "送邻居一些水果",
    place: "Doorway",
    placeZh: "家门口",
    name: "Lin",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "送邻居橙子、婉拒客气并互换月饼。",
    bio: "Mrs. Lin enjoys swapping food with people on the floor.",
    aside: "Take a few oranges — I bought too many this time.",
    bye: "Let's share food more often.",
    opening: "Hello! What a nice smell.",
    openingZh: "你好！好香啊。",
    model0: "Hi, I bought some fresh oranges.",
    hint0: "Hi, I bought some fresh oranges.",
    vocab: [
      [
        "oranges",
        "橙子"
      ],
      [
        "fresh",
        "新鲜"
      ],
      [
        "gift",
        "心意"
      ],
      [
        "mooncakes",
        "月饼"
      ],
      [
        "share",
        "分享"
      ]
    ],
    turns: [
      {
        "q": "Hello! What a nice smell.",
        "zh": "你好！好香啊。",
        "model": "Hi, I bought some fresh oranges.",
        "modelZh": "你好，我买了一些新鲜橙子。",
        "hint": "Hi, I bought some fresh oranges.",
        "keywords": []
      },
      {
        "q": "They look very sweet.",
        "zh": "看起来好甜。",
        "model": "Please take some. I bought too many.",
        "modelZh": "拿几个吧，我买太多了。",
        "hint": "Please take some. I bought too many.",
        "keywords": []
      },
      {
        "q": "Really? Thank you so much.",
        "zh": "真的吗？太感谢了。",
        "model": "It's a small gift. Don't mention it.",
        "modelZh": "小意思，别客气。",
        "hint": "It's a small gift. Don't mention it.",
        "keywords": []
      },
      {
        "q": "Let me give you some mooncakes.",
        "zh": "那我给你一些月饼。",
        "model": "Wow, thank you. They look delicious.",
        "modelZh": "哇，谢谢，看起来很好吃。",
        "hint": "Wow, thank you. They look delicious.",
        "keywords": []
      },
      {
        "q": "Let's share food more often.",
        "zh": "我们以后多分享吃的。",
        "model": "Good idea.",
        "modelZh": "好主意。",
        "hint": "Good idea.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "side",
    voice: "m-us",
    trait: "brisk",
    prop: "",
    title: "Property office number",
    titleZh: "问物业电话",
    place: "Garden downstairs",
    placeZh: "楼下花园",
    name: "Xu",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "问邻居物业电话，说明厨房漏水需要尽快处理。",
    bio: "Mr. Xu saved the property management number in his phone contacts.",
    aside: "I'll text you the number — call them before the leak spreads.",
    bye: "Hope it gets fixed soon.",
    opening: "Good afternoon. Nice weather, right?",
    openingZh: "下午好，天气不错吧？",
    model0: "Yes, very nice. Do you know the property's phone number?",
    hint0: "Yes, very nice. Do you know the prop…",
    vocab: [
      [
        "property",
        "物业"
      ],
      [
        "phone number",
        "电话"
      ],
      [
        "leaking",
        "漏水"
      ],
      [
        "kitchen",
        "厨房"
      ],
      [
        "fixed",
        "修好"
      ]
    ],
    turns: [
      {
        "q": "Good afternoon. Nice weather, right?",
        "zh": "下午好，天气不错吧？",
        "model": "Yes, very nice. Do you know the property's phone number?",
        "modelZh": "是啊，很好。你知道物业的电话吗？",
        "hint": "Yes, very nice. Do you know the prop…",
        "keywords": []
      },
      {
        "q": "Yes, I have it in my phone.",
        "zh": "知道，我手机里有。",
        "model": "Could you tell me? My kitchen is leaking.",
        "modelZh": "可以告诉我吗？我家厨房漏水。",
        "hint": "Could you tell me? My kitchen is leaking.",
        "keywords": []
      },
      {
        "q": "Oh, that's not good.",
        "zh": "哦，那可不妙。",
        "model": "Yes, I need help soon.",
        "modelZh": "是啊，我得赶紧找人。",
        "hint": "Yes, I need help soon.",
        "keywords": []
      },
      {
        "q": "I'll send it to you now.",
        "zh": "我现在发给你。",
        "model": "Thank you so much.",
        "modelZh": "太感谢了。",
        "hint": "Thank you so much.",
        "keywords": []
      },
      {
        "q": "Hope it gets fixed soon.",
        "zh": "希望能尽快修好。",
        "model": "Thank you. I hope so too.",
        "modelZh": "谢谢，我也希望如此。",
        "hint": "Thank you. I hope so too.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "curly",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Neighbor's cat",
    titleZh: "邻居的猫跑出来了",
    place: "Community path",
    placeZh: "小区小路",
    name: "Gao",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "认出邻居的猫跑出小区，帮忙抓住并归还。",
    bio: "Miss Gao's cat slips out sometimes when the door is open.",
    aside: "Thanks for catching it — the road is not safe for her.",
    bye: "Thank you very much.",
    opening: "Excuse me! Is that your cat?",
    openingZh: "你好！那只猫是你的吗？",
    model0: "No, I think it's yours.",
    hint0: "No, I think it's yours.",
    vocab: [
      [
        "cat",
        "猫"
      ],
      [
        "ran out",
        "跑出来"
      ],
      [
        "road",
        "马路"
      ],
      [
        "catch",
        "抓住"
      ],
      [
        "Take care of it",
        "看好它"
      ]
    ],
    turns: [
      {
        "q": "Excuse me! Is that your cat?",
        "zh": "你好！那只猫是你的吗？",
        "model": "No, I think it's yours.",
        "modelZh": "不是，我觉得是你的。",
        "hint": "No, I think it's yours.",
        "keywords": []
      },
      {
        "q": "Oh no, it ran out again.",
        "zh": "糟了，它又跑出来了。",
        "model": "It ran to the road just now.",
        "modelZh": "它刚刚跑到马路上去了。",
        "hint": "It ran to the road just now.",
        "keywords": []
      },
      {
        "q": "Thank you for telling me.",
        "zh": "谢谢你告诉我。",
        "model": "Let me help you catch it.",
        "modelZh": "我帮你抓住它吧。",
        "hint": "Let me help you catch it.",
        "keywords": []
      },
      {
        "q": "That's so kind of you.",
        "zh": "你真好。",
        "model": "Got it! Here you are.",
        "modelZh": "抓到了，给你。",
        "hint": "Got it! Here you are.",
        "keywords": []
      },
      {
        "q": "Thank you very much.",
        "zh": "非常感谢。",
        "model": "You're welcome. Take care of it.",
        "modelZh": "不客气，看好它哦。",
        "hint": "You're welcome. Take care of it.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "crop",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Take out the trash",
    titleZh: "约邻居一起扔垃圾",
    place: "Doorway",
    placeZh: "家门口",
    name: "Ma",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "和邻居一起下楼扔垃圾，问可回收桶位置和分类规则。",
    bio: "Mr. Ma knows where the bins are by the gate.",
    aside: "Paper and plastic go in the blue bin — I'll show you.",
    bye: "No problem. Let's go.",
    opening: "Hi, are you going downstairs?",
    openingZh: "你好，你要下楼吗？",
    model0: "Yes, I'm taking out the trash.",
    hint0: "Yes, I'm taking out the trash.",
    vocab: [
      [
        "trash",
        "垃圾"
      ],
      [
        "recycling bin",
        "可回收垃圾桶"
      ],
      [
        "sort",
        "分类"
      ],
      [
        "plastic",
        "塑料"
      ],
      [
        "gate",
        "大门"
      ]
    ],
    turns: [
      {
        "q": "Hi, are you going downstairs?",
        "zh": "你好，你要下楼吗？",
        "model": "Yes, I'm taking out the trash.",
        "modelZh": "是的，我去扔垃圾。",
        "hint": "Yes, I'm taking out the trash.",
        "keywords": []
      },
      {
        "q": "Me too. Let's go together.",
        "zh": "我也是，一起走吧。",
        "model": "Sure. Where is the recycling bin?",
        "modelZh": "好啊，可回收垃圾桶在哪里？",
        "hint": "Sure. Where is the recycling bin?",
        "keywords": []
      },
      {
        "q": "It's next to the gate.",
        "zh": "在大门旁边。",
        "model": "Do we need to sort the trash?",
        "modelZh": "垃圾要分类吗？",
        "hint": "Do we need to sort the trash?",
        "keywords": []
      },
      {
        "q": "Yes. Paper and plastic go there.",
        "zh": "要的，纸和塑料放那边。",
        "model": "I see. Thank you.",
        "modelZh": "明白了，谢谢。",
        "hint": "I see. Thank you.",
        "keywords": []
      },
      {
        "q": "No problem. Let's go.",
        "zh": "没事，走吧。",
        "model": "OK, let's go.",
        "modelZh": "好，走吧。",
        "hint": "OK, let's go.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "邻里",
    level: "A1",
    look: "waves",
    voice: "f-ie",
    trait: "kind",
    prop: "",
    title: "Watch my door",
    titleZh: "拜托邻居照看家门",
    place: "Hallway",
    placeZh: "楼道",
    name: "Qian",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "出门旅行三天，请邻居留意家门并帮忙浇花。",
    bio: "Mrs. Qian is home most days and keeps an eye on the hallway.",
    aside: "Call me if a stranger knocks — I will water the plants too.",
    bye: "Have a good trip.",
    opening: "Hi, you look busy today.",
    openingZh: "你好，你今天看起来很忙。",
    model0: "Yes, I'm going on a trip for three days.",
    hint0: "Yes, I'm going on a trip for three days.",
    vocab: [
      [
        "trip",
        "旅行"
      ],
      [
        "watch my door",
        "留意家门"
      ],
      [
        "call me",
        "给我打电话"
      ],
      [
        "water plants",
        "浇花"
      ],
      [
        "three days",
        "三天"
      ]
    ],
    turns: [
      {
        "q": "Hi, you look busy today.",
        "zh": "你好，你今天看起来很忙。",
        "model": "Yes, I'm going on a trip for three days.",
        "modelZh": "是啊，我要出门旅行三天。",
        "hint": "Yes, I'm going on a trip for three days.",
        "keywords": []
      },
      {
        "q": "That sounds nice.",
        "zh": "听起来不错。",
        "model": "Could you help me watch my door?",
        "modelZh": "能帮我留意一下我家门吗？",
        "hint": "Could you help me watch my door?",
        "keywords": []
      },
      {
        "q": "Sure, I'm always at home.",
        "zh": "可以，我一直在家的。",
        "model": "If someone comes, please call me.",
        "modelZh": "如果有人来，麻烦给我打电话。",
        "hint": "If someone comes, please call me.",
        "keywords": []
      },
      {
        "q": "OK. Do you need me to water your plants?",
        "zh": "好，需要我帮你浇花吗？",
        "model": "That would be great. Thank you.",
        "modelZh": "那就太好了，谢谢你。",
        "hint": "That would be great. Thank you.",
        "keywords": []
      },
      {
        "q": "Have a good trip.",
        "zh": "旅途愉快。",
        "model": "Thank you. See you in three days.",
        "modelZh": "谢谢，三天后见。",
        "hint": "Thank you. See you in three days.",
        "keywords": []
      }
    ],
  },
];
