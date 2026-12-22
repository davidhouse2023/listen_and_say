/** Generated from content/scenes/go.md — run: node scripts/compile-go.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "cap",
    voice: "m-gb",
    trait: "kind",
    prop: "coat",
    title: "Bus to the library",
    titleZh: "问去图书馆坐哪路车",
    place: "Bus stop",
    placeZh: "公交站台",
    name: "Kevin",
    role: "passerby",
    roleZh: "路人",
    goalZh: "在站台问去图书馆的公交、站台位置和大概站数。",
    bio: "Kevin waits at the same stop and knows which bus goes to the library.",
    aside: "Bus twelve is the one you want — I'll point if you miss it.",
    bye: "You're welcome. Have a good trip.",
    opening: "Excuse me, are you waiting for the bus?",
    openingZh: "你好，你在等公交吗？",
    model0: "Yes. I want to go to the library.",
    hint0: "Yes. I want to go to the library.",
    vocab: [
      [
        "library",
        "图书馆"
      ],
      [
        "bus stop",
        "公交站"
      ],
      [
        "stops",
        "站"
      ],
      [
        "bus number",
        "路车"
      ],
      [
        "Have a good trip",
        "一路顺利"
      ]
    ],
    turns: [
      {
        "q": "Excuse me, are you waiting for the bus?",
        "zh": "你好，你在等公交吗？",
        "model": "Yes. I want to go to the library.",
        "modelZh": "是的，我想去图书馆。",
        "hint": "Yes. I want to go to the library.",
        "keywords": []
      },
      {
        "q": "Bus number twelve goes there.",
        "zh": "十二路车到那里。",
        "model": "Where is the bus stop?",
        "modelZh": "公交站在哪里？",
        "hint": "Where is the bus stop?",
        "keywords": []
      },
      {
        "q": "It's right behind you.",
        "zh": "就在你后面。",
        "model": "How many stops is it?",
        "modelZh": "要坐几站？",
        "hint": "How many stops is it?",
        "keywords": []
      },
      {
        "q": "About five stops.",
        "zh": "大约五站。",
        "model": "Thank you very much.",
        "modelZh": "非常感谢。",
        "hint": "Thank you very much.",
        "keywords": []
      },
      {
        "q": "You're welcome. Have a good trip.",
        "zh": "不客气，一路顺利。",
        "model": "Thank you. Bye!",
        "modelZh": "谢谢，再见！",
        "hint": "Thank you. Bye!",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "buzz",
    voice: "m-us",
    trait: "calm",
    prop: "",
    title: "Taxi to the station",
    titleZh: "打车去火车站",
    place: "In a taxi",
    placeZh: "出租车内",
    name: "Wang",
    role: "taxi driver",
    roleZh: "司机",
    goalZh: "打车去火车站，问路程时间、是否堵车并道谢。",
    bio: "Mr. Wang drives morning runs to the train station and watches the traffic.",
    aside: "Buckle up — I will take the usual route unless you say otherwise.",
    bye: "Don't worry. We are almost there.",
    opening: "Good morning. Where are you going?",
    openingZh: "早上好，您去哪里？",
    model0: "To the train station, please.",
    hint0: "To the train station, please.",
    vocab: [
      [
        "train station",
        "火车站"
      ],
      [
        "seat belt",
        "安全带"
      ],
      [
        "traffic",
        "堵车"
      ],
      [
        "late",
        "迟到"
      ],
      [
        "almost there",
        "快到了"
      ]
    ],
    turns: [
      {
        "q": "Good morning. Where are you going?",
        "zh": "早上好，您去哪里？",
        "model": "To the train station, please.",
        "modelZh": "去火车站，谢谢。",
        "hint": "To the train station, please.",
        "keywords": []
      },
      {
        "q": "OK, please fasten your seat belt.",
        "zh": "好的，请系好安全带。",
        "model": "How long will it take?",
        "modelZh": "大概要多久？",
        "hint": "How long will it take?",
        "keywords": []
      },
      {
        "q": "About twenty minutes.",
        "zh": "大约二十分钟。",
        "model": "Is the traffic heavy now?",
        "modelZh": "现在堵车吗？",
        "hint": "Is the traffic heavy now?",
        "keywords": []
      },
      {
        "q": "A little, but we will be fine.",
        "zh": "有点堵，不过来得及。",
        "model": "Good. I don't want to be late.",
        "modelZh": "好，我不想迟到。",
        "hint": "Good. I don't want to be late.",
        "keywords": []
      },
      {
        "q": "Don't worry. We are almost there.",
        "zh": "别担心，快到了。",
        "model": "Thank you.",
        "modelZh": "谢谢。",
        "hint": "Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "bob",
    voice: "f-us",
    trait: "warm",
    prop: "",
    title: "How far is the subway",
    titleZh: "问地铁站远不远",
    place: "Street",
    placeZh: "街道",
    name: "Lisa",
    role: "passerby",
    roleZh: "路人",
    goalZh: "问路时确认地铁站距离、步行方向和指示牌。",
    bio: "Lisa noticed you looking around and offers quick directions.",
    aside: "Five minutes on foot — straight, then left at the bank.",
    bye: "You're welcome. Take care.",
    opening: "Hello, you look a little lost.",
    openingZh: "你好，你看起来有点迷路。",
    model0: "Yes. Is the subway station far?",
    hint0: "Yes. Is the subway station far?",
    vocab: [
      [
        "subway station",
        "地铁站"
      ],
      [
        "on foot",
        "走路"
      ],
      [
        "turn left",
        "左转"
      ],
      [
        "sign",
        "指示牌"
      ],
      [
        "Take care",
        "路上小心"
      ]
    ],
    turns: [
      {
        "q": "Hello, you look a little lost.",
        "zh": "你好，你看起来有点迷路。",
        "model": "Yes. Is the subway station far?",
        "modelZh": "是的，地铁站远吗？",
        "hint": "Yes. Is the subway station far?",
        "keywords": []
      },
      {
        "q": "No, it's about five minutes on foot.",
        "zh": "不远，走路大约五分钟。",
        "model": "Which way should I go?",
        "modelZh": "我该往哪边走？",
        "hint": "Which way should I go?",
        "keywords": []
      },
      {
        "q": "Go straight and turn left at the bank.",
        "zh": "直走，在银行那里左转。",
        "model": "Is there a sign?",
        "modelZh": "有指示牌吗？",
        "hint": "Is there a sign?",
        "keywords": []
      },
      {
        "q": "Yes, a big blue sign.",
        "zh": "有的，一个很大的蓝色指示牌。",
        "model": "Great. Thank you.",
        "modelZh": "太好了，谢谢。",
        "hint": "Great. Thank you.",
        "keywords": []
      },
      {
        "q": "You're welcome. Take care.",
        "zh": "不客气，路上小心。",
        "model": "Thanks. Goodbye!",
        "modelZh": "谢谢，再见！",
        "hint": "Thanks. Goodbye!",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "side",
    voice: "m-us",
    trait: "brisk",
    prop: "",
    title: "Stuck in traffic",
    titleZh: "路上堵车赶时间",
    place: "In a taxi",
    placeZh: "出租车内",
    name: "Li",
    role: "taxi driver",
    roleZh: "司机",
    goalZh: "堵车时说明九点要开会，同意司机走小路。",
    bio: "Mr. Li knows side streets that save time when the main road is packed.",
    aside: "Tell me your deadline — I will pick a faster route if I can.",
    bye: "No problem.",
    opening: "The road is very busy today.",
    openingZh: "今天路上很堵。",
    model0: "Oh no. I have a meeting at nine.",
    hint0: "Oh no. I have a meeting at nine.",
    vocab: [
      [
        "meeting",
        "会"
      ],
      [
        "busy",
        "堵"
      ],
      [
        "small street",
        "小路"
      ],
      [
        "faster",
        "快一点"
      ],
      [
        "eight forty",
        "八点四十"
      ]
    ],
    turns: [
      {
        "q": "The road is very busy today.",
        "zh": "今天路上很堵。",
        "model": "Oh no. I have a meeting at nine.",
        "modelZh": "糟了，我九点有个会。",
        "hint": "Oh no. I have a meeting at nine.",
        "keywords": []
      },
      {
        "q": "What time is it now?",
        "zh": "现在几点？",
        "model": "It's eight forty.",
        "modelZh": "八点四十。",
        "hint": "It's eight forty.",
        "keywords": []
      },
      {
        "q": "We can take a small street.",
        "zh": "我们可以走小路。",
        "model": "Is it faster?",
        "modelZh": "会快一点吗？",
        "hint": "Is it faster?",
        "keywords": []
      },
      {
        "q": "Yes, much faster.",
        "zh": "是的，快很多。",
        "model": "Please do that. Thank you.",
        "modelZh": "那就走小路吧，谢谢。",
        "hint": "Please do that. Thank you.",
        "keywords": []
      },
      {
        "q": "No problem.",
        "zh": "没问题。",
        "model": "Great. Thank you.",
        "modelZh": "太好了，谢谢。",
        "hint": "Great. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "crop",
    voice: "m-gb",
    trait: "kind",
    prop: "",
    title: "Stop at the corner",
    titleZh: "请司机前面停车",
    place: "In a taxi",
    placeZh: "出租车内",
    name: "Zhao",
    role: "taxi driver",
    roleZh: "司机",
    goalZh: "让司机在路口商店旁停车、付车费并谢绝小票。",
    bio: "Mr. Zhao stops where you point and quotes the fare clearly.",
    aside: "Say stop here when you see the shop — this corner is fine.",
    bye: "Have a nice evening.",
    opening: "We are near your place now.",
    openingZh: "我们快到您那儿了。",
    model0: "Please stop at the next corner.",
    hint0: "Please stop at the next corner.",
    vocab: [
      [
        "stop",
        "停"
      ],
      [
        "corner",
        "路口"
      ],
      [
        "Keep the change",
        "不用找了"
      ],
      [
        "receipt",
        "小票"
      ],
      [
        "yuan",
        "元"
      ]
    ],
    turns: [
      {
        "q": "We are near your place now.",
        "zh": "我们快到您那儿了。",
        "model": "Please stop at the next corner.",
        "modelZh": "请在下个路口停一下。",
        "hint": "Please stop at the next corner.",
        "keywords": []
      },
      {
        "q": "OK. Is here fine?",
        "zh": "好，这里可以吗？",
        "model": "Yes, right here by the shop.",
        "modelZh": "可以，就商店这儿。",
        "hint": "Yes, right here by the shop.",
        "keywords": []
      },
      {
        "q": "That's twenty-two yuan.",
        "zh": "一共二十二元。",
        "model": "Here you are. Keep the change.",
        "modelZh": "给你，不用找了。",
        "hint": "Here you are. Keep the change.",
        "keywords": []
      },
      {
        "q": "Thank you. Do you need a receipt?",
        "zh": "谢谢，需要小票吗？",
        "model": "No, thanks. Goodbye.",
        "modelZh": "不用，谢谢，再见。",
        "hint": "No, thanks. Goodbye.",
        "keywords": []
      },
      {
        "q": "Have a nice evening.",
        "zh": "祝您晚上愉快。",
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
    cat: "出行",
    level: "A1",
    look: "locs",
    voice: "m-ie",
    trait: "playful",
    prop: "",
    title: "Lost with a friend",
    titleZh: "和朋友一起迷路",
    place: "Unfamiliar street",
    placeZh: "陌生街道",
    name: "Ben",
    role: "friend",
    roleZh: "朋友",
    goalZh: "和朋友承认迷路、商量看地图并决定向警察问路。",
    bio: "Ben stays calm when you are lost and suggests asking for help.",
    aside: "The map on my phone is small — asking someone is faster.",
    bye: "Wait, he is coming over.",
    opening: "I think we are lost.",
    openingZh: "我觉得我们迷路了。",
    model0: "Yes. I can't find the park.",
    hint0: "Yes. I can't find the park.",
    vocab: [
      [
        "lost",
        "迷路"
      ],
      [
        "park",
        "公园"
      ],
      [
        "map",
        "地图"
      ],
      [
        "police officer",
        "警察"
      ],
      [
        "wait here",
        "在这儿等"
      ]
    ],
    turns: [
      {
        "q": "I think we are lost.",
        "zh": "我觉得我们迷路了。",
        "model": "Yes. I can't find the park.",
        "modelZh": "是啊，我找不到公园。",
        "hint": "Yes. I can't find the park.",
        "keywords": []
      },
      {
        "q": "Let's look at the map on my phone.",
        "zh": "我们看看我手机上的地图。",
        "model": "The screen is too small.",
        "modelZh": "屏幕太小了。",
        "hint": "The screen is too small.",
        "keywords": []
      },
      {
        "q": "Let's ask that police officer.",
        "zh": "我们问问那位警察吧。",
        "model": "Good idea. You go first.",
        "modelZh": "好主意，你去问。",
        "hint": "Good idea. You go first.",
        "keywords": []
      },
      {
        "q": "OK. Excuse me, sir!",
        "zh": "好，您好，警察先生！",
        "model": "I'll wait here.",
        "modelZh": "我在这儿等。",
        "hint": "I'll wait here.",
        "keywords": []
      },
      {
        "q": "Wait, he is coming over.",
        "zh": "等等，他过来了。",
        "model": "Great. Let's ask him.",
        "modelZh": "太好了，我们问问他。",
        "hint": "Great. Let's ask him.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "pony",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Watch for bikes",
    titleZh: "提醒小心自行车",
    place: "Sidewalk",
    placeZh: "人行道",
    name: "Amy",
    role: "friend",
    roleZh: "朋友",
    goalZh: "被提醒避让自行车，靠左走并在绿灯时过马路。",
    bio: "Amy walks with you on busy sidewalks and watches for bikes and lights.",
    aside: "This street gets crowded — stay on the left with me.",
    bye: "OK, the light is green now.",
    opening: "Watch out! A bike is coming.",
    openingZh: "小心！有自行车过来。",
    model0: "Oh, thank you.",
    hint0: "Oh, thank you.",
    vocab: [
      [
        "Watch out",
        "小心"
      ],
      [
        "bike",
        "自行车"
      ],
      [
        "crossing",
        "路口"
      ],
      [
        "green light",
        "绿灯"
      ],
      [
        "cross the street",
        "过马路"
      ]
    ],
    turns: [
      {
        "q": "Watch out! A bike is coming.",
        "zh": "小心！有自行车过来。",
        "model": "Oh, thank you.",
        "modelZh": "哦，谢谢。",
        "hint": "Oh, thank you.",
        "keywords": []
      },
      {
        "q": "This road is always busy.",
        "zh": "这条路总是很多人。",
        "model": "Let's walk on the left side.",
        "modelZh": "我们靠左边走吧。",
        "hint": "Let's walk on the left side.",
        "keywords": []
      },
      {
        "q": "Good idea.",
        "zh": "好主意。",
        "model": "Is the crossing ahead?",
        "modelZh": "前面是路口吗？",
        "hint": "Is the crossing ahead?",
        "keywords": []
      },
      {
        "q": "Yes, we can cross there.",
        "zh": "是的，我们可以在那里过马路。",
        "model": "Let's wait for the green light.",
        "modelZh": "我们等绿灯吧。",
        "hint": "Let's wait for the green light.",
        "keywords": []
      },
      {
        "q": "OK, the light is green now.",
        "zh": "好，现在绿灯了。",
        "model": "Let's cross the street.",
        "modelZh": "我们过马路吧。",
        "hint": "Let's cross the street.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "buzz",
    voice: "m-us",
    trait: "calm",
    prop: "cap",
    title: "Where to get a taxi",
    titleZh: "问哪里可以打车",
    place: "Mall entrance",
    placeZh: "商场门口",
    name: "Tom",
    role: "security guard",
    roleZh: "保安",
    goalZh: "在商场门口问出租车等候点、好不好打和大概等待时间。",
    bio: "Tom works at the mall gate and points visitors to the taxi stand.",
    aside: "The stand is past the coffee shop — taxis loop by often.",
    bye: "You're welcome. Have a safe trip.",
    opening: "Hello. Are you looking for a taxi?",
    openingZh: "你好，你在找出租车吗？",
    model0: "Yes. Where can I get one?",
    hint0: "Yes. Where can I get one?",
    vocab: [
      [
        "taxi",
        "出租车"
      ],
      [
        "taxi stand",
        "出租车等候点"
      ],
      [
        "wait",
        "等"
      ],
      [
        "safe trip",
        "一路平安"
      ],
      [
        "come by",
        "经过"
      ]
    ],
    turns: [
      {
        "q": "Hello. Are you looking for a taxi?",
        "zh": "你好，你在找出租车吗？",
        "model": "Yes. Where can I get one?",
        "modelZh": "是的，哪里能打到车？",
        "hint": "Yes. Where can I get one?",
        "keywords": []
      },
      {
        "q": "There is a taxi stand over there.",
        "zh": "那边有个出租车等候点。",
        "model": "Is it easy to get a taxi here?",
        "modelZh": "这里好打车吗？",
        "hint": "Is it easy to get a taxi here?",
        "keywords": []
      },
      {
        "q": "Yes, many taxis come by.",
        "zh": "是的，很多出租车经过。",
        "model": "How long do I need to wait?",
        "modelZh": "要等多久？",
        "hint": "How long do I need to wait?",
        "keywords": []
      },
      {
        "q": "Usually about five minutes.",
        "zh": "一般五分钟。",
        "model": "Great. Thank you.",
        "modelZh": "太好了，谢谢。",
        "hint": "Great. Thank you.",
        "keywords": []
      },
      {
        "q": "You're welcome. Have a safe trip.",
        "zh": "不客气，一路平安。",
        "model": "Thank you. Goodbye.",
        "modelZh": "谢谢，再见。",
        "hint": "Thank you. Goodbye.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "hijab",
    voice: "f-us",
    trait: "brisk",
    prop: "",
    title: "Catch the subway",
    titleZh: "赶地铁",
    place: "Subway station",
    placeZh: "地铁站",
    name: "Cindy",
    role: "friend",
    roleZh: "朋友",
    goalZh: "赶地铁时处理刷卡失败、按指引进站并赶上列车。",
    bio: "Cindy knows this station and talks you through the gate when you are in a hurry.",
    aside: "Green button on the machine — then run when the doors beep.",
    bye: "We made it.",
    opening: "Hurry up! The train is coming.",
    openingZh: "快点！车来了。",
    model0: "Wait, my card doesn't work.",
    hint0: "Wait, my card doesn't work.",
    vocab: [
      [
        "Hurry up",
        "快点"
      ],
      [
        "card",
        "卡"
      ],
      [
        "machine",
        "机器"
      ],
      [
        "door is closing",
        "门要关了"
      ],
      [
        "We made it",
        "我们赶上了"
      ]
    ],
    turns: [
      {
        "q": "Hurry up! The train is coming.",
        "zh": "快点！车来了。",
        "model": "Wait, my card doesn't work.",
        "modelZh": "等一下，我的卡刷不了。",
        "hint": "Wait, my card doesn't work.",
        "keywords": []
      },
      {
        "q": "Try the machine over there.",
        "zh": "试试那台机器。",
        "model": "OK. Which button should I press?",
        "modelZh": "好，我该按哪个按钮？",
        "hint": "OK. Which button should I press?",
        "keywords": []
      },
      {
        "q": "Press the green one.",
        "zh": "按绿色的那个。",
        "model": "It works now. Let's go.",
        "modelZh": "现在好了，走吧。",
        "hint": "It works now. Let's go.",
        "keywords": []
      },
      {
        "q": "Run! The door is closing.",
        "zh": "快跑！门要关了。",
        "model": "I'm coming.",
        "modelZh": "我来了。",
        "hint": "I'm coming.",
        "keywords": []
      },
      {
        "q": "We made it.",
        "zh": "我们赶上了。",
        "model": "Yes! Thank you.",
        "modelZh": "是的！谢谢你。",
        "hint": "Yes! Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "出行",
    level: "A1",
    look: "waves",
    voice: "f-au",
    trait: "playful",
    prop: "",
    title: "Bike ride to the lake",
    titleZh: "骑车去湖边",
    place: "Residential gate",
    placeZh: "小区门口",
    name: "Jay",
    role: "friend",
    roleZh: "朋友",
    goalZh: "和朋友商量天气好时骑车去湖边，确认车和自行车道。",
    bio: "Jay likes outdoor plans when the weather is clear.",
    aside: "Thirty minutes to the lake if we take the lane by the river.",
    bye: "OK, let's go.",
    opening: "The weather is nice today.",
    openingZh: "今天天气真好。",
    model0: "Yes. Shall we ride bikes to the lake?",
    hint0: "Yes. Shall we ride bikes to the lake?",
    vocab: [
      [
        "ride bikes",
        "骑车"
      ],
      [
        "lake",
        "湖边"
      ],
      [
        "garage",
        "车库"
      ],
      [
        "bike lane",
        "自行车道"
      ],
      [
        "thirty minutes",
        "三十分钟"
      ]
    ],
    turns: [
      {
        "q": "The weather is nice today.",
        "zh": "今天天气真好。",
        "model": "Yes. Shall we ride bikes to the lake?",
        "modelZh": "是啊，我们骑车去湖边好吗？",
        "hint": "Yes. Shall we ride bikes to the lake?",
        "keywords": []
      },
      {
        "q": "Good idea. Do you have a bike?",
        "zh": "好主意，你有自行车吗？",
        "model": "Yes, it's in the garage.",
        "modelZh": "有，在车库里。",
        "hint": "Yes, it's in the garage.",
        "keywords": []
      },
      {
        "q": "Is the road safe for bikes?",
        "zh": "那条路骑车安全吗？",
        "model": "Yes, there is a bike lane.",
        "modelZh": "安全，有自行车道。",
        "hint": "Yes, there is a bike lane.",
        "keywords": []
      },
      {
        "q": "How long does it take?",
        "zh": "要骑多久？",
        "model": "About thirty minutes.",
        "modelZh": "大约三十分钟。",
        "hint": "About thirty minutes.",
        "keywords": []
      },
      {
        "q": "OK, let's go.",
        "zh": "好，走吧。",
        "model": "Let's go!",
        "modelZh": "走吧！",
        "hint": "Let's go!",
        "keywords": []
      }
    ],
  },
];
