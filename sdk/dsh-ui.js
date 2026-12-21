/**
 * DSH App Center Built-in Web Components Kit (/sdk/dsh-ui.js)
 * Zero external dependencies. Classic IIFE safe for WKWebView & browser.
 *
 * Components:
 *   - <dsh-file-picker>  Native file/folder picker + drag-and-drop + safe readAll()
 *   - <dsh-voice-input>  Race-safe hold-to-talk / click-to-toggle DSH STT input
 *   - <dsh-markdown>     XSS-safe zero-dependency Markdown renderer with code copy
 *   - <dsh-titlebar>     Draggable macOS header for hiddenInset / frameless windows
 *   - <dsh-empty-state>  Calm centered empty state
 *
 * Global helper:
 *   - window.DSHUI.toast(message, tone?)
 */
;(function initDSHUI(root) {
  if (root.DSHUI && root.DSHUI.__initialized) return

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  function basename(p) {
    const clean = String(p || '').replace(/\/+$/, '')
    const idx = clean.lastIndexOf('/')
    return idx >= 0 ? clean.slice(idx + 1) : clean
  }

  const SHARED_SHADOW_TOKENS = `
    :host {
      color-scheme: light dark;
      --_canvas: var(--ui-canvas, #F6F7F9);
      --_surface: var(--ui-surface, #FFFFFF);
      --_surface-muted: var(--ui-surface-muted, #F0F2F6);
      --_surface-hover: var(--ui-surface-hover, #E8ECF3);
      --_border: var(--ui-border, rgba(17, 18, 20, 0.08));
      --_border-strong: var(--ui-border-strong, rgba(17, 18, 20, 0.14));
      --_ink: var(--ui-ink, #111214);
      --_ink-2: var(--ui-ink-2, #525866);
      --_ink-3: var(--ui-ink-3, #808694);
      --_accent: var(--ui-accent, #4176E6);
      --_accent-hover: var(--ui-accent-hover, #3566D1);
      --_accent-soft: var(--ui-accent-soft, rgba(65, 118, 230, 0.10));
      --_accent-fg: var(--ui-accent-fg, #FFFFFF);
      --_ok: var(--ui-ok, #16A34A);
      --_danger: var(--ui-danger, #DC2626);
      --_danger-soft: var(--ui-danger-soft, rgba(220, 38, 38, 0.10));
      --_ease: cubic-bezier(0.22, 1, 0.36, 1);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif;
      font-size: 13.5px;
      line-height: 20px;
      color: var(--_ink);
    }
    @media (prefers-color-scheme: dark) {
      :host {
        --_canvas: var(--ui-canvas, #111214);
        --_surface: var(--ui-surface, #1E2024);
        --_surface-muted: var(--ui-surface-muted, #22252B);
        --_surface-hover: var(--ui-surface-hover, #2A2E36);
        --_border: var(--ui-border, rgba(255, 255, 255, 0.08));
        --_border-strong: var(--ui-border-strong, rgba(255, 255, 255, 0.14));
        --_ink: var(--ui-ink, #EBEDF0);
        --_ink-2: var(--ui-ink-2, #A0A6B2);
        --_ink-3: var(--ui-ink-3, #707784);
        --_accent: var(--ui-accent, #7AAAFF);
        --_accent-hover: var(--ui-accent-hover, #90B8FF);
        --_accent-soft: var(--ui-accent-soft, rgba(122, 170, 255, 0.14));
        --_accent-fg: var(--ui-accent-fg, #0D1117);
        --_ok: var(--ui-ok, #34D399);
        --_danger: var(--ui-danger, #F87171);
        --_danger-soft: var(--ui-danger-soft, rgba(248, 113, 113, 0.14));
      }
    }
    * { box-sizing: border-box; }
  `

  /* ---------------- 1. <dsh-file-picker> ---------------- */
  class DshFilePicker extends HTMLElement {
    constructor() {
      super()
      this._entries = [] // { path?: string, name: string, file?: File }
      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() {
      return ['accept', 'multiple', 'directories', 'label', 'hint', 'button-label']
    }

    get paths() {
      return this._entries.map((e) => e.path).filter(Boolean)
    }

    get files() {
      return this._entries.map((e) => ({ ...e }))
    }

    clear() {
      this._entries = []
      this._render()
      this._emitChange()
    }

    async readAll(encoding = 'utf8') {
      const results = []
      for (const entry of this._entries) {
        if (entry.path && root.DSHApp?.system?.readFile) {
          const res = await root.DSHApp.system.readFile({ path: entry.path, encoding })
          results.push({ path: entry.path, name: entry.name, content: res.content, size: res.size, encoding: res.encoding })
        } else if (entry.file) {
          if (encoding === 'base64') {
            const buf = await entry.file.arrayBuffer()
            const b64 = root.DSHApp?.bytesToBase64
              ? root.DSHApp.bytesToBase64(new Uint8Array(buf))
              : ''
            results.push({ path: '', name: entry.name, content: b64, size: entry.file.size, encoding: 'base64' })
          } else {
            const text = await entry.file.text()
            results.push({ path: '', name: entry.name, content: text, size: entry.file.size, encoding: 'utf8' })
          }
        }
      }
      return results
    }

    connectedCallback() {
      this._render()
    }

    attributeChangedCallback() {
      if (this.isConnected) this._render()
    }

    _emitChange() {
      this.dispatchEvent(new CustomEvent('dsh-change', {
        bubbles: true,
        composed: true,
        detail: { paths: this.paths, files: this.files },
      }))
    }

    async _openNativeOrFallback() {
      const multiple = this.hasAttribute('multiple')
      const directories = this.hasAttribute('directories')
      const acceptRaw = (this.getAttribute('accept') || '').trim()
      const allowedExtensions = acceptRaw
        ? acceptRaw.split(',').map((s) => s.trim().replace(/^\./, '')).filter((s) => s && !s.includes('/'))
        : undefined

      if (root.DSHApp?.isNativeShell && root.DSHApp?.system?.pickFile) {
        try {
          const res = await root.DSHApp.system.pickFile({
            multiple,
            directories,
            files: !directories,
            allowedExtensions,
          })
          if (!res || res.canceled || !Array.isArray(res.paths) || res.paths.length === 0) return
          const picked = res.paths.map((p) => ({ path: p, name: basename(p) }))
          this._entries = multiple ? this._mergeEntries(this._entries, picked) : picked
          this._render()
          this._emitChange()
          return
        } catch (err) {
          console.warn('[dsh-file-picker] native pickFile failed, falling back to input:', err)
        }
      }

      const input = this.shadowRoot.querySelector('input[type="file"]')
      if (input) {
        input.value = ''
        input.click()
      }
    }

    _mergeEntries(existing, incoming) {
      const map = new Map()
      for (const item of existing) map.set(item.path || item.name, item)
      for (const item of incoming) map.set(item.path || item.name, item)
      return Array.from(map.values())
    }

    _render() {
      const label = this.getAttribute('label') || (this.hasAttribute('directories') ? '拖拽文件夹到这里，或点击选择' : '拖拽文件到这里，或点击选择')
      const hint = this.getAttribute('hint') || (this.getAttribute('accept') ? `支持 ${this.getAttribute('accept')}` : '支持 macOS 原生文件选择与拖放')
      const btnLabel = this.getAttribute('button-label') || '选择文件'
      const multiple = this.hasAttribute('multiple')
      const accept = this.getAttribute('accept') || ''

      const chipsHtml = this._entries.length > 0
        ? `<div class="chips">${this._entries.map((e, idx) => `
            <span class="chip" title="${escapeHtml(e.path || e.name)}">
              <span class="chip-name">${escapeHtml(e.name)}</span>
              <button type="button" class="chip-rm" data-idx="${idx}" aria-label="移除">×</button>
            </span>`).join('')}</div>`
        : ''

      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: block; }
          .dropzone {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 20px 16px;
            border-radius: 12px;
            border: 1.5px dashed var(--_border-strong);
            background: var(--_surface);
            text-align: center;
            cursor: pointer;
            transition: border-color 140ms var(--_ease), background 140ms var(--_ease);
          }
          .dropzone:hover, .dropzone.dragover {
            border-color: var(--_accent);
            background: var(--_accent-soft);
          }
          .title { font-size: 13.5px; font-weight: 500; color: var(--_ink); }
          .hint { font-size: 12px; color: var(--_ink-3); }
          .pick-btn {
            margin-top: 4px;
            height: 28px;
            padding: 0 12px;
            border-radius: 8px;
            border: 0;
            background: var(--_surface-muted);
            color: var(--_ink);
            font: inherit;
            font-size: 12.5px;
            font-weight: 500;
            cursor: pointer;
          }
          .dropzone:hover .pick-btn { background: var(--_accent); color: var(--_accent-fg); }
          .chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 10px;
          }
          .chip {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            max-width: 100%;
            height: 26px;
            padding: 0 8px 0 10px;
            border-radius: 999px;
            background: var(--_surface-muted);
            font-size: 12px;
            color: var(--_ink);
          }
          .chip-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 220px; }
          .chip-rm {
            border: 0;
            background: transparent;
            color: var(--_ink-3);
            cursor: pointer;
            font-size: 14px;
            line-height: 1;
            padding: 0 2px;
          }
          .chip-rm:hover { color: var(--_danger); }
          input[type="file"] { display: none; }
        </style>
        <div class="dropzone" part="dropzone" tabindex="0" role="button">
          <div class="title">${escapeHtml(label)}</div>
          <div class="hint">${escapeHtml(hint)}</div>
          <button type="button" class="pick-btn">${escapeHtml(btnLabel)}</button>
          <input type="file" ${multiple ? 'multiple' : ''} ${accept ? `accept="${escapeHtml(accept)}"` : ''} />
        </div>
        ${chipsHtml}
      `

      const dz = this.shadowRoot.querySelector('.dropzone')
      const input = this.shadowRoot.querySelector('input[type="file"]')

      dz.addEventListener('click', () => { void this._openNativeOrFallback() })
      dz.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          void this._openNativeOrFallback()
        }
      })
      dz.addEventListener('dragover', (e) => {
        e.preventDefault()
        dz.classList.add('dragover')
      })
      dz.addEventListener('dragleave', () => dz.classList.remove('dragover'))
      dz.addEventListener('drop', (e) => {
        e.preventDefault()
        dz.classList.remove('dragover')
        const dropped = Array.from(e.dataTransfer?.files || []).map((f) => ({
          name: f.name,
          path: typeof f.path === 'string' ? f.path : undefined,
          file: f,
        }))
        if (dropped.length === 0) return
        this._entries = multiple ? this._mergeEntries(this._entries, dropped) : [dropped[0]]
        this._render()
        this._emitChange()
      })
      input.addEventListener('change', () => {
        const picked = Array.from(input.files || []).map((f) => ({ name: f.name, file: f }))
        if (picked.length === 0) return
        this._entries = multiple ? this._mergeEntries(this._entries, picked) : [picked[0]]
        this._render()
        this._emitChange()
      })
      this.shadowRoot.querySelectorAll('.chip-rm').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation()
          const idx = Number(btn.getAttribute('data-idx'))
          if (Number.isInteger(idx) && idx >= 0 && idx < this._entries.length) {
            this._entries.splice(idx, 1)
            this._render()
            this._emitChange()
          }
        })
      })
    }
  }

  /* ---------------- 2. <dsh-voice-input> ---------------- */
  class DshVoiceInput extends HTMLElement {
    constructor() {
      super()
      this._state = 'idle' // idle | recording | transcribing
      this._starting = false
      this._released = false
      this._handle = null
      this._sec = 0
      this._timer = null
      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() {
      return ['mode', 'language', 'label', 'compact']
    }

    connectedCallback() {
      this._render()
    }

    disconnectedCallback() {
      this._cancelRecording()
    }

    attributeChangedCallback() {
      if (this.isConnected) this._render()
    }

    _clearTimer() {
      if (this._timer) {
        clearInterval(this._timer)
        this._timer = null
      }
    }

    async _startRecording() {
      if (this._starting || this._state !== 'idle') return
      if (!root.DSHApp?.stt?.startRecording) {
        this._emitError('当前环境不支持语音输入')
        return
      }
      this._starting = true
      this._released = false
      this._state = 'recording'
      this._sec = 0
      this._render()

      const startedAt = Date.now()
      this._timer = setInterval(() => {
        this._sec = Math.floor((Date.now() - startedAt) / 1000)
        this._updateLabelOnly()
      }, 250)

      try {
        const lang = this.getAttribute('language') || undefined
        const handle = await root.DSHApp.stt.startRecording({ language: lang })
        this._starting = false
        if (this._released) {
          await handle.cancel().catch(() => {})
          this._resetIdle()
          return
        }
        this._handle = handle
      } catch (err) {
        this._starting = false
        this._resetIdle()
        this._emitError(err?.message || String(err))
      }
    }

    async _stopAndTranscribe() {
      if (this._state !== 'recording') return
      this._clearTimer()
      if (this._starting) {
        this._released = true
        this._resetIdle()
        return
      }
      const handle = this._handle
      this._handle = null
      if (!handle) {
        this._resetIdle()
        return
      }
      this._state = 'transcribing'
      this._render()
      try {
        const res = await handle.stop()
        const text = String(res?.text || res?.transcript || '').trim()
        this._resetIdle()
        if (text) {
          this.dispatchEvent(new CustomEvent('dsh-transcript', {
            bubbles: true,
            composed: true,
            detail: { text, raw: res },
          }))
        }
      } catch (err) {
        this._resetIdle()
        this._emitError(err?.message || String(err))
      }
    }

    _cancelRecording() {
      this._released = true
      this._clearTimer()
      if (this._handle) {
        const h = this._handle
        this._handle = null
        h.cancel().catch(() => {})
      }
      this._state = 'idle'
    }

    _resetIdle() {
      this._clearTimer()
      this._state = 'idle'
      this._sec = 0
      this._render()
    }

    _emitError(message) {
      this.dispatchEvent(new CustomEvent('dsh-error', {
        bubbles: true,
        composed: true,
        detail: { message },
      }))
    }

    _formatBtnText() {
      const mode = this.getAttribute('mode') || 'hold'
      const customLabel = this.getAttribute('label')
      if (this._state === 'recording') {
        return mode === 'hold' ? `松开发送 ${this._sec}s` : `点击停止 ${this._sec}s`
      }
      if (this._state === 'transcribing') return '转写中…'
      if (customLabel) return customLabel
      return mode === 'hold' ? '按住说话' : '语音输入'
    }

    _updateLabelOnly() {
      const span = this.shadowRoot?.querySelector('.lbl')
      if (span) span.textContent = this._formatBtnText()
    }

    _render() {
      const mode = this.getAttribute('mode') || 'hold'
      const compact = this.hasAttribute('compact')
      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: inline-block; }
          button {
            appearance: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            height: ${compact ? '28px' : '32px'};
            padding: 0 ${compact ? '10px' : '12px'};
            border-radius: 999px;
            border: 0;
            background: var(--_surface-muted);
            color: var(--_ink);
            font: inherit;
            font-size: 12.5px;
            font-weight: 500;
            font-variant-numeric: tabular-nums;
            cursor: pointer;
            user-select: none;
            -webkit-user-select: none;
            transition: background 120ms var(--_ease), color 120ms var(--_ease);
          }
          button:hover { background: var(--_surface-hover); }
          button[data-state="recording"] {
            background: var(--_danger-soft);
            color: var(--_danger);
          }
          button[data-state="transcribing"] {
            opacity: 0.72;
            cursor: wait;
          }
          .dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: currentColor;
          }
        </style>
        <button type="button" data-state="${this._state}">
          ${this._state === 'recording'
            ? '<span class="dot"></span>'
            : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>'}
          <span class="lbl">${escapeHtml(this._formatBtnText())}</span>
        </button>
      `

      const btn = this.shadowRoot.querySelector('button')
      if (mode === 'toggle') {
        btn.addEventListener('click', () => {
          if (this._state === 'idle') void this._startRecording()
          else if (this._state === 'recording') void this._stopAndTranscribe()
        })
      } else {
        btn.addEventListener('pointerdown', (e) => {
          e.preventDefault()
          btn.setPointerCapture?.(e.pointerId)
          void this._startRecording()
        })
        const finish = () => {
          if (this._state === 'recording' || this._starting) void this._stopAndTranscribe()
        }
        btn.addEventListener('pointerup', finish)
        btn.addEventListener('pointercancel', () => { this._cancelRecording(); this._render() })
      }
    }
  }

  /* ---------------- 3. <dsh-markdown> ---------------- */
  function renderSafeMarkdown(md) {
    const src = String(md || '').replace(/\r\n/g, '\n')
    const blocks = []
    const codeFenceRe = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g
    let lastIdx = 0
    let match
    while ((match = codeFenceRe.exec(src)) !== null) {
      if (match.index > lastIdx) blocks.push({ type: 'text', raw: src.slice(lastIdx, match.index) })
      blocks.push({ type: 'code', lang: match[1] || '', code: match[2] })
      lastIdx = codeFenceRe.lastIndex
    }
    if (lastIdx < src.length) blocks.push({ type: 'text', raw: src.slice(lastIdx) })

    function inlineFmt(text) {
      let s = escapeHtml(text)
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>')
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>')
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      return s
    }

    let codeIdx = 0
    return blocks.map((blk) => {
      if (blk.type === 'code') {
        const id = codeIdx++
        return `<div class="code-wrap"><div class="code-head"><span>${escapeHtml(blk.lang || 'code')}</span><button type="button" class="copy-btn" data-code-idx="${id}">复制</button></div><pre data-code-idx="${id}"><code>${escapeHtml(blk.code)}</code></pre></div>`
      }
      const lines = blk.raw.split('\n')
      let out = ''
      let inList = false
      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed) {
          if (inList) { out += '</ul>'; inList = false }
          continue
        }
        const hMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed)
        if (hMatch) {
          if (inList) { out += '</ul>'; inList = false }
          const lvl = hMatch[1].length
          out += `<h${lvl + 1}>${inlineFmt(hMatch[2])}</h${lvl + 1}>`
          continue
        }
        if (/^[-*•]\s+/.test(trimmed)) {
          if (!inList) { out += '<ul>'; inList = true }
          out += `<li>${inlineFmt(trimmed.replace(/^[-*•]\s+/, ''))}</li>`
          continue
        }
        if (trimmed.startsWith('> ')) {
          if (inList) { out += '</ul>'; inList = false }
          out += `<blockquote>${inlineFmt(trimmed.slice(2))}</blockquote>`
          continue
        }
        if (inList) { out += '</ul>'; inList = false }
        out += `<p>${inlineFmt(trimmed)}</p>`
      }
      if (inList) out += '</ul>'
      return out
    }).join('')
  }

  class DshMarkdown extends HTMLElement {
    constructor() {
      super()
      this._content = ''
      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() { return ['content'] }

    get content() { return this._content }
    set content(v) {
      this._content = String(v ?? '')
      this._render()
    }

    connectedCallback() {
      if (!this._content && this.hasAttribute('content')) {
        this._content = this.getAttribute('content') || ''
      } else if (!this._content && this.textContent?.trim()) {
        this._content = this.textContent
      }
      this._render()
    }

    attributeChangedCallback(name, _oldVal, newVal) {
      if (name === 'content') {
        this._content = newVal || ''
        if (this.isConnected) this._render()
      }
    }

    _render() {
      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: block; word-break: break-word; }
          h2, h3, h4 { margin: 12px 0 6px; font-weight: 600; line-height: 1.35; }
          h2 { font-size: 16px; }
          h3 { font-size: 14.5px; }
          h4 { font-size: 13.5px; }
          p { margin: 0 0 8px; }
          p:last-child { margin-bottom: 0; }
          ul { margin: 4px 0 8px; padding-left: 18px; }
          li { margin: 2px 0; }
          code {
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 12px;
            padding: 1px 5px;
            border-radius: 5px;
            background: var(--_surface-muted);
          }
          blockquote {
            margin: 8px 0;
            padding: 6px 12px;
            border-radius: 8px;
            background: var(--_surface-muted);
            color: var(--_ink-2);
          }
          a { color: var(--_accent); text-decoration: none; }
          a:hover { text-decoration: underline; }
          .code-wrap {
            margin: 8px 0;
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid var(--_border);
            background: var(--_canvas);
          }
          .code-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 5px 10px;
            font-size: 11.5px;
            color: var(--_ink-3);
            border-bottom: 1px solid var(--_border);
          }
          .copy-btn {
            border: 0;
            background: transparent;
            color: var(--_ink-2);
            font: inherit;
            cursor: pointer;
            padding: 2px 6px;
            border-radius: 5px;
          }
          .copy-btn:hover { background: var(--_surface-muted); color: var(--_ink); }
          pre {
            margin: 0;
            padding: 10px 12px;
            overflow: auto;
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 12px;
            line-height: 18px;
          }
          pre code { padding: 0; background: transparent; }
        </style>
        <div class="md">${renderSafeMarkdown(this._content)}</div>
      `
      this.shadowRoot.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = btn.getAttribute('data-code-idx')
          const pre = this.shadowRoot.querySelector(`pre[data-code-idx="${idx}"]`)
          const text = pre?.textContent || ''
          if (!text) return
          const done = () => {
            btn.textContent = '已复制'
            setTimeout(() => { btn.textContent = '复制' }, 1400)
          }
          if (root.DSHApp?.system?.copyText) {
            root.DSHApp.system.copyText(text).then(done).catch(() => {})
          } else if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(() => {})
          }
        })
      })
    }
  }

  /* ---------------- 4. <dsh-titlebar> ---------------- */
  class DshTitlebar extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() { return ['title', 'subtitle', 'frameless'] }

    connectedCallback() { this._render() }
    attributeChangedCallback() { if (this.isConnected) this._render() }

    _render() {
      const title = this.getAttribute('title') || ''
      const subtitle = this.getAttribute('subtitle') || ''
      const isFrameless = this.hasAttribute('frameless') || root.dshNative?.meta?.titleBarStyle === 'frameless'
      const isHiddenInset = root.dshNative?.meta?.titleBarStyle === 'hiddenInset'

      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: block; }
          header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            height: 44px;
            padding: 0 14px 0 ${isHiddenInset ? '78px' : '16px'};
            border-bottom: 1px solid var(--_border);
            user-select: none;
            -webkit-user-select: none;
          }
          .left { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
          .title { font-size: 13.5px; font-weight: 600; color: var(--_ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .sub { font-size: 12px; color: var(--_ink-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .right { display: flex; align-items: center; gap: 6px; }
          .win-btn {
            width: 24px;
            height: 24px;
            border: 0;
            border-radius: 6px;
            background: transparent;
            color: var(--_ink-2);
            cursor: pointer;
            font-size: 14px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .win-btn:hover { background: var(--_surface-muted); color: var(--_ink); }
        </style>
        <header data-dsh-drag>
          <div class="left">
            ${title ? `<span class="title">${escapeHtml(title)}</span>` : ''}
            ${subtitle ? `<span class="sub">${escapeHtml(subtitle)}</span>` : ''}
          </div>
          <div class="right" data-dsh-no-drag>
            <slot name="actions"></slot>
            ${isFrameless ? '<button type="button" class="win-btn btn-min" title="最小化">−</button><button type="button" class="win-btn btn-close" title="关闭">×</button>' : ''}
          </div>
        </header>
      `

      const header = this.shadowRoot.querySelector('header')
      header.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || e.detail >= 2) return
        if (e.target.closest('button, a, input, [data-dsh-no-drag]')) return
        root.DSHApp?.window?.startDrag?.().catch(() => {})
      })
      this.shadowRoot.querySelector('.btn-min')?.addEventListener('click', () => {
        root.DSHApp?.window?.minimize?.().catch(() => {})
      })
      this.shadowRoot.querySelector('.btn-close')?.addEventListener('click', () => {
        root.DSHApp?.window?.close?.().catch(() => {})
      })
    }
  }

  /* ---------------- 5. <dsh-empty-state> ---------------- */
  class DshEmptyState extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
    }
    static get observedAttributes() { return ['title', 'description'] }
    connectedCallback() { this._render() }
    attributeChangedCallback() { if (this.isConnected) this._render() }
    _render() {
      const title = this.getAttribute('title') || '暂无内容'
      const desc = this.getAttribute('description') || ''
      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: block; }
          .wrap {
            padding: 32px 20px;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
          }
          .t { font-size: 14px; font-weight: 600; color: var(--_ink); }
          .d { font-size: 12.5px; color: var(--_ink-2); max-width: 360px; }
          .act { margin-top: 8px; }
        </style>
        <div class="wrap">
          <div class="t">${escapeHtml(title)}</div>
          ${desc ? `<div class="d">${escapeHtml(desc)}</div>` : ''}
          <div class="act"><slot></slot></div>
        </div>
      `
    }
  }

  /* ---------------- Global Toast Helper ---------------- */
  let toastContainer = null
  function toast(message, tone = 'info', durationMs = 2600) {
    if (typeof document === 'undefined') return
    if (!toastContainer || !toastContainer.isConnected) {
      toastContainer = document.createElement('div')
      toastContainer.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483640;display:flex;flex-direction:column;gap:8px;pointer-events:none;'
      document.body.appendChild(toastContainer)
    }
    const el = document.createElement('div')
    const bg = tone === 'error' ? '#DC2626' : tone === 'success' ? '#16A34A' : '#1E2024'
    el.style.cssText = `padding:8px 14px;border-radius:999px;background:${bg};color:#fff;font:500 12.5px/18px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.22);opacity:0;transform:translateY(6px);transition:opacity 160ms ease,transform 160ms ease;pointer-events:auto;`
    el.textContent = String(message || '')
    toastContainer.appendChild(el)
    requestAnimationFrame(() => {
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
    setTimeout(() => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(6px)'
      setTimeout(() => el.remove(), 180)
    }, Math.max(900, durationMs))
  }

  if (typeof customElements !== 'undefined') {
    if (!customElements.get('dsh-file-picker')) customElements.define('dsh-file-picker', DshFilePicker)
    if (!customElements.get('dsh-voice-input')) customElements.define('dsh-voice-input', DshVoiceInput)
    if (!customElements.get('dsh-markdown')) customElements.define('dsh-markdown', DshMarkdown)
    if (!customElements.get('dsh-titlebar')) customElements.define('dsh-titlebar', DshTitlebar)
    if (!customElements.get('dsh-empty-state')) customElements.define('dsh-empty-state', DshEmptyState)
  }

  root.DSHUI = {
    __initialized: true,
    toast,
  }
})(typeof globalThis !== 'undefined' ? globalThis : window)
