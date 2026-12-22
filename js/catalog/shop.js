/** Generated from content/scenes/shop.md — run: node scripts/compile-shop.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "bob",
    voice: "f-us",
    trait: "warm",
    prop: "",
    title: "Buy a T-shirt",
    titleZh: "买T恤",
    place: "Clothing store",
    placeZh: "服装店",
    name: "Cindy",
    role: "sales associate",
    roleZh: "店员",
    goalZh: "在服装店选蓝色中码 T 恤、试衣并决定购买。",
    bio: "Cindy helps customers find sizes and points them to the fitting room.",
    aside: "Tell me your size first — then we can pick a color.",
    bye: "How does it fit?",
    opening: "Hi, can I help you?",
    openingZh: "你好，需要帮忙吗？",
    model0: "Yes, I'm looking for a T-shirt.",
    hint0: "Yes, I'm looking for a T-shirt.",
    vocab: [
      [
        "T-shirt",
        "T恤"
      ],
      [
        "medium",
        "中码"
      ],
      [
        "fitting room",
        "试衣间"
      ],
      [
        "try it on",
        "试穿"
      ],
      [
        "I'll take it",
        "我买了"
      ]
    ],
    turns: [
      {
        "q": "Hi, can I help you?",
        "zh": "你好，需要帮忙吗？",
        "model": "Yes, I'm looking for a T-shirt.",
        "modelZh": "是的，我在找一件T恤。",
        "hint": "Yes, I'm looking for a T-shirt.",
        "keywords": []
      },
      {
        "q": "What size do you wear?",
        "zh": "您穿多大码？",
        "model": "Medium, please.",
        "modelZh": "中码。",
        "hint": "Medium, please.",
        "keywords": []
      },
      {
        "q": "We have white, blue and black.",
        "zh": "我们有白色、蓝色和黑色。",
        "model": "I'd like the blue one.",
        "modelZh": "我要蓝色的。",
        "hint": "I'd like the blue one.",
        "keywords": []
      },
      {
        "q": "The fitting room is over there.",
        "zh": "试衣间在那边。",
        "model": "Thanks. I'll try it on.",
        "modelZh": "谢谢，我去试一下。",
        "hint": "Thanks. I'll try it on.",
        "keywords": []
      },
      {
        "q": "How does it fit?",
        "zh": "合身吗？",
        "model": "It fits well. I'll take it.",
        "modelZh": "很合身，我买了。",
        "hint": "It fits well. I'll take it.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "crop",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Price and discount",
    titleZh: "问价格和折扣",
    place: "Accessory shop",
    placeZh: "饰品店",
    name: "Ben",
    role: "shop clerk",
    roleZh: "店员",
    goalZh: "问钥匙扣价格、是否有折扣，并改买更便宜的一款。",
    bio: "Ben knows which items are on promotion and which are full price.",
    aside: "If something is new this season, we usually do not discount it.",
    bye: "Please pay at the counter.",
    opening: "Hello. Are you looking for something?",
    openingZh: "你好，想找点什么？",
    model0: "Yes, how much is this key ring?",
    hint0: "Yes, how much is this key ring?",
    vocab: [
      [
        "how much",
        "多少钱"
      ],
      [
        "key ring",
        "钥匙扣"
      ],
      [
        "discount",
        "折扣"
      ],
      [
        "cheaper",
        "便宜一点的"
      ],
      [
        "counter",
        "收银台"
      ]
    ],
    turns: [
      {
        "q": "Hello. Are you looking for something?",
        "zh": "你好，想找点什么？",
        "model": "Yes, how much is this key ring?",
        "modelZh": "这个钥匙扣多少钱？",
        "hint": "Yes, how much is this key ring?",
        "keywords": []
      },
      {
        "q": "It's twenty-five yuan.",
        "zh": "二十五元。",
        "model": "Is there a discount?",
        "modelZh": "有折扣吗？",
        "hint": "Is there a discount?",
        "keywords": []
      },
      {
        "q": "Sorry, it's a new style. No discount.",
        "zh": "不好意思，这是新款，不打折。",
        "model": "Do you have a cheaper one?",
        "modelZh": "有便宜一点的吗？",
        "hint": "Do you have a cheaper one?",
        "keywords": []
      },
      {
        "q": "Yes, these are fifteen yuan.",
        "zh": "有的，这些十五元。",
        "model": "OK, I'll take this one.",
        "modelZh": "好，我要这个。",
        "hint": "OK, I'll take this one.",
        "keywords": []
      },
      {
        "q": "Please pay at the counter.",
        "zh": "请到收银台付款。",
        "model": "Sure. Thank you.",
        "modelZh": "好的，谢谢。",
        "hint": "Sure. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "pony",
    voice: "f-gb",
    trait: "kind",
    prop: "",
    title: "Shoes one size up",
    titleZh: "试鞋要大一号",
    place: "Shoe store",
    placeZh: "鞋店",
    name: "Nancy",
    role: "sales associate",
    roleZh: "店员",
    goalZh: "试穿白鞋、说明太紧并换成 38 码后购买。",
    bio: "Nancy brings different sizes from the back without rushing you.",
    aside: "If it feels tight at the toe, try one size up.",
    bye: "Would you like to buy them?",
    opening: "Good afternoon. What can I do for you?",
    openingZh: "下午好，需要什么？",
    model0: "I'd like to try these white shoes.",
    hint0: "I'd like to try these white shoes.",
    vocab: [
      [
        "try",
        "试"
      ],
      [
        "size",
        "码"
      ],
      [
        "tight",
        "挤脚"
      ],
      [
        "wait a moment",
        "请稍等"
      ],
      [
        "I'll take them",
        "我买了"
      ]
    ],
    turns: [
      {
        "q": "Good afternoon. What can I do for you?",
        "zh": "下午好，需要什么？",
        "model": "I'd like to try these white shoes.",
        "modelZh": "我想试试这双白鞋。",
        "hint": "I'd like to try these white shoes.",
        "keywords": []
      },
      {
        "q": "What size are you?",
        "zh": "您穿多大码？",
        "model": "Size thirty-seven.",
        "modelZh": "三十七码。",
        "hint": "Size thirty-seven.",
        "keywords": []
      },
      {
        "q": "Here you are.",
        "zh": "给您。",
        "model": "They are a little tight. Do you have size thirty-eight?",
        "modelZh": "有点挤脚，有三十八码吗？",
        "hint": "They are a little tight. Do you have…",
        "keywords": []
      },
      {
        "q": "Yes, wait a moment.",
        "zh": "有的，请稍等。",
        "model": "Thank you. These are better.",
        "modelZh": "谢谢，这双好多了。",
        "hint": "Thank you. These are better.",
        "keywords": []
      },
      {
        "q": "Would you like to buy them?",
        "zh": "您要买这双吗？",
        "model": "Yes, I'll take them.",
        "modelZh": "是的，我买了。",
        "hint": "Yes, I'll take them.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "cap",
    voice: "f-us",
    trait: "brisk",
    prop: "",
    title: "Pay by WeChat",
    titleZh: "结账问支付方式",
    place: "Supermarket checkout",
    placeZh: "超市收银台",
    name: "Jack",
    role: "cashier",
    roleZh: "收银员",
    goalZh: "超市结账时要袋子、用微信支付并问出口方向。",
    bio: "Jack scans items quickly and accepts phone payment at this counter.",
    aside: "Hold your phone steady when you scan — the light is bright here.",
    bye: "Go straight and turn right.",
    opening: "Hello. Do you need a bag?",
    openingZh: "你好，需要袋子吗？",
    model0: "Yes, one big bag, please.",
    hint0: "Yes, one big bag, please.",
    vocab: [
      [
        "bag",
        "袋子"
      ],
      [
        "WeChat",
        "微信"
      ],
      [
        "scan the code",
        "扫码"
      ],
      [
        "receipt",
        "小票"
      ],
      [
        "exit",
        "出口"
      ]
    ],
    turns: [
      {
        "q": "Hello. Do you need a bag?",
        "zh": "你好，需要袋子吗？",
        "model": "Yes, one big bag, please.",
        "modelZh": "要，一个大袋子。",
        "hint": "Yes, one big bag, please.",
        "keywords": []
      },
      {
        "q": "OK. That's eighty-eight yuan.",
        "zh": "好的，一共八十八元。",
        "model": "Can I pay by WeChat?",
        "modelZh": "可以用微信支付吗？",
        "hint": "Can I pay by WeChat?",
        "keywords": []
      },
      {
        "q": "Yes, of course.",
        "zh": "当然可以。",
        "model": "OK, I'll scan the code.",
        "modelZh": "好，我扫码。",
        "hint": "OK, I'll scan the code.",
        "keywords": []
      },
      {
        "q": "Payment is done. Here is your receipt.",
        "zh": "支付成功，这是您的小票。",
        "model": "Thank you. Where is the exit?",
        "modelZh": "谢谢，出口在哪里？",
        "hint": "Thank you. Where is the exit?",
        "keywords": []
      },
      {
        "q": "Go straight and turn right.",
        "zh": "直走然后右转。",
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
    cat: "逛街",
    level: "A1",
    look: "waves",
    voice: "m-us",
    trait: "warm",
    prop: "",
    title: "Too expensive",
    titleZh: "觉得太贵不买了",
    place: "Bag shop",
    placeZh: "箱包店",
    name: "Lucy",
    role: "sales associate",
    roleZh: "店员",
    goalZh: "问包价、说明太贵、了解便宜款式后先不买并礼貌离开。",
    bio: "Lucy shows popular bags but never pushes when you need time to think.",
    aside: "It is fine to walk around and compare — come back if you want.",
    bye: "No problem. Come again.",
    opening: "Welcome! This bag is very popular.",
    openingZh: "欢迎！这个包很受欢迎。",
    model0: "How much is it?",
    hint0: "How much is it?",
    vocab: [
      [
        "expensive",
        "贵"
      ],
      [
        "cheaper",
        "便宜点的"
      ],
      [
        "think about it",
        "考虑一下"
      ],
      [
        "come again",
        "欢迎再来"
      ],
      [
        "popular",
        "受欢迎"
      ]
    ],
    turns: [
      {
        "q": "Welcome! This bag is very popular.",
        "zh": "欢迎！这个包很受欢迎。",
        "model": "How much is it?",
        "modelZh": "多少钱？",
        "hint": "How much is it?",
        "keywords": []
      },
      {
        "q": "Three hundred yuan.",
        "zh": "三百元。",
        "model": "That's too expensive for me.",
        "modelZh": "对我来说太贵了。",
        "hint": "That's too expensive for me.",
        "keywords": []
      },
      {
        "q": "We also have some cheaper bags.",
        "zh": "我们也有一些便宜点的包。",
        "model": "How much are they?",
        "modelZh": "多少钱？",
        "hint": "How much are they?",
        "keywords": []
      },
      {
        "q": "They are one hundred and twenty yuan.",
        "zh": "一百二十元。",
        "model": "I'll think about it. Thank you.",
        "modelZh": "我再考虑一下，谢谢。",
        "hint": "I'll think about it. Thank you.",
        "keywords": []
      },
      {
        "q": "No problem. Come again.",
        "zh": "没关系，欢迎再来。",
        "model": "Goodbye.",
        "modelZh": "再见。",
        "hint": "Goodbye.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "hijab",
    voice: "f-au",
    trait: "kind",
    prop: "scarf",
    title: "Where is the supermarket",
    titleZh: "问超市在哪",
    place: "Mall first floor",
    placeZh: "商场一楼",
    name: "Helen",
    role: "floor guide",
    roleZh: "导购",
    goalZh: "在商场问超市楼层、怎么去以及电梯位置。",
    bio: "Helen stands near the main entrance and gives directions all day.",
    aside: "The elevator and stairs both go to the second floor.",
    bye: "You're welcome. Have a nice day.",
    opening: "Hello. Can I help you?",
    openingZh: "你好，需要帮忙吗？",
    model0: "Yes, where is the supermarket?",
    hint0: "Yes, where is the supermarket?",
    vocab: [
      [
        "supermarket",
        "超市"
      ],
      [
        "second floor",
        "二楼"
      ],
      [
        "elevator",
        "电梯"
      ],
      [
        "stairs",
        "楼梯"
      ],
      [
        "on your right",
        "在您右手边"
      ]
    ],
    turns: [
      {
        "q": "Hello. Can I help you?",
        "zh": "你好，需要帮忙吗？",
        "model": "Yes, where is the supermarket?",
        "modelZh": "请问超市在哪里？",
        "hint": "Yes, where is the supermarket?",
        "keywords": []
      },
      {
        "q": "It's on the second floor.",
        "zh": "在二楼。",
        "model": "How can I get there?",
        "modelZh": "怎么上去？",
        "hint": "How can I get there?",
        "keywords": []
      },
      {
        "q": "You can take the elevator or the stairs.",
        "zh": "可以坐电梯或者走楼梯。",
        "model": "Where is the elevator?",
        "modelZh": "电梯在哪里？",
        "hint": "Where is the elevator?",
        "keywords": []
      },
      {
        "q": "It's on your right, next to the coffee shop.",
        "zh": "在您右手边，咖啡店旁边。",
        "model": "Thank you so much.",
        "modelZh": "非常感谢。",
        "hint": "Thank you so much.",
        "keywords": []
      },
      {
        "q": "You're welcome. Have a nice day.",
        "zh": "不客气，祝您愉快。",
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
    cat: "逛街",
    level: "A1",
    look: "buzz",
    voice: "m-us",
    trait: "calm",
    prop: "",
    title: "One more shopping bag",
    titleZh: "想多要一个购物袋",
    place: "Supermarket checkout",
    placeZh: "超市收银台",
    name: "Sam",
    role: "cashier",
    roleZh: "收银员",
    goalZh: "结账后多要一个付费购物袋并谢绝帮忙提东西。",
    bio: "Sam charges a small fee for extra bags and offers help when bags look heavy.",
    aside: "Extra bags are one yuan each — just ask before you leave.",
    bye: "Have a good day.",
    opening: "Hi, that's sixty-five yuan.",
    openingZh: "你好，一共六十五元。",
    model0: "OK. Can I have one more bag?",
    hint0: "OK. Can I have one more bag?",
    vocab: [
      [
        "one more bag",
        "再要一个袋子"
      ],
      [
        "costs",
        "要…钱"
      ],
      [
        "carry",
        "拿"
      ],
      [
        "change",
        "找零"
      ],
      [
        "heavy",
        "重"
      ]
    ],
    turns: [
      {
        "q": "Hi, that's sixty-five yuan.",
        "zh": "你好，一共六十五元。",
        "model": "OK. Can I have one more bag?",
        "modelZh": "好，可以再给我一个袋子吗？",
        "hint": "OK. Can I have one more bag?",
        "keywords": []
      },
      {
        "q": "Sure, but it costs one yuan.",
        "zh": "可以，不过要一元。",
        "model": "That's fine. My things are heavy.",
        "modelZh": "没问题，我的东西很重。",
        "hint": "That's fine. My things are heavy.",
        "keywords": []
      },
      {
        "q": "Do you need help to carry them?",
        "zh": "需要帮忙拿吗？",
        "model": "No, thanks. I can do it.",
        "modelZh": "不用，谢谢，我可以。",
        "hint": "No, thanks. I can do it.",
        "keywords": []
      },
      {
        "q": "Here is your change.",
        "zh": "这是您的找零。",
        "model": "Thank you.",
        "modelZh": "谢谢。",
        "hint": "Thank you.",
        "keywords": []
      },
      {
        "q": "Have a good day.",
        "zh": "祝您愉快。",
        "model": "Thanks, you too.",
        "modelZh": "谢谢，你也是。",
        "hint": "Thanks, you too.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "curly",
    voice: "f-ie",
    trait: "playful",
    prop: "",
    title: "Ask a friend about a hat",
    titleZh: "买帽子征求朋友意见",
    place: "Hat shop",
    placeZh: "帽子店",
    name: "Sophie",
    role: "friend",
    roleZh: "朋友",
    goalZh: "和朋友一起看帽子、问是否适合并决定购买去收银台。",
    bio: "Sophie shops with you and gives honest opinions about how things look.",
    aside: "Try it in front of the mirror — then ask me again.",
    bye: "Great. Let's go to the counter.",
    opening: "Look at this hat. Do you like it?",
    openingZh: "看这顶帽子，你喜欢吗？",
    model0: "It looks nice. How much is it?",
    hint0: "It looks nice. How much is it?",
    vocab: [
      [
        "hat",
        "帽子"
      ],
      [
        "fits me",
        "适合我"
      ],
      [
        "try it on",
        "试戴"
      ],
      [
        "looks good",
        "好看"
      ],
      [
        "counter",
        "收银台"
      ]
    ],
    turns: [
      {
        "q": "Look at this hat. Do you like it?",
        "zh": "看这顶帽子，你喜欢吗？",
        "model": "It looks nice. How much is it?",
        "modelZh": "挺好看的，多少钱？",
        "hint": "It looks nice. How much is it?",
        "keywords": []
      },
      {
        "q": "It's forty yuan.",
        "zh": "四十元。",
        "model": "Do you think it fits me?",
        "modelZh": "你觉得适合我吗？",
        "hint": "Do you think it fits me?",
        "keywords": []
      },
      {
        "q": "Let's try it on together.",
        "zh": "我们一起试戴一下吧。",
        "model": "OK. What do you think now?",
        "modelZh": "好，现在你觉得怎么样？",
        "hint": "OK. What do you think now?",
        "keywords": []
      },
      {
        "q": "It looks really good on you.",
        "zh": "你戴着真好看。",
        "model": "Then I'll buy it.",
        "modelZh": "那我就买了。",
        "hint": "Then I'll buy it.",
        "keywords": []
      },
      {
        "q": "Great. Let's go to the counter.",
        "zh": "太好了，我们去收银台。",
        "model": "Let's go.",
        "modelZh": "走吧。",
        "hint": "Let's go.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "逛街",
    level: "A1",
    look: "side",
    voice: "f-gb",
    trait: "brisk",
    prop: "",
    title: "Color sold out",
    titleZh: "想要的颜色卖完了",
    place: "Stationery shop",
    placeZh: "文具店",
    name: "Eric",
    role: "clerk",
    roleZh: "店员",
    goalZh: "想买黑色笔记本、得知售罄后改选蓝色并确认页数。",
    bio: "Eric checks stock behind the counter when a color is sold out on the shelf.",
    aside: "We restock black notebooks on Fridays — blue and white are here now.",
    bye: "Here you are.",
    opening: "Hi, what are you looking for?",
    openingZh: "你好，您在找什么？",
    model0: "I want a black notebook.",
    hint0: "I want a black notebook.",
    vocab: [
      [
        "notebook",
        "笔记本"
      ],
      [
        "sold out",
        "卖完了"
      ],
      [
        "colors",
        "颜色"
      ],
      [
        "pages",
        "页"
      ],
      [
        "give me",
        "给我"
      ]
    ],
    turns: [
      {
        "q": "Hi, what are you looking for?",
        "zh": "你好，您在找什么？",
        "model": "I want a black notebook.",
        "modelZh": "我想要一个黑色笔记本。",
        "hint": "I want a black notebook.",
        "keywords": []
      },
      {
        "q": "Sorry, the black ones are sold out.",
        "zh": "不好意思，黑色的卖完了。",
        "model": "What colors do you have now?",
        "modelZh": "现在有什么颜色？",
        "hint": "What colors do you have now?",
        "keywords": []
      },
      {
        "q": "We have white and blue.",
        "zh": "我们有白色和蓝色。",
        "model": "How many pages does it have?",
        "modelZh": "它有多少页？",
        "hint": "How many pages does it have?",
        "keywords": []
      },
      {
        "q": "It has one hundred pages.",
        "zh": "一百页。",
        "model": "OK, give me the blue one.",
        "modelZh": "好，给我蓝色的。",
        "hint": "OK, give me the blue one.",
        "keywords": []
      },
      {
        "q": "Here you are.",
        "zh": "给您。",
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
    cat: "逛街",
    level: "A1",
    look: "long",
    voice: "m-gb",
    trait: "kind",
    prop: "",
    title: "Exchange for a larger size",
    titleZh: "想退换衣服",
    place: "Clothing store",
    placeZh: "服装店",
    name: "Molly",
    role: "sales associate",
    roleZh: "店员",
    goalZh: "持小票说明衬衫太小并换购大码。",
    bio: "Molly handles returns and exchanges when you have the receipt.",
    aside: "Bring the receipt and the tags if you can — it speeds this up.",
    bye: "Here you are. Please check it.",
    opening: "Hello. How can I help you?",
    openingZh: "你好，有什么可以帮您？",
    model0: "I bought this shirt yesterday.",
    hint0: "I bought this shirt yesterday.",
    vocab: [
      [
        "receipt",
        "小票"
      ],
      [
        "too small",
        "太小"
      ],
      [
        "bigger size",
        "大一号"
      ],
      [
        "large",
        "大码"
      ],
      [
        "check",
        "检查"
      ]
    ],
    turns: [
      {
        "q": "Hello. How can I help you?",
        "zh": "你好，有什么可以帮您？",
        "model": "I bought this shirt yesterday.",
        "modelZh": "我昨天买了这件衬衫。",
        "hint": "I bought this shirt yesterday.",
        "keywords": []
      },
      {
        "q": "Is there any problem?",
        "zh": "有什么问题吗？",
        "model": "Yes, it's too small for me.",
        "modelZh": "是的，我穿着太小了。",
        "hint": "Yes, it's too small for me.",
        "keywords": []
      },
      {
        "q": "Do you have the receipt?",
        "zh": "您有小票吗？",
        "model": "Yes, here it is.",
        "modelZh": "有，在这里。",
        "hint": "Yes, here it is.",
        "keywords": []
      },
      {
        "q": "OK. Do you want a bigger size?",
        "zh": "好的，您想换大一号吗？",
        "model": "Yes, size large, please.",
        "modelZh": "是的，要大码。",
        "hint": "Yes, size large, please.",
        "keywords": []
      },
      {
        "q": "Here you are. Please check it.",
        "zh": "给您，请检查一下。",
        "model": "It's fine. Thank you.",
        "modelZh": "没问题，谢谢。",
        "hint": "It's fine. Thank you.",
        "keywords": []
      }
    ],
  },
];
