/** Generated from content/scenes/errands.md — run: node scripts/compile-errands.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "办事",
    level: "A1",
    look: "hijab",
    voice: "f-us",
    trait: "brisk",
    prop: "headset",
    title: "Top up phone credit",
    titleZh: "去营业厅充话费",
    place: "Telecom service hall",
    placeZh: "通信营业厅",
    name: "Song",
    role: "clerk",
    roleZh: "职员",
    goalZh: "在营业厅给手机充一百元并核对手机号。",
    bio: "Ms. Song tops up lines quickly once she confirms the number.",
    aside: "Say the digits clearly — I'll repeat before payment goes through.",
    bye: "Payment is successful.",
    opening: "Good morning. What can I do for you?",
    openingZh: "早上好，有什么可以帮您？",
    model0: "I want to top up my phone.",
    hint0: "I want to top up my phone.",
    vocab: [
      [
        "top up",
        "充话费"
      ],
      [
        "phone number",
        "手机号"
      ],
      [
        "one hundred yuan",
        "一百元"
      ],
      [
        "check",
        "核对"
      ],
      [
        "successful",
        "成功"
      ]
    ],
    turns: [
      {
        "q": "Good morning. What can I do for you?",
        "zh": "早上好，有什么可以帮您？",
        "model": "I want to top up my phone.",
        "modelZh": "我想给手机充话费。",
        "hint": "I want to top up my phone.",
        "keywords": []
      },
      {
        "q": "How much would you like to top up?",
        "zh": "您想充多少？",
        "model": "One hundred yuan, please.",
        "modelZh": "充一百元。",
        "hint": "One hundred yuan, please.",
        "keywords": []
      },
      {
        "q": "Your phone number, please.",
        "zh": "请提供手机号。",
        "model": "One three eight, five six seven eight, nine two one.",
        "modelZh": "一三八五六七八九二一。",
        "hint": "One three eight, five six seven eigh…",
        "keywords": []
      },
      {
        "q": "Let me check. Is that right?",
        "zh": "我核对一下，对吗？",
        "model": "Yes, that's correct.",
        "modelZh": "对，没错。",
        "hint": "Yes, that's correct.",
        "keywords": []
      },
      {
        "q": "Payment is successful.",
        "zh": "充值成功。",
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
    cat: "办事",
    level: "A1",
    look: "cap",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Send a parcel",
    titleZh: "去邮局寄快递",
    place: "Post office",
    placeZh: "邮局",
    name: "Cao",
    role: "clerk",
    roleZh: "职员",
    goalZh: "在邮局寄包裹到上海、填单并付邮费。",
    bio: "Mr. Cao asks what is inside and checks the receiver's phone on the form.",
    aside: "Books and a shirt are fine — write the receiver's number here.",
    bye: "Twenty-two yuan.",
    opening: "Hello. What would you like to send?",
    openingZh: "你好，您要寄什么？",
    model0: "I want to send this parcel to Shanghai.",
    hint0: "I want to send this parcel to Shanghai.",
    vocab: [
      [
        "parcel",
        "包裹"
      ],
      [
        "fill in",
        "填写"
      ],
      [
        "receiver",
        "收件人"
      ],
      [
        "twenty-two yuan",
        "二十二元"
      ],
      [
        "send",
        "寄"
      ]
    ],
    turns: [
      {
        "q": "Hello. What would you like to send?",
        "zh": "你好，您要寄什么？",
        "model": "I want to send this parcel to Shanghai.",
        "modelZh": "我想把这个包裹寄到上海。",
        "hint": "I want to send this parcel to Shanghai.",
        "keywords": []
      },
      {
        "q": "What's inside?",
        "zh": "里面是什么？",
        "model": "Some books and a shirt.",
        "modelZh": "几本书和一件衬衫。",
        "hint": "Some books and a shirt.",
        "keywords": []
      },
      {
        "q": "Please fill in this form.",
        "zh": "请填一下这张单子。",
        "model": "OK. Do I need to write the phone number?",
        "modelZh": "好，需要写电话号码吗？",
        "hint": "OK. Do I need to write the phone number?",
        "keywords": []
      },
      {
        "q": "Yes, the receiver's phone number.",
        "zh": "需要，写收件人的电话。",
        "model": "How much is it?",
        "modelZh": "多少钱？",
        "hint": "How much is it?",
        "keywords": []
      },
      {
        "q": "Twenty-two yuan.",
        "zh": "二十二元。",
        "model": "Here you are. Thank you.",
        "modelZh": "给你，谢谢。",
        "hint": "Here you are. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "办事",
    level: "A1",
    look: "buzz",
    voice: "m-us",
    trait: "kind",
    prop: "",
    title: "Lost ID card",
    titleZh: "身份证丢了",
    place: "Police station lobby",
    placeZh: "派出所大厅",
    name: "Lin",
    role: "police officer",
    roleZh: "民警",
    goalZh: "报案丢失身份证，了解补办流程与办理时限。",
    bio: "Officer Lin directs people to window two for photos and replacement IDs.",
    aside: "Bank card helps — about fifteen working days for the new card.",
    bye: "About fifteen working days.",
    opening: "Hello. What can I do for you?",
    openingZh: "你好，有什么事？",
    model0: "I lost my ID card.",
    hint0: "I lost my ID card.",
    vocab: [
      [
        "lost",
        "丢了"
      ],
      [
        "ID card",
        "身份证"
      ],
      [
        "apply",
        "补办"
      ],
      [
        "window",
        "窗口"
      ],
      [
        "working days",
        "工作日"
      ]
    ],
    turns: [
      {
        "q": "Hello. What can I do for you?",
        "zh": "你好，有什么事？",
        "model": "I lost my ID card.",
        "modelZh": "我的身份证丢了。",
        "hint": "I lost my ID card.",
        "keywords": []
      },
      {
        "q": "Do you have other documents with you?",
        "zh": "您带其他证件了吗？",
        "model": "Yes, I have my bank card.",
        "modelZh": "有，我带了银行卡。",
        "hint": "Yes, I have my bank card.",
        "keywords": []
      },
      {
        "q": "You can apply for a new ID here.",
        "zh": "您可以在这里补办身份证。",
        "model": "What should I do first?",
        "modelZh": "我先做什么？",
        "hint": "What should I do first?",
        "keywords": []
      },
      {
        "q": "Take a photo at window two.",
        "zh": "先到二号窗口拍照。",
        "model": "How long will it take to get it?",
        "modelZh": "多久能拿到？",
        "hint": "How long will it take to get it?",
        "keywords": []
      },
      {
        "q": "About fifteen working days.",
        "zh": "大约十五个工作日。",
        "model": "OK. Thank you very much.",
        "modelZh": "好，非常感谢。",
        "hint": "OK. Thank you very much.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "办事",
    level: "A1",
    look: "bob",
    voice: "f-gb",
    trait: "warm",
    prop: "glasses",
    title: "Open a bank account",
    titleZh: "银行开户",
    place: "Bank counter",
    placeZh: "银行柜台",
    name: "Peng",
    role: "teller",
    roleZh: "柜员",
    goalZh: "银行开户、填表设密码并问境外用卡。",
    bio: "Ms. Peng opens accounts when you bring ID and complete the form.",
    aside: "Set your password here — tell us before travel if you use the card abroad.",
    bye: "Yes, but please tell us before you travel.",
    opening: "Good morning. How can I help?",
    openingZh: "早上好，有什么可以帮您？",
    model0: "I want to open an account.",
    hint0: "I want to open an account.",
    vocab: [
      [
        "open an account",
        "开户"
      ],
      [
        "password",
        "密码"
      ],
      [
        "abroad",
        "国外"
      ],
      [
        "ID card",
        "身份证"
      ],
      [
        "travel",
        "出行"
      ]
    ],
    turns: [
      {
        "q": "Good morning. How can I help?",
        "zh": "早上好，有什么可以帮您？",
        "model": "I want to open an account.",
        "modelZh": "我想开一个账户。",
        "hint": "I want to open an account.",
        "keywords": []
      },
      {
        "q": "Please show your ID card.",
        "zh": "请出示身份证。",
        "model": "Here you are.",
        "modelZh": "给你。",
        "hint": "Here you are.",
        "keywords": []
      },
      {
        "q": "Please fill in this form.",
        "zh": "请填一下这张表。",
        "model": "OK. Do I need to set a password?",
        "modelZh": "好，需要设密码吗？",
        "hint": "OK. Do I need to set a password?",
        "keywords": []
      },
      {
        "q": "Yes, please set it here.",
        "zh": "需要，请在这里设置。",
        "model": "Can I use this card abroad?",
        "modelZh": "这张卡在国外能用吗？",
        "hint": "Can I use this card abroad?",
        "keywords": []
      },
      {
        "q": "Yes, but please tell us before you travel.",
        "zh": "可以，但出行前请告知我们。",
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
    cat: "办事",
    level: "A1",
    look: "crop",
    voice: "m-us",
    trait: "brisk",
    prop: "",
    title: "Pick up a package",
    titleZh: "取快递",
    place: "Parcel station",
    placeZh: "快递驿站",
    name: "Deng",
    role: "clerk",
    roleZh: "店员",
    goalZh: "用取件码取快递、签名并借剪刀拆包裹。",
    bio: "Mr. Deng finds packages by pickup code and keeps scissors at the desk.",
    aside: "Code six eight nine two — sign here, open it here if you want.",
    bye: "You're welcome.",
    opening: "Hello. Are you here to pick up a package?",
    openingZh: "你好，来取快递吗？",
    model0: "Yes. My pickup code is six eight nine two.",
    hint0: "Yes. My pickup code is six eight nine two.",
    vocab: [
      [
        "pickup code",
        "取件码"
      ],
      [
        "sign",
        "签名"
      ],
      [
        "small box",
        "小盒子"
      ],
      [
        "scissors",
        "剪刀"
      ],
      [
        "package",
        "快递"
      ]
    ],
    turns: [
      {
        "q": "Hello. Are you here to pick up a package?",
        "zh": "你好，来取快递吗？",
        "model": "Yes. My pickup code is six eight nine two.",
        "modelZh": "是的，我的取件码是6892。",
        "hint": "Yes. My pickup code is six eight nine two.",
        "keywords": []
      },
      {
        "q": "Let me find it.",
        "zh": "我找一下。",
        "model": "It should be a small box.",
        "modelZh": "应该是个小盒子。",
        "hint": "It should be a small box.",
        "keywords": []
      },
      {
        "q": "Here it is. Please sign here.",
        "zh": "找到了，请在这里签名。",
        "model": "OK. Can I open it here?",
        "modelZh": "好，我可以在这里拆开吗？",
        "hint": "OK. Can I open it here?",
        "keywords": []
      },
      {
        "q": "Sure. Do you need scissors?",
        "zh": "可以，需要剪刀吗？",
        "model": "Yes, please. Thank you.",
        "modelZh": "要，谢谢。",
        "hint": "Yes, please. Thank you.",
        "keywords": []
      },
      {
        "q": "You're welcome.",
        "zh": "不客气。",
        "model": "Have a good day.",
        "modelZh": "祝你愉快。",
        "hint": "Have a good day.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "办事",
    level: "A1",
    look: "long",
    voice: "f-us",
    trait: "calm",
    prop: "",
    title: "Pay water bill",
    titleZh: "交水费",
    place: "Community service point",
    placeZh: "便民服务点",
    name: "Yan",
    role: "clerk",
    roleZh: "职员",
    goalZh: "交水费、手机扫码付款并索要票据。",
    bio: "Ms. Yan looks up bills by account number and accepts mobile payment.",
    aside: "Forty-two yuan — scan the code, I'll print a receipt.",
    bye: "Sure, here you are.",
    opening: "Hello. Which bill would you like to pay?",
    openingZh: "你好，您要交什么费？",
    model0: "I want to pay my water bill.",
    hint0: "I want to pay my water bill.",
    vocab: [
      [
        "water bill",
        "水费"
      ],
      [
        "account number",
        "户号"
      ],
      [
        "scan",
        "扫码"
      ],
      [
        "receipt",
        "票据"
      ],
      [
        "forty-two yuan",
        "四十二元"
      ]
    ],
    turns: [
      {
        "q": "Hello. Which bill would you like to pay?",
        "zh": "你好，您要交什么费？",
        "model": "I want to pay my water bill.",
        "modelZh": "我要交水费。",
        "hint": "I want to pay my water bill.",
        "keywords": []
      },
      {
        "q": "Your account number, please.",
        "zh": "请提供户号。",
        "model": "It's on this paper.",
        "modelZh": "在这张纸上。",
        "hint": "It's on this paper.",
        "keywords": []
      },
      {
        "q": "OK. It's forty-two yuan.",
        "zh": "好，一共四十二元。",
        "model": "Can I pay by phone?",
        "modelZh": "可以用手机支付吗？",
        "hint": "Can I pay by phone?",
        "keywords": []
      },
      {
        "q": "Yes, you can scan this code.",
        "zh": "可以，扫这个码。",
        "model": "Done. Can I have a receipt?",
        "modelZh": "付好了，可以给我一张票据吗？",
        "hint": "Done. Can I have a receipt?",
        "keywords": []
      },
      {
        "q": "Sure, here you are.",
        "zh": "可以，给您。",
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
    cat: "办事",
    level: "A1",
    look: "side",
    voice: "m-au",
    trait: "kind",
    prop: "",
    title: "Get a bus card",
    titleZh: "办理公交卡",
    place: "Bus service center",
    placeZh: "公交服务中心",
    name: "Fu",
    role: "clerk",
    roleZh: "职员",
    goalZh: "办公交卡、充值五十元并问能否乘地铁。",
    bio: "Mr. Fu issues transit cards that work on buses and most subway lines.",
    aside: "Fifty yuan on it now — name here, keep the card safe.",
    bye: "Keep the card safe.",
    opening: "Hello. What do you need today?",
    openingZh: "你好，今天办什么业务？",
    model0: "I'd like a new bus card.",
    hint0: "I'd like a new bus card.",
    vocab: [
      [
        "bus card",
        "公交卡"
      ],
      [
        "fifty yuan",
        "五十元"
      ],
      [
        "subway",
        "地铁"
      ],
      [
        "fill in",
        "填写"
      ],
      [
        "keep safe",
        "保管好"
      ]
    ],
    turns: [
      {
        "q": "Hello. What do you need today?",
        "zh": "你好，今天办什么业务？",
        "model": "I'd like a new bus card.",
        "modelZh": "我想办一张公交卡。",
        "hint": "I'd like a new bus card.",
        "keywords": []
      },
      {
        "q": "Sure. Do you want to put money on it now?",
        "zh": "可以，要现在充值吗？",
        "model": "Yes, fifty yuan.",
        "modelZh": "要，充五十元。",
        "hint": "Yes, fifty yuan.",
        "keywords": []
      },
      {
        "q": "Please fill in your name here.",
        "zh": "请在这里填一下姓名。",
        "model": "OK. Can I use it on the subway?",
        "modelZh": "好，地铁能用吗？",
        "hint": "OK. Can I use it on the subway?",
        "keywords": []
      },
      {
        "q": "Yes, and in most buses too.",
        "zh": "可以，大多数公交也能用。",
        "model": "Great. Thank you.",
        "modelZh": "太好了，谢谢。",
        "hint": "Great. Thank you.",
        "keywords": []
      },
      {
        "q": "Keep the card safe.",
        "zh": "请保管好卡片。",
        "model": "I will.",
        "modelZh": "我会的。",
        "hint": "I will.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "办事",
    level: "A1",
    look: "buzz",
    voice: "m-gb",
    trait: "calm",
    prop: "",
    title: "Keys locked inside",
    titleZh: "钥匙锁在屋里",
    place: "Doorstep (phone call)",
    placeZh: "家门口（电话）",
    name: "Long",
    role: "locksmith",
    roleZh: "开锁师傅",
    goalZh: "电话叫开锁师傅，报地址、费用并在门口等。",
    bio: "Mr. Long runs a local lock service and quotes a flat fee.",
    aside: "Building three, five zero two — eighty yuan, twenty minutes.",
    bye: "Don't worry. Please wait at the door.",
    opening: "Hello, this is Long's lock service.",
    openingZh: "您好，这里是龙师傅开锁。",
    model0: "Hi, I locked my keys inside.",
    hint0: "Hi, I locked my keys inside.",
    vocab: [
      [
        "locked inside",
        "锁屋里"
      ],
      [
        "fee",
        "费用"
      ],
      [
        "twenty minutes",
        "二十分钟"
      ],
      [
        "wait at the door",
        "在门口等"
      ],
      [
        "come quickly",
        "快点来"
      ]
    ],
    turns: [
      {
        "q": "Hello, this is Long's lock service.",
        "zh": "您好，这里是龙师傅开锁。",
        "model": "Hi, I locked my keys inside.",
        "modelZh": "你好，我把钥匙锁屋里了。",
        "hint": "Hi, I locked my keys inside.",
        "keywords": []
      },
      {
        "q": "Where are you now?",
        "zh": "您现在在哪里？",
        "model": "Building three, room five zero two.",
        "modelZh": "三号楼502。",
        "hint": "Building three, room five zero two.",
        "keywords": []
      },
      {
        "q": "I'll be there in twenty minutes.",
        "zh": "我二十分钟到。",
        "model": "How much is the fee?",
        "modelZh": "费用多少？",
        "hint": "How much is the fee?",
        "keywords": []
      },
      {
        "q": "Eighty yuan for this time.",
        "zh": "这次八十元。",
        "model": "OK. Please come quickly.",
        "modelZh": "好，请快点来。",
        "hint": "OK. Please come quickly.",
        "keywords": []
      },
      {
        "q": "Don't worry. Please wait at the door.",
        "zh": "别急，请在门口等。",
        "model": "All right. Thank you.",
        "modelZh": "好的，谢谢。",
        "hint": "All right. Thank you.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "办事",
    level: "A1",
    look: "pony",
    voice: "m-us",
    trait: "warm",
    prop: "",
    title: "Report a leak",
    titleZh: "物业报修水管",
    place: "Property office",
    placeZh: "物业办公室",
    name: "Qiu",
    role: "staff",
    roleZh: "工作人员",
    goalZh: "向物业报修厨房水管漏水，留地址电话并请来电。",
    bio: "Ms. Qiu logs repair tickets and schedules workers the same afternoon.",
    aside: "Building two, four zero one — I'll call before the worker comes.",
    bye: "Got it. Sorry for the trouble.",
    opening: "Hello. What can I do for you?",
    openingZh: "你好，有什么可以帮您？",
    model0: "The water pipe in my kitchen is leaking.",
    hint0: "The water pipe in my kitchen is leaking.",
    vocab: [
      [
        "water pipe",
        "水管"
      ],
      [
        "leaking",
        "漏水"
      ],
      [
        "building",
        "号楼"
      ],
      [
        "call me",
        "打电话"
      ],
      [
        "this afternoon",
        "今天下午"
      ]
    ],
    turns: [
      {
        "q": "Hello. What can I do for you?",
        "zh": "你好，有什么可以帮您？",
        "model": "The water pipe in my kitchen is leaking.",
        "modelZh": "我家厨房的水管漏水。",
        "hint": "The water pipe in my kitchen is leaking.",
        "keywords": []
      },
      {
        "q": "Which building and room?",
        "zh": "哪栋楼哪个房间？",
        "model": "Building two, unit one, room four zero one.",
        "modelZh": "二号楼一单元401。",
        "hint": "Building two, unit one, room four zero one.",
        "keywords": []
      },
      {
        "q": "A worker will come this afternoon.",
        "zh": "师傅今天下午上门。",
        "model": "Please call me before coming.",
        "modelZh": "来之前请给我打个电话。",
        "hint": "Please call me before coming.",
        "keywords": []
      },
      {
        "q": "Of course. What's your phone number?",
        "zh": "当然，您的电话是多少？",
        "model": "One three nine, two two four, six eight zero.",
        "modelZh": "一三九二二四六八零。",
        "hint": "One three nine, two two four, six eight zero.",
        "keywords": []
      },
      {
        "q": "Got it. Sorry for the trouble.",
        "zh": "记下了，给您添麻烦了。",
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
    cat: "办事",
    level: "A1",
    look: "waves",
    voice: "f-gb",
    trait: "brisk",
    prop: "",
    title: "Notary documents",
    titleZh: "咨询公证材料",
    place: "Government service hall",
    placeZh: "政务大厅",
    name: "Xiang",
    role: "guide",
    roleZh: "引导员",
    goalZh: "咨询学历证明公证的窗口与所需材料。",
    bio: "Ms. Xiang points visitors to the right window with a short checklist.",
    aside: "Window three — ID, original, one copy for school certificate notary.",
    bye: "Yes, one copy is enough.",
    opening: "Hello. Which service do you need?",
    openingZh: "你好，您需要办理什么业务？",
    model0: "I need a notary service.",
    hint0: "I need a notary service.",
    vocab: [
      [
        "notary",
        "公证"
      ],
      [
        "school certificate",
        "学历证明"
      ],
      [
        "window",
        "窗口"
      ],
      [
        "original",
        "原件"
      ],
      [
        "copy",
        "复印件"
      ]
    ],
    turns: [
      {
        "q": "Hello. Which service do you need?",
        "zh": "你好，您需要办理什么业务？",
        "model": "I need a notary service.",
        "modelZh": "我需要办一个公证。",
        "hint": "I need a notary service.",
        "keywords": []
      },
      {
        "q": "What kind of document?",
        "zh": "什么材料的公证？",
        "model": "My school certificate.",
        "modelZh": "我的学历证明。",
        "hint": "My school certificate.",
        "keywords": []
      },
      {
        "q": "Please go to window three.",
        "zh": "请去三号窗口。",
        "model": "What should I bring?",
        "modelZh": "我需要带什么？",
        "hint": "What should I bring?",
        "keywords": []
      },
      {
        "q": "Your ID card and the original paper.",
        "zh": "身份证和原件。",
        "model": "Do I need a copy?",
        "modelZh": "需要复印件吗？",
        "hint": "Do I need a copy?",
        "keywords": []
      },
      {
        "q": "Yes, one copy is enough.",
        "zh": "需要，一份就够了。",
        "model": "Thank you very much.",
        "modelZh": "非常感谢。",
        "hint": "Thank you very much.",
        "keywords": []
      }
    ],
  },
];
