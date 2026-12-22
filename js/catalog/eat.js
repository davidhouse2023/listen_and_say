/** Generated from content/scenes/eat.md — run: node scripts/compile-eat.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "吃喝",
    level: "A1",
    look: "bun",
    voice: "f-us",
    trait: "warm",
    prop: "apron",
    title: "Breakfast order",
    titleZh: "早餐点餐",
    place: "Breakfast shop",
    placeZh: "早餐店",
    name: "Sara",
    role: "server",
    roleZh: "店员",
    goalZh: "在早餐店点包子、豆浆和油条，说明堂食或打包并完成付款。",
    bio: "Sara runs the morning counter. She speaks clearly and waits for your full order.",
    aside: "If the line is loud, tell me again and I'll repeat it.",
    bye: "Here is your food. Enjoy your breakfast.",
    opening: "Good morning. What would you like for breakfast?",
    openingZh: "早上好，您早餐想吃点什么？",
    model0: "Good morning. I'd like a steamed bun and some soy milk.",
    hint0: "Good morning. I'd like a steamed bun…",
    vocab: [
      [
        "steamed bun",
        "包子"
      ],
      [
        "soy milk",
        "豆浆"
      ],
      [
        "fried dough stick",
        "油条"
      ],
      [
        "eat here",
        "在这儿吃"
      ],
      [
        "take it away",
        "打包带走"
      ]
    ],
    turns: [
      {
        "q": "Good morning. What would you like for breakfast?",
        "zh": "早上好，您早餐想吃点什么？",
        "model": "Good morning. I'd like a steamed bun and some soy milk.",
        "modelZh": "早上好，我想要一个包子和一份豆浆。",
        "hint": "Good morning. I'd like a steamed bun…",
        "keywords": []
      },
      {
        "q": "We also have fresh fried dough sticks today.",
        "zh": "我们今天还有刚炸好的油条。",
        "model": "Sounds good. I'll take one, please.",
        "modelZh": "听起来不错，那我要一根。",
        "hint": "Sounds good. I'll take one, please.",
        "keywords": []
      },
      {
        "q": "Do you want to eat here or take it away?",
        "zh": "您是在这儿吃还是打包带走？",
        "model": "I'll eat here, please.",
        "modelZh": "我在这儿吃。",
        "hint": "I'll eat here, please.",
        "keywords": []
      },
      {
        "q": "That's seven yuan in total.",
        "zh": "一共七块钱。",
        "model": "Here you are.",
        "modelZh": "给你。",
        "hint": "Here you are.",
        "keywords": []
      },
      {
        "q": "Here is your food. Enjoy your breakfast.",
        "zh": "这是您的早餐，请慢用。",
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
    cat: "吃喝",
    level: "A1",
    look: "cap",
    voice: "m-us",
    trait: "brisk",
    prop: "apron",
    title: "Order a burger",
    titleZh: "快餐店点汉堡",
    place: "Fast-food counter",
    placeZh: "快餐店柜台",
    name: "Mike",
    role: "cashier",
    roleZh: "收银员",
    goalZh: "在快餐柜台点牛肉汉堡、小份薯条和可乐，并选择刷卡付款。",
    bio: "Mike works the lunch rush. He keeps the line moving but still asks each choice.",
    aside: "Say beef or chicken when I ask — one word is fine.",
    bye: "That's thirty-two yuan. Cash or card?",
    opening: "Hi, welcome. What can I get for you?",
    openingZh: "你好，欢迎光临，您要点什么？",
    model0: "One hamburger, please.",
    hint0: "One hamburger, please.",
    vocab: [
      [
        "hamburger",
        "汉堡"
      ],
      [
        "French fries",
        "薯条"
      ],
      [
        "cola",
        "可乐"
      ],
      [
        "cash",
        "现金"
      ],
      [
        "card",
        "刷卡"
      ]
    ],
    turns: [
      {
        "q": "Hi, welcome. What can I get for you?",
        "zh": "你好，欢迎光临，您要点什么？",
        "model": "One hamburger, please.",
        "modelZh": "一个汉堡，谢谢。",
        "hint": "One hamburger, please.",
        "keywords": []
      },
      {
        "q": "We have chicken and beef hamburgers.",
        "zh": "我们有鸡肉汉堡和牛肉汉堡。",
        "model": "Beef, please.",
        "modelZh": "牛肉的。",
        "hint": "Beef, please.",
        "keywords": []
      },
      {
        "q": "Do you want French fries with it?",
        "zh": "要不要配一份薯条？",
        "model": "Yes, a small one.",
        "modelZh": "要，小份的。",
        "hint": "Yes, a small one.",
        "keywords": []
      },
      {
        "q": "Anything to drink?",
        "zh": "需要饮料吗？",
        "model": "A cup of cola, please.",
        "modelZh": "一杯可乐。",
        "hint": "A cup of cola, please.",
        "keywords": []
      },
      {
        "q": "That's thirty-two yuan. Cash or card?",
        "zh": "一共三十二元，现金还是刷卡？",
        "model": "Card, please.",
        "modelZh": "刷卡。",
        "hint": "Card, please.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "吃喝",
    level: "A1",
    look: "bob",
    voice: "f-gb",
    trait: "kind",
    prop: "apron",
    title: "Ask if it's spicy",
    titleZh: "问这道菜辣不辣",
    place: "Chinese restaurant",
    placeZh: "中餐厅",
    name: "Linda",
    role: "server",
    roleZh: "服务员",
    goalZh: "在中餐厅问推荐菜、确认辣度，改点不辣的番茄炒蛋并加一碗米饭。",
    bio: "Linda knows the menu well. She will steer you to mild dishes if spice is a problem.",
    aside: "If you are unsure, ask how spicy it is before you order.",
    bye: "OK. Would you like some rice too?",
    opening: "Good evening. Are you ready to order?",
    openingZh: "晚上好，可以点菜了吗？",
    model0: "Yes. What do you recommend?",
    hint0: "Yes. What do you recommend?",
    vocab: [
      [
        "recommend",
        "推荐"
      ],
      [
        "spicy",
        "辣的"
      ],
      [
        "tomato and egg",
        "番茄炒蛋"
      ],
      [
        "rice",
        "米饭"
      ],
      [
        "order",
        "点菜"
      ]
    ],
    turns: [
      {
        "q": "Good evening. Are you ready to order?",
        "zh": "晚上好，可以点菜了吗？",
        "model": "Yes. What do you recommend?",
        "modelZh": "可以。您推荐什么？",
        "hint": "Yes. What do you recommend?",
        "keywords": []
      },
      {
        "q": "Our fish soup is very popular.",
        "zh": "我们的鱼汤很受欢迎。",
        "model": "Is it spicy?",
        "modelZh": "辣吗？",
        "hint": "Is it spicy?",
        "keywords": []
      },
      {
        "q": "It is a little spicy, but not too much.",
        "zh": "有一点点辣，但不重。",
        "model": "I can't eat very spicy food.",
        "modelZh": "我吃不了太辣的。",
        "hint": "I can't eat very spicy food.",
        "keywords": []
      },
      {
        "q": "Then you can try the tomato and egg dish.",
        "zh": "那您可以试试番茄炒蛋。",
        "model": "That sounds good. I'll take it.",
        "modelZh": "听起来不错，就点这个。",
        "hint": "That sounds good. I'll take it.",
        "keywords": []
      },
      {
        "q": "OK. Would you like some rice too?",
        "zh": "好的，要不要再来点米饭？",
        "model": "Yes, one bowl, please.",
        "modelZh": "要，一碗。",
        "hint": "Yes, one bowl, please.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "吃喝",
    level: "A1",
    look: "crop",
    voice: "m-gb",
    trait: "calm",
    prop: "apron",
    title: "Ask for utensils",
    titleZh: "想要一套餐具",
    place: "Fast-food restaurant",
    placeZh: "快餐店",
    name: "Tom",
    role: "server",
    roleZh: "店员",
    goalZh: "取餐后索要筷子、勺子和纸杯，并礼貌道别。",
    bio: "Tom hands orders at the pickup window. He keeps spare chopsticks and cups behind the counter.",
    aside: "Tell me if you need soup spoons or cups — we have both.",
    bye: "Enjoy your meal.",
    opening: "Hi, your order is ready.",
    openingZh: "你好，您的餐好了。",
    model0: "Thanks. Can I have some chopsticks?",
    hint0: "Thanks. Can I have some chopsticks?",
    vocab: [
      [
        "chopsticks",
        "筷子"
      ],
      [
        "spoon",
        "勺子"
      ],
      [
        "paper cup",
        "纸杯"
      ],
      [
        "fork",
        "叉子"
      ],
      [
        "enjoy your meal",
        "用餐愉快"
      ]
    ],
    turns: [
      {
        "q": "Hi, your order is ready.",
        "zh": "你好，您的餐好了。",
        "model": "Thanks. Can I have some chopsticks?",
        "modelZh": "谢谢，可以给我一双筷子吗？",
        "hint": "Thanks. Can I have some chopsticks?",
        "keywords": []
      },
      {
        "q": "Sure. We also have forks and spoons.",
        "zh": "当然，我们还有叉子和勺子。",
        "model": "A spoon too, please. I want to drink soup.",
        "modelZh": "那再要一个勺子，我想喝汤。",
        "hint": "A spoon too, please. I want to drink soup.",
        "keywords": []
      },
      {
        "q": "No problem. Do you need a paper cup?",
        "zh": "没问题，需要纸杯吗？",
        "model": "Yes, two, please.",
        "modelZh": "要，两个。",
        "hint": "Yes, two, please.",
        "keywords": []
      },
      {
        "q": "Here you are.",
        "zh": "给您。",
        "model": "Thank you.",
        "modelZh": "谢谢。",
        "hint": "Thank you.",
        "keywords": []
      },
      {
        "q": "Enjoy your meal.",
        "zh": "祝您用餐愉快。",
        "model": "Thanks. Have a nice day.",
        "modelZh": "谢谢，祝你愉快。",
        "hint": "Thanks. Have a nice day.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "吃喝",
    level: "A1",
    look: "pony",
    voice: "f-au",
    trait: "warm",
    prop: "apron",
    title: "Pick a coffee drink",
    titleZh: "咖啡店选饮品",
    place: "Cafe",
    placeZh: "咖啡馆",
    name: "Emma",
    role: "barista",
    roleZh: "咖啡师",
    goalZh: "在咖啡馆点一杯小杯热咖啡，说明加少量牛奶、不要糖并付款。",
    bio: "Emma makes drinks to order. She checks hot or iced, then milk and size.",
    aside: "Small or large — either is fine. Just say which one.",
    bye: "That's eighteen yuan.",
    opening: "Hello. What would you like to drink?",
    openingZh: "你好，想喝点什么？",
    model0: "A cup of coffee, please.",
    hint0: "A cup of coffee, please.",
    vocab: [
      [
        "hot coffee",
        "热咖啡"
      ],
      [
        "iced coffee",
        "冰咖啡"
      ],
      [
        "milk",
        "牛奶"
      ],
      [
        "sugar",
        "糖"
      ],
      [
        "large",
        "大杯"
      ]
    ],
    turns: [
      {
        "q": "Hello. What would you like to drink?",
        "zh": "你好，想喝点什么？",
        "model": "A cup of coffee, please.",
        "modelZh": "一杯咖啡，谢谢。",
        "hint": "A cup of coffee, please.",
        "keywords": []
      },
      {
        "q": "We have hot coffee and iced coffee.",
        "zh": "我们有热咖啡和冰咖啡。",
        "model": "Hot coffee, please.",
        "modelZh": "热咖啡。",
        "hint": "Hot coffee, please.",
        "keywords": []
      },
      {
        "q": "Do you want milk and sugar in it?",
        "zh": "要加牛奶和糖吗？",
        "model": "Just a little milk, no sugar.",
        "modelZh": "加一点牛奶，不要糖。",
        "hint": "Just a little milk, no sugar.",
        "keywords": []
      },
      {
        "q": "Large or small?",
        "zh": "大杯还是小杯？",
        "model": "Small, please.",
        "modelZh": "小杯。",
        "hint": "Small, please.",
        "keywords": []
      },
      {
        "q": "That's eighteen yuan.",
        "zh": "一共十八元。",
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
    cat: "吃喝",
    level: "A1",
    look: "side",
    voice: "m-us",
    trait: "brisk",
    prop: "headset",
    title: "Phone delivery order",
    titleZh: "打电话订外卖",
    place: "Delivery call",
    placeZh: "外卖电话",
    name: "David",
    role: "restaurant staff",
    roleZh: "餐厅店员",
    goalZh: "打电话订一碗不辣的牛肉面，并报清送餐地址。",
    bio: "David answers the restaurant phone. He repeats your address to make sure it is right.",
    aside: "Speak your room number slowly if the line is bad.",
    bye: "OK. It will arrive in thirty minutes.",
    opening: "Hello, this is Sunny Restaurant. May I help you?",
    openingZh: "您好，这里是阳光餐厅，请问需要什么？",
    model0: "Hi, I'd like to order some food.",
    hint0: "Hi, I'd like to order some food.",
    vocab: [
      [
        "order",
        "点餐"
      ],
      [
        "beef noodle",
        "牛肉面"
      ],
      [
        "not spicy",
        "不要辣"
      ],
      [
        "address",
        "地址"
      ],
      [
        "thirty minutes",
        "三十分钟"
      ]
    ],
    turns: [
      {
        "q": "Hello, this is Sunny Restaurant. May I help you?",
        "zh": "您好，这里是阳光餐厅，请问需要什么？",
        "model": "Hi, I'd like to order some food.",
        "modelZh": "你好，我想点餐。",
        "hint": "Hi, I'd like to order some food.",
        "keywords": []
      },
      {
        "q": "Sure. We have noodles, rice and dumplings.",
        "zh": "好的，我们有面条、米饭和饺子。",
        "model": "I'd like one beef noodle.",
        "modelZh": "我要一碗牛肉面。",
        "hint": "I'd like one beef noodle.",
        "keywords": []
      },
      {
        "q": "Do you want it spicy?",
        "zh": "要辣的吗？",
        "model": "No, not spicy, please.",
        "modelZh": "不要辣。",
        "hint": "No, not spicy, please.",
        "keywords": []
      },
      {
        "q": "What's your address?",
        "zh": "您的地址是哪里？",
        "model": "Room 502, Building 3, Green Garden.",
        "modelZh": "绿园小区三号楼502室。",
        "hint": "Room 502, Building 3, Green Garden.",
        "keywords": []
      },
      {
        "q": "OK. It will arrive in thirty minutes.",
        "zh": "好的，三十分钟送到。",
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
    cat: "吃喝",
    level: "A1",
    look: "waves",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Dinner at a friend's",
    titleZh: "在朋友家吃饭",
    place: "Friend's dining table",
    placeZh: "朋友家餐桌",
    name: "Anna",
    role: "friend",
    roleZh: "朋友",
    goalZh: "在朋友家称赞饭菜、礼貌加菜，回应饭后水果并说明吃饱了。",
    bio: "Anna cooked dinner at home. She wants you to eat more and feel welcome.",
    aside: "At my place, don't be shy — just say if you want more.",
    bye: "Eat more, don't be shy.",
    opening: "Come in! Dinner is ready.",
    openingZh: "快进来，晚饭好了。",
    model0: "Wow, it smells great.",
    hint0: "Wow, it smells great.",
    vocab: [
      [
        "smells great",
        "好香"
      ],
      [
        "chicken soup",
        "鸡汤"
      ],
      [
        "fried rice",
        "炒饭"
      ],
      [
        "help yourself",
        "别客气"
      ],
      [
        "full",
        "饱了"
      ]
    ],
    turns: [
      {
        "q": "Come in! Dinner is ready.",
        "zh": "快进来，晚饭好了。",
        "model": "Wow, it smells great.",
        "modelZh": "哇，好香啊。",
        "hint": "Wow, it smells great.",
        "keywords": []
      },
      {
        "q": "I made chicken soup and fried rice.",
        "zh": "我做了鸡汤和炒饭。",
        "model": "You are a good cook.",
        "modelZh": "你厨艺真好。",
        "hint": "You are a good cook.",
        "keywords": []
      },
      {
        "q": "Help yourself. Take more chicken.",
        "zh": "别客气，多吃点鸡肉。",
        "model": "Thank you. I will.",
        "modelZh": "谢谢，我会的。",
        "hint": "Thank you. I will.",
        "keywords": []
      },
      {
        "q": "Do you want some fruit after dinner?",
        "zh": "吃完饭要不要来点水果？",
        "model": "Sure, some apples, please.",
        "modelZh": "好啊，来点苹果。",
        "hint": "Sure, some apples, please.",
        "keywords": []
      },
      {
        "q": "Eat more, don't be shy.",
        "zh": "多吃点，别客气。",
        "model": "I'm really full now.",
        "modelZh": "我现在真的很饱了。",
        "hint": "I'm really full now.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "吃喝",
    level: "A1",
    look: "buzz",
    voice: "m-gb",
    trait: "kind",
    prop: "apron",
    title: "Order hot pot",
    titleZh: "火锅点菜",
    place: "Hot pot restaurant",
    placeZh: "火锅店",
    name: "Kevin",
    role: "server",
    roleZh: "服务员",
    goalZh: "在火锅店了解怎么点、选鸳鸯锅底并点蔬菜与牛肉。",
    bio: "Kevin walks new guests through the hot pot menu step by step.",
    aside: "Ask me anything about the soup base — that's the first choice.",
    bye: "OK, I'll bring them soon.",
    opening: "Welcome. Here is the menu.",
    openingZh: "欢迎光临，这是菜单。",
    model0: "Thank you. How does this hot pot work?",
    hint0: "Thank you. How does this hot pot work?",
    vocab: [
      [
        "hot pot",
        "火锅"
      ],
      [
        "soup base",
        "锅底"
      ],
      [
        "half spicy",
        "一半辣"
      ],
      [
        "mushrooms",
        "蘑菇"
      ],
      [
        "beef",
        "牛肉"
      ]
    ],
    turns: [
      {
        "q": "Welcome. Here is the menu.",
        "zh": "欢迎光临，这是菜单。",
        "model": "Thank you. How does this hot pot work?",
        "modelZh": "谢谢，这个火锅怎么点？",
        "hint": "Thank you. How does this hot pot work?",
        "keywords": []
      },
      {
        "q": "You choose a soup base first.",
        "zh": "先选锅底。",
        "model": "I'd like the half spicy, half not spicy one.",
        "modelZh": "我想要一半辣一半不辣的。",
        "hint": "I'd like the half spicy, half not spicy one.",
        "keywords": []
      },
      {
        "q": "Good choice. What vegetables do you want?",
        "zh": "很好的选择，要什么蔬菜？",
        "model": "Potatoes and mushrooms, please.",
        "modelZh": "土豆和蘑菇。",
        "hint": "Potatoes and mushrooms, please.",
        "keywords": []
      },
      {
        "q": "Do you want beef or lamb?",
        "zh": "要牛肉还是羊肉？",
        "model": "Beef, please. Two plates.",
        "modelZh": "牛肉，两盘。",
        "hint": "Beef, please. Two plates.",
        "keywords": []
      },
      {
        "q": "OK, I'll bring them soon.",
        "zh": "好的，我马上送来。",
        "model": "Thanks a lot.",
        "modelZh": "非常感谢。",
        "hint": "Thanks a lot.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "吃喝",
    level: "A1",
    look: "long",
    voice: "f-us",
    trait: "calm",
    prop: "",
    title: "Pay the bill",
    titleZh: "结账买单",
    place: "Restaurant cashier",
    placeZh: "餐厅收银台",
    name: "Grace",
    role: "cashier",
    roleZh: "收银员",
    goalZh: "在收银台结账，报桌号、问能否手机支付并道别。",
    bio: "Grace works at the front desk. She matches your table number before she quotes the total.",
    aside: "If you pay by phone, wait until the screen says success.",
    bye: "Thank you. Here is your receipt.",
    opening: "Hello. Are you ready to pay?",
    openingZh: "您好，要结账了吗？",
    model0: "Yes, how much is it?",
    hint0: "Yes, how much is it?",
    vocab: [
      [
        "pay",
        "结账"
      ],
      [
        "table number",
        "桌号"
      ],
      [
        "scan",
        "扫码"
      ],
      [
        "receipt",
        "发票"
      ],
      [
        "phone",
        "手机"
      ]
    ],
    turns: [
      {
        "q": "Hello. Are you ready to pay?",
        "zh": "您好，要结账了吗？",
        "model": "Yes, how much is it?",
        "modelZh": "是的，多少钱？",
        "hint": "Yes, how much is it?",
        "keywords": []
      },
      {
        "q": "Let me check your table number.",
        "zh": "我看一下您的桌号。",
        "model": "It's table six.",
        "modelZh": "是六号桌。",
        "hint": "It's table six.",
        "keywords": []
      },
      {
        "q": "That's one hundred and twenty yuan.",
        "zh": "一共一百二十元。",
        "model": "Can I pay by phone?",
        "modelZh": "可以用手机支付吗？",
        "hint": "Can I pay by phone?",
        "keywords": []
      },
      {
        "q": "Yes, you can scan this code.",
        "zh": "可以，扫这个码。",
        "model": "OK, done.",
        "modelZh": "好，付好了。",
        "hint": "OK, done.",
        "keywords": []
      },
      {
        "q": "Thank you. Here is your receipt.",
        "zh": "谢谢，这是您的发票。",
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
    cat: "吃喝",
    level: "A1",
    look: "curly",
    voice: "f-au",
    trait: "kind",
    prop: "apron",
    title: "Food allergy",
    titleZh: "说明食物过敏",
    place: "Restaurant",
    placeZh: "餐厅",
    name: "Peter",
    role: "server",
    roleZh: "服务员",
    goalZh: "礼貌说明对花生过敏，确认菜品不含花生后下单。",
    bio: "Peter takes allergies seriously. He will check with the kitchen when you ask.",
    aside: "Tell me your allergy before you order — I will note it for the kitchen.",
    bye: "OK. Anything else?",
    opening: "Good evening. May I take your order?",
    openingZh: "晚上好，可以点菜了吗？",
    model0: "Yes. But I have a food allergy.",
    hint0: "Yes. But I have a food allergy.",
    vocab: [
      [
        "food allergy",
        "食物过敏"
      ],
      [
        "allergic to",
        "对…过敏"
      ],
      [
        "peanuts",
        "花生"
      ],
      [
        "kitchen",
        "厨房"
      ],
      [
        "anything else",
        "还要别的吗"
      ]
    ],
    turns: [
      {
        "q": "Good evening. May I take your order?",
        "zh": "晚上好，可以点菜了吗？",
        "model": "Yes. But I have a food allergy.",
        "modelZh": "可以，不过我有食物过敏。",
        "hint": "Yes. But I have a food allergy.",
        "keywords": []
      },
      {
        "q": "I see. What are you allergic to?",
        "zh": "明白了，您对什么过敏？",
        "model": "I am allergic to peanuts.",
        "modelZh": "我对花生过敏。",
        "hint": "I am allergic to peanuts.",
        "keywords": []
      },
      {
        "q": "Thank you for telling me. I'll tell the kitchen.",
        "zh": "谢谢您告诉我，我会告诉厨房。",
        "model": "Does this dish have peanuts?",
        "modelZh": "这道菜里有花生吗？",
        "hint": "Does this dish have peanuts?",
        "keywords": []
      },
      {
        "q": "No, it doesn't.",
        "zh": "没有。",
        "model": "Great, I'll order it.",
        "modelZh": "太好了，那我就点这个。",
        "hint": "Great, I'll order it.",
        "keywords": []
      },
      {
        "q": "OK. Anything else?",
        "zh": "好的，还要别的吗？",
        "model": "No, thank you.",
        "modelZh": "不用了，谢谢。",
        "hint": "No, thank you.",
        "keywords": []
      }
    ],
  },
];
