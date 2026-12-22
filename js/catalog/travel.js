/** Generated from content/scenes/travel.md — run: node scripts/compile-travel.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "旅行",
    level: "A1",
    look: "pony",
    voice: "f-au",
    trait: "warm",
    prop: "headset",
    title: "Hotel check-in",
    titleZh: "酒店办理入住",
    place: "Hotel front desk",
    placeZh: "酒店前台",
    name: "Amy",
    role: "front desk",
    roleZh: "前台",
    goalZh: "办理入住、确认房间楼层、Wi-Fi 和早餐时间。",
    bio: "Amy checks guests in and explains where to find Wi-Fi on the room card.",
    aside: "Breakfast is seven to nine — your room is on five.",
    bye: "From seven to nine in the morning.",
    opening: "Good afternoon. Welcome to our hotel.",
    openingZh: "下午好，欢迎入住我们酒店。",
    model0: "Hi, I have a reservation.",
    hint0: "Hi, I have a reservation.",
    vocab: [
      [
        "reservation",
        "预订"
      ],
      [
        "ID",
        "证件"
      ],
      [
        "Wi-Fi",
        "无线网"
      ],
      [
        "fifth floor",
        "五楼"
      ],
      [
        "breakfast",
        "早餐"
      ]
    ],
    turns: [
      {
        "q": "Good afternoon. Welcome to our hotel.",
        "zh": "下午好，欢迎入住我们酒店。",
        "model": "Hi, I have a reservation.",
        "modelZh": "你好，我有预订。",
        "hint": "Hi, I have a reservation.",
        "keywords": []
      },
      {
        "q": "May I have your name and ID?",
        "zh": "请问您的姓名和证件？",
        "model": "My name is Wang Lei. Here is my ID.",
        "modelZh": "我叫王磊，这是我的证件。",
        "hint": "My name is Wang Lei. Here is my ID.",
        "keywords": []
      },
      {
        "q": "Thank you. Your room is on the fifth floor.",
        "zh": "谢谢，您的房间在五楼。",
        "model": "Does the room have Wi-Fi?",
        "modelZh": "房间有无线网吗？",
        "hint": "Does the room have Wi-Fi?",
        "keywords": []
      },
      {
        "q": "Yes, the password is on the card.",
        "zh": "有的，密码在房卡上。",
        "model": "What time is breakfast?",
        "modelZh": "早餐是几点？",
        "hint": "What time is breakfast?",
        "keywords": []
      },
      {
        "q": "From seven to nine in the morning.",
        "zh": "早上七点到九点。",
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
    cat: "旅行",
    level: "A1",
    look: "cap",
    voice: "m-au",
    trait: "calm",
    prop: "",
    title: "Park hours and tickets",
    titleZh: "问景区开放时间",
    place: "Park entrance",
    placeZh: "景区入口",
    name: "Han",
    role: "staff",
    roleZh: "工作人员",
    goalZh: "问公园关门时间、票价及学生优惠并购票。",
    bio: "Mr. Han sells tickets and tells visitors when the park closes.",
    aside: "Student card gets half price — show it at the window.",
    bye: "OK. Please show your cards.",
    opening: "Hello. Welcome to the park.",
    openingZh: "你好，欢迎来公园。",
    model0: "What time does the park close?",
    hint0: "What time does the park close?",
    vocab: [
      [
        "close",
        "关门"
      ],
      [
        "ticket",
        "门票"
      ],
      [
        "discount",
        "优惠"
      ],
      [
        "student card",
        "学生证"
      ],
      [
        "half price",
        "半价"
      ]
    ],
    turns: [
      {
        "q": "Hello. Welcome to the park.",
        "zh": "你好，欢迎来公园。",
        "model": "What time does the park close?",
        "modelZh": "公园几点关门？",
        "hint": "What time does the park close?",
        "keywords": []
      },
      {
        "q": "It closes at five in the afternoon.",
        "zh": "下午五点关门。",
        "model": "How much is the ticket?",
        "modelZh": "门票多少钱？",
        "hint": "How much is the ticket?",
        "keywords": []
      },
      {
        "q": "Forty yuan for adults.",
        "zh": "成人票四十元。",
        "model": "Are there any discounts for students?",
        "modelZh": "学生有优惠吗？",
        "hint": "Are there any discounts for students?",
        "keywords": []
      },
      {
        "q": "Yes, half price with a student card.",
        "zh": "有，学生证半价。",
        "model": "Great. Two student tickets, please.",
        "modelZh": "太好了，两张学生票。",
        "hint": "Great. Two student tickets, please.",
        "keywords": []
      },
      {
        "q": "OK. Please show your cards.",
        "zh": "好，请出示学生证。",
        "model": "Here you are.",
        "modelZh": "给你。",
        "hint": "Here you are.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "旅行",
    level: "A1",
    look: "hijab",
    voice: "f-us",
    trait: "brisk",
    prop: "scarf",
    title: "Airport check-in",
    titleZh: "机场值机",
    place: "Airport counter",
    placeZh: "机场柜台",
    name: "Guo",
    role: "airline agent",
    roleZh: "地勤",
    goalZh: "值机托运、确认行李重量并问登机口。",
    bio: "Ms. Guo checks passports and weighs bags at the counter.",
    aside: "One suitcase is fine — gate twelve boards at nine.",
    bye: "Gate twelve. Boarding at nine.",
    opening: "Good morning. May I see your passport?",
    openingZh: "早上好，请出示护照。",
    model0: "Here you are. I'm flying to Shanghai.",
    hint0: "Here you are. I'm flying to Shanghai.",
    vocab: [
      [
        "passport",
        "护照"
      ],
      [
        "checked luggage",
        "托运行李"
      ],
      [
        "scale",
        "称"
      ],
      [
        "gate",
        "登机口"
      ],
      [
        "boarding",
        "登机"
      ]
    ],
    turns: [
      {
        "q": "Good morning. May I see your passport?",
        "zh": "早上好，请出示护照。",
        "model": "Here you are. I'm flying to Shanghai.",
        "modelZh": "给你，我飞上海。",
        "hint": "Here you are. I'm flying to Shanghai.",
        "keywords": []
      },
      {
        "q": "Do you have any checked luggage?",
        "zh": "有托运行李吗？",
        "model": "Yes, one suitcase.",
        "modelZh": "有，一个行李箱。",
        "hint": "Yes, one suitcase.",
        "keywords": []
      },
      {
        "q": "Please put it on the scale.",
        "zh": "请放上去称一下。",
        "model": "Is it too heavy?",
        "modelZh": "超重了吗？",
        "hint": "Is it too heavy?",
        "keywords": []
      },
      {
        "q": "No, it's fine.",
        "zh": "没有，没问题。",
        "model": "Which gate should I go to?",
        "modelZh": "我要去哪个登机口？",
        "hint": "Which gate should I go to?",
        "keywords": []
      },
      {
        "q": "Gate twelve. Boarding at nine.",
        "zh": "十二号登机口，九点登机。",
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
    cat: "旅行",
    level: "A1",
    look: "buzz",
    voice: "m-au",
    trait: "kind",
    prop: "",
    title: "Directions to old town",
    titleZh: "问路去古镇",
    place: "Unfamiliar street",
    placeZh: "陌生街道",
    name: "Fang",
    role: "passerby",
    roleZh: "路人",
    goalZh: "问去古镇的观光巴士站、车程和票价。",
    bio: "Mr. Fang knows the sightseeing bus stop across from the bank.",
    aside: "Fifteen minutes, two yuan — bus stop is across the street.",
    bye: "No, only two yuan.",
    opening: "Hello. Do you need any help?",
    openingZh: "你好，需要帮忙吗？",
    model0: "Yes, how can I get to the old town?",
    hint0: "Yes, how can I get to the old town?",
    vocab: [
      [
        "old town",
        "古镇"
      ],
      [
        "sightseeing bus",
        "观光巴士"
      ],
      [
        "bus stop",
        "车站"
      ],
      [
        "across the street",
        "马路对面"
      ],
      [
        "fifteen minutes",
        "十五分钟"
      ]
    ],
    turns: [
      {
        "q": "Hello. Do you need any help?",
        "zh": "你好，需要帮忙吗？",
        "model": "Yes, how can I get to the old town?",
        "modelZh": "是的，去古镇怎么走？",
        "hint": "Yes, how can I get to the old town?",
        "keywords": []
      },
      {
        "q": "You can take the sightseeing bus.",
        "zh": "可以坐观光巴士。",
        "model": "Where is the bus stop?",
        "modelZh": "车站在哪里？",
        "hint": "Where is the bus stop?",
        "keywords": []
      },
      {
        "q": "It's across the street, near the bank.",
        "zh": "在马路对面，银行旁边。",
        "model": "How long does it take?",
        "modelZh": "要多久？",
        "hint": "How long does it take?",
        "keywords": []
      },
      {
        "q": "About fifteen minutes.",
        "zh": "大约十五分钟。",
        "model": "Is it expensive?",
        "modelZh": "贵吗？",
        "hint": "Is it expensive?",
        "keywords": []
      },
      {
        "q": "No, only two yuan.",
        "zh": "不贵，只要两元。",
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
    cat: "旅行",
    level: "A1",
    look: "long",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Currency exchange",
    titleZh: "兑换外币",
    place: "Airport exchange desk",
    placeZh: "机场兑换点",
    name: "Du",
    role: "clerk",
    roleZh: "职员",
    goalZh: "人民币换美元、填表并问汇率与刷卡。",
    bio: "Ms. Du handles exchange forms and points to the rate on the screen.",
    aside: "Rate is on the screen — card payment is fine.",
    bye: "Yes, of course.",
    opening: "Good morning. What can I do for you?",
    openingZh: "早上好，有什么可以帮您？",
    model0: "Can I change RMB into US dollars?",
    hint0: "Can I change RMB into US dollars?",
    vocab: [
      [
        "change",
        "兑换"
      ],
      [
        "US dollars",
        "美元"
      ],
      [
        "exchange rate",
        "汇率"
      ],
      [
        "fill in",
        "填写"
      ],
      [
        "pay by card",
        "刷卡"
      ]
    ],
    turns: [
      {
        "q": "Good morning. What can I do for you?",
        "zh": "早上好，有什么可以帮您？",
        "model": "Can I change RMB into US dollars?",
        "modelZh": "我可以把人民币换成美元吗？",
        "hint": "Can I change RMB into US dollars?",
        "keywords": []
      },
      {
        "q": "Yes. How much do you want to change?",
        "zh": "可以，您要换多少？",
        "model": "Five hundred dollars, please.",
        "modelZh": "五百美元。",
        "hint": "Five hundred dollars, please.",
        "keywords": []
      },
      {
        "q": "Please fill in this form.",
        "zh": "请填一下这张表。",
        "model": "What is the exchange rate today?",
        "modelZh": "今天的汇率是多少？",
        "hint": "What is the exchange rate today?",
        "keywords": []
      },
      {
        "q": "It's on the screen over there.",
        "zh": "在那边的屏幕上。",
        "model": "OK. Can I pay by card?",
        "modelZh": "好，可以刷卡吗？",
        "hint": "OK. Can I pay by card?",
        "keywords": []
      },
      {
        "q": "Yes, of course.",
        "zh": "当然可以。",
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
    cat: "旅行",
    level: "A1",
    look: "side",
    voice: "m-au",
    trait: "kind",
    prop: "headset",
    title: "Broken air conditioner",
    titleZh: "房间空调坏了",
    place: "Hotel room (phone)",
    placeZh: "酒店房间（电话）",
    name: "Qian",
    role: "front desk",
    roleZh: "前台",
    goalZh: "电话前台报修空调并确认在房间等候。",
    bio: "Mr. Qian answers room calls and sends maintenance within ten minutes.",
    aside: "Room eight one two — please wait in the room for staff.",
    bye: "Sorry for the trouble.",
    opening: "Front desk. How can I help you?",
    openingZh: "这里是前台，有什么可以帮您？",
    model0: "Hello, the air conditioner doesn't work.",
    hint0: "Hello, the air conditioner doesn't work.",
    vocab: [
      [
        "air conditioner",
        "空调"
      ],
      [
        "doesn't work",
        "坏了"
      ],
      [
        "send someone",
        "派人"
      ],
      [
        "wait",
        "等"
      ],
      [
        "Sorry for the trouble",
        "添麻烦"
      ]
    ],
    turns: [
      {
        "q": "Front desk. How can I help you?",
        "zh": "这里是前台，有什么可以帮您？",
        "model": "Hello, the air conditioner doesn't work.",
        "modelZh": "你好，空调坏了。",
        "hint": "Hello, the air conditioner doesn't work.",
        "keywords": []
      },
      {
        "q": "I'm sorry about that. Which room are you in?",
        "zh": "很抱歉，您住哪个房间？",
        "model": "Room eight one two.",
        "modelZh": "812房。",
        "hint": "Room eight one two.",
        "keywords": []
      },
      {
        "q": "I'll send someone up in ten minutes.",
        "zh": "我十分钟内派人上去。",
        "model": "Thank you. Should I stay in the room?",
        "modelZh": "谢谢，我要在房间等吗？",
        "hint": "Thank you. Should I stay in the room?",
        "keywords": []
      },
      {
        "q": "Yes, please wait there.",
        "zh": "是的，请在房间等。",
        "model": "OK. Thank you.",
        "modelZh": "好，谢谢。",
        "hint": "OK. Thank you.",
        "keywords": []
      },
      {
        "q": "Sorry for the trouble.",
        "zh": "抱歉给您添麻烦。",
        "model": "That's all right.",
        "modelZh": "没关系。",
        "hint": "That's all right.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "旅行",
    level: "A1",
    look: "waves",
    voice: "f-au",
    trait: "playful",
    prop: "",
    title: "Photos at the beach",
    titleZh: "海边游玩拍照",
    place: "Beach",
    placeZh: "沙滩",
    name: "Mia",
    role: "friend",
    roleZh: "朋友",
    goalZh: "和朋友在海边先拍照再游泳。",
    bio: "Mia loves the beach and takes photos before swimming.",
    aside: "Stand by the water — smile on three.",
    bye: "Now let's swim!",
    opening: "The sea looks so beautiful today!",
    openingZh: "今天大海好美！",
    model0: "Yes. Do you want to swim?",
    hint0: "Yes. Do you want to swim?",
    vocab: [
      [
        "sea",
        "大海"
      ],
      [
        "take photos",
        "拍照"
      ],
      [
        "near the water",
        "水边"
      ],
      [
        "smile",
        "笑一下"
      ],
      [
        "Let's go",
        "走吧"
      ]
    ],
    turns: [
      {
        "q": "The sea looks so beautiful today!",
        "zh": "今天大海好美！",
        "model": "Yes. Do you want to swim?",
        "modelZh": "是啊，你想游泳吗？",
        "hint": "Yes. Do you want to swim?",
        "keywords": []
      },
      {
        "q": "Maybe later. Let's take photos first.",
        "zh": "等一会儿吧，我们先拍照。",
        "model": "Good idea. Can you take one for me?",
        "modelZh": "好主意，能帮我拍一张吗？",
        "hint": "Good idea. Can you take one for me?",
        "keywords": []
      },
      {
        "q": "Sure. Please stand near the water.",
        "zh": "可以，请站在水边。",
        "model": "Like this?",
        "modelZh": "这样吗？",
        "hint": "Like this?",
        "keywords": []
      },
      {
        "q": "Yes, smile! One, two, three.",
        "zh": "对，笑一下！一、二、三。",
        "model": "Let me see. It's great.",
        "modelZh": "我看看，拍得真好。",
        "hint": "Let me see. It's great.",
        "keywords": []
      },
      {
        "q": "Now let's swim!",
        "zh": "现在我们去游泳吧！",
        "model": "Let's go!",
        "modelZh": "走吧！",
        "hint": "Let's go!",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "旅行",
    level: "A1",
    look: "bob",
    voice: "f-au",
    trait: "warm",
    prop: "headset",
    title: "Hotel check-out",
    titleZh: "酒店退房",
    place: "Hotel front desk",
    placeZh: "酒店前台",
    name: "Amy",
    role: "front desk",
    roleZh: "前台",
    goalZh: "退房结账、刷卡并请前台叫出租车。",
    bio: "Amy checks the fridge charges before printing your bill.",
    aside: "No minibar use — taxi in five minutes if you need one.",
    bye: "Sure. It will be here in five minutes.",
    opening: "Good morning. Are you checking out?",
    openingZh: "早上好，您要退房吗？",
    model0: "Yes, please. My room is eight one two.",
    hint0: "Yes, please. My room is eight one two.",
    vocab: [
      [
        "checking out",
        "退房"
      ],
      [
        "bill",
        "账单"
      ],
      [
        "fridge",
        "冰箱"
      ],
      [
        "call a taxi",
        "叫出租车"
      ],
      [
        "helpful",
        "帮大忙"
      ]
    ],
    turns: [
      {
        "q": "Good morning. Are you checking out?",
        "zh": "早上好，您要退房吗？",
        "model": "Yes, please. My room is eight one two.",
        "modelZh": "是的，我住812。",
        "hint": "Yes, please. My room is eight one two.",
        "keywords": []
      },
      {
        "q": "Did you use anything from the fridge?",
        "zh": "您用过冰箱里的东西吗？",
        "model": "No, I didn't.",
        "modelZh": "没有。",
        "hint": "No, I didn't.",
        "keywords": []
      },
      {
        "q": "OK. Here is your bill.",
        "zh": "好，这是您的账单。",
        "model": "Can I pay by card?",
        "modelZh": "可以刷卡吗？",
        "hint": "Can I pay by card?",
        "keywords": []
      },
      {
        "q": "Yes, of course.",
        "zh": "当然可以。",
        "model": "Please help me call a taxi.",
        "modelZh": "请帮我叫一辆出租车。",
        "hint": "Please help me call a taxi.",
        "keywords": []
      },
      {
        "q": "Sure. It will be here in five minutes.",
        "zh": "可以，五分钟到。",
        "model": "Thank you. That's very helpful.",
        "modelZh": "谢谢，帮了大忙。",
        "hint": "Thank you. That's very helpful.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "旅行",
    level: "A1",
    look: "crop",
    voice: "m-au",
    trait: "calm",
    prop: "",
    title: "Where is the restroom",
    titleZh: "问洗手间在哪",
    place: "Service area",
    placeZh: "服务区",
    name: "Tian",
    role: "staff",
    roleZh: "工作人员",
    goalZh: "在服务区问洗手间、母婴室位置和距离。",
    bio: "Mr. Tian gives quick directions at the service stop.",
    aside: "Straight, right — thirty meters, baby room next to the restroom.",
    bye: "You're welcome. Have a nice day.",
    opening: "Hello. Can I help you?",
    openingZh: "你好，需要帮忙吗？",
    model0: "Yes, where is the restroom?",
    hint0: "Yes, where is the restroom?",
    vocab: [
      [
        "restroom",
        "洗手间"
      ],
      [
        "turn right",
        "右转"
      ],
      [
        "thirty meters",
        "三十米"
      ],
      [
        "baby room",
        "母婴室"
      ],
      [
        "Have a nice day",
        "祝你愉快"
      ]
    ],
    turns: [
      {
        "q": "Hello. Can I help you?",
        "zh": "你好，需要帮忙吗？",
        "model": "Yes, where is the restroom?",
        "modelZh": "请问洗手间在哪里？",
        "hint": "Yes, where is the restroom?",
        "keywords": []
      },
      {
        "q": "Go straight and turn right.",
        "zh": "直走然后右转。",
        "model": "Is it far from here?",
        "modelZh": "离这里远吗？",
        "hint": "Is it far from here?",
        "keywords": []
      },
      {
        "q": "No, about thirty meters.",
        "zh": "不远，大约三十米。",
        "model": "Is there a baby room there?",
        "modelZh": "那里有母婴室吗？",
        "hint": "Is there a baby room there?",
        "keywords": []
      },
      {
        "q": "Yes, next to the restroom.",
        "zh": "有的，在洗手间旁边。",
        "model": "Great. Thank you.",
        "modelZh": "太好了，谢谢。",
        "hint": "Great. Thank you.",
        "keywords": []
      },
      {
        "q": "You're welcome. Have a nice day.",
        "zh": "不客气，祝你愉快。",
        "model": "Thanks. Goodbye.",
        "modelZh": "谢谢，再见。",
        "hint": "Thanks. Goodbye.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "旅行",
    level: "A1",
    look: "curly",
    voice: "f-au",
    trait: "warm",
    prop: "",
    title: "Buy souvenirs",
    titleZh: "买纪念品",
    place: "Scenic shop",
    placeZh: "景区小店",
    name: "Bai",
    role: "shop owner",
    roleZh: "店主",
    goalZh: "买两个手工玩偶纪念品并装礼盒送朋友。",
    bio: "Ms. Bai sells handmade dolls from the local town.",
    aside: "Two in a gift box — seventy yuan total.",
    bye: "OK. That's seventy yuan.",
    opening: "Hello! Look at these souvenirs.",
    openingZh: "你好！看看这些纪念品。",
    model0: "This small doll is cute.",
    hint0: "This small doll is cute.",
    vocab: [
      [
        "souvenir",
        "纪念品"
      ],
      [
        "handmade",
        "手工"
      ],
      [
        "gift box",
        "礼盒"
      ],
      [
        "each",
        "每个"
      ],
      [
        "friends",
        "朋友"
      ]
    ],
    turns: [
      {
        "q": "Hello! Look at these souvenirs.",
        "zh": "你好！看看这些纪念品。",
        "model": "This small doll is cute.",
        "modelZh": "这个小玩偶很可爱。",
        "hint": "This small doll is cute.",
        "keywords": []
      },
      {
        "q": "It's made by hand in this town.",
        "zh": "这是这个镇上手工做的。",
        "model": "How much is it?",
        "modelZh": "多少钱？",
        "hint": "How much is it?",
        "keywords": []
      },
      {
        "q": "Thirty-five yuan each.",
        "zh": "三十五元一个。",
        "model": "I'll take two, please.",
        "modelZh": "我要两个。",
        "hint": "I'll take two, please.",
        "keywords": []
      },
      {
        "q": "Do you want them in a gift box?",
        "zh": "要装礼盒吗？",
        "model": "Yes, please. They are for my friends.",
        "modelZh": "要，是送我朋友的。",
        "hint": "Yes, please. They are for my friends.",
        "keywords": []
      },
      {
        "q": "OK. That's seventy yuan.",
        "zh": "好，一共七十元。",
        "model": "Here you are. Thank you.",
        "modelZh": "给你，谢谢。",
        "hint": "Here you are. Thank you.",
        "keywords": []
      }
    ],
  },
];
