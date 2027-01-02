# 单 Loop AI 架构、DeepSeek OCR/Search、免手动 VAD 语音与 Skill 能力暴露 (`03-ai-voice-and-quick-edit.md`)

## 1. 零感知 DSH 底座

`DSHApp` SDK 每次调用都会自动探测并静默拉起 DSH、在端口变化后自动重试；连续失败时由宿主弹出排障层。**严禁**在 UI 放「连接中 / 已连接 DSH / 重新连接」状态条，做好业务级 loading 与可重试错误提示即可。

---

## 2. 严格单 Loop Agent 与 AI 反模式清单（核心性能与体验铁律）

来自 7 大内置应用真实性能剖析的 **8 条不可违背工程铁律**：

1. **严禁嵌套第二套 Agent Loop / 冗余 LLM 环**：
   - 绝对不要在 `provides.actions` 处理器或工具执行内部再起一个新的 `DSHApp.agent.createSession` 或冗余 LLM 循环！坚持 **单 Agent Loop + 确定性预处理（如 `DSHApp.ocr.recognize`）+ 无界面原子落盘（`headless` handler）**。
2. **已提供提取文本时，严禁把原始本地文件路径塞进 prompt**：
   - 一旦把 `/Users/.../paper.pdf` 或原始附件路径放进 prompt，模型往往会触发 15–40 秒的 Python/Shell 重新解析循环。既然前端/预处理已经提取好文本或 OCR 结果，就只传结构化文本与文档 ID，隐藏磁盘物理路径！
3. **严禁每轮重复注入完整静态上下文（守护 Prefix Cache 与低 TTFT）**：
   - 会话第 1 轮注入稳定的文档元数据/摘要/规则；后续每轮**只追加本轮增量（Delta）上下文**（如当前页码变化、用户新框选片段），保持消息前缀稳定以最大化 KV/Prefix Cache 命中率。
4. **严禁要求每轮强制输出 `dsh-ui` GenUI JSON**：
   - 普通问答直接输出简洁 Markdown；仅在用户需要图表、评分卡、流程图、结构对比或数据可视化时**按需**输出 ```` ```dsh-ui ```` 块，避免每轮浪费数百 token 且拖慢首字延迟。
5. **精准选择模型层、Preset 与 `reasoningEffort`（彻底杜绝 3 分钟 `ptc + high` 卡顿！）**：
   - **无状态任务**（翻译、摘要、标签、意图分类、单次结构化提取、智能推荐卡片、单次 JSON/文档生成）→ **严格用 `DSHApp.llm.complete` / `stream`**（`role: 'auxiliary'` + **`reasoningEffort: 'low'`**，深度任务用 `role: 'primary'`；**零 DSH 会话创建，严禁降级 `createSession`**）。内置全局 FIFO 并发队列（默认 20）+ `json: true` / `jsonSchema` 原生优先→prompt 静默回退→最多 3 次自动 JSON 纠偏重试，直接读 `res.parsedJson`。
   - **常规文档 / 阅读多轮 Q&A（极速首推）** → 隐藏会话首选 **`preset: 'minimal'` + `reasoningEffort: 'low'`**！`minimal` 省去了约 9KB Skills 与 12KB 编程 Agent 系统提示词膨胀，同时**完整保留本应用 `exposeToSelfRuntime` 工具、`read_image`、`validate_dsh_ui` 与 `delegate_to_dsh`**，彻底避免普通问答陷入 `ptc + high` 动辄 2–3 分钟的慢思考卡顿；需要默认对话技能时选 `preset: 'standard'`。
   - **工具/代码/多步执行** → 确需文件/Python/Shell/MCP/CUA/联网发现（如全书架找论文）时才用 **`preset: 'ptc'`**。
   - **CSV / 批量逐行处理** → **每行必须使用独立隔离会话（或无状态 `DSHApp.llm.complete`）**，严禁把前序所有行累积进同一会话导致上下文雪崩与串台！
6. **一次性工具默认用临时 AI（Ephemeral AI）+ 显式「保存到 DSH 主会话」**：
   - 像「智能截图」里的单次追问/OCR/翻译，默认走直连 `DSHApp.llm.stream`（用完即走、零侧栏污染），同时提供显式按钮调用 `DSHApp.dsh.delegateSession` 将对话与图片一键转存为可见 DSH 主会话。
7. **内容入库保原文 + 原件存附件 + 元信息打标严控字数与 `maxTokens`（防丢原文 & 防费用爆炸）**：
   - 笔记/知识类应用入库文档、网页或长文时，**正文必须 100% 完整保留确定性转换后的 Markdown 原文**（如 DeepSeek OCR / HTML→MD / 代码块 / STT 转写），**严禁用 LLM 摘要改写或覆盖正文**；AI 摘要仅允许写入 metadata / YAML frontmatter。非 Markdown 原件（PDF/DOCX/PPTX/图片/音频/代码等）同步保留一份到 `attachments/` 并在笔记顶部与 frontmatter 关联（原生 `.md` 直接入库，不重复拷贝）。
   - 自动打标签、分类、提取标题或一句话摘要、意图路由等轻量辅助 LLM 调用，送入 `auxiliary` 模型的采样文本**必须严格截断**（推荐首尾采样总计 **`<= 3,000` 字**）并显式设置 **`maxTokens`（如 `300–450`）**；用户关闭自动标签或原文件已带元信息时必须直接跳过 LLM（**0 费用**）。
   - Agent 后台入库工具（如 `suiji_exit_and_ingest({ source })`）必须在确定性 `headless` 脚本内部完成原文转换与 `attachments/` 拷贝，**仅向 Agent 返回简短回执与首尾摘录**，**严禁把几万字全文灌入 Agent 对话上下文再复述写盘**。
   - 异步进度、静默自动保存、拖拽复位与窄栏弹层防裁切等 UI 细则详见 `04-uiux-and-interaction-patterns.md` §5。
8. **LLM 智能推荐（静态模板升级为真实缓存+可刷新推荐）**：
   - 需要为当前文档/书架/首页生成探索建议时，调用无状态 `DSHApp.llm.complete({ role: 'auxiliary', reasoningEffort: 'low', json: true, jsonSchema, maxTokens: 900 })` 生成 3–4 条紧扣真实内容的建议；按文档 ID 或书架签名缓存在命名空间 `localStorage`（TTL 24h–7d），配合 `UiRecommendationGrid`（窄侧栏 `variant="list"`、宽画布 `variant="card"`）的 `onRefresh` 传 `forceRefresh: true` + `previousTitles` 换一批，失败或离线时优雅回退本地兜底（完整范例见 `dsh-app-paper-reader/app/src/recommendations.ts`）。

```ts
// Tier 1: 无状态结构化直连（零会话、低推理开销、内置队列、严格采样上限与 maxTokens、JSON 3 次纠偏）
const sampledText = sourceText.length > 3000
  ? `${sourceText.slice(0, 2000)}\n...\n${sourceText.slice(-1000)}`
  : sourceText
const res = await DSHApp.llm.complete({
  role: 'auxiliary',
  reasoningEffort: 'low',
  system: '按 schema 输出结构化标签。',
  prompt: sampledText,
  maxTokens: 300,
  jsonSchema: {
    type: 'object',
    properties: { tags: { type: 'array', items: { type: 'string' } } },
    required: ['tags'],
  },
})
const { tags } = res.parsedJson as { tags: string[] }

// Tier 2: 极速文档 Q&A 隐藏会话（minimal + reasoningEffort: 'low' 避免 ptc+high 慢思考卡顿）
const { sessionId } = await DSHApp.agent.createSession({
  preset: 'minimal', // 常规问答首选 minimal/standard，仅需文件/代码/多步工具才用 'ptc'
  reasoningEffort: 'low',
  title: '文档精读',
  scopeKey: `doc:${docId}`,
  hidden: true,
})
```

---

## 3. 标准化 DeepSeek 官方工具 API（`DSHApp.ocr` & `DSHApp.search`）

### 3.1 文档与图像高精度识别：`DSHApp.ocr.recognize` & 本地极速 `DSHApp.ocr.recognizeLocal`
- **Apple Vision 本地极速识别（`DSHApp.ocr.recognizeLocal`）**：直连 macOS Helper 原生 `VNRecognizeTextRequest`（~100ms 离线出字，适合截图即时提词、离线兜底或两段式「先本地出字 → 再云端精校」体验）：
  ```ts
  const local = await DSHApp.ocr.recognizeLocal({
    filePath: 'data/captures/latest.png', // 或传 dataUrl / base64
    languages: ['zh-Hans', 'zh-Hant', 'en-US'],
    recognitionLevel: 'accurate', // 'accurate'（默认）| 'fast'
  })
  // 返回: { ok: true, engine: 'apple-vision', text, fullText, lines: [{ text, confidence, box }], durationMs }
  ```
- **DeepSeek 官方云端识别（`DSHApp.ocr.recognize`）**：**直接原生支持 PDF、DOC/DOCX、PPT/PPTX、PNG/JPEG/WebP/GIF/BMP/TIFF**（最大 50 MiB），**无需在本地拼装 pdf2image / tesseract / python 脚本**；也可传 `engine: 'apple' | 'auto'`（默认 `'deepseek'`，`'auto'` 对图片优先尝试 Apple Vision 失败/空文本时无缝降级 DeepSeek）：
  - Host 自动复用 DSH `llm-deepseek` 凭据调用 `/v1/tools/ocr`，已处理流式保活空白、分页归一化，并自动清理 `rich_layout_recognition` 返回的 `<｜ref｜>...<｜box｜>...` 定位标记（确保 `pages[i].text` 与 `fullText` 始终是干净可读的 Markdown，原始带标记文本按需保留于 `pages[i].rawText`）：
  ```ts
  const ocr = await DSHApp.ocr.recognize({
    filePath: 'data/captures/shot.png', // 或传 dataUrl / base64（可选 fileName / mimeType）
    purpose: 'rich_layout_recognition', // 'rich_layout_recognition'（默认，保留表格/公式/版式）| 'text_recognition'（纯文本极速）
    engine: 'deepseek', // 可选 'deepseek'（默认）| 'apple' | 'auto'
    timeoutMs: 120_000,
  })
  // 返回: { ok: true, id, purpose, pageCount, pages: [{ index, text, rawText?, finishReason }], fullText, usage? }
  ```

### 3.2 联网与以图搜图：`DSHApp.search.web`
- 优先调用 DeepSeek 官方 Search API；`mode: 'text'` 在凭据缺失或上游不可用时**自动无缝降级至 DSH 内置 `ctx.web.search`**：
  ```ts
  const found = await DSHApp.search.web({
    query: 'DeepSeek OCR layout benchmark',
    mode: 'text', // 'text' | 'text_to_image' | 'image_to_image'（以图搜图传 imageUrl）
    maxResults: 10,
  })
  // 返回: { ok: true, mode, query, results: [{ title?, url, snippet?, imageUrl?, publishedAt? }], provider }
  ```

---

## 4. 零 TCC 语音：手动录音 & 免手动连续 VAD 自动监听 (`DSHApp.stt.*`)

所有麦克风权限统一收敛到 `DSH App Center Helper.app`，用户 `.app` 永不申请 TCC 权限：

### 4.1 按住/点按录音（适合输入条与速记）
```ts
await DSHApp.stt.recordStart()
const { level, durationMs } = await DSHApp.stt.recordLevel()
const { text, wavBase64 } = await DSHApp.stt.recordStop({ transcribe: true })
// 取消：await DSHApp.stt.recordCancel()
```

### 4.2 免手动连续对话 VAD 自动监听（适合面试/演讲陪练/语音助手）
Helper 原生 `MicCaptureManager` 内置自适应噪声基线 VAD + **400ms pre-roll 缓冲**（不吞首字），通过 Bridge WS 实时推送 `stt:auto-listen` 事件；**播报 TTS 前调用 `pauseAutoListen()`、播报结束调用 `resumeAutoListen()` 即可零回声防自激**（戴耳机场景可开 `bargeIn: true` 支持随时插话打断）：

```ts
const off = DSHApp.stt.onAutoListenEvent((ev) => {
  if (ev.event === 'speech-start') setListeningState('speaking')
  if (ev.event === 'level') setMicLevel(ev.level ?? 0)
  if (ev.event === 'utterance' && ev.text) {
    void handleUserSpeech(ev.text) // 已自动转写完成的单句
  }
  if (ev.event === 'error') window.DSHUI?.toast(ev.error || '语音监听异常', 'error')
})

await DSHApp.stt.startAutoListen({
  silenceMs: 900,
  minSpeechMs: 250,
  preRollMs: 400,
  maxUtteranceMs: 30_000,
  bargeIn: false, // 戴耳机且需随时打断 TTS 时设为 true
  transcribe: true,
})

// 播报 AI 语音回复时防回声自激：
await DSHApp.stt.pauseAutoListen()
try {
  await DSHApp.tts.speak(replyText)
} finally {
  await DSHApp.stt.resumeAutoListen()
}

// 结束对话时务必清理：
off()
await DSHApp.stt.stopAutoListen()
```

---

## 5. Skill 渐进式能力暴露 (`provides.actions` → `dsh-app-<appId>` + `app_center_call`)

为避免已安装 APP 增多导致全局 DSH 工具列表膨胀与 token 浪费，APP 中心采用 **Skill 渐进式发现 + 单一通用执行工具** 架构：

- **动态 Skill（`ctx.skills.registerProvider` / `dsh-app-center-apps`）**：凡某已安装 APP 至少有 1 个动作开启 `allowDsh` 或 `allowOtherApps`，Host 自动生成一个动态 Skill **`dsh-app-<appId>`**（摘要极轻量，模型仅在需要时按需读取该 Skill 内的完整动作列表与 JSON Schema）。
- **单一通用工具 `app_center_call`**：无论装了多少 APP，DSH 全局仅注册 **1 个**通用工具 `app_center_call({ appId, action, input })`，执行时严格校验目标 `allowDsh`（主对话）或 `allowOtherApps` + 2 级白名单（跨 APP 运行时会话），并发安全自动映射 `readOnly`。
- **执行模式与最佳实践**：
  - **`mode: "headless"`（写盘/查询首选）**：隔离 Node 子进程（`handlers/*.mjs`，stdin 读 `{ appId, appDir, action, input, bridgeUrl, appToken }` JSON，stdout 写 `{ ok, result, error }` JSON，严禁 `import()` 进 Host 进程）。**凡涉及磁盘/数据写入的动作务必优先用 `headless`**，避免侧栏 + 悬浮窗多开时 `ui-rpc` 路由错窗或劫持！
    - **重要认证约束**：Headless 脚本回连 Bridge HTTP API（如 `/v1/ocr`、`/v1/net/fetch`、`/v1/stt/transcribe`）时，请求头**必须同时携带** `Authorization: Bearer <appToken>` 与 `X-DSH-App-Id: <appId>`（取值 `payload.appId || process.env.DSH_APP_ID`），否则 Bridge `authenticateRequest` 会返回 HTTP `401`。
  - **`mode: "ui-rpc"`（界面跳转/聚焦/弹窗用）**：前端调 `DSHApp.capabilities.registerHandler(action, fn)`，配合 `wakeMode: "auto" | "sidebar" | "floating" | "app" | "none"` 离线自动唤醒。
  - **`exposeToSelfRuntime: true` + `runtimeToolName`**：**严格克制使用**！仅用于某 APP 自己内部隐藏 Agent 会话高频调用的极少数核心专属工具（例如「论文阅读」的 `paper_reader_search_papers`），切勿滥用。
- **前端跨 APP 互调**：`await DSHApp.capabilities.list()` 与 `await DSHApp.capabilities.invoke(appId, action, input)`（受策略控制，同应用自调用豁免）。

---

## 6. Agentic DSH 深度研究委派、多会话总控、CUA 与速改

- **Agentic 委派范式（严禁在对话输入区堆砌手工「委派给 DSH」表单弹窗/按钮！）**：
  - **推荐范式（Agentic Delegation）**：所有 APP 运行时会话（含 `preset: 'minimal'` / `'standard'` / `'ptc'`）默认自动注入作用域隔离的 **`delegate_to_dsh`** 工具。当用户提出代码复现、跑实验、检查本地仓库或重度研究需求（或点击推荐列表中的「代码复现」项 / 输入 `/复现`）时，**不要弹出繁琐的手工路径表单弹窗，也不要在 Composer 工具栏塞「委派 DSH」按钮**——在首轮 prompt 中指示 Agent 用 1 轮自然对话确认「复现/研究范围」与「目标本地工作目录（主动给出如 `~/Code/paper-repro` 建议）」，用户确认后由 Agent **直接调用 `delegate_to_dsh`** 拉起可见 DSH 主会话（`hidden: false`），并在对话流中展示跳转卡片（范例见 `dsh-app-paper-reader/app/src/qa-prompt.ts`）。
  - **程序化直调（仅用于「智能截图」转存等非对话触发场景）**：`await DSHApp.dsh.delegateSession({ title, prompt, cwd, createDir: true, contextSummary })` → 拉起**可见 DSH 主会话（`hidden: false`）**，用 `DSHUI.renderDelegationCard(session)` 渲染跳转卡（或调 `DSHApp.dsh.openSession(sessionId)`）。关闭策略时抛 `403 DSH_DELEGATION_DISABLED`。
  - **实时多会话监控与指令**：`DSHApp.dsh.listLiveSessions()`、`DSHApp.dsh.promptSession(sessionId, { text, mode: 'steer' | 'queue' })`、`DSHApp.dsh.subscribeLiveSessions(onUpdate)`。
- **CUA 策略**：若核心功能需桌面控制且用户已确认，在 `app.json` 写 `"capabilities": { "cua": true, ... }` 与 `"permissions": { "cuaPolicy": "allow_always" }`；调用 `await DSHApp.cua.run({ action, code })`。
- **多实例悬浮窗与精确定位（`DSHApp.floating.*`）**：传 `windowId` 即可并行打开多张互不覆盖的置顶悬浮窗（如多张桌面贴图，传 `windowId` 会自动跳过 `preCapture`），并支持按屏幕左上角逻辑坐标精确锚定 `x / y`、`minWidth / minHeight`、`opacity` 与 `entry / query`：
  ```ts
  await DSHApp.floating.open({
    windowId: `pin-${pinId}`,
    entry: `ui/floating.html?pinId=${encodeURIComponent(pinId)}`,
    x: region.x,
    y: region.y,
    width: region.width,
    height: region.height,
    minWidth: 80,
    minHeight: 60,
    alwaysOnTop: true,
    mode: 'panel',
  })
  // resize / close / hide / show / setPosition 默认自动绑定当前窗体的 window.dshFloating?.windowId，也可显式传 { windowId } 或 { closeAll: true }
  await DSHApp.floating.resize(w, h, { animate: false, x, y })
  await DSHApp.floating.setPosition(x, y, { windowId: `pin-${pinId}` })
  await DSHApp.floating.close({ windowId: 'main' })
  ```
- **速改唯一入口**：侧栏嵌入由顶栏右侧宿主速改按钮触发原位 `QuickEditOverlay`；独立 `.app` 由标题栏右上角速改按钮拉起 `--build-panel`；**严禁在应用页面内重复自画「速改」按钮**。
