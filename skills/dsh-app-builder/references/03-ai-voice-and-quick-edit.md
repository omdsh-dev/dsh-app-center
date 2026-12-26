# 两层 AI 分流、隐藏标签会话、零 TCC Helper 语音、CUA 与速改 (`03-ai-voice-and-quick-edit.md`)

## 1. 零感知 DSH 底座（无需手写连接状态）

`DSHApp` SDK 在每次调用 DSH 能力时会自动检测运行状态、静默拉起 DeepSeek Harness 并在端口变化后自动重试；若连续失败由宿主弹出标准排障提示层。

- **严禁**在 UI 中放「连接中 / 已连接 DSH / 重新连接」按钮或状态点。
- **直接调用能力即可**，做好业务层的 loading 与错误提示。

## 2. 严格两层 AI 分流（核心架构铁律）

| 任务类别 | 必须使用的接口 | 会话与历史 | 适用场景 |
|---|---|---|---|
| **Tier 1：无状态工具型 AI 任务** | **`DSHApp.llm.complete` / `DSHApp.llm.stream`** | **零 DSH 会话创建**（直调 `ctx.llm.stream`，严禁降级 `createSession`） | 翻译、自动摘要、自动打标签、意图分类、文本/网页转写、信息抽取、单次 JSON/Word/PPT 生成 |
| **Tier 2：多轮交互对话 / 工具型 Agent** | **`DSHApp.agent.*`（`hidden: true` 隐藏标签会话）** | 持久化在 DSH 后端、自动在 DSH 主侧栏隐藏，由 APP 内 `AgentOutputView` 历史抽屉管理 | 笔记/论文多轮追问、跨重载保留历史、需要文件/Python/Shell/Web/MCP/CUA 工具（如解析未知二进制文件或查看截图） |

### Tier 1：纯直连无会话 LLM (`DSHApp.llm.*` — 内置全局并发队列与 JSON 3 次自动纠偏重试)

全局双角色模型与 API 并发上限由用户在 APP 中心设置中心统一配置：
- `role: 'primary'`（**主模型**，默认 **DeepSeek Flash · `reasoningEffort: 'high'`**）：深度分析、报告/PPT 生成、复杂推导。
- `role: 'auxiliary'`（**辅助模型**，默认 **DeepSeek Flash · `reasoningEffort: 'low'`**）：逐页/划词翻译、自动摘要、自动标签、意图分类、快速抽取。
- **全局并发队列（无需自建信号量）**：所有 APP 发起的 `DSHApp.llm.complete` 与 `DSHApp.llm.stream` 自动走 Bridge 的全局 abort-safe FIFO `AsyncConcurrencyQueue`（默认上限 `20`，用户可在设置中心 1–100 调节），应用侧放心并发提交即可。
- **结构化 JSON 自动回退与 3 次重试（无需手写重试循环）**：直接传入 `json: true`（或 `responseFormat` / `jsonSchema`，可选 `jsonMaxRetries` 默认 `3`），Bridge 会：① 优先使用原生 API `responseFormat`（`jsonMode: 'native'`）；② 若模型/服务商不支持则**静默回退**至严格 prompt 约束（`jsonMode: 'prompt-fallback'`）；③ 若返回非法 JSON 则自动携带具体 `JSON.parse` 报错多轮纠偏重试最多 3 次；成功直接读取 `res.parsedJson`（`res.text` 亦为规范化 JSON 字符串），全部失败才返回 `502 LLM_INVALID_JSON`。

```ts
// 1. 一次性结构化 JSON 补全（直接读 res.parsedJson，无需手写 JSON 重试或并发信号量）
const res = await DSHApp.llm.complete({
  role: 'auxiliary',
  system: '你是专业学术翻译，按 schema 输出每段译文。',
  prompt: 'Translate the following blocks to Simplified Chinese...',
  json: true, // 或传 jsonSchema: { type: 'object', properties: { ... }, required: [...] }
})
const data = res.parsedJson // 已解析校验通过的对象/数组（res.jsonMode: 'native' | 'prompt-fallback', res.jsonRetries）
// 失败时直接提示可重试错误，绝不降级调用 DSHApp.agent.createSession！

// 2. 流式 SSE 补全（同样受全局并发队列保护）
const streamed = await DSHApp.llm.stream(
  {
    role: 'primary',
    system: '基于提供的上下文回答问题。',
    messages: [{ role: 'user', content: question }],
  },
  (chunk) => {
    if (chunk.type === 'text-delta' && chunk.text) {
      acc += chunk.text
      mdEl.content = acc
    }
  },
)

// 3. 查询当前生效的全局主/辅模型、目录与实时队列状态（models.llmQueue）
const models = await DSHApp.llm.getModels()
```

### Tier 2：隐藏标签 DSH 会话与统一历史管理 (`DSHApp.agent.*`)

`DSHApp.agent.createSession` 默认设置 `hidden: true`（自动打标 `metadata: { dshAppCenter: true, appId, scopeKey, hidden }` 并从 DSH 主对话侧栏隐藏），未传 `model` 时自动沿用全局生效的 `primary`（或所传 `role`）模型：

```ts
// 1. 按 scopeKey 列出该笔记/论文的历史会话（支持跨重载、跨侧栏/独立窗无缝延续）
const { sessions } = await DSHApp.agent.listSessions(`paper:${paperId}`)

// 2. 加载指定会话的完整标准化消息（含 title / scopeKey / tools / visuals）
const history = await DSHApp.agent.getSessionMessages(sessionId)

// 3. 新建隐藏标签会话并提问（完整回复用 askAndWait 或 subscribe 流式监听）
const created = await DSHApp.agent.createSession({
  preset: 'ptc',
  title: '论文方法精读',
  scopeKey: `paper:${paperId}`,
  hidden: true,
})
const reply = await DSHApp.agent.askAndWait(created.sessionId as string, question)

// 4. 重命名或删除历史会话
await DSHApp.agent.updateSession(sessionId, { title: '新标题' })
await DSHApp.agent.deleteSession(sessionId)
```

> 推荐 React 应用直接把上述 5 个方法接入 `packages/dsh-app-ui` 的 `<AgentOutputView mode="chat" />`，开箱获得统一的「历史对话」抽屉、新建对话、上下文芯片栏、KaTeX 与官方 `@changfenhuang/dsh-genui/embed`（`GenuiBlock` + ```` ```dsh-ui ````）交互式图表渲染。

## 3. 零 TCC Helper 语音录入（STT）与语音朗读（TTS）

所有系统麦克风权限收敛到唯一常驻的 `DSH App Center Helper.app`，用户 `.app` 不再声明 `NSMicrophoneUsageDescription`，重新打包永不重复弹出系统权限提示：

```ts
// 优先使用 Helper 录音（16kHz 单声道 WAV，可在侧栏 iframe / 悬浮胶囊 / 独立窗统一工作）
await DSHApp.stt.recordStart()
const { level, durationMs } = await DSHApp.stt.recordLevel() // 实时驱动声波动画
const { text, wavBase64 } = await DSHApp.stt.recordStop({ transcribe: true })
// 取消录音：await DSHApp.stt.recordCancel()

// 一键远程朗读（默认 deepseek-tts）
await DSHApp.tts.speak('今日共有 3 项待办事项。')
```

> 使用 `packages/dsh-app-ui` 的 `VoiceButton` 或 `<dsh-voice-input>` 时已自动按「Helper 录音 → SDK 录音 → Web Audio 回退」顺序处理。

## 4. 桌面操作（CUA）策略约定

- 若应用核心功能需要 CUA（且用户已确认）：在 `app.json` 写入 `"capabilities": { "agent": true, "cua": true, "workspace": true }` 与 `"permissions": { "cuaPolicy": "allow_always" }`。
- 调用：`await DSHApp.cua.run({ action: '...', code: '...' })`；策略为 `ask` 时由 Host 自动弹窗审批。

## 5. 速改入口：侧栏原位速改 vs 独立 `.app` 标题栏速改

- **DSH 侧栏嵌入模式（`displayMode: "sidebar" | "both"`）**：融合式 34px 极简顶栏右侧自带纯图标 **原位速改（Quick-Edit）** 按钮，点击直接在 iframe 上方展开 `QuickEditOverlay`（框选/箭头/画笔 + 语音/文字 + 跳过自动校验），提交后在右侧滑出 `AgentOutputView` 实时追踪构建并在完成后自动刷新 iframe。
- **独立 `.app` 标准有框主窗（`default` / `hiddenInset`）**：原生外壳在标题栏右上角挂载纯图标速改按钮并拉起独立 Swift 构建浮窗（`dsh-app-shell --build-panel`）。
- **严禁在应用页面内手动重复放置「界面速改/圈选修改」按钮**。
- 主视图与 Helper 悬浮窗互通状态优先使用 Bridge API / 持久化文件或 `BroadcastChannel`。

## 6. Per-APP 对外能力暴露（`provides.actions` + `DSHApp.capabilities`）与 DSH 深度研究委派（`DSHApp.dsh`）

APP 可以在 `app.json` 中声明 `provides.actions`，由 APP 中心通过统一的 `appCenterCapabilities/*` 服务治理与对外暴露，并支持用户在应用详情页「互通与权限」中按能力独立开关「允许其他应用调用（默认开）」「允许 DSH 对话调用（默认关，开启后动态注册为 DSH `ctx.tools` 工具）」「允许其他插件调用（默认开）」，以及配置 2 级树状跨应用调用白名单。

### 6.1 在 `app.json` 中声明 `provides.actions`

```json
{
  "provides": {
    "actions": [
      {
        "name": "searchNotes",
        "title": "搜索笔记",
        "description": "后台检索本地 Markdown 笔记（无需打开 UI）",
        "mode": "headless",
        "handler": "handlers/search-notes.mjs",
        "readOnly": true,
        "allowOtherApps": true,
        "allowDsh": false,
        "allowPlugins": true,
        "timeoutMs": 10000,
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": { "type": "string", "description": "搜索关键词" },
            "limit": { "type": "integer", "minimum": 1, "maximum": 50, "default": 10 }
          },
          "additionalProperties": false
        },
        "outputSchema": {
          "type": "object",
          "properties": {
            "notes": { "type": "array", "items": { "type": "object" } },
            "total": { "type": "integer" }
          },
          "required": ["notes", "total"]
        }
      },
      {
        "name": "openNote",
        "title": "打开笔记",
        "description": "打开并定位到指定笔记（离线时自动唤醒界面）",
        "mode": "ui-rpc",
        "wakeMode": "auto",
        "readOnly": false,
        "allowOtherApps": true,
        "allowDsh": false,
        "allowPlugins": true,
        "timeoutMs": 15000,
        "inputSchema": {
          "type": "object",
          "properties": {
            "path": { "type": "string", "description": "相对路径" },
            "title": { "type": "string", "description": "标题或别名" },
            "highlight": { "type": "string", "description": "可选高亮关键词" }
          },
          "additionalProperties": false
        }
      }
    ]
  }
}
```

### 6.2 `headless` 隔离脚本协议（`handlers/*.mjs`）

Host 绝不将用户脚本 `import()` 进主进程，而是在隔离 Node 子进程中运行 `<appDir>/<handler>`（带 `realpath` 路径围栏、超时与输出上限）：
- **stdin**：单个 JSON 对象 `{ appId, appDir, action, input, bridgeUrl, appToken }`
- **stdout**：单个 JSON 对象 `{ ok: true, result }` 或 `{ ok: false, error }`

### 6.3 `ui-rpc` 前端注册与跨 APP 互调（`DSHApp.capabilities`）

```ts
// 1. 注册 ui-rpc 处理器（SDK 自动建立/复用 Bridge WS 连接响应 capability:invoke 帧）
const dispose = DSHApp.capabilities.registerHandler('openNote', async (input) => {
  await openNoteByPathOrTitle(input.path, input.title, input.highlight)
  return { opened: true, path: currentPath, title: currentTitle }
})

// 2. 发现与调用其他 APP 暴露的能力（Bridge GET /v1/capabilities & POST /v1/capabilities/:appId/:action）
// 仅返回本应用有权调用的能力；无权限时 invoke 抛出 403 CAPABILITY_FORBIDDEN（自调用始终放行）
const { capabilities } = await DSHApp.capabilities.list()
const res = await DSHApp.capabilities.invoke('knowledge-studio', 'searchNotes', { query: 'Typert', limit: 5 })
```

### 6.4 交给 DSH 做深度研究 / 复现（`DSHApp.dsh` + `DSHUI.renderDelegationCard`）

当任务涉及长程代码复现、多步实验或需要独立工作目录时，调用 `DSHApp.dsh.delegateSession` 拉起**可见 DSH 主会话**（不隐藏），并用 `DSHUI.renderDelegationCard` 渲染跳转卡片；同时本应用的运行时 Q&A Agent 自动获得作用域隔离的 `delegate_to_dsh` 工具：

```ts
// 1. 选择工作目录并开启可见 DSH 主会话
const pick = await DSHApp.system.pickFile({ directories: true, files: false, title: '选择研究目录' })
if (!pick.canceled && pick.paths[0]) {
  try {
    const { session } = await DSHApp.dsh.delegateSession({
      title: '复现实验：Attention Benchmark',
      prompt: '请基于上下文在该目录搭建最小可运行复现脚本并输出评测结果。',
      cwd: pick.paths[0],
      createDir: true,
      contextSummary: '来源论文摘要与关键超参数...',
    })
    // 2. 渲染标准跳转卡片（点击「前往 DSH 查看 →」自动调 DSHApp.dsh.openSession）
    const card = window.DSHUI.renderDelegationCard(session)
    containerEl.appendChild(card)
  } catch (err) {
    if (err?.code === 'DSH_DELEGATION_DISABLED') {
      window.DSHUI?.toast('请在 APP 中心详情页开启「交给 DSH 做深度研究」权限', 'error')
    }
  }
}

// 3. 刷新后恢复历史委派卡片，或直接编程式跳转
const { sessions } = await DSHApp.dsh.listDelegatedSessions()
// await DSHApp.dsh.openSession(sessions[0].sessionId)
```

> 完整参考实现见内置应用「随记」（`builtin-apps/knowledge-studio`：`provides.actions`）与「论文阅读」（`builtin-apps/paper-reader`：DSH 深度研究委派与跳转卡片）。
