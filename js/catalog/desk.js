/** Generated from content/scenes/desk.md — run: node scripts/compile-desk.mjs */
export const scenes = [
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "buzz",
    voice: "m-gb",
    trait: "calm",
    prop: "glasses",
    title: "Apologize for being late",
    titleZh: "上课迟到向老师道歉",
    place: "Classroom",
    placeZh: "教室",
    name: "Brown",
    role: "teacher",
    roleZh: "老师",
    goalZh: "上课迟到向老师道歉，说明原因并承诺下次早点。",
    bio: "Mr. Brown starts class on time but lets you in when you apologize.",
    aside: "Tell me why you were late — then take your seat.",
    bye: "Now let's start our lesson.",
    opening: "Good morning, everyone. You are late today.",
    openingZh: "大家早上好。你今天迟到了。",
    model0: "Sorry, Mr. Brown. I'm late.",
    hint0: "Sorry, Mr. Brown. I'm late.",
    vocab: [
      [
        "late",
        "迟到"
      ],
      [
        "Sorry",
        "抱歉"
      ],
      [
        "missed the bus",
        "错过公交"
      ],
      [
        "get up earlier",
        "早点起床"
      ],
      [
        "lesson",
        "上课"
      ]
    ],
    turns: [
      {
        "q": "Good morning, everyone. You are late today.",
        "zh": "大家早上好。你今天迟到了。",
        "model": "Sorry, Mr. Brown. I'm late.",
        "modelZh": "抱歉，布朗老师，我迟到了。",
        "hint": "Sorry, Mr. Brown. I'm late.",
        "keywords": []
      },
      {
        "q": "Please come in and sit down.",
        "zh": "请进来坐下吧。",
        "model": "Thank you.",
        "modelZh": "谢谢。",
        "hint": "Thank you.",
        "keywords": []
      },
      {
        "q": "Why are you late today?",
        "zh": "你今天为什么迟到？",
        "model": "I missed the early bus.",
        "modelZh": "我错过了早班车。",
        "hint": "I missed the early bus.",
        "keywords": []
      },
      {
        "q": "Please get up earlier next time.",
        "zh": "下次请早点起床。",
        "model": "Yes, I will.",
        "modelZh": "好的，我会的。",
        "hint": "Yes, I will.",
        "keywords": []
      },
      {
        "q": "Now let's start our lesson.",
        "zh": "现在我们开始上课。",
        "model": "OK. Sorry again.",
        "modelZh": "好，再次抱歉。",
        "hint": "OK. Sorry again.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "locs",
    voice: "f-us",
    trait: "warm",
    prop: "",
    title: "Ask about math",
    titleZh: "请教同学一道数学题",
    place: "Classroom",
    placeZh: "教室",
    name: "Sam",
    role: "classmate",
    roleZh: "同学",
    goalZh: "向同学求助数学题，请对方讲解并致谢。",
    bio: "Sam is good at math and explains steps slowly when you ask.",
    aside: "Show me the problem — we can write the middle step down.",
    bye: "You're welcome. Ask me anytime.",
    opening: "Hi, you look worried.",
    openingZh: "嗨，你看起来有点着急。",
    model0: "Yes, I can't do this math problem.",
    hint0: "Yes, I can't do this math problem.",
    vocab: [
      [
        "math problem",
        "数学题"
      ],
      [
        "explain",
        "讲解"
      ],
      [
        "understand",
        "懂"
      ],
      [
        "write it down",
        "写下来"
      ],
      [
        "big help",
        "帮大忙"
      ]
    ],
    turns: [
      {
        "q": "Hi, you look worried.",
        "zh": "嗨，你看起来有点着急。",
        "model": "Yes, I can't do this math problem.",
        "modelZh": "是啊，这道数学题我不会。",
        "hint": "Yes, I can't do this math problem.",
        "keywords": []
      },
      {
        "q": "Let me see. It's not hard.",
        "zh": "我看看，不难。",
        "model": "Can you explain it to me?",
        "modelZh": "你能给我讲讲吗？",
        "hint": "Can you explain it to me?",
        "keywords": []
      },
      {
        "q": "Sure. Look at this number first.",
        "zh": "可以，先看这个数。",
        "model": "I still don't understand this step.",
        "modelZh": "这一步我还是不懂。",
        "hint": "I still don't understand this step.",
        "keywords": []
      },
      {
        "q": "OK, I'll write it down for you.",
        "zh": "好，我给你写下来。",
        "model": "Now I get it. Thank you.",
        "modelZh": "现在我懂了，谢谢。",
        "hint": "Now I get it. Thank you.",
        "keywords": []
      },
      {
        "q": "You're welcome. Ask me anytime.",
        "zh": "不客气，随时问我。",
        "model": "Thanks. You are a big help.",
        "modelZh": "谢谢，你帮了我大忙。",
        "hint": "Thanks. You are a big help.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "bob",
    voice: "m-us",
    trait: "brisk",
    prop: "headset",
    title: "Schedule a meeting",
    titleZh: "和同事约开会时间",
    place: "Office",
    placeZh: "办公室",
    name: "Lily",
    role: "colleague",
    roleZh: "同事",
    goalZh: "和同事协调短会时间、确认四点开会约三十分钟。",
    bio: "Lily books the small meeting room when you agree on a time.",
    aside: "If three is busy, four is fine — I'll reserve the room.",
    bye: "About thirty minutes.",
    opening: "Hi, can we have a short meeting today?",
    openingZh: "你好，我们今天能开个短会吗？",
    model0: "Sure. What time is good for you?",
    hint0: "Sure. What time is good for you?",
    vocab: [
      [
        "meeting",
        "会议"
      ],
      [
        "meeting room",
        "会议室"
      ],
      [
        "works for me",
        "我可以"
      ],
      [
        "thirty minutes",
        "三十分钟"
      ],
      [
        "See you at four",
        "四点见"
      ]
    ],
    turns: [
      {
        "q": "Hi, can we have a short meeting today?",
        "zh": "你好，我们今天能开个短会吗？",
        "model": "Sure. What time is good for you?",
        "modelZh": "可以，你几点方便？",
        "hint": "Sure. What time is good for you?",
        "keywords": []
      },
      {
        "q": "How about three o'clock?",
        "zh": "三点怎么样？",
        "model": "I have a call at three.",
        "modelZh": "我三点有个电话。",
        "hint": "I have a call at three.",
        "keywords": []
      },
      {
        "q": "Then how about four?",
        "zh": "那四点呢？",
        "model": "Four works for me.",
        "modelZh": "四点可以。",
        "hint": "Four works for me.",
        "keywords": []
      },
      {
        "q": "Great. I'll book the meeting room.",
        "zh": "好，我去订会议室。",
        "model": "OK. How long will it be?",
        "modelZh": "好，会议开多久？",
        "hint": "OK. How long will it be?",
        "keywords": []
      },
      {
        "q": "About thirty minutes.",
        "zh": "大约三十分钟。",
        "model": "Fine. See you at four.",
        "modelZh": "好，四点见。",
        "hint": "Fine. See you at four.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "hijab",
    voice: "f-gb",
    trait: "kind",
    prop: "",
    title: "Forgot homework",
    titleZh: "作业忘带",
    place: "Classroom",
    placeZh: "教室",
    name: "Green",
    role: "teacher",
    roleZh: "老师",
    goalZh: "说明作业忘在家但已完成，承诺明天早上带来。",
    bio: "Ms. Green wants homework on time but listens if you forgot it once.",
    aside: "Bring it tomorrow morning — don't leave it at home again.",
    bye: "Thank you. Sit down, please.",
    opening: "Please hand in your homework.",
    openingZh: "请把作业交上来。",
    model0: "Sorry, I left it at home.",
    hint0: "Sorry, I left it at home.",
    vocab: [
      [
        "homework",
        "作业"
      ],
      [
        "left it at home",
        "忘在家里"
      ],
      [
        "finished",
        "写完"
      ],
      [
        "tomorrow",
        "明天"
      ],
      [
        "Don't forget",
        "别忘了"
      ]
    ],
    turns: [
      {
        "q": "Please hand in your homework.",
        "zh": "请把作业交上来。",
        "model": "Sorry, I left it at home.",
        "modelZh": "抱歉，我忘在家里了。",
        "hint": "Sorry, I left it at home.",
        "keywords": []
      },
      {
        "q": "Did you finish it?",
        "zh": "你写完了吗？",
        "model": "Yes, I finished it last night.",
        "modelZh": "写完了，我昨晚写完的。",
        "hint": "Yes, I finished it last night.",
        "keywords": []
      },
      {
        "q": "Can you bring it tomorrow?",
        "zh": "明天能带来吗？",
        "model": "Yes, I will bring it tomorrow morning.",
        "modelZh": "可以，我明天早上带来。",
        "hint": "Yes, I will bring it tomorrow morning.",
        "keywords": []
      },
      {
        "q": "OK. Don't forget again.",
        "zh": "好，别再忘了。",
        "model": "I won't. Sorry, Ms. Green.",
        "modelZh": "不会了，抱歉老师。",
        "hint": "I won't. Sorry, Ms. Green.",
        "keywords": []
      },
      {
        "q": "Thank you. Sit down, please.",
        "zh": "谢谢，请坐。",
        "model": "Thank you, Ms. Green.",
        "modelZh": "谢谢老师。",
        "hint": "Thank you, Ms. Green.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "cap",
    voice: "m-us",
    trait: "warm",
    prop: "",
    title: "Ask to print a file",
    titleZh: "请同事帮忙打印",
    place: "Office",
    placeZh: "办公室",
    name: "Jack",
    role: "colleague",
    roleZh: "同事",
    goalZh: "请同事打印文件，说明黑白两份约五分钟可取。",
    bio: "Jack shares the office printer and checks color before he prints.",
    aside: "Send the file to my computer — say how many copies you need.",
    bye: "OK, five minutes.",
    opening: "Hi, do you need anything?",
    openingZh: "你好，有什么需要吗？",
    model0: "Yes, could you help me print this file?",
    hint0: "Yes, could you help me print this file?",
    vocab: [
      [
        "print",
        "打印"
      ],
      [
        "file",
        "文件"
      ],
      [
        "black and white",
        "黑白"
      ],
      [
        "copies",
        "份"
      ],
      [
        "sent",
        "发过去"
      ]
    ],
    turns: [
      {
        "q": "Hi, do you need anything?",
        "zh": "你好，有什么需要吗？",
        "model": "Yes, could you help me print this file?",
        "modelZh": "有，能帮我打印这份文件吗？",
        "hint": "Yes, could you help me print this file?",
        "keywords": []
      },
      {
        "q": "Sure. Send it to my computer.",
        "zh": "可以，发到我电脑上。",
        "model": "OK, I sent it just now.",
        "modelZh": "好，我刚发过去了。",
        "hint": "OK, I sent it just now.",
        "keywords": []
      },
      {
        "q": "Do you need it in color?",
        "zh": "需要彩色吗？",
        "model": "Black and white is fine.",
        "modelZh": "黑白就可以。",
        "hint": "Black and white is fine.",
        "keywords": []
      },
      {
        "q": "How many copies?",
        "zh": "要几份？",
        "model": "Two copies, please.",
        "modelZh": "两份。",
        "hint": "Two copies, please.",
        "keywords": []
      },
      {
        "q": "OK, five minutes.",
        "zh": "好，五分钟。",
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
    cat: "工作学习",
    level: "A1",
    look: "curly",
    voice: "f-us",
    trait: "playful",
    prop: "",
    title: "Ask a word meaning",
    titleZh: "问单词意思",
    place: "Study room",
    placeZh: "自习室",
    name: "Ann",
    role: "classmate",
    roleZh: "同学",
    goalZh: "在自习室问同学 borrow 的意思、拼写和例句。",
    bio: "Ann studies English with you and spells words out loud.",
    aside: "Say the word again — I'll spell it and give you a short sentence.",
    bye: "You can practise with me.",
    opening: "Hi, are you studying English?",
    openingZh: "你好，你在学英语吗？",
    model0: "Yes. What does this word mean?",
    hint0: "Yes. What does this word mean?",
    vocab: [
      [
        "mean",
        "意思是"
      ],
      [
        "borrow",
        "借"
      ],
      [
        "sentence",
        "造句"
      ],
      [
        "practise",
        "练习"
      ],
      [
        "good idea",
        "好主意"
      ]
    ],
    turns: [
      {
        "q": "Hi, are you studying English?",
        "zh": "你好，你在学英语吗？",
        "model": "Yes. What does this word mean?",
        "modelZh": "是的，这个单词是什么意思？",
        "hint": "Yes. What does this word mean?",
        "keywords": []
      },
      {
        "q": "Which word?",
        "zh": "哪个单词？",
        "model": "\"Borrow\". Can you say it again?",
        "modelZh": "“Borrow”，你能再说一遍吗？",
        "hint": "\"Borrow\". Can you say it again?",
        "keywords": []
      },
      {
        "q": "Borrow. B-O-R-R-O-W.",
        "zh": "Borrow，B-O-R-R-O-W。",
        "model": "How do I use it in a sentence?",
        "modelZh": "怎么用它造句？",
        "hint": "How do I use it in a sentence?",
        "keywords": []
      },
      {
        "q": "You can say, \"Can I borrow your pen?\"",
        "zh": "你可以说：“Can I borrow your pen?”",
        "model": "I see. Thank you.",
        "modelZh": "我明白了，谢谢。",
        "hint": "I see. Thank you.",
        "keywords": []
      },
      {
        "q": "You can practise with me.",
        "zh": "你可以和我一起练。",
        "model": "That's a good idea.",
        "modelZh": "好主意。",
        "hint": "That's a good idea.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "side",
    voice: "m-gb",
    trait: "calm",
    prop: "coat",
    title: "Ask for a day off",
    titleZh: "向主管请假",
    place: "Manager's office",
    placeZh: "主管办公室",
    name: "Hill",
    role: "manager",
    roleZh: "主管",
    goalZh: "向主管请明天假去医院，并答应先安排好工作。",
    bio: "Mr. Hill approves short leave when you explain and wrap up work first.",
    aside: "Tell me which day — finish your tasks before you go.",
    bye: "Take care of yourself.",
    opening: "Come in, please. What's the matter?",
    openingZh: "请进，有什么事？",
    model0: "I want to ask for one day's leave.",
    hint0: "I want to ask for one day's leave.",
    vocab: [
      [
        "leave",
        "请假"
      ],
      [
        "tomorrow",
        "明天"
      ],
      [
        "hospital",
        "医院"
      ],
      [
        "finish your work",
        "安排好工作"
      ],
      [
        "Take care",
        "照顾好自己"
      ]
    ],
    turns: [
      {
        "q": "Come in, please. What's the matter?",
        "zh": "请进，有什么事？",
        "model": "I want to ask for one day's leave.",
        "modelZh": "我想请一天假。",
        "hint": "I want to ask for one day's leave.",
        "keywords": []
      },
      {
        "q": "What day do you need?",
        "zh": "你要请哪天？",
        "model": "Tomorrow, please.",
        "modelZh": "明天。",
        "hint": "Tomorrow, please.",
        "keywords": []
      },
      {
        "q": "Is everything OK?",
        "zh": "一切还好吗？",
        "model": "I need to go to the hospital.",
        "modelZh": "我要去一趟医院。",
        "hint": "I need to go to the hospital.",
        "keywords": []
      },
      {
        "q": "OK. Please finish your work first.",
        "zh": "好，请先把工作安排好。",
        "model": "I will. Thank you, Mr. Hill.",
        "modelZh": "我会的，谢谢主管。",
        "hint": "I will. Thank you, Mr. Hill.",
        "keywords": []
      },
      {
        "q": "Take care of yourself.",
        "zh": "照顾好自己。",
        "model": "Thank you. I will.",
        "modelZh": "谢谢，我会的。",
        "hint": "Thank you. I will.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "pony",
    voice: "f-us",
    trait: "brisk",
    prop: "",
    title: "Divide group work",
    titleZh: "小组讨论分工",
    place: "Classroom",
    placeZh: "教室",
    name: "Tina",
    role: "group member",
    roleZh: "组员",
    goalZh: "讨论小组作业分工，你负责幻灯片并约定周五图书馆见面。",
    bio: "Tina keeps the group project on schedule and suggests who does what.",
    aside: "Slides, report, pictures — let's lock names before Friday.",
    bye: "Let's meet at two in the library.",
    opening: "Our group project is due next week.",
    openingZh: "我们小组作业下周就要交了。",
    model0: "Yes. How should we divide the work?",
    hint0: "Yes. How should we divide the work?",
    vocab: [
      [
        "group project",
        "小组作业"
      ],
      [
        "divide the work",
        "分工"
      ],
      [
        "slides",
        "幻灯片"
      ],
      [
        "library",
        "图书馆"
      ],
      [
        "See you then",
        "到时候见"
      ]
    ],
    turns: [
      {
        "q": "Our group project is due next week.",
        "zh": "我们小组作业下周就要交了。",
        "model": "Yes. How should we divide the work?",
        "modelZh": "是的，我们怎么分工？",
        "hint": "Yes. How should we divide the work?",
        "keywords": []
      },
      {
        "q": "I can write the report.",
        "zh": "我可以写报告。",
        "model": "Then I can make the slides.",
        "modelZh": "那我来做幻灯片。",
        "hint": "Then I can make the slides.",
        "keywords": []
      },
      {
        "q": "Good. Who can find the pictures?",
        "zh": "好，谁来找图片？",
        "model": "I think Peter can.",
        "modelZh": "我觉得 Peter 可以。",
        "hint": "I think Peter can.",
        "keywords": []
      },
      {
        "q": "OK. Let's meet on Friday.",
        "zh": "好，我们周五碰一下。",
        "model": "Fine. What time on Friday?",
        "modelZh": "好，周五几点？",
        "hint": "Fine. What time on Friday?",
        "keywords": []
      },
      {
        "q": "Let's meet at two in the library.",
        "zh": "两点在图书馆见。",
        "model": "See you then.",
        "modelZh": "到时候见。",
        "hint": "See you then.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "crop",
    voice: "m-us",
    trait: "kind",
    prop: "headset",
    title: "Computer won't work",
    titleZh: "电脑坏了",
    place: "Office",
    placeZh: "办公室",
    name: "Mike",
    role: "IT support",
    roleZh: "技术支持",
    goalZh: "叫技术支持，说明黑屏已重启无效并请尽快修理。",
    bio: "Mike answers IT calls and checks hardware when the screen goes black.",
    aside: "Tell me if you restarted — I'll look at the cable and screen next.",
    bye: "Don't worry. I'll fix it soon.",
    opening: "Hi, you called for IT support?",
    openingZh: "你好，你叫了技术支持吗？",
    model0: "Yes, my computer doesn't work.",
    hint0: "Yes, my computer doesn't work.",
    vocab: [
      [
        "computer",
        "电脑"
      ],
      [
        "screen",
        "屏幕"
      ],
      [
        "restart",
        "重启"
      ],
      [
        "fix",
        "修好"
      ],
      [
        "urgent work",
        "紧急工作"
      ]
    ],
    turns: [
      {
        "q": "Hi, you called for IT support?",
        "zh": "你好，你叫了技术支持吗？",
        "model": "Yes, my computer doesn't work.",
        "modelZh": "是的，我的电脑坏了。",
        "hint": "Yes, my computer doesn't work.",
        "keywords": []
      },
      {
        "q": "What's the problem?",
        "zh": "是什么问题？",
        "model": "The screen turns black all the time.",
        "modelZh": "屏幕一直黑屏。",
        "hint": "The screen turns black all the time.",
        "keywords": []
      },
      {
        "q": "Did you restart it?",
        "zh": "你重启过吗？",
        "model": "Yes, but it didn't help.",
        "modelZh": "重启过，但没用。",
        "hint": "Yes, but it didn't help.",
        "keywords": []
      },
      {
        "q": "I'll check it now.",
        "zh": "我现在检查一下。",
        "model": "Thank you. I have urgent work.",
        "modelZh": "谢谢，我有紧急的工作。",
        "hint": "Thank you. I have urgent work.",
        "keywords": []
      },
      {
        "q": "Don't worry. I'll fix it soon.",
        "zh": "别担心，我很快修好。",
        "model": "That's great. Thanks.",
        "modelZh": "太好了，谢谢。",
        "hint": "That's great. Thanks.",
        "keywords": []
      }
    ],
  },
  {
    scripted: true,
    arc: "script",
    cat: "工作学习",
    level: "A1",
    look: "waves",
    voice: "f-gb",
    trait: "warm",
    prop: "",
    title: "Leaving after work",
    titleZh: "下班和同事告别",
    place: "Office",
    placeZh: "办公室",
    name: "Rose",
    role: "colleague",
    roleZh: "同事",
    goalZh: "下班告别，聊晚间安排并互道晚安明天见。",
    bio: "Rose often stays late but likes to say good night when you head out.",
    aside: "Don't stay too late — see you tomorrow morning.",
    bye: "Good night. Take care.",
    opening: "It's six o'clock. Are you leaving?",
    openingZh: "六点了，你要走了吗？",
    model0: "Yes, I'm off work now.",
    hint0: "Yes, I'm off work now.",
    vocab: [
      [
        "off work",
        "下班"
      ],
      [
        "gym",
        "健身房"
      ],
      [
        "work too late",
        "工作太晚"
      ],
      [
        "Good night",
        "晚安"
      ],
      [
        "See you tomorrow",
        "明天见"
      ]
    ],
    turns: [
      {
        "q": "It's six o'clock. Are you leaving?",
        "zh": "六点了，你要走了吗？",
        "model": "Yes, I'm off work now.",
        "modelZh": "是的，我下班了。",
        "hint": "Yes, I'm off work now.",
        "keywords": []
      },
      {
        "q": "Do you have plans tonight?",
        "zh": "今晚有安排吗？",
        "model": "Yes, I'm going to the gym.",
        "modelZh": "有，我去健身房。",
        "hint": "Yes, I'm going to the gym.",
        "keywords": []
      },
      {
        "q": "That's great. I'll stay a bit longer.",
        "zh": "真好，我再待一会儿。",
        "model": "Don't work too late.",
        "modelZh": "别工作太晚。",
        "hint": "Don't work too late.",
        "keywords": []
      },
      {
        "q": "OK. See you tomorrow.",
        "zh": "好，明天见。",
        "model": "See you. Good night.",
        "modelZh": "再见，晚安。",
        "hint": "See you. Good night.",
        "keywords": []
      },
      {
        "q": "Good night. Take care.",
        "zh": "晚安，路上小心。",
        "model": "Good night. See you tomorrow.",
        "modelZh": "晚安，明天见。",
        "hint": "Good night. See you tomorrow.",
        "keywords": []
      }
    ],
  },
];
