# 口语对对练

在浏览器里练英语口语的轻量 Web 应用：摇签抽场景，和带人设的 NPC 角色扮演对话，边说边记生词。打开站点时服务端会创建**游客会话**（Cookie）；点击右上角头像可用账号名和密码注册或登录。账号资料与服务端练习记录保存在 `data/app.sqlite`；生词本和个人场景仍保存在当前浏览器的 `localStorage`。可选通过本机 **8731 同源代理** 调用智谱大模型（Key 仅写在 `.env`，不进浏览器）。

产品需求与规划见 [docs/PRD.md](docs/PRD.md)。

## 功能概览

| 模块 | 说明 |
|------|------|
| **摇签开练** | 首页点击签筒，随机抽出一条口语场景；也可在「全部场景」里按分类浏览、搜索后直接练习。 |
| **官方场景** | 内置 **100** 个情境，覆盖吃喝、购物、出行、办公、外出、生活等大类；每条含中文梗概、人物小传、开场白、示范句与场景词汇。 |
| **对话练习** | 每轮最多约 10 句；支持**文字输入**或**麦克风**（浏览器语音识别）；对方台词可 **TTS 朗读**，悬停单词可看释义与音标（缺音标时会请求 [Free Dictionary API](https://dictionaryapi.dev/)）。 |
| **口语教练** | 官方 **scripted** 场景：`dialogue.js` 按 PRD 状态机推进，`tutor.js` 经 `/api/chat` 调智谱纠错（NPC 口播）；未配置 Key 时用 `coach.js` 规则降级。个人场景仍走本地 `planConversationStep`。 |
| **生词本** | 登录后收录对话单词；支持发音、删除、间隔重复复习和词根词缀学习；数据键名 `draw-english-v1`。 |
| **个人场景** | 自建简单 JSON 场景，或导入与官方结构相近的文件；与官方场景共用同一套对话与词本逻辑。 |
| **账号登录** | 从游客状态创建账号名（3–24 个中英文、数字或下划线）和至少 8 位密码；已有账号可在头像弹窗登录。密码以 scrypt 哈希保存，注册会保留当前游客账号的服务端练习数据。 |

## 环境要求

- 现代浏览器（推荐 **Chrome** 或 **Edge**，语音识别与语音合成支持较好）。
- **本地 HTTP 服务**：页面使用 ES Module，不能直接双击 `index.html` 打开（会被浏览器的 file 协议限制）。

## 快速开始

需要 **Node.js 18+**（代理使用内置 `fetch`）。

```bash
# 在项目根目录
npm install
cp .env.example .env
# 编辑 .env，填入 ZHIPU_API_KEY（要用 AI 纠错时）

npm start
```

在 **8731** 端口同时提供：

- 静态页面（`index.html`、`js/*` …）
- `GET /api/bootstrap` → 游客会话（`de_session` Cookie）+ SQLite 用户
- `POST /api/auth/register`、`/api/auth/login`、`/api/auth/logout` → 密码账号注册、登录和退出
- `GET /api/scenes`、`GET /api/scenes/:id` → 官方场景元数据（不含完整剧本 `turns`）
- `POST /api/practice_sessions`、`POST /api/practice_sessions/:id/turns` → 官方 scripted 练习（对话在服务端）
- `POST /api/chat` → 转发智谱 [chat/completions](https://open.bigmodel.cn/api/paas/v4/chat/completions)
- `GET /api/health` → 是否已配置 Key

浏览器访问：**http://127.0.0.1:8731/**

仅看页面、不用大模型时，可不配 `.env`；此时 `/api/chat` 会返回 503。前端调用见 `js/tutor.js`。

未装 Node、且不需要 AI 时，可只起静态服务（**无** `/api/chat`）：

```bash
npm run start:static
```

## 使用提示

1. **麦克风**：首次使用需允许站点使用麦克风；若识别不可用，可改用底部输入框打字发送。
2. **朗读**：对方台词用浏览器 TTS。每个场景可配 `voice` 标签（如 `f-us`、`m-gb`、`f-au` 等，见 `js/voices.js`），也可选配 `voiceName` 固定系统声线名；同标签下会按场景 id 在候选声线中轮换。若无匹配则退回系统默认英语声音。人物形象下方、「再听一遍」旁可选朗读倍速：默认 1x，也可选 0.5x 或 1.5x。
3. **对话详情**：练习页右上角可打开侧栏，查看完整对话记录、中文辅助（可在偏好中开关）与纠错提示。
4. **练过标记**：完成一轮对话后，该场景在列表中会显示「练过」。
5. **删除报告**：在报告列表中右键报告卡片（键盘可用 Shift+F10），选择「删除报告」并确认。删除后无法恢复；点击空白、滚动或按 Esc 可关闭菜单。只允许删除当前会话用户自己的报告，不影响原场景和练过标记。修改服务端代码后需重启服务使删除接口生效。测试命令：`npm run test:reports`。

## 生词本学习

- **间隔重复**：有生词即可随时开始，不受到期时间限制。每轮最多 10 个词，先选到期词，再补新词，最后用未到期词补满一轮（按最近到期优先）。先主动回忆：每个词生成「看英文猜中文」和「看中文输入英文」两道题，题目随机打乱，切题时自动朗读英文（中文题也提供听音提示）。英文题揭示中文后自评；中文题提交后校验拼写，忽略大小写和首尾空格，答错或直接查看答案记为忘记。两个方向取较弱评级，从本轮开始前的档位计算，不因两题连续升档。记住后按 1、3、7、14、30 天逐档拉长间隔；模糊不推进档位，次日复习；忘记回到初始档并在本轮补练一次。补练不推进间隔，也不覆盖首次评级。
- **词根词缀**：使用明确校验的本地构词资料，先猜词义，再看拆解、拼写变化和同族词。只有匹配词库的生词参与，不对未知单词强行拆解。同族词可在登录后主动收录；看过拆解不改变复习计划，完成后可「复习这组生词」。
- 已回答的复习进度即时保存。中途返回或切换页面后可继续本轮；刷新后依照保存的复习计划重新选词。旧生词没有复习记录时作为新词处理，原数据保留。
- 生词及复习计划保存在当前浏览器，不跨设备同步，也不因登录账号而切换词本。复习日期按本地日历计算。
- 逻辑回归测试：`npm run test:book`（无需启动服务或配置 API Key）。

## 项目结构

```
draw-english/
├── .env.example        # 复制为 .env，配置 ZHIPU_API_KEY
├── server.js           # 8731：静态站 + /api/chat 代理
├── docs/
│   └── PRD.md          # 产品需求文档
├── index.html          # 入口
├── css/app.css         # 样式
├── js/
│   ├── app.js          # 界面、路由、对话与语音交互
│   ├── scenarios.js    # 服务端：合并官方剧本（勿被浏览器 import）
│   ├── traits.js       # 人物语气文案（前端可用）
│   ├── scene-lists.js  # 前端：场景/id 与词表查询（无 turns）
│   ├── arcs.js         # 由场景元数据生成多轮对话脚本
│   ├── coach.js        # 本地口语反馈与接话逻辑
│   ├── tutor.js        # 浏览器调用 /api/chat（智谱）
│   ├── dialogue.js     # scripted 对话状态机
│   ├── scriptContext.js
│   ├── understand.js   # 「明白了」等简短确认
│   ├── characters.js   # 角色肖像 SVG
│   ├── store.js        # localStorage 读写
│   ├── personal.js     # 个人场景的创建、规范化与导入
│   ├── voices.js       # TTS 标签与浏览器声线选择
│   └── catalog/        # 官方剧本运行时数据（仅 Node 加载；/js/catalog/* 不对浏览器开放）
│       ├── eat.js
│       ├── shop.js
│       ├── go.js
│       ├── neighbors.js
│       ├── desk.js
│       ├── doctor.js
│       ├── travel.js
│       ├── friends.js
│       ├── errands.js
│       └── daily.js
├── content/scenes/     # 官方剧本源稿（Markdown，如 eat.md）
├── scripts/            # 源稿 → catalog 编译（如 compile-eat.mjs）
└── package.json
```

无打包步骤：改完 JS/CSS 后刷新页面即可。

## 个人场景

在「全部场景 → 个人」可：

- **创建场景**：至少填写中文标题、对方英文开场、示范回答；其余字段有默认值。
- **导入 JSON**：需包含 `titleZh`、`opening`、`model0` 等字段，格式参考 `catalog/` 中单条场景对象（`vocab` 可为 `[英文, 中文]` 或 `{ w, zh, ipa }`）。

个人场景 ID 以 `p-` 开头，与官方三位数字 ID 区分。

## 扩展官方场景

- **官方 100 条**：源稿在 `content/scenes/`（10 个大类 × 10 幕，`eat.md` … `daily.md`）。改 Markdown 后运行 `npm run scenes:scripted` 重新生成全部 `js/catalog/*.js`（或单独 `npm run scenes:eat` 等）。每条为 `scripted: true`、**A1**、完整 `turns[]`。
- **个人场景**仍可用 `arcs.js` 的模板逻辑（`personal.js`）；元数据字段可参考任一条 `catalog/*.js` 导出。

需满足 `scenarios.js` 的 `audit()`（总数 100、标题不重复、每幕至少 4 拍）。改完后重启 `npm start`，在浏览器里验证官方列表、详情与练习（剧本不下发到前端 bundle）。

## 隐私与网络

- 账号名、密码哈希、头像和服务端练习数据保存在本机 `data/app.sqlite`；账号名同时作为显示名称。生词本和个人场景当前仍只在本机浏览器，登录不会跨设备同步这些内容。
- 生词本、个人场景和练过标记保存在本机浏览器；服务端练习分析记录保存在 SQLite。
- 若在开练前勾选「记录本局练习分析」，幕结束后 transcript 写入服务端 SQLite `practice_attempts`（供后续报告；默认关，切换不记忆到下次开练）。
- 可选外连：单词音标（dictionaryapi.dev）；开启 AI 时用户练习相关文本经 **本机** `server.js` 转发至智谱（Key 在 `.env`，勿提交 git）。
- 不使用 AI、不查词典时可离线练习主体功能。

## 许可

仓库未单独声明许可证时，以项目维护者约定为准；Fork 或二次分发前请与作者确认。
