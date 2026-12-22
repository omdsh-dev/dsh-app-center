# 文件选择、安全读写与内置 Web Components (`02-files-and-components.md`)

所有独立 APP 均可直接加载原生外壳托管的 `/sdk/dsh-ui.css` 与 `/sdk/dsh-ui.js`，开箱即用，明暗双态自动适配。

```html
<link rel="stylesheet" href="/sdk/dsh-ui.css" />
<script src="/sdk/dsh-app-sdk.js"></script>
<script src="/sdk/dsh-ui.js"></script>
```

## 1. 文件选择、拖放与安全读写

### 方式 A：直接使用 `<dsh-file-picker>` 组件（推荐）

自动同时支持 **macOS 原生 `NSOpenPanel` 文件/目录选择** 与 **拖放上传**，并内置 `readAll()` 安全读取：

```html
<dsh-file-picker
  id="picker"
  accept=".md,.txt,.json,.csv"
  multiple
  label="拖入文件，或点击选择本地文档"
  hint="支持 Markdown、纯文本与表格"
  button-label="选择文件"
></dsh-file-picker>

<script>
  const picker = document.getElementById('picker')
  picker.addEventListener('dsh-change', async (ev) => {
    const { paths } = ev.detail
    const files = await picker.readAll('utf8') // 图片/音频等二进制用 'base64'
    console.log('已选路径:', paths, '文件内容:', files)
  })
</script>
```

选文件夹：加 `directories` 属性即可：
```html
<dsh-file-picker id="dir-picker" directories label="选择要整理的文件夹" button-label="选择目录"></dsh-file-picker>
```

### 方式 B：直接调用原生文件 API (`DSHApp.system.*`)

> **安全边界**：`readFile` / `writeFile` 自动放行 `<appDir>` 内任意相对路径，以及**本次会话经 `pickFile` / `saveFile` 由用户显式选中的文件或目录**。

```js
// 1. 打开原生文件选择框
const picked = await DSHApp.system.pickFile({
  title: '选择文档',
  buttonLabel: '导入',
  multiple: true,
  allowedExtensions: ['md', 'txt', 'pdf'],
})
if (!picked.canceled && picked.paths.length > 0) {
  const file = await DSHApp.system.readFile({ path: picked.paths[0], encoding: 'utf8' })
  console.log(file.name, file.size, file.content)
}

// 2. 打开原生保存对话框并写入
const saved = await DSHApp.system.saveFile({
  title: '导出结果',
  defaultName: 'summary.md',
  allowedExtensions: ['md'],
})
if (!saved.canceled && saved.path) {
  await DSHApp.system.writeFile({ path: saved.path, content: '# 汇总结果\n...', encoding: 'utf8' })
  DSHUI.toast('已导出文件', 'success')
  await DSHApp.system.revealInFinder(saved.path)
}

// 3. 在 appDir 内持久化本地数据文件（如 data/notes.json）
await DSHApp.system.writeFile({ path: 'data/notes.json', content: JSON.stringify(notes) })
const loaded = await DSHApp.system.readFile({ path: 'data/notes.json' })
```

## 2. 统一双模语音输入组件 (`<dsh-voice-input>`)

内置统一现代语音胶囊，默认 `mode="hybrid"` **同时支持「按住说话」（长按 ≥ 320ms 松手即转写）与「按下说话」（轻点锁定连续录音，点击完成 / `×` 或 `Esc` 取消）**；实时波形、计时、识别中与所有错误提示均**严格内聚显示在胶囊内部**，不会撑坏或溢出外部布局，无需在页面外再写错误提示条：

```html
<!-- 默认 hybrid 双模：按住说话 + 点按说话二合一，支持 compact 紧凑高度 -->
<dsh-voice-input id="mic" compact></dsh-voice-input>
<!-- 也可显式锁定单一模式：mode="hold"（仅按住说话）或 mode="toggle"（仅点击开关） -->

<script>
  const mic = document.getElementById('mic')
  mic.addEventListener('dsh-transcript', (e) => {
    inputEl.value = (inputEl.value ? inputEl.value + ' ' : '') + e.detail.text
  })
  // 错误已自动在语音胶囊内展示并自动恢复，仅需记录日志时才监听 dsh-error
</script>
```

## 3. 安全 Markdown 渲染 (`<dsh-markdown>`)

```html
<dsh-markdown id="reply-md"></dsh-markdown>
<script>
  document.getElementById('reply-md').content = '## 总结\n- 要点 1\n```js\nconsole.log(1)\n```'
</script>
```

## 4. 标题栏、空态与轻提示

```html
<dsh-titlebar title="我的工具" subtitle="快捷键 ⌥Space">
  <button slot="actions" class="dsh-btn dsh-btn-sm">导出</button>
</dsh-titlebar>

<dsh-empty-state title="还没有记录" description="拖入一个文件或按住下方按钮开始">
  <button class="dsh-btn dsh-btn-primary">立即开始</button>
</dsh-empty-state>

<script>
  DSHUI.toast('已复制到剪贴板', 'success') // tone: 'info' | 'success' | 'error'
</script>
```
