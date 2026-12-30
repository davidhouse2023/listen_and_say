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

需要 **Node.js 22.x**（与 Render 部署版本一致，代理使用内置 `fetch`）。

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

仅静态服务不提供账号、场景和报告 API，不能作为完整版本部署到公网：

```bash
npm run start:static
```

## GitHub + Render 公网部署

GitHub Pages 不运行 Node.js/SQLite，请使用仓库根目录的 `render.yaml` 部署完整服务。当前配置为 **Render 免费试用版**，没有付费磁盘。

**试用须知：账号、报告和头像保存在临时文件系统，休眠、重启或重新部署后可能被清空。请使用试用账号和独立密码，不要存放重要数据。** 免费服务闲置约 15 分钟会休眠，再次访问可能等待约一分钟；免费额度和政策以 [Render 官方说明](https://render.com/docs/free) 为准。AI 调用费用独立于部署费用。

1. 将部署改动提交并推送到 GitHub。当前 Blueprint 使用 `codex/password-login`；若合并到 `main`，先修改 `render.yaml` 的 `branch`。
2. 登录 Render，选择 **New → Blueprint**，连接此 GitHub 仓库并选择 `codex/password-login`，审核 `render.yaml`。确认服务计划为 **Free**、没有磁盘或其他付费资源，再创建服务。
3. 在环境变量填写 `ZHIPU_API_KEY`；不使用 AI 时可以留空，注册、登录、报告和规则降级仍可用。密钥只填平台设置，不提交 GitHub。
4. 等待 `npm ci` 构建和 `npm start` 启动。Render 提供 `PORT`、`RENDER_EXTERNAL_URL` 和 HTTPS 地址；服务读取这些配置，无需硬编码域名。
5. 若启用自定义域名，设置 `PUBLIC_ORIGIN=https://你的域名`（不含路径），重新部署。所有人使用这个地址访问；不要同时从另一个域名发送写请求。
6. 检查 `/api/health`、注册、登录、练习、报告删除、头像上传，然后把 HTTPS 地址分享给试用者。若账号因数据清空无法登录，请重新注册。浏览器麦克风仍需授权。

### 数据与安全

- 免费试用的 `DATA_DIR=/tmp/listen-and-say` 保存临时 `app.sqlite` 和 `avatars/`，不保证持久化。本地默认仍使用原 `data/`，不会自动上传本地账号或报告。
- SQLite 使用 WAL，保持 **一个实例**。以后需要长期保存时，将服务改为付费计划、挂载持久化磁盘，并把 `DATA_DIR` 指向磁盘目录；定期做磁盘快照或 SQLite 在线备份。不要在运行时只复制 `app.sqlite` 而漏掉 WAL 文件。
- 静态服务只公开入口、前端 JS/CSS 和图片，拒绝 `.env`、`.git`、服务端、数据库及官方完整剧本。生产 Cookie 使用 Secure；写请求校验公开站点来源；不向客户端暴露内部异常。
- `/api/chat`、翻译和练习回合要求正式登录。限制每账号每分钟 20 次、每 24 小时 200 次，整实例每 24 小时最多 2000 次；账号登录/注册按连接地址每 15 分钟 20 次，API 每分钟 240 次。返回 429 与 `Retry-After`。
- 限流存于单实例内存，重启会重置，**不等于供应商账单硬上限**。在智谱平台设置额度/告警，必要时增加网关或共享限流。为避免伪造 IP，不信任任意 `X-Forwarded-For`；云代理下多个用户可能共享连接地址限制，流量扩大前应配置可信网关限流。
- 通用代理固定服务端模型并将输出限制到 2048 tokens；JSON 请求上限 64KB。生产禁止 `ALLOW_GUEST_PRACTICE=1`。
- 生词本仍在个人浏览器中，不跨设备同步。本地数据库不会随 GitHub 部署迁移。
- 回归检查：`npm run test:deploy`、`npm run test:book`、`npm run test:reports`。部署测试仅使用临时数据库，不修改本地账号。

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
