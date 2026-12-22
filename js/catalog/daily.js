/** Generated from content/scenes/daily.md — run: node scripts/compile-daily.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "long",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Wake up in the morning",
    titleZh: "早上叫起床",
    place: "Bedroom",
    placeZh: "卧室",
    name: "Mom",
    role: "mom",
    roleZh: "妈妈",
    goalZh: "早上被妈妈叫醒、洗脸刷牙并问早餐吃什么。",
    bio: "Mom keeps the morning schedule so school is not a rush.",
    aside: "No more minutes — eggs and milk are ready when you're washed up.",
    bye: "Eggs and milk.",
    opening: "Good morning! It's seven o'clock.",
    openingZh: "早上好！七点了。",
    model0: "Good morning, Mom.",
    hint0: "Good morning, Mom.",
    vocab: [
      [
        "get up",
        "起床"
      ],
      [
        "late for school",
        "上学迟到"
      ],
      [
        "brush your teeth",
        "刷牙"
      ],
      [
        "breakfast",
        "早饭"
      ],
      [
        "eggs",
        "鸡蛋"
      ]
    ],
    turns: [
      {
        "q": "Good morning! It's seven o'clock.",
        "zh": "早上好！七点了。",
        "model": "Good morning, Mom.",
        "modelZh": "早上好，妈妈。",
        "hint": "Good morning, Mom.",
        "keywords": []
      },
      {
        "q": "Time to get up now.",
        "zh": "该起床了。",
        "model": "Can I sleep five more minutes?",
        "modelZh": "我可以再睡五分钟吗？",
        "hint": "Can I sleep five more minutes?",
        "keywords": []
      },
      {
        "q": "No, you will be late for school.",
        "zh": "不行，你上学要迟到了。",
        "model": "OK, I'm getting up.",
        "modelZh": "好，我起来了。",
        "hint": "OK, I'm getting up.",
        "keywords": []
      },
      {
        "q": "Wash your face and brush your teeth.",
        "zh": "去洗脸刷牙。",
        "model": "I will. What's for breakfast?",
        "modelZh": "我会的，早饭吃什么？",
        "hint": "I will. What's for breakfast?",
        "keywords": []
      },
      {
        "q": "Eggs and milk.",
        "zh": "鸡蛋和牛奶。",
        "model": "Great. I like eggs.",
        "modelZh": "太好了，我喜欢鸡蛋。",
        "hint": "Great. I like eggs.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "buzz",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Evening shower",
    titleZh: "晚上洗澡",
    place: "Home",
    placeZh: "家里",
    name: "Dad",
    role: "dad",
    roleZh: "爸爸",
    goalZh: "九点洗澡，问热水和毛巾位置并答应十分钟洗完。",
    bio: "Dad turns on the hot water early and nudges you not to linger.",
    aside: "Towel on the rack — ten minutes, then good night.",
    bye: "Good.",
    opening: "It's nine o'clock. Time to take a shower.",
    openingZh: "九点了，该洗澡了。",
    model0: "OK. Is the hot water ready?",
    hint0: "OK. Is the hot water ready?",
    vocab: [
      [
        "take a shower",
        "洗澡"
      ],
      [
        "hot water",
        "热水"
      ],
      [
        "towel",
        "毛巾"
      ],
      [
        "bathroom",
        "浴室"
      ],
      [
        "Good night",
        "晚安"
      ]
    ],
    turns: [
      {
        "q": "It's nine o'clock. Time to take a shower.",
        "zh": "九点了，该洗澡了。",
        "model": "OK. Is the hot water ready?",
        "modelZh": "好，热水好了吗？",
        "hint": "OK. Is the hot water ready?",
        "keywords": []
      },
      {
        "q": "Yes, I turned it on ten minutes ago.",
        "zh": "好了，我十分钟前就打开了。",
        "model": "Where is my towel?",
        "modelZh": "我的毛巾在哪里？",
        "hint": "Where is my towel?",
        "keywords": []
      },
      {
        "q": "It's on the rack in the bathroom.",
        "zh": "在浴室的架子上。",
        "model": "Thanks. I'll be quick.",
        "modelZh": "谢谢，我快点洗。",
        "hint": "Thanks. I'll be quick.",
        "keywords": []
      },
      {
        "q": "Don't take too long.",
        "zh": "不要洗太久。",
        "model": "I know. Ten minutes.",
        "modelZh": "我知道，十分钟。",
        "hint": "I know. Ten minutes.",
        "keywords": []
      },
      {
        "q": "Good.",
        "zh": "好。",
        "model": "Good night, Dad.",
        "modelZh": "晚安，爸爸。",
        "hint": "Good night, Dad.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "bob",
    voice: "f-us",
    trait: "kind",
    prop: "",
    title: "Do the laundry",
    titleZh: "洗衣服",
    place: "Balcony",
    placeZh: "阳台",
    name: "Mom",
    role: "mom",
    roleZh: "妈妈",
    goalZh: "帮妈妈把袜子放进洗衣机并问洗衣液和完成时间。",
    bio: "Mom runs the wash and teaches how much detergent to use.",
    aside: "One small cap, cold water — out in about forty minutes.",
    bye: "In about forty minutes.",
    opening: "I'm washing clothes now.",
    openingZh: "我正在洗衣服。",
    model0: "Can I put my socks in?",
    hint0: "Can I put my socks in?",
    vocab: [
      [
        "washing machine",
        "洗衣机"
      ],
      [
        "detergent",
        "洗衣液"
      ],
      [
        "cold water",
        "冷水"
      ],
      [
        "socks",
        "袜子"
      ],
      [
        "forty minutes",
        "四十分钟"
      ]
    ],
    turns: [
      {
        "q": "I'm washing clothes now.",
        "zh": "我正在洗衣服。",
        "model": "Can I put my socks in?",
        "modelZh": "我可以把袜子放进去吗？",
        "hint": "Can I put my socks in?",
        "keywords": []
      },
      {
        "q": "Yes, put them in the machine.",
        "zh": "可以，放进洗衣机里。",
        "model": "How much detergent should I use?",
        "modelZh": "要放多少洗衣液？",
        "hint": "How much detergent should I use?",
        "keywords": []
      },
      {
        "q": "Just one small cap.",
        "zh": "一小盖就行。",
        "model": "OK. Should I use warm water?",
        "modelZh": "好，要用温水吗？",
        "hint": "OK. Should I use warm water?",
        "keywords": []
      },
      {
        "q": "No, cold water is fine.",
        "zh": "不用，冷水就可以。",
        "model": "When will it finish?",
        "modelZh": "什么时候洗完？",
        "hint": "When will it finish?",
        "keywords": []
      },
      {
        "q": "In about forty minutes.",
        "zh": "大约四十分钟。",
        "model": "OK. I'll take them out later.",
        "modelZh": "好，我一会儿把它们拿出来。",
        "hint": "OK. I'll take them out later.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "pony",
    voice: "f-ie",
    trait: "playful",
    prop: "",
    title: "Clean the room",
    titleZh: "一起打扫房间",
    place: "Bedroom",
    placeZh: "卧室",
    name: "Sister",
    role: "sister",
    roleZh: "姐姐",
    goalZh: "和姐姐分工扫地、整理桌子并开窗通风。",
    bio: "Sister likes the room tidy and splits chores fairly.",
    aside: "You tidy the desk — I'll sweep and we open the window.",
    bye: "Yes, let some fresh air in.",
    opening: "The room is really messy.",
    openingZh: "房间真乱。",
    model0: "Yes. Let's clean it together.",
    hint0: "Yes. Let's clean it together.",
    vocab: [
      [
        "messy",
        "乱"
      ],
      [
        "sweep the floor",
        "扫地"
      ],
      [
        "tidy",
        "整理"
      ],
      [
        "trash bin",
        "垃圾桶"
      ],
      [
        "fresh air",
        "新鲜空气"
      ]
    ],
    turns: [
      {
        "q": "The room is really messy.",
        "zh": "房间真乱。",
        "model": "Yes. Let's clean it together.",
        "modelZh": "是啊，我们一起打扫吧。",
        "hint": "Yes. Let's clean it together.",
        "keywords": []
      },
      {
        "q": "I can sweep the floor.",
        "zh": "我来扫地。",
        "model": "Then I'll tidy the desk.",
        "modelZh": "那我来整理桌子。",
        "hint": "Then I'll tidy the desk.",
        "keywords": []
      },
      {
        "q": "Where is the trash bin?",
        "zh": "垃圾桶在哪里？",
        "model": "It's next to the door.",
        "modelZh": "在门旁边。",
        "hint": "It's next to the door.",
        "keywords": []
      },
      {
        "q": "Please throw away the old papers.",
        "zh": "请把旧纸扔掉。",
        "model": "OK. Should I open the window?",
        "modelZh": "好，要开窗吗？",
        "hint": "OK. Should I open the window?",
        "keywords": []
      },
      {
        "q": "Yes, let some fresh air in.",
        "zh": "要，让新鲜空气进来。",
        "model": "Now the room looks nice.",
        "modelZh": "现在房间看起来舒服多了。",
        "hint": "Now the room looks nice.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "cap",
    voice: "m-us",
    trait: "brisk",
    prop: "",
    title: "Ask to watch TV",
    titleZh: "想看电视",
    place: "Living room",
    placeZh: "客厅",
    name: "Dad",
    role: "dad",
    roleZh: "爸爸",
    goalZh: "作业写完请示看半小时动画片并用客厅电视。",
    bio: "Dad allows TV only after homework and sets a clear time limit.",
    aside: "Half an hour, cartoon — remote is on the table.",
    bye: "Sure, the remote is on the table.",
    opening: "What are you doing now?",
    openingZh: "你现在在做什么？",
    model0: "I'm free now. Can I watch TV?",
    hint0: "I'm free now. Can I watch TV?",
    vocab: [
      [
        "homework",
        "作业"
      ],
      [
        "half an hour",
        "半小时"
      ],
      [
        "cartoon",
        "动画片"
      ],
      [
        "remote",
        "遥控器"
      ],
      [
        "watch TV",
        "看电视"
      ]
    ],
    turns: [
      {
        "q": "What are you doing now?",
        "zh": "你现在在做什么？",
        "model": "I'm free now. Can I watch TV?",
        "modelZh": "我现在没事，可以看电视吗？",
        "hint": "I'm free now. Can I watch TV?",
        "keywords": []
      },
      {
        "q": "Did you finish your homework?",
        "zh": "你作业写完了吗？",
        "model": "Yes, I finished it after dinner.",
        "modelZh": "写完了，晚饭后写的。",
        "hint": "Yes, I finished it after dinner.",
        "keywords": []
      },
      {
        "q": "OK, but only for half an hour.",
        "zh": "好，但只能看半小时。",
        "model": "Great! What can I watch?",
        "modelZh": "太好了！我可以看什么？",
        "hint": "Great! What can I watch?",
        "keywords": []
      },
      {
        "q": "You can watch a cartoon.",
        "zh": "你可以看动画片。",
        "model": "Can I watch it on the big screen?",
        "modelZh": "我可以在大屏幕上看吗？",
        "hint": "Can I watch it on the big screen?",
        "keywords": []
      },
      {
        "q": "Sure, the remote is on the table.",
        "zh": "可以，遥控器在桌上。",
        "model": "Thank you, Dad.",
        "modelZh": "谢谢爸爸。",
        "hint": "Thank you, Dad.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "waves",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Water the flowers",
    titleZh: "一起浇花",
    place: "Balcony",
    placeZh: "阳台",
    name: "Grandma",
    role: "grandma",
    roleZh: "奶奶",
    goalZh: "帮奶奶浇花，每盆一杯水只浇土不浇叶。",
    bio: "Grandma watches the pots on the balcony and waters with a cup measure.",
    aside: "Soil only, one cup per pot — not the leaves.",
    bye: "Thank you, dear.",
    opening: "The flowers look dry today.",
    openingZh: "今天花看起来有点干。",
    model0: "Yes, the soil is very dry.",
    hint0: "Yes, the soil is very dry.",
    vocab: [
      [
        "water",
        "浇"
      ],
      [
        "soil",
        "土"
      ],
      [
        "each pot",
        "每盆"
      ],
      [
        "leaves",
        "叶子"
      ],
      [
        "You're welcome",
        "不客气"
      ]
    ],
    turns: [
      {
        "q": "The flowers look dry today.",
        "zh": "今天花看起来有点干。",
        "model": "Yes, the soil is very dry.",
        "modelZh": "是啊，土很干。",
        "hint": "Yes, the soil is very dry.",
        "keywords": []
      },
      {
        "q": "Can you help me water them?",
        "zh": "你能帮我浇一下花吗？",
        "model": "Sure. How much water do they need?",
        "modelZh": "可以，要浇多少水？",
        "hint": "Sure. How much water do they need?",
        "keywords": []
      },
      {
        "q": "One cup for each pot.",
        "zh": "每盆一杯水。",
        "model": "Should I water the leaves too?",
        "modelZh": "叶子也要浇吗？",
        "hint": "Should I water the leaves too?",
        "keywords": []
      },
      {
        "q": "No, just the soil.",
        "zh": "不用，浇土就行。",
        "model": "OK. They look happy now.",
        "modelZh": "好，它们看起来好多了。",
        "hint": "OK. They look happy now.",
        "keywords": []
      },
      {
        "q": "Thank you, dear.",
        "zh": "谢谢你，宝贝。",
        "model": "You're welcome, Grandma.",
        "modelZh": "不客气，奶奶。",
        "hint": "You're welcome, Grandma.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "hijab",
    voice: "f-au",
    trait: "calm",
    prop: "",
    title: "Take out the trash",
    titleZh: "出门扔垃圾",
    place: "Home",
    placeZh: "家里",
    name: "Mom",
    role: "mom",
    roleZh: "妈妈",
    goalZh: "垃圾分类后下楼扔垃圾并穿上外套。",
    bio: "Mom reminds everyone how to sort paper and kitchen waste.",
    aside: "Big bin by the gate downstairs — coat on, be back soon.",
    bye: "Thank you. Wear a coat.",
    opening: "The trash can is full.",
    openingZh: "垃圾桶满了。",
    model0: "I'll take it out.",
    hint0: "I'll take it out.",
    vocab: [
      [
        "sort the rubbish",
        "垃圾分类"
      ],
      [
        "kitchen waste",
        "厨余垃圾"
      ],
      [
        "trash can",
        "垃圾桶"
      ],
      [
        "downstairs",
        "楼下"
      ],
      [
        "coat",
        "外套"
      ]
    ],
    turns: [
      {
        "q": "The trash can is full.",
        "zh": "垃圾桶满了。",
        "model": "I'll take it out.",
        "modelZh": "我去扔掉。",
        "hint": "I'll take it out.",
        "keywords": []
      },
      {
        "q": "Remember to sort the rubbish.",
        "zh": "记得垃圾分类。",
        "model": "I know. Paper goes in this bag.",
        "modelZh": "我知道，纸放这个袋子。",
        "hint": "I know. Paper goes in this bag.",
        "keywords": []
      },
      {
        "q": "Right. The kitchen waste is separate.",
        "zh": "对，厨余垃圾要分开。",
        "model": "Where is the big bin?",
        "modelZh": "大垃圾桶在哪里？",
        "hint": "Where is the big bin?",
        "keywords": []
      },
      {
        "q": "Downstairs, near the gate.",
        "zh": "楼下大门旁边。",
        "model": "OK, I'm going now.",
        "modelZh": "好，我这就去。",
        "hint": "OK, I'm going now.",
        "keywords": []
      },
      {
        "q": "Thank you. Wear a coat.",
        "zh": "谢谢，穿上外套。",
        "model": "I will. Be back soon.",
        "modelZh": "我会的，很快回来。",
        "hint": "I will. Be back soon.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "curly",
    voice: "m-gb",
    trait: "kind",
    prop: "",
    title: "Read before bed",
    titleZh: "睡前看书",
    place: "Bedroom",
    placeZh: "卧室",
    name: "Mom",
    role: "mom",
    roleZh: "妈妈",
    goalZh: "睡前请求看十分钟故事书后关灯睡觉。",
    bio: "Mom allows a short story if lights go out on time.",
    aside: "Ten minutes about the rabbit — then light off, sweet dreams.",
    bye: "Good night. Sweet dreams.",
    opening: "It's nine thirty. Time for bed.",
    openingZh: "九点半了，该睡觉了。",
    model0: "Can I read this story book first?",
    hint0: "Can I read this story book first?",
    vocab: [
      [
        "story book",
        "故事书"
      ],
      [
        "ten minutes",
        "十分钟"
      ],
      [
        "turn off the light",
        "关灯"
      ],
      [
        "Sweet dreams",
        "好梦"
      ],
      [
        "Time for bed",
        "该睡觉"
      ]
    ],
    turns: [
      {
        "q": "It's nine thirty. Time for bed.",
        "zh": "九点半了，该睡觉了。",
        "model": "Can I read this story book first?",
        "modelZh": "我可以先看这本故事书吗？",
        "hint": "Can I read this story book first?",
        "keywords": []
      },
      {
        "q": "OK, but only ten minutes.",
        "zh": "好，但只能看十分钟。",
        "model": "Thank you! This story is fun.",
        "modelZh": "谢谢！这个故事很有趣。",
        "hint": "Thank you! This story is fun.",
        "keywords": []
      },
      {
        "q": "What is it about?",
        "zh": "讲的是什么？",
        "model": "A little rabbit and a big forest.",
        "modelZh": "一只小兔子和一片大森林。",
        "hint": "A little rabbit and a big forest.",
        "keywords": []
      },
      {
        "q": "Sounds nice. Ten minutes, OK?",
        "zh": "听起来不错，就十分钟，好吗？",
        "model": "OK. Then I'll turn off the light.",
        "modelZh": "好，然后我就关灯。",
        "hint": "OK. Then I'll turn off the light.",
        "keywords": []
      },
      {
        "q": "Good night. Sweet dreams.",
        "zh": "晚安，做个好梦。",
        "model": "Good night, Mom.",
        "modelZh": "晚安，妈妈。",
        "hint": "Good night, Mom.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "side",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Talk about the weather",
    titleZh: "和邻居聊天气",
    place: "Doorway",
    placeZh: "家门口",
    name: "Gu",
    role: "neighbor",
    roleZh: "邻居",
    goalZh: "和邻居聊好天气、去公园散步并听从带伞建议。",
    bio: "Mr. Gu listens to the weather report and shares a quick warning.",
    aside: "Sunny now, rain later — umbrella for the park walk.",
    bye: "Have a nice walk.",
    opening: "Good morning! Nice weather today.",
    openingZh: "早上好！今天天气真好。",
    model0: "Yes, it's sunny and warm.",
    hint0: "Yes, it's sunny and warm.",
    vocab: [
      [
        "sunny",
        "晴朗"
      ],
      [
        "walk",
        "散步"
      ],
      [
        "umbrella",
        "伞"
      ],
      [
        "rain",
        "下雨"
      ],
      [
        "radio",
        "广播"
      ]
    ],
    turns: [
      {
        "q": "Good morning! Nice weather today.",
        "zh": "早上好！今天天气真好。",
        "model": "Yes, it's sunny and warm.",
        "modelZh": "是啊，晴朗又暖和。",
        "hint": "Yes, it's sunny and warm.",
        "keywords": []
      },
      {
        "q": "Are you going out for a walk?",
        "zh": "你要出去散步吗？",
        "model": "Yes, I want to walk in the park.",
        "modelZh": "是的，我想去公园走走。",
        "hint": "Yes, I want to walk in the park.",
        "keywords": []
      },
      {
        "q": "Take an umbrella with you.",
        "zh": "带把伞吧。",
        "model": "Why? It looks sunny.",
        "modelZh": "为什么？看起来很晴。",
        "hint": "Why? It looks sunny.",
        "keywords": []
      },
      {
        "q": "The radio says it will rain later.",
        "zh": "广播说待会儿会下雨。",
        "model": "Thank you. I'll take one.",
        "modelZh": "谢谢，我带一把。",
        "hint": "Thank you. I'll take one.",
        "keywords": []
      },
      {
        "q": "Have a nice walk.",
        "zh": "散步愉快。",
        "model": "Thanks. See you later.",
        "modelZh": "谢谢，回头见。",
        "hint": "Thanks. See you later.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "日常",
    level: "A1",
    look: "locs",
    voice: "m-us",
    trait: "playful",
    prop: "",
    title: "Phone is dead",
    titleZh: "手机没电了",
    place: "Living room",
    placeZh: "客厅",
    name: "Brother",
    role: "brother",
    roleZh: "哥哥",
    goalZh: "手机没电时用哥哥说的充电器和线，并答应早睡。",
    bio: "Brother knows which charger and cable belong to whom.",
    aside: "Socket behind the sofa — that's my cable, use the other one.",
    bye: "Don't play on your phone all night.",
    opening: "Your phone is ringing.",
    openingZh: "你的手机在响。",
    model0: "Oh, my phone is dead.",
    hint0: "Oh, my phone is dead.",
    vocab: [
      [
        "dead",
        "没电"
      ],
      [
        "charger",
        "充电器"
      ],
      [
        "socket",
        "插座"
      ],
      [
        "cable",
        "线"
      ],
      [
        "go to bed early",
        "早点睡"
      ]
    ],
    turns: [
      {
        "q": "Your phone is ringing.",
        "zh": "你的手机在响。",
        "model": "Oh, my phone is dead.",
        "modelZh": "哦，我的手机没电了。",
        "hint": "Oh, my phone is dead.",
        "keywords": []
      },
      {
        "q": "There is a charger on the table.",
        "zh": "桌子上有个充电器。",
        "model": "Thanks. I'll use it now.",
        "modelZh": "谢谢，我现在就用。",
        "hint": "Thanks. I'll use it now.",
        "keywords": []
      },
      {
        "q": "The socket is behind the sofa.",
        "zh": "插座在沙发后面。",
        "model": "Got it. Is this cable mine?",
        "modelZh": "好，这根线是我的吗？",
        "hint": "Got it. Is this cable mine?",
        "keywords": []
      },
      {
        "q": "No, that one is mine.",
        "zh": "不是，那根是我的。",
        "model": "OK, I'll use this one.",
        "modelZh": "好，我用这根。",
        "hint": "OK, I'll use this one.",
        "keywords": []
      },
      {
        "q": "Don't play on your phone all night.",
        "zh": "别整晚玩手机。",
        "model": "I know. I'll go to bed early.",
        "modelZh": "我知道，我会早点睡。",
        "hint": "I know. I'll go to bed early.",
        "keywords": []
      }
    ],
  },
];
