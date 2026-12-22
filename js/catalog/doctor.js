/** Generated from content/scenes/doctor.md — run: node scripts/compile-doctor.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "bob",
    voice: "f-us",
    trait: "brisk",
    prop: "headset",
    title: "Register at hospital",
    titleZh: "医院挂号",
    place: "Registration window",
    placeZh: "挂号窗口",
    name: "Lee",
    role: "hospital staff",
    roleZh: "工作人员",
    goalZh: "在挂号窗口挂内科、填表并缴费等候。",
    bio: "Mrs. Lee works at registration and guides new patients through the form.",
    aside: "First line is your name — then pay and wait at window three.",
    bye: "That's ten yuan. Please wait at window three.",
    opening: "Good morning. Which department do you need?",
    openingZh: "早上好，您要挂哪个科？",
    model0: "Internal medicine, please.",
    hint0: "Internal medicine, please.",
    vocab: [
      [
        "department",
        "科"
      ],
      [
        "internal medicine",
        "内科"
      ],
      [
        "hospital card",
        "就诊卡"
      ],
      [
        "fill in",
        "填写"
      ],
      [
        "registration fee",
        "挂号费"
      ]
    ],
    turns: [
      {
        "q": "Good morning. Which department do you need?",
        "zh": "早上好，您要挂哪个科？",
        "model": "Internal medicine, please.",
        "modelZh": "内科。",
        "hint": "Internal medicine, please.",
        "keywords": []
      },
      {
        "q": "Do you have a hospital card?",
        "zh": "您有就诊卡吗？",
        "model": "No, I don't.",
        "modelZh": "没有。",
        "hint": "No, I don't.",
        "keywords": []
      },
      {
        "q": "Please fill in this form first.",
        "zh": "请先填这张表。",
        "model": "OK. Where should I write my name?",
        "modelZh": "好，名字写在哪里？",
        "hint": "OK. Where should I write my name?",
        "keywords": []
      },
      {
        "q": "On the first line, please.",
        "zh": "请写在第一行。",
        "model": "Done. Here you are.",
        "modelZh": "填好了，给你。",
        "hint": "Done. Here you are.",
        "keywords": []
      },
      {
        "q": "That's ten yuan. Please wait at window three.",
        "zh": "挂号费十元，请在三号窗口等。",
        "model": "OK. Thank you.",
        "modelZh": "好，谢谢。",
        "hint": "OK. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "buzz",
    voice: "m-gb",
    trait: "calm",
    prop: "coat",
    title: "Bad headache",
    titleZh: "头疼",
    place: "Clinic room",
    placeZh: "诊室",
    name: "Wang",
    role: "doctor",
    roleZh: "医生",
    goalZh: "向医生说明头疼、持续时间和是否发烧，配合量体温。",
    bio: "Dr. Wang asks how long symptoms last before checking vitals.",
    aside: "Tell me when it started — I'll take your temperature next.",
    bye: "Please wait for the result.",
    opening: "Good morning. What's wrong with you?",
    openingZh: "早上好，哪里不舒服？",
    model0: "I have a bad headache.",
    hint0: "I have a bad headache.",
    vocab: [
      [
        "headache",
        "头疼"
      ],
      [
        "How long",
        "多久"
      ],
      [
        "fever",
        "发烧"
      ],
      [
        "temperature",
        "体温"
      ],
      [
        "wait for the result",
        "等结果"
      ]
    ],
    turns: [
      {
        "q": "Good morning. What's wrong with you?",
        "zh": "早上好，哪里不舒服？",
        "model": "I have a bad headache.",
        "modelZh": "我头疼得厉害。",
        "hint": "I have a bad headache.",
        "keywords": []
      },
      {
        "q": "How long has it lasted?",
        "zh": "持续多久了？",
        "model": "Since this morning.",
        "modelZh": "从今天早上开始。",
        "hint": "Since this morning.",
        "keywords": []
      },
      {
        "q": "Do you have a fever?",
        "zh": "发烧吗？",
        "model": "I don't think so.",
        "modelZh": "我觉得没有。",
        "hint": "I don't think so.",
        "keywords": []
      },
      {
        "q": "Let me take your temperature.",
        "zh": "我给您量一下体温。",
        "model": "OK. Thank you, doctor.",
        "modelZh": "好，谢谢医生。",
        "hint": "OK. Thank you, doctor.",
        "keywords": []
      },
      {
        "q": "Please wait for the result.",
        "zh": "请等一下结果。",
        "model": "All right.",
        "modelZh": "好的。",
        "hint": "All right.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "hijab",
    voice: "f-gb",
    trait: "kind",
    prop: "",
    title: "Have a fever",
    titleZh: "发烧",
    place: "Clinic room",
    placeZh: "诊室",
    name: "Chen",
    role: "doctor",
    roleZh: "医生",
    goalZh: "说明发热乏力，听医嘱吃药三天并多喝水。",
    bio: "Dr. Chen checks temperature and explains how long to take medicine.",
    aside: "Thirty-eight point five is a fever — drink water with the pills.",
    bye: "Three days. Drink more water.",
    opening: "You look tired. How do you feel?",
    openingZh: "你看起来有点累，感觉怎么样？",
    model0: "I feel hot and weak.",
    hint0: "I feel hot and weak.",
    vocab: [
      [
        "weak",
        "没力气"
      ],
      [
        "serious",
        "严重"
      ],
      [
        "medicine",
        "药"
      ],
      [
        "three days",
        "三天"
      ],
      [
        "Drink more water",
        "多喝水"
      ]
    ],
    turns: [
      {
        "q": "You look tired. How do you feel?",
        "zh": "你看起来有点累，感觉怎么样？",
        "model": "I feel hot and weak.",
        "modelZh": "我觉得发热、没力气。",
        "hint": "I feel hot and weak.",
        "keywords": []
      },
      {
        "q": "Let me check your temperature.",
        "zh": "我给您测一下体温。",
        "model": "Is it serious?",
        "modelZh": "严重吗？",
        "hint": "Is it serious?",
        "keywords": []
      },
      {
        "q": "It's thirty-eight point five. You have a fever.",
        "zh": "三十八度五，您发烧了。",
        "model": "Do I need medicine?",
        "modelZh": "我需要吃药吗？",
        "hint": "Do I need medicine?",
        "keywords": []
      },
      {
        "q": "Yes, I'll give you some medicine.",
        "zh": "需要，我给您开点药。",
        "model": "Thank you. How many days should I take it?",
        "modelZh": "谢谢，要吃几天？",
        "hint": "Thank you. How many days should I take it?",
        "keywords": []
      },
      {
        "q": "Three days. Drink more water.",
        "zh": "三天，多喝水。",
        "model": "I will. Thank you.",
        "modelZh": "我会的，谢谢。",
        "hint": "I will. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "side",
    voice: "f-us",
    trait: "calm",
    prop: "glasses",
    title: "How to take medicine",
    titleZh: "问吃药方法",
    place: "Pharmacy",
    placeZh: "药房",
    name: "Zhang",
    role: "pharmacist",
    roleZh: "药师",
    goalZh: "在药房问用法用量、饭前饭后及能否喝咖啡。",
    bio: "Mr. Zhang dispenses medicine and repeats how often to take each pill.",
    aside: "After meals, with warm water — not coffee.",
    bye: "If you feel bad, come back.",
    opening: "Hello. Here is your medicine.",
    openingZh: "你好，这是您的药。",
    model0: "How should I take it?",
    hint0: "How should I take it?",
    vocab: [
      [
        "pill",
        "片"
      ],
      [
        "three times a day",
        "一天三次"
      ],
      [
        "after meals",
        "饭后"
      ],
      [
        "warm water",
        "温水"
      ],
      [
        "come back",
        "再来看看"
      ]
    ],
    turns: [
      {
        "q": "Hello. Here is your medicine.",
        "zh": "你好，这是您的药。",
        "model": "How should I take it?",
        "modelZh": "这个药怎么吃？",
        "hint": "How should I take it?",
        "keywords": []
      },
      {
        "q": "One pill, three times a day.",
        "zh": "一天三次，一次一片。",
        "model": "Before or after meals?",
        "modelZh": "饭前还是饭后？",
        "hint": "Before or after meals?",
        "keywords": []
      },
      {
        "q": "After meals, please.",
        "zh": "请饭后吃。",
        "model": "Can I drink coffee with it?",
        "modelZh": "吃药时能喝咖啡吗？",
        "hint": "Can I drink coffee with it?",
        "keywords": []
      },
      {
        "q": "Better not. Take it with warm water.",
        "zh": "最好不要，用温水送服。",
        "model": "OK. Thank you.",
        "modelZh": "好，谢谢。",
        "hint": "OK. Thank you.",
        "keywords": []
      },
      {
        "q": "If you feel bad, come back.",
        "zh": "如果感觉不舒服，再来看看。",
        "model": "I will. Thank you.",
        "modelZh": "我会的，谢谢。",
        "hint": "I will. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "long",
    voice: "m-gb",
    trait: "warm",
    prop: "",
    title: "Cough and sore throat",
    titleZh: "咳嗽嗓子疼",
    place: "Clinic room",
    placeZh: "诊室",
    name: "Liu",
    role: "doctor",
    roleZh: "医生",
    goalZh: "描述咳嗽咽痛、夜间加重，听医生建议休息喝温水。",
    bio: "Dr. Liu listens for cold symptoms and gives simple home care advice.",
    aside: "If it is just a cold, rest and warm water help most.",
    bye: "Drink warm water and rest well.",
    opening: "What seems to be the problem?",
    openingZh: "您哪里不舒服？",
    model0: "I cough a lot and my throat hurts.",
    hint0: "I cough a lot and my throat hurts.",
    vocab: [
      [
        "cough",
        "咳嗽"
      ],
      [
        "throat",
        "嗓子"
      ],
      [
        "runny nose",
        "流鼻涕"
      ],
      [
        "cold",
        "感冒"
      ],
      [
        "rest well",
        "好好休息"
      ]
    ],
    turns: [
      {
        "q": "What seems to be the problem?",
        "zh": "您哪里不舒服？",
        "model": "I cough a lot and my throat hurts.",
        "modelZh": "我咳得厉害，嗓子也疼。",
        "hint": "I cough a lot and my throat hurts.",
        "keywords": []
      },
      {
        "q": "When does it hurt most?",
        "zh": "什么时候最疼？",
        "model": "At night, before I sleep.",
        "modelZh": "晚上睡觉前。",
        "hint": "At night, before I sleep.",
        "keywords": []
      },
      {
        "q": "Do you have a runny nose?",
        "zh": "流鼻涕吗？",
        "model": "A little.",
        "modelZh": "有一点。",
        "hint": "A little.",
        "keywords": []
      },
      {
        "q": "It's just a cold. Don't worry.",
        "zh": "只是感冒，别担心。",
        "model": "What should I do?",
        "modelZh": "我该怎么办？",
        "hint": "What should I do?",
        "keywords": []
      },
      {
        "q": "Drink warm water and rest well.",
        "zh": "多喝温水，好好休息。",
        "model": "Thank you, doctor.",
        "modelZh": "谢谢医生。",
        "hint": "Thank you, doctor.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "pony",
    voice: "f-us",
    trait: "kind",
    prop: "",
    title: "Itchy skin allergy",
    titleZh: "皮肤过敏",
    place: "Clinic room",
    placeZh: "诊室",
    name: "Sun",
    role: "doctor",
    roleZh: "医生",
    goalZh: "说明皮肤痒、可能海鲜过敏，请医生开药膏处方。",
    bio: "Dr. Sun asks about new food when skin breaks out in a rash.",
    aside: "Arms and neck — did you try anything new to eat yesterday?",
    bye: "Yes, I'll write you a prescription.",
    opening: "Hello. What's your problem?",
    openingZh: "你好，哪里不舒服？",
    model0: "My skin is very itchy.",
    hint0: "My skin is very itchy.",
    vocab: [
      [
        "itchy",
        "痒"
      ],
      [
        "allergy",
        "过敏"
      ],
      [
        "seafood",
        "海鲜"
      ],
      [
        "cream",
        "药膏"
      ],
      [
        "prescription",
        "处方"
      ]
    ],
    turns: [
      {
        "q": "Hello. What's your problem?",
        "zh": "你好，哪里不舒服？",
        "model": "My skin is very itchy.",
        "modelZh": "我的皮肤很痒。",
        "hint": "My skin is very itchy.",
        "keywords": []
      },
      {
        "q": "Where is it itchy?",
        "zh": "哪里痒？",
        "model": "On my arms and neck.",
        "modelZh": "手臂和脖子上。",
        "hint": "On my arms and neck.",
        "keywords": []
      },
      {
        "q": "Did you eat anything new?",
        "zh": "您吃了什么新东西吗？",
        "model": "I ate seafood yesterday.",
        "modelZh": "我昨天吃了海鲜。",
        "hint": "I ate seafood yesterday.",
        "keywords": []
      },
      {
        "q": "It may be an allergy.",
        "zh": "可能是过敏。",
        "model": "Is there any cream for it?",
        "modelZh": "有药膏吗？",
        "hint": "Is there any cream for it?",
        "keywords": []
      },
      {
        "q": "Yes, I'll write you a prescription.",
        "zh": "有，我给您开个处方。",
        "model": "Thank you very much.",
        "modelZh": "非常感谢。",
        "hint": "Thank you very much.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "crop",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Toothache",
    titleZh: "牙疼",
    place: "Dental clinic",
    placeZh: "牙科诊室",
    name: "Zhou",
    role: "dentist",
    roleZh: "牙医",
    goalZh: "向牙医说明哪颗牙疼，配合检查并得知需再来一次。",
    bio: "Dr. Zhou examines the back tooth gently and plans a follow-up visit.",
    aside: "Open wide — it may pinch a little, not much.",
    bye: "You need to come again this week.",
    opening: "Please sit down. What's wrong?",
    openingZh: "请坐，哪里不舒服？",
    model0: "My tooth hurts a lot.",
    hint0: "My tooth hurts a lot.",
    vocab: [
      [
        "tooth",
        "牙"
      ],
      [
        "Open your mouth",
        "张开嘴"
      ],
      [
        "check",
        "检查"
      ],
      [
        "come again",
        "再来"
      ],
      [
        "Don't worry",
        "别担心"
      ]
    ],
    turns: [
      {
        "q": "Please sit down. What's wrong?",
        "zh": "请坐，哪里不舒服？",
        "model": "My tooth hurts a lot.",
        "modelZh": "我的牙很疼。",
        "hint": "My tooth hurts a lot.",
        "keywords": []
      },
      {
        "q": "Which tooth?",
        "zh": "哪一颗？",
        "model": "The back one on the left.",
        "modelZh": "左边后面那颗。",
        "hint": "The back one on the left.",
        "keywords": []
      },
      {
        "q": "Open your mouth, please.",
        "zh": "请张开嘴。",
        "model": "Will it hurt when you check?",
        "modelZh": "检查的时候会疼吗？",
        "hint": "Will it hurt when you check?",
        "keywords": []
      },
      {
        "q": "Just a little. Don't worry.",
        "zh": "只有一点点，别担心。",
        "model": "OK. I'm ready.",
        "modelZh": "好，我准备好了。",
        "hint": "OK. I'm ready.",
        "keywords": []
      },
      {
        "q": "You need to come again this week.",
        "zh": "这周您还需要再来一次。",
        "model": "OK, I see.",
        "modelZh": "好，我知道了。",
        "hint": "OK, I see.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "curly",
    voice: "f-us",
    trait: "kind",
    prop: "coat",
    title: "Follow-up appointment",
    titleZh: "预约复诊",
    place: "Clinic room",
    placeZh: "诊室",
    name: "Wu",
    role: "doctor",
    roleZh: "医生",
    goalZh: "问是否需要复诊、如何预约及合适时间。",
    bio: "Dr. Wu tells recovering patients when to return and how to book.",
    aside: "Call the hotline tomorrow — nine in the morning is a good slot.",
    bye: "Good. Take care.",
    opening: "You are getting better now.",
    openingZh: "您现在好多了。",
    model0: "Do I need to come again?",
    hint0: "Do I need to come again?",
    vocab: [
      [
        "come again",
        "再来"
      ],
      [
        "appointment",
        "预约"
      ],
      [
        "hotline",
        "服务热线"
      ],
      [
        "Take care",
        "保重"
      ],
      [
        "getting better",
        "好多了"
      ]
    ],
    turns: [
      {
        "q": "You are getting better now.",
        "zh": "您现在好多了。",
        "model": "Do I need to come again?",
        "modelZh": "我还需要再来吗？",
        "hint": "Do I need to come again?",
        "keywords": []
      },
      {
        "q": "Yes, come back in one week.",
        "zh": "需要，一周后再来。",
        "model": "Should I make an appointment?",
        "modelZh": "需要预约吗？",
        "hint": "Should I make an appointment?",
        "keywords": []
      },
      {
        "q": "Yes, call the hospital hotline.",
        "zh": "需要，打医院的服务热线。",
        "model": "What time is better?",
        "modelZh": "什么时间比较合适？",
        "hint": "What time is better?",
        "keywords": []
      },
      {
        "q": "Morning is better. Around nine.",
        "zh": "上午比较好，九点左右。",
        "model": "OK. I'll call tomorrow.",
        "modelZh": "好，我明天就打电话。",
        "hint": "OK. I'll call tomorrow.",
        "keywords": []
      },
      {
        "q": "Good. Take care.",
        "zh": "好，保重。",
        "model": "Thank you, doctor. Goodbye.",
        "modelZh": "谢谢医生，再见。",
        "hint": "Thank you, doctor. Goodbye.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "cap",
    voice: "m-us",
    trait: "brisk",
    prop: "",
    title: "Sprained ankle",
    titleZh: "扭伤脚踝",
    place: "Emergency room",
    placeZh: "急诊",
    name: "Xu",
    role: "doctor",
    roleZh: "医生",
    goalZh: "急诊说明摔倒扭伤、问是否骨折并被告知去一楼拍X光。",
    bio: "Dr. Xu triages ankle injuries and sends you for an X-ray when needed.",
    aside: "If walking hurts, we check it — X-ray is on the first floor.",
    bye: "The X-ray room is on the first floor.",
    opening: "What happened to you?",
    openingZh: "您怎么了？",
    model0: "I fell down and hurt my ankle.",
    hint0: "I fell down and hurt my ankle.",
    vocab: [
      [
        "ankle",
        "脚踝"
      ],
      [
        "fell down",
        "摔倒"
      ],
      [
        "broken",
        "骨折"
      ],
      [
        "X-ray",
        "X光"
      ],
      [
        "first floor",
        "一楼"
      ]
    ],
    turns: [
      {
        "q": "What happened to you?",
        "zh": "您怎么了？",
        "model": "I fell down and hurt my ankle.",
        "modelZh": "我摔倒了，伤了脚踝。",
        "hint": "I fell down and hurt my ankle.",
        "keywords": []
      },
      {
        "q": "Can you walk?",
        "zh": "能走路吗？",
        "model": "It hurts when I walk.",
        "modelZh": "走路的时候很疼。",
        "hint": "It hurts when I walk.",
        "keywords": []
      },
      {
        "q": "Let me have a look.",
        "zh": "我看一下。",
        "model": "Is it broken?",
        "modelZh": "骨折了吗？",
        "hint": "Is it broken?",
        "keywords": []
      },
      {
        "q": "We need an X-ray first.",
        "zh": "要先拍个X光。",
        "model": "Where should I go?",
        "modelZh": "我要去哪里拍？",
        "hint": "Where should I go?",
        "keywords": []
      },
      {
        "q": "The X-ray room is on the first floor.",
        "zh": "放射科在一楼。",
        "model": "OK. Thank you.",
        "modelZh": "好，谢谢。",
        "hint": "OK. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "看病",
    level: "A1",
    look: "waves",
    voice: "m-gb",
    trait: "warm",
    prop: "",
    title: "Pick up medicine",
    titleZh: "药房取药",
    place: "Pharmacy window",
    placeZh: "药房窗口",
    name: "Feng",
    role: "pharmacist",
    roleZh: "药师",
    goalZh: "凭处方取药，问够吃几天及饮食休息建议。",
    bio: "Mrs. Feng prepares prescriptions and reminds patients how long supplies last.",
    aside: "Five days of medicine — eat light and rest while you take it.",
    bye: "Rest well and eat light food.",
    opening: "Good afternoon. May I help you?",
    openingZh: "下午好，有什么可以帮您？",
    model0: "I come to get my medicine.",
    hint0: "I come to get my medicine.",
    vocab: [
      [
        "prescription",
        "处方"
      ],
      [
        "wait a moment",
        "稍等"
      ],
      [
        "five days",
        "五天"
      ],
      [
        "light food",
        "清淡"
      ],
      [
        "get my medicine",
        "取药"
      ]
    ],
    turns: [
      {
        "q": "Good afternoon. May I help you?",
        "zh": "下午好，有什么可以帮您？",
        "model": "I come to get my medicine.",
        "modelZh": "我来取药。",
        "hint": "I come to get my medicine.",
        "keywords": []
      },
      {
        "q": "Please show me your prescription.",
        "zh": "请给我处方。",
        "model": "Here it is.",
        "modelZh": "给你。",
        "hint": "Here it is.",
        "keywords": []
      },
      {
        "q": "Wait a moment, please.",
        "zh": "请稍等。",
        "model": "How many days will this last?",
        "modelZh": "这些药能吃几天？",
        "hint": "How many days will this last?",
        "keywords": []
      },
      {
        "q": "For five days.",
        "zh": "五天。",
        "model": "Any other advice?",
        "modelZh": "还有别的注意事项吗？",
        "hint": "Any other advice?",
        "keywords": []
      },
      {
        "q": "Rest well and eat light food.",
        "zh": "好好休息，吃清淡一点。",
        "model": "Thank you. Goodbye.",
        "modelZh": "谢谢，再见。",
        "hint": "Thank you. Goodbye.",
        "keywords": []
      }
    ],
  },
];
