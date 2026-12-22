# AI 对话、语音、CUA 与圈选速改配方 (`03-ai-voice-and-quick-edit.md`)

## 1. 零感知 DSH 底座（无需手写连接状态）

`DSHApp` SDK 在每次调用 DSH 能力时会自动检测运行状态、静默后台拉起 DeepSeek Harness 并在端口变化后自动重试；若连续失败会由原生外壳弹出标准排障提示层。

- **严禁**在 UI 中放「连接中 / 已连接 DSH / 重新连接」按钮或状态点。
- **直接调用能力即可**，做好业务层的 loading 与错误提示即可。

## 2. 复用单一 Runtime Session + 获取完整回复

```js
const SESSION_KEY = 'app.activeSessionId'

async function getOrCreateSession() {
  let sid = localStorage.getItem(SESSION_KEY)
  if (sid) return sid
  const created = await DSHApp.agent.createSession({ preset: 'ptc', title: document.title })
  sid = created.sessionId
  localStorage.setItem(SESSION_KEY, sid)
  return sid
}

async function askAgent(text) {
  const sid = await getOrCreateSession()
  const res = await DSHApp.agent.askAndWait(sid, text)
  return res.replyText // 完整未截断正文！严禁读取 state.turnOutline.response
}
```

### 流式输出（实时打字机效果）

```js
let acc = ''
const unsub = DSHApp.agent.subscribe(sessionId, (ev) => {
  if (ev.type === 'delta' && ev.text) {
    acc += ev.text
    mdEl.content = acc
  } else if (ev.type === 'message' && ev.role === 'assistant' && ev.text) {
    mdEl.content = ev.text
  }
})
await DSHApp.agent.prompt(sessionId, { text })
```

## 3. 语音朗读（TTS）与长音频转写（STT）

```js
// 一键朗读（默认走远程 deepseek-tts）
await DSHApp.tts.speak('今日共有 3 项待办事项。')

// 长音频文件（>120s / >4MB）分片转写：解码 -> 16kHz 单声道 -> <=70s 切片 -> transcribeWav 拼接
```

## 4. 桌面操作（CUA）策略约定

- 若本应用核心功能需要 CUA（且用户在创建阶段已确认方案）：
  ```json
  "capabilities": { "agent": true, "cua": true, "workspace": true },
  "permissions": { "cuaPolicy": "allow_always" }
  ```
- 调用方式：`await DSHApp.cua.run({ action: '...', code: '...' })`。
- 若策略为 `ask`，Host 会自动在屏幕右上角弹出原生悬浮审批卡，无需应用自己写审批 UI。

## 5. 标题栏纯图标圈选速改与独立 Swift 构建浮窗

- **标准有框主窗（`default` / `hiddenInset`）默认自动启用**：原生外壳已在标题栏右上角挂载纯图标按钮（`wand.and.stars`）并自动加载 `/sdk/dsh-quick-edit.js`（支持框选/箭头/画笔批注 + 原生窗口防误拖锁定 + 语音/文字提交）。
- **严禁在标准有框主窗页面内再手动放置 `<dsh-quick-edit mode="inline">` 或自己写「界面速改/圈选修改」按钮**，否则会出现重复入口！
- 提交修改后，Host 自动拉起独立 Swift 浮窗进程（`dsh-app-shell --build-panel`），实时复用 APP 中心构建视图（显示最新正文、步骤、模型切换与追问），即使主 APP 执行 `--reload-ui` 或 `--relaunch` 重启也完全存活不丢失。
- 无边框主窗（`frameless`）、悬浮窗（`floating`）与纯托盘小组件默认**不注入**速改入口；仅当无边框工具窗确实想显式提供速改图标时，才按需放入 `<dsh-quick-edit mode="inline"></dsh-quick-edit>`（会渲染为单个克制纯图标按钮）。
- 主窗口与悬浮窗互通状态优先用浏览器原生 `new BroadcastChannel('my-app-sync')`。
