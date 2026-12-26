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
      this._phase = 'idle' // idle | starting | recording | transcribing | error
      this._recordStyle = 'hold' // hold | locked
      this._releasedAction = 'none' // none | lock | finish | cancel
      this._pressStartedAt = 0
      this._recStartedAt = 0
      this._handle = null
      this._elapsedSec = 0
      this._level = 0
      this._timer = null
      this._errorTimer = null
      this._errorShort = ''
      this._errorDetail = ''
      this._onGlobalKey = (ev) => {
        if (ev.key === 'Escape' && this._phase === 'recording' && this._recordStyle === 'locked') {
          ev.preventDefault()
          this._cancelRecording()
        }
      }
      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() {
      return ['mode', 'language', 'label', 'compact', 'disabled']
    }

    _getMode() {
      const raw = (this.getAttribute('mode') || 'hybrid').trim().toLowerCase()
      if (raw === 'hold' || raw === 'toggle') return raw
      return 'hybrid'
    }

    connectedCallback() {
      this._render()
      root.addEventListener?.('keydown', this._onGlobalKey)
    }

    disconnectedCallback() {
      root.removeEventListener?.('keydown', this._onGlobalKey)
      this._cancelRecording(false)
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

    _clearErrorTimer() {
      if (this._errorTimer) {
        clearTimeout(this._errorTimer)
        this._errorTimer = null
      }
    }

    _showInlineError(short, detail) {
      this._clearTimer()
      this._clearErrorTimer()
      this._errorShort = short
      this._errorDetail = detail || short
      this._phase = 'error'
      this._level = 0
      this._elapsedSec = 0
      this._render()
      this.dispatchEvent(new CustomEvent('dsh-error', {
        bubbles: true,
        composed: true,
        detail: { message: this._errorDetail, short: this._errorShort },
      }))
      this._errorTimer = setTimeout(() => {
        if (this._phase === 'error') {
          this._errorShort = ''
          this._errorDetail = ''
          this._phase = 'idle'
          this._render()
        }
      }, 2800)
    }

    _classifyError(err) {
      const msg = String(err?.message || err || '')
      if (err?.code === 'RECORDING_TOO_SHORT' || msg === 'RECORDING_TOO_SHORT') {
        return { short: '说话时间过短', detail: '说话时间过短' }
      }
      if (/Permission|NotAllowed|denied/i.test(msg)) {
        return { short: '麦克风无权限', detail: msg }
      }
      if (/AUDIO_UNAVAILABLE|UNAVAILABLE/i.test(msg)) {
        return { short: '语音不可用', detail: msg }
      }
      return { short: '语音识别失败', detail: msg || '语音识别失败' }
    }

    async _beginRecording(initialStyle) {
      if (this.hasAttribute('disabled')) return
      if (this._phase !== 'idle' && this._phase !== 'error') return
      if (!root.DSHApp?.stt?.startRecording) {
        this._showInlineError('语音不可用', '当前环境不支持语音输入')
        return
      }
      this._clearErrorTimer()
      this._errorShort = ''
      this._errorDetail = ''
      this._level = 0
      this._elapsedSec = 0
      this._recordStyle = initialStyle
      this._releasedAction = 'none'
      this._pressStartedAt = Date.now()
      this._phase = 'starting'
      this._render()

      try {
        const lang = this.getAttribute('language') || undefined
        const handle = await root.DSHApp.stt.startRecording({
          language: lang,
          onLevel: (rms) => {
            this._level = rms
            this._updateLiveVisuals()
          },
        })

        const pending = this._releasedAction
        this._releasedAction = 'none'
        if (pending === 'cancel') {
          await handle.cancel().catch(() => {})
          this._resetIdle()
          return
        }

        this._handle = handle
        this._recStartedAt = Date.now()

        if (pending === 'finish') {
          await this._stopAndTranscribe()
          return
        }
        if (pending === 'lock') {
          this._recordStyle = 'locked'
        }

        this._phase = 'recording'
        this._render()
        this._clearTimer()
        this._timer = setInterval(() => {
          this._elapsedSec = (Date.now() - this._recStartedAt) / 1000
          this._updateLiveVisuals()
        }, 100)
      } catch (err) {
        this._releasedAction = 'none'
        const classified = this._classifyError(err)
        this._showInlineError(classified.short, classified.detail)
      }
    }

    async _stopAndTranscribe() {
      this._clearTimer()
      const handle = this._handle
      this._handle = null
      if (!handle) {
        this._resetIdle()
        return
      }
      this._phase = 'transcribing'
      this._level = 0
      this._render()
      try {
        const res = await handle.stop()
        const text = String(res?.text || res?.transcript || res?.value?.text || '').trim()
        if (!text) {
          this._showInlineError('未识别到语音', '未识别到有效语音内容')
          return
        }
        this._resetIdle()
        this.dispatchEvent(new CustomEvent('dsh-transcript', {
          bubbles: true,
          composed: true,
          detail: { text, raw: res },
        }))
      } catch (err) {
        const classified = this._classifyError(err)
        this._showInlineError(classified.short, classified.detail)
      }
    }

    _cancelRecording(rerender = true) {
      this._clearTimer()
      this._clearErrorTimer()
      if (this._phase === 'starting') {
        this._releasedAction = 'cancel'
      }
      if (this._handle) {
        const h = this._handle
        this._handle = null
        h.cancel().catch(() => {})
      }
      this._errorShort = ''
      this._errorDetail = ''
      this._phase = 'idle'
      this._level = 0
      this._elapsedSec = 0
      if (rerender && this.isConnected) this._render()
    }

    _resetIdle() {
      this._clearTimer()
      this._phase = 'idle'
      this._elapsedSec = 0
      this._level = 0
      this._render()
    }

    _updateLiveVisuals() {
      const timerEl = this.shadowRoot?.querySelector('.v-timer')
      if (timerEl) timerEl.textContent = `${this._elapsedSec.toFixed(1)}s`
      const bars = this.shadowRoot?.querySelectorAll('.v-bar')
      if (bars && bars.length === 5) {
        const mults = [0.55, 0.95, 0.72, 1, 0.6]
        bars.forEach((bar, idx) => {
          const px = Math.round(4 + Math.min(1, this._level * mults[idx] + 0.14) * 10)
          bar.style.height = `${px}px`
        })
      }
    }

    _idleLabel() {
      const custom = this.getAttribute('label')
      if (custom) return custom
      const mode = this._getMode()
      if (mode === 'hold') return '按住说话'
      if (mode === 'toggle') return '点击说话'
      return '按住/点按说话'
    }

    _render() {
      const mode = this._getMode()
      const compact = this.hasAttribute('compact')
      const disabled = this.hasAttribute('disabled')
      const isLocked = this._phase === 'recording' && this._recordStyle === 'locked'
      const visualState = this._phase === 'recording'
        ? (isLocked ? 'recording-locked' : 'recording')
        : this._phase
      const tooltip = this._phase === 'error'
        ? this._errorDetail
        : isLocked
          ? '点击完成录音，Esc 取消'
          : this._phase === 'recording'
            ? '松开完成录音'
            : mode === 'hybrid'
              ? '按住说话松开完成，或轻点开启连续录音'
              : this._idleLabel()

      const micSvg = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="1.75" width="5" height="8" rx="2.5"/><path d="M3.25 7.5a4.75 4.75 0 0 0 9.5 0M8 12.25v2.25M5.75 14.5h4.5"/></svg>'
      const spinSvg = '<svg class="spin" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 2.2a5.8 5.8 0 1 1-4.9 2.7"/></svg>'
      const warnSvg = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5M8 11h.01"/></svg>'
      const stopSvg = '<svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="3" width="10" height="10" rx="2"/></svg>'
      const closeSvg = '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>'

      let bodyHtml = `${micSvg}<span class="v-text">${escapeHtml(this._idleLabel())}</span>`
      if (this._phase === 'starting' || this._phase === 'transcribing') {
        bodyHtml = `${spinSvg}<span class="v-text">${this._phase === 'starting' ? '准备中…' : '识别中…'}</span>`
      } else if (this._phase === 'recording') {
        const mults = [0.55, 0.95, 0.72, 1, 0.6]
        const barsHtml = mults.map((m) => {
          const px = Math.round(4 + Math.min(1, this._level * m + 0.14) * 10)
          return `<span class="v-bar" style="height:${px}px"></span>`
        }).join('')
        bodyHtml = `
          ${isLocked ? `<span class="v-stop-dot">${stopSvg}</span>` : '<span class="v-rec-dot"></span>'}
          <span class="v-bars" aria-hidden="true">${barsHtml}</span>
          <span class="v-timer">${this._elapsedSec.toFixed(1)}s</span>
          <span class="v-hint">${isLocked ? '点击完成' : '松开完成'}</span>
        `
      } else if (this._phase === 'error') {
        bodyHtml = `${warnSvg}<span class="v-text" role="alert">${escapeHtml(this._errorShort)}</span>`
      }

      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: inline-flex; vertical-align: middle; }
          .capsule {
            display: inline-flex;
            align-items: center;
            height: ${compact ? '28px' : '32px'};
            max-width: 248px;
            border-radius: 999px;
            background: var(--_surface-muted);
            color: var(--_ink-2);
            overflow: hidden;
            user-select: none;
            -webkit-user-select: none;
            touch-action: none;
            transition: background 140ms var(--_ease), color 140ms var(--_ease), box-shadow 140ms var(--_ease);
          }
          .capsule[data-state="idle"] { border-radius: 8px; }
          .capsule[data-state="idle"]:hover { background: var(--_surface-hover); color: var(--_ink); }
          .capsule[data-state="starting"],
          .capsule[data-state="transcribing"] {
            box-shadow: inset 0 0 0 1px var(--_border);
          }
          .capsule[data-state="recording"],
          .capsule[data-state="recording-locked"] {
            background: var(--_accent-soft);
            color: var(--_accent);
            box-shadow: inset 0 0 0 1px rgba(65, 118, 230, 0.28);
          }
          .capsule[data-state="error"] {
            background: var(--_danger-soft);
            color: var(--_danger);
            box-shadow: inset 0 0 0 1px rgba(220, 38, 38, 0.28);
          }
          .v-main {
            appearance: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            height: 100%;
            min-width: 0;
            padding: 0 ${compact ? '9px' : '11px'};
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: 12.5px;
            font-weight: 500;
            white-space: nowrap;
            cursor: pointer;
          }
          .v-main:disabled { opacity: 0.48; cursor: not-allowed; }
          .v-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .v-hint { font-size: 12px; font-weight: 500; white-space: nowrap; }
          .v-rec-dot {
            flex: none;
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: currentColor;
            animation: pulse 1.1s ease-in-out infinite;
          }
          .v-stop-dot {
            flex: none;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: var(--_accent);
            color: #fff;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .v-bars {
            flex: none;
            display: inline-flex;
            align-items: center;
            gap: 2px;
            height: 14px;
          }
          .v-bar {
            width: 2px;
            border-radius: 999px;
            background: currentColor;
            transition: height 80ms ease;
          }
          .v-timer {
            flex: none;
            font-size: 12px;
            font-variant-numeric: tabular-nums;
          }
          .v-cancel {
            appearance: none;
            flex: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 100%;
            padding: 0 2px 0 0;
            border: 0;
            border-left: 1px solid rgba(65, 118, 230, 0.22);
            background: transparent;
            color: inherit;
            cursor: pointer;
            opacity: 0.78;
          }
          .v-cancel:hover { opacity: 1; background: rgba(65, 118, 230, 0.14); }
          .spin { animation: spin 0.85s linear infinite; flex: none; }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        </style>
        <span class="capsule" data-state="${visualState}" title="${escapeHtml(tooltip)}">
          <button type="button" class="v-main" ${disabled || this._phase === 'transcribing' ? 'disabled' : ''} aria-label="${escapeHtml(tooltip)}" aria-pressed="${this._phase === 'recording'}">
            ${bodyHtml}
          </button>
          ${isLocked ? `<button type="button" class="v-cancel" title="取消录音" aria-label="取消录音">${closeSvg}</button>` : ''}
        </span>
      `

      const mainBtn = this.shadowRoot.querySelector('.v-main')
      const cancelBtn = this.shadowRoot.querySelector('.v-cancel')

      if (cancelBtn) {
        cancelBtn.addEventListener('click', (e) => {
          e.stopPropagation()
          this._cancelRecording()
        })
      }

      mainBtn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return
        e.preventDefault()
        if (disabled || this._phase === 'transcribing') return
        if (this._phase === 'recording' && this._recordStyle === 'locked') {
          void this._stopAndTranscribe()
          return
        }
        if (this._phase === 'starting' && this._recordStyle === 'locked') {
          this._cancelRecording()
          return
        }
        if (mode === 'toggle') {
          void this._beginRecording('locked')
          return
        }
        mainBtn.setPointerCapture?.(e.pointerId)
        void this._beginRecording('hold')
      })

      mainBtn.addEventListener('pointerup', (e) => {
        try {
          if (mainBtn.hasPointerCapture?.(e.pointerId)) mainBtn.releasePointerCapture(e.pointerId)
        } catch {}
        if (mode === 'toggle' || this._recordStyle === 'locked') return
        const heldMs = Date.now() - this._pressStartedAt
        if (this._phase === 'starting') {
          if (mode === 'hybrid' && heldMs < 320) {
            this._releasedAction = 'lock'
            this._recordStyle = 'locked'
          } else {
            this._releasedAction = 'cancel'
          }
          return
        }
        if (this._phase === 'recording') {
          if (mode === 'hybrid' && heldMs < 320) {
            this._recordStyle = 'locked'
            this._render()
          } else {
            void this._stopAndTranscribe()
          }
        }
      })

      mainBtn.addEventListener('pointercancel', () => {
        if (this._recordStyle !== 'locked') this._cancelRecording()
      })

      mainBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && (this._phase === 'recording' || this._phase === 'starting')) {
          e.preventDefault()
          this._cancelRecording()
        } else if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault()
          if (this._phase === 'recording') void this._stopAndTranscribe()
          else if (this._phase === 'idle' || this._phase === 'error') {
            void this._beginRecording(mode === 'hold' ? 'hold' : 'locked')
          }
        }
      })

      mainBtn.addEventListener('keyup', (e) => {
        if (mode === 'hold' && (e.key === ' ' || e.key === 'Enter')) {
          e.preventDefault()
          if (this._phase === 'recording') void this._stopAndTranscribe()
        }
      })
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
      const quickEditOnRight = isHiddenInset && root.dshNative?.meta?.quickEditEnabled !== false
      const barHeight = isHiddenInset ? 'var(--dsh-titlebar-height, 38px)' : '38px'
      const padLeft = isHiddenInset ? '78px' : '14px'
      const padRight = quickEditOnRight ? '48px' : '12px'

      this.shadowRoot.innerHTML = `
        <style>
          ${SHARED_SHADOW_TOKENS}
          :host { display: block; }
          header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            height: ${barHeight};
            padding: 0 ${padRight} 0 ${padLeft};
            border-bottom: 1px solid var(--_border);
            user-select: none;
            -webkit-user-select: none;
            box-sizing: border-box;
          }
          .left { display: flex; align-items: center; gap: 8px; min-width: 0; }
          .title { font-size: 13px; font-weight: 600; line-height: 18px; color: var(--_ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .sub { font-size: 12px; line-height: 18px; color: var(--_ink-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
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

  /* ---------------- DSH Research Delegation Jump Card ---------------- */
  function shortenHomePath(p) {
    const raw = String(p || '').trim()
    if (!raw) return ''
    return raw.replace(/^\/Users\/[^/]+(?=\/|$)/, '~')
  }

  function renderDelegationCard(session, opts = {}) {
    if (typeof document === 'undefined') {
      throw new Error('DSHUI.renderDelegationCard requires a DOM document.')
    }
    const info = session && typeof session === 'object' ? session : {}
    const sessionId = String(info.sessionId || '').trim()
    const title = String(info.title || 'DSH 深度研究任务').trim()
    const cwd = String(info.cwd || '').trim()
    const shortCwd = shortenHomePath(cwd)
    const isRunning = info.running !== false
    const compact = opts && opts.compact === true
    const ctaLabel =
      typeof opts?.ctaLabel === 'string' && opts.ctaLabel.trim()
        ? opts.ctaLabel.trim()
        : '前往 DSH 查看 →'

    const card = document.createElement('div')
    card.className = `dsh-delegation-card${compact ? ' dsh-delegation-card--compact' : ''}`
    if (sessionId) card.dataset.sessionId = sessionId

    const header = document.createElement('div')
    header.className = 'dsh-delegation-card-head'

    const badgeRow = document.createElement('div')
    badgeRow.className = 'dsh-delegation-card-badges'

    const badge = document.createElement('span')
    badge.className = 'dsh-delegation-badge'
    badge.textContent = 'DSH 深度研究'
    badgeRow.appendChild(badge)

    const status = document.createElement('span')
    status.className = `dsh-delegation-status${isRunning ? ' is-running' : ''}`
    status.textContent = isRunning ? '已启动' : '已委派'
    badgeRow.appendChild(status)

    header.appendChild(badgeRow)

    const openBtn = document.createElement('button')
    openBtn.type = 'button'
    openBtn.className = 'dsh-btn dsh-btn-primary dsh-btn-sm dsh-delegation-open-btn'
    openBtn.textContent = ctaLabel
    openBtn.addEventListener('click', (ev) => {
      ev.preventDefault?.()
      ev.stopPropagation?.()
      if (typeof opts?.onOpen === 'function') {
        opts.onOpen(info)
        return
      }
      if (sessionId && root.DSHApp?.dsh?.openSession) {
        Promise.resolve(root.DSHApp.dsh.openSession(sessionId)).catch((err) => {
          toast(`无法跳转到 DSH 会话: ${err?.message || err}`, 'error')
        })
      }
    })
    header.appendChild(openBtn)
    card.appendChild(header)

    const titleEl = document.createElement('div')
    titleEl.className = 'dsh-delegation-card-title'
    titleEl.textContent = title
    card.appendChild(titleEl)

    if (shortCwd) {
      const metaRow = document.createElement('div')
      metaRow.className = 'dsh-delegation-card-meta'
      const pathPill = document.createElement('span')
      pathPill.className = 'dsh-delegation-path'
      pathPill.title = cwd
      pathPill.textContent = shortCwd
      metaRow.appendChild(pathPill)
      card.appendChild(metaRow)
    }

    if (!compact && typeof info.prompt === 'string' && info.prompt.trim()) {
      const promptEl = document.createElement('div')
      promptEl.className = 'dsh-delegation-card-prompt'
      const trimmed = info.prompt.trim().replace(/\s+/g, ' ')
      promptEl.textContent = trimmed.length > 140 ? `${trimmed.slice(0, 139)}…` : trimmed
      card.appendChild(promptEl)
    }

    return card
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
    renderDelegationCard,
  }
})(typeof globalThis !== 'undefined' ? globalThis : window)
