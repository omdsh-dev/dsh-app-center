/**
 * DSH App Center Reusable Quick-Edit & Bridge-Recovery Widget (/sdk/dsh-quick-edit.js)
 *
 * Provides:
 *  1. <dsh-quick-edit> reusable Web Component:
 *     - Default overlay controller triggered by native macOS titlebar pure-icon button
 *       (`quickEdit:toggle`), OR embedded via `<dsh-quick-edit mode="inline">` as a
 *       compact pure-icon button (never bulky text capsules).
 *     - Full-window visual annotation overlay with NATIVE WINDOW LOCK (`setMovable(false)`)
 *       so drawing never drags the window:
 *       Rectangle Box + Arrow Pointer + Freehand Pen + Undo/Clear/Close (icons + short labels).
 *     - Icon-driven bottom input dock: text input + "跳过自动校验（由我亲自验收）" toggle +
 *       Microphone icon hold-to-talk (DSH STT) + Blue circular Send Arrow icon button.
 *     - Submitting invokes `DSHApp.app.iterate({ ..., openBuildPanel: true })`, handing off live
 *       progress to the independent Swift floating Build Panel (`dsh-app-shell --build-panel`)
 *       so `--reload-ui` and `--relaunch` never destroy the build monitor!
 *  2. Standardized native-shell DSH Bridge Failure overlay (only shown if auto-launch & retry fail),
 *     with "重试" and "前往 APP 中心自动排障" (`DSHApp.openTroubleshoot()`).
 */
;(function initDSHQuickEdit(root) {
  if (root.__dshQuickEditRegistered) return
  root.__dshQuickEditRegistered = true

  const AUTO_VERIFY_KEY = 'dsh-app-center.autoVerify.v1'

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function readAutoVerifyPref() {
    try {
      const saved = root.localStorage?.getItem(AUTO_VERIFY_KEY)
      return saved === null || saved === undefined ? true : saved !== 'false'
    } catch {
      return true
    }
  }

  function writeAutoVerifyPref(val) {
    try {
      root.localStorage?.setItem(AUTO_VERIFY_KEY, String(Boolean(val)))
    } catch {
      // ignore
    }
  }

  function collectDomHintAt(rect) {
    if (!rect || typeof document === 'undefined' || typeof document.elementsFromPoint !== 'function') {
      return ''
    }
    const cx = Math.round(rect.x + rect.w / 2)
    const cy = Math.round(rect.y + rect.h / 2)
    const els = document.elementsFromPoint(cx, cy)
    for (const el of els) {
      if (!el || el.tagName === 'DSH-QUICK-EDIT' || el.tagName === 'HTML' || el.tagName === 'BODY') continue
      const tag = el.tagName.toLowerCase()
      const id = el.id ? `#${el.id}` : ''
      const cls = typeof el.className === 'string' && el.className.trim()
        ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
        : ''
      const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)
      return `${tag}${id}${cls}${text ? ` ("${text}")` : ''}`
    }
    return ''
  }

  const ICONS = {
    wand: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13.5L9.5 6.5"/><path d="M11 2v2M11 8v1.5M7 5h1.5M13.5 5H15M8.5 2.5l1 1M13 7l1 1"/></svg>',
    box: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.25" y="3" width="11.5" height="10" rx="2" stroke-dasharray="3 2"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13L13 3"/><path d="M6.5 3H13v6.5"/></svg>',
    pen: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.6 2.4a1.6 1.6 0 0 1 2.2 2.2L6 12.4 2.5 13.5 3.6 10l8-7.6z"/></svg>',
    undo: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.5h6a3.5 3.5 0 1 1 0 7H6"/><path d="M6 4L3.5 6.5 6 9"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11M6 2.5h4M4.2 4.5l.6 8.6a1.2 1.2 0 0 0 1.2 1.1h4a1.2 1.2 0 0 0 1.2-1.1l.6-8.6"/></svg>',
    close: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
    mic: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="2" width="5" height="8" rx="2.5"/><path d="M3 7.5a5 5 0 0 0 10 0M8 12.5V15M5.5 15h5"/></svg>',
    send: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3.5M4 7.2L8 3.2l4 4"/></svg>',
    check: '<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>',
    spinner: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 2.2a5.8 5.8 0 1 1-4.9 2.7"><animateTransform attributeName="transform" type="rotate" from="0 8 8" to="360 8 8" dur="0.8s" repeatCount="indefinite"/></path></svg>',
  }

  class DshQuickEdit extends HTMLElement {
    constructor() {
      super()
      this._mode = 'overlay' // 'overlay' | 'inline'
      this._open = false
      this._tool = 'box' // 'box' | 'arrow' | 'pen'
      this._strokes = []
      this._drawing = null
      this._screenshotUrl = ''
      this._instruction = ''
      this._autoVerify = readAutoVerifyPref()
      this._submitting = false
      this._errorText = ''
      this._voicePhase = 'idle' // idle | starting | recording | transcribing | error
      this._voiceStyle = 'hold' // hold | locked
      this._voiceReleasedAction = 'none'
      this._voicePressAt = 0
      this._voiceRecAt = 0
      this._voiceSec = 0
      this._voiceLevel = 0
      this._voiceTimer = null
      this._voiceErrTimer = null
      this._voiceErrShort = ''
      this._voiceHandle = null

      // Active iteration status (synced to native titlebar icon + hands off UI to Swift --build-panel)
      this._activeSessionId = ''
      this._buildState = 'idle' // idle | running | question | done | error
      this._buildLabel = ''
      this._pollTimer = null

      // Bridge error state
      this._bridgeError = ''
      this._bridgeRetrying = false
      this._bridgeNotice = ''

      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() { return ['mode'] }

    connectedCallback() {
      this._mode = this.getAttribute('mode') === 'inline' ? 'inline' : 'overlay'
      this._render()

      this._unsubToggle = root.dshNative?.quickEdit?.onToggle?.(() => {
        if ((this._buildState === 'running' || this._buildState === 'question') && this._activeSessionId) {
          root.DSHApp?.app?.openBuildPanel?.(this._activeSessionId).catch(() => {
            root.DSHApp?.openAppCenter?.({ view: 'create', sessionId: this._activeSessionId }).catch(() => {})
          })
        } else if (this._open) {
          this.closeOverlay()
        } else {
          void this.openOverlay()
        }
      })

      this._onBridgeError = (ev) => {
        const err = ev?.detail?.error || '无法连接 DeepSeek Harness 能力引擎'
        this._bridgeError = String(err)
        this._bridgeNotice = ''
        this._bridgeRetrying = false
        this._render()
      }
      root.addEventListener?.('dsh:bridge-unavailable', this._onBridgeError)

      this._onKeyDown = (ev) => {
        if (ev.key === 'Escape' && this._open) {
          ev.preventDefault()
          this.closeOverlay()
        } else if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z' && this._open) {
          if (document.activeElement?.tagName !== 'INPUT' && this.shadowRoot?.activeElement?.tagName !== 'INPUT') {
            ev.preventDefault()
            this._strokes.pop()
            this._redrawCanvas()
          }
        }
      }
      root.addEventListener?.('keydown', this._onKeyDown)
    }

    disconnectedCallback() {
      this._unsubToggle?.()
      root.removeEventListener?.('dsh:bridge-unavailable', this._onBridgeError)
      root.removeEventListener?.('keydown', this._onKeyDown)
      if (this._open) {
        this._setWindowMovable(true)
      }
      this._stopPoll()
      this._cancelVoice()
    }

    attributeChangedCallback(name, _oldVal, newVal) {
      if (name === 'mode') {
        this._mode = newVal === 'inline' ? 'inline' : 'overlay'
        if (this.isConnected) this._render()
      }
    }

    _setWindowMovable(movable) {
      try {
        root.DSHApp?.window?.setMovable?.(Boolean(movable)).catch(() => {})
      } catch {
        // ignore outside native shell
      }
    }

    async openOverlay() {
      this._strokes = []
      this._drawing = null
      this._instruction = ''
      this._errorText = ''
      this._screenshotUrl = ''
      this._autoVerify = readAutoVerifyPref()

      // Capture clean window screenshot BEFORE showing overlay (WKWebView.takeSnapshot -> zero OS prompt)
      if (root.DSHApp?.app?.captureScreenshot) {
        try {
          const snap = await root.DSHApp.app.captureScreenshot()
          if (snap?.ok && snap.dataUrl) {
            this._screenshotUrl = snap.dataUrl
          }
        } catch {
          // Proceed with transparent overlay
        }
      }

      // Lock native NSWindow so box-select / arrow / pen drags NEVER drag the window!
      this._setWindowMovable(false)
      this._open = true
      this._render()
      this._setupCanvas()
      this.shadowRoot.querySelector('.qe-input')?.focus()
    }

    closeOverlay() {
      this._open = false
      this._setWindowMovable(true)
      this._cancelVoice()
      this._render()
    }

    _syncNativeTitlebarStatus() {
      if (!root.DSHApp?.quickEdit?.setStatus) return
      root.DSHApp.quickEdit.setStatus({
        state: this._buildState,
        label: this._buildLabel,
      }).catch(() => {})
    }

    _stopPoll() {
      if (this._pollTimer) {
        clearTimeout(this._pollTimer)
        this._pollTimer = null
      }
    }

    _startPoll(sessionId) {
      this._stopPoll()
      this._activeSessionId = sessionId
      this._buildState = 'running'
      this._buildLabel = '正在修改 · 点击查看独立构建浮窗'
      this._syncNativeTitlebarStatus()
      this._render()

      const tick = async () => {
        if (!this._activeSessionId || this._activeSessionId !== sessionId) return
        try {
          const st = await root.DSHApp.app.getIterateStatus(sessionId)
          if (this._activeSessionId !== sessionId) return

          const pending = Array.isArray(st?.pendingInput) ? st.pendingInput : []
          const needsAttention = pending.includes('question') || pending.includes('approval')

          if (needsAttention) {
            this._buildState = 'question'
            this._buildLabel = '等待确认 · 点击查看'
            this._syncNativeTitlebarStatus()
            this._render()
          } else if (st?.running) {
            this._buildState = 'running'
            this._buildLabel = st?.currentStep ? `正在修改：${st.currentStep}` : '正在修改 · 点击查看构建浮窗'
            this._syncNativeTitlebarStatus()
            this._render()
          } else if (st?.lastError) {
            this._buildState = 'error'
            this._buildLabel = `修改失败：${st.lastError}`
            this._syncNativeTitlebarStatus()
            this._render()
            this._stopPoll()
            return
          } else {
            this._buildState = 'done'
            this._buildLabel = '修改完成'
            this._syncNativeTitlebarStatus()
            this._render()
            this._stopPoll()
            setTimeout(() => {
              this._buildState = 'idle'
              this._buildLabel = ''
              this._syncNativeTitlebarStatus()
              if (root.DSHApp?.app?.reload) {
                root.DSHApp.app.reload().catch(() => window.location.reload())
              } else {
                window.location.reload()
              }
            }, 900)
            return
          }
        } catch {
          // Keep polling quietly on transient hiccup
        }
        this._pollTimer = setTimeout(() => { void tick() }, 2000)
      }

      this._pollTimer = setTimeout(() => { void tick() }, 1600)
    }

    async _compositeAnnotatedDataUrl() {
      const vw = Math.max(1, window.innerWidth)
      const vh = Math.max(1, window.innerHeight)
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const out = document.createElement('canvas')
      out.width = Math.round(vw * dpr)
      out.height = Math.round(vh * dpr)
      const ctx = out.getContext('2d')
      if (!ctx) return ''
      ctx.scale(dpr, dpr)

      if (this._screenshotUrl) {
        await new Promise((resolve) => {
          const img = new Image()
          img.onload = () => {
            ctx.drawImage(img, 0, 0, vw, vh)
            resolve()
          }
          img.onerror = resolve
          img.src = this._screenshotUrl
        })
      } else {
        ctx.fillStyle = '#F6F7F9'
        ctx.fillRect(0, 0, vw, vh)
      }

      this._paintStrokes(ctx)
      return out.toDataURL('image/png')
    }

    _paintStrokes(ctx) {
      ctx.save()
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      const all = this._drawing ? [...this._strokes, this._drawing] : this._strokes
      for (const s of all) {
        if (s.type === 'box') {
          ctx.fillStyle = 'rgba(65, 118, 230, 0.14)'
          ctx.strokeStyle = '#4176E6'
          ctx.lineWidth = 2.5
          ctx.fillRect(s.x, s.y, s.w, s.h)
          ctx.strokeRect(s.x, s.y, s.w, s.h)
        } else if (s.type === 'arrow') {
          const dx = s.x2 - s.x1
          const dy = s.y2 - s.y1
          const len = Math.hypot(dx, dy)
          if (len > 4) {
            const angle = Math.atan2(dy, dx)
            const headLen = Math.min(18, Math.max(11, len * 0.24))
            ctx.strokeStyle = '#E11D48'
            ctx.fillStyle = '#E11D48'
            ctx.lineWidth = 3
            ctx.beginPath()
            ctx.moveTo(s.x1, s.y1)
            ctx.lineTo(s.x2 - Math.cos(angle) * (headLen * 0.55), s.y2 - Math.sin(angle) * (headLen * 0.55))
            ctx.stroke()
            ctx.beginPath()
            ctx.moveTo(s.x2, s.y2)
            ctx.lineTo(s.x2 - headLen * Math.cos(angle - Math.PI / 6.5), s.y2 - headLen * Math.sin(angle - Math.PI / 6.5))
            ctx.lineTo(s.x2 - headLen * Math.cos(angle + Math.PI / 6.5), s.y2 - headLen * Math.sin(angle + Math.PI / 6.5))
            ctx.closePath()
            ctx.fill()
          }
        } else if (s.type === 'pen' && s.points.length > 1) {
          ctx.strokeStyle = '#E11D48'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.moveTo(s.points[0].x, s.points[0].y)
          for (let i = 1; i < s.points.length; i++) {
            ctx.lineTo(s.points[i].x, s.points[i].y)
          }
          ctx.stroke()
        }
      }
      ctx.restore()
    }

    _redrawCanvas() {
      const canvas = this.shadowRoot?.querySelector('.qe-canvas')
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      this._paintStrokes(ctx)
    }

    _setupCanvas() {
      const canvas = this.shadowRoot?.querySelector('.qe-canvas')
      if (!canvas) return
      const vw = Math.max(1, window.innerWidth)
      const vh = Math.max(1, window.innerHeight)
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      canvas.style.width = `${vw}px`
      canvas.style.height = `${vh}px`

      canvas.onmousedown = (ev) => {
        ev.preventDefault()
        ev.stopPropagation()
      }

      canvas.onpointerdown = (ev) => {
        if (ev.button !== 0) return
        ev.preventDefault()
        ev.stopPropagation()
        canvas.setPointerCapture?.(ev.pointerId)
        const x = ev.clientX
        const y = ev.clientY
        if (this._tool === 'box') {
          this._drawing = { type: 'box', startX: x, startY: y, x, y, w: 0, h: 0 }
        } else if (this._tool === 'arrow') {
          this._drawing = { type: 'arrow', x1: x, y1: y, x2: x, y2: y }
        } else {
          this._drawing = { type: 'pen', points: [{ x, y }] }
        }
        this._redrawCanvas()
      }

      canvas.onpointermove = (ev) => {
        if (!this._drawing) return
        ev.preventDefault()
        const x = ev.clientX
        const y = ev.clientY
        if (this._drawing.type === 'box') {
          this._drawing.x = Math.min(this._drawing.startX, x)
          this._drawing.y = Math.min(this._drawing.startY, y)
          this._drawing.w = Math.abs(x - this._drawing.startX)
          this._drawing.h = Math.abs(y - this._drawing.startY)
        } else if (this._drawing.type === 'arrow') {
          this._drawing.x2 = x
          this._drawing.y2 = y
        } else {
          this._drawing.points.push({ x, y })
        }
        this._redrawCanvas()
      }

      const endDraw = () => {
        if (!this._drawing) return
        const finished = this._drawing
        this._drawing = null
        if (finished.type === 'box' && (finished.w > 6 || finished.h > 6)) {
          this._strokes.push({ type: 'box', x: finished.x, y: finished.y, w: finished.w, h: finished.h })
        } else if (finished.type === 'arrow' && Math.hypot(finished.x2 - finished.x1, finished.y2 - finished.y1) > 10) {
          this._strokes.push({ type: 'arrow', x1: finished.x1, y1: finished.y1, x2: finished.x2, y2: finished.y2 })
        } else if (finished.type === 'pen' && finished.points.length > 2) {
          this._strokes.push(finished)
        }
        this._redrawCanvas()
      }

      canvas.onpointerup = endDraw
      canvas.onpointercancel = endDraw
      this._redrawCanvas()
    }

    _clearVoiceTimers() {
      if (this._voiceTimer) { clearInterval(this._voiceTimer); this._voiceTimer = null }
      if (this._voiceErrTimer) { clearTimeout(this._voiceErrTimer); this._voiceErrTimer = null }
    }

    _showVoiceInlineError(short) {
      this._clearVoiceTimers()
      this._voicePhase = 'error'
      this._voiceErrShort = short || '语音识别失败'
      this._voiceLevel = 0
      this._voiceSec = 0
      this._updateVoiceCapsule()
      this._voiceErrTimer = setTimeout(() => {
        if (this._voicePhase === 'error') {
          this._voicePhase = 'idle'
          this._voiceErrShort = ''
          this._updateVoiceCapsule()
        }
      }, 2800)
    }

    async _beginVoice(initialStyle) {
      if (this._voicePhase !== 'idle' && this._voicePhase !== 'error') return
      if (!root.DSHApp?.stt?.startRecording) {
        this._showVoiceInlineError('语音不可用')
        return
      }
      this._clearVoiceTimers()
      this._voiceErrShort = ''
      this._voiceLevel = 0
      this._voiceSec = 0
      this._voiceStyle = initialStyle
      this._voiceReleasedAction = 'none'
      this._voicePressAt = Date.now()
      this._voicePhase = 'starting'
      this._updateVoiceCapsule()
      try {
        const handle = await root.DSHApp.stt.startRecording({
          onLevel: (rms) => {
            this._voiceLevel = rms
            this._updateVoiceLive()
          },
        })
        const pending = this._voiceReleasedAction
        this._voiceReleasedAction = 'none'
        if (pending === 'cancel') {
          await handle.cancel().catch(() => {})
          this._voicePhase = 'idle'
          this._updateVoiceCapsule()
          return
        }
        this._voiceHandle = handle
        this._voiceRecAt = Date.now()
        if (pending === 'finish') {
          await this._stopVoice()
          return
        }
        if (pending === 'lock') {
          this._voiceStyle = 'locked'
        }
        this._voicePhase = 'recording'
        this._updateVoiceCapsule()
        this._voiceTimer = setInterval(() => {
          this._voiceSec = (Date.now() - this._voiceRecAt) / 1000
          this._updateVoiceLive()
        }, 100)
      } catch (err) {
        this._voiceReleasedAction = 'none'
        const msg = String(err?.message || '')
        this._showVoiceInlineError(/Permission|NotAllowed|denied/i.test(msg) ? '麦克风无权限' : '麦克风不可用')
      }
    }

    async _stopVoice() {
      this._clearVoiceTimers()
      const handle = this._voiceHandle
      this._voiceHandle = null
      if (!handle) {
        this._voicePhase = 'idle'
        this._updateVoiceCapsule()
        return
      }
      this._voicePhase = 'transcribing'
      this._voiceLevel = 0
      this._updateVoiceCapsule()
      try {
        const res = await handle.stop()
        const text = String(res?.text || res?.transcript || res?.value?.text || '').trim()
        if (!text) {
          this._showVoiceInlineError('未识别到语音')
          return
        }
        this._voicePhase = 'idle'
        this._instruction = this._instruction ? `${this._instruction} ${text}` : text
        const input = this.shadowRoot?.querySelector('.qe-input')
        if (input) input.value = this._instruction
        this._updateVoiceCapsule()
      } catch (err) {
        const msg = String(err?.message || '')
        this._showVoiceInlineError(
          err?.code === 'RECORDING_TOO_SHORT' || msg === 'RECORDING_TOO_SHORT'
            ? '说话时间过短'
            : '语音识别失败',
        )
      }
    }

    _cancelVoice() {
      this._clearVoiceTimers()
      if (this._voicePhase === 'starting') {
        this._voiceReleasedAction = 'cancel'
      }
      if (this._voiceHandle) {
        const h = this._voiceHandle
        this._voiceHandle = null
        h.cancel().catch(() => {})
      }
      this._voicePhase = 'idle'
      this._voiceErrShort = ''
      this._voiceLevel = 0
      this._voiceSec = 0
      this._updateVoiceCapsule()
    }

    _updateVoiceLive() {
      const tEl = this.shadowRoot?.querySelector('.qe-v-timer')
      if (tEl) tEl.textContent = `${this._voiceSec.toFixed(1)}s`
      const bars = this.shadowRoot?.querySelectorAll('.qe-v-bar')
      if (bars && bars.length === 5) {
        const mults = [0.55, 0.95, 0.72, 1, 0.6]
        bars.forEach((bar, idx) => {
          bar.style.height = `${Math.round(4 + Math.min(1, this._voiceLevel * mults[idx] + 0.14) * 10)}px`
        })
      }
    }

    _voiceCapsuleInnerHtml() {
      const isLocked = this._voicePhase === 'recording' && this._voiceStyle === 'locked'
      if (this._voicePhase === 'starting' || this._voicePhase === 'transcribing') {
        return `${ICONS.spinner}<span>${this._voicePhase === 'starting' ? '准备中…' : '识别中…'}</span>`
      }
      if (this._voicePhase === 'recording') {
        const mults = [0.55, 0.95, 0.72, 1, 0.6]
        const bars = mults.map((m) => `<span class="qe-v-bar" style="height:${Math.round(4 + Math.min(1, this._voiceLevel * m + 0.14) * 10)}px"></span>`).join('')
        return `${isLocked ? '<span class="qe-v-stop"></span>' : '<span class="qe-v-dot"></span>'}<span class="qe-v-bars">${bars}</span><span class="qe-v-timer">${this._voiceSec.toFixed(1)}s</span><span>${isLocked ? '点击完成' : '松开完成'}</span>`
      }
      if (this._voicePhase === 'error') {
        return `<span>⚠ ${esc(this._voiceErrShort)}</span>`
      }
      return `${ICONS.mic}<span>按住/点按说话</span>`
    }

    _updateVoiceCapsule() {
      const wrap = this.shadowRoot?.querySelector('.qe-voice-capsule')
      const btn = this.shadowRoot?.querySelector('.qe-voice')
      const cancelBtn = this.shadowRoot?.querySelector('.qe-voice-cancel')
      if (!wrap || !btn) return
      const isLocked = this._voicePhase === 'recording' && this._voiceStyle === 'locked'
      wrap.setAttribute('data-state', isLocked ? 'recording-locked' : this._voicePhase)
      btn.innerHTML = this._voiceCapsuleInnerHtml()
      if (cancelBtn) cancelBtn.style.display = isLocked ? 'inline-flex' : 'none'
    }

    async _submitEdit() {
      const input = this.shadowRoot?.querySelector('.qe-input')
      const text = (input ? input.value : this._instruction).trim()
      if (!text) {
        this._errorText = '请先输入或按住语音说出想怎么修改'
        this._render()
        this._setupCanvas()
        return
      }
      if (this._submitting) return
      this._submitting = true
      this._instruction = text
      this._errorText = ''
      this._render()
      this._setupCanvas()

      try {
        let annotationImagePath = ''
        let region = undefined
        let domHint = ''

        const boxes = this._strokes.filter((s) => s.type === 'box')
        const lastBox = boxes.length > 0 ? boxes[boxes.length - 1] : null
        if (lastBox) {
          const vw = Math.max(1, window.innerWidth)
          const vh = Math.max(1, window.innerHeight)
          region = {
            x: Number((lastBox.x / vw).toFixed(3)),
            y: Number((lastBox.y / vh).toFixed(3)),
            w: Number((lastBox.w / vw).toFixed(3)),
            h: Number((lastBox.h / vh).toFixed(3)),
            viewportWidth: vw,
            viewportHeight: vh,
          }
          domHint = collectDomHintAt(lastBox)
        } else {
          const arrows = this._strokes.filter((s) => s.type === 'arrow')
          const lastArrow = arrows.length > 0 ? arrows[arrows.length - 1] : null
          if (lastArrow) {
            const vw = Math.max(1, window.innerWidth)
            const vh = Math.max(1, window.innerHeight)
            const minX = Math.min(lastArrow.x1, lastArrow.x2)
            const minY = Math.min(lastArrow.y1, lastArrow.y2)
            const w = Math.max(8, Math.abs(lastArrow.x2 - lastArrow.x1))
            const h = Math.max(8, Math.abs(lastArrow.y2 - lastArrow.y1))
            region = {
              x: Number((minX / vw).toFixed(3)),
              y: Number((minY / vh).toFixed(3)),
              w: Number((w / vw).toFixed(3)),
              h: Number((h / vh).toFixed(3)),
              viewportWidth: vw,
              viewportHeight: vh,
            }
            domHint = collectDomHintAt({ x: lastArrow.x2 - 4, y: lastArrow.y2 - 4, w: 8, h: 8 })
          } else {
            const pens = this._strokes.filter((s) => s.type === 'pen' && Array.isArray(s.points) && s.points.length > 0)
            if (pens.length > 0) {
              let minX = Infinity
              let minY = Infinity
              let maxX = -Infinity
              let maxY = -Infinity
              for (const p of pens) {
                for (const pt of p.points) {
                  if (pt.x < minX) minX = pt.x
                  if (pt.y < minY) minY = pt.y
                  if (pt.x > maxX) maxX = pt.x
                  if (pt.y > maxY) maxY = pt.y
                }
              }
              if (Number.isFinite(minX) && Number.isFinite(minY)) {
                const vw = Math.max(1, window.innerWidth)
                const vh = Math.max(1, window.innerHeight)
                const w = Math.max(12, maxX - minX)
                const h = Math.max(12, maxY - minY)
                region = {
                  x: Number((minX / vw).toFixed(3)),
                  y: Number((minY / vh).toFixed(3)),
                  w: Number((w / vw).toFixed(3)),
                  h: Number((h / vh).toFixed(3)),
                  viewportWidth: vw,
                  viewportHeight: vh,
                }
                domHint = collectDomHintAt({ x: minX, y: minY, w, h })
              }
            }
          }
        }

        if (this._strokes.length > 0 && root.DSHApp?.app?.saveFeedbackScreenshot) {
          const dataUrl = await this._compositeAnnotatedDataUrl()
          if (dataUrl) {
            const saved = await root.DSHApp.app.saveFeedbackScreenshot({ dataUrl })
            if (saved?.ok && saved.path) {
              annotationImagePath = saved.path
            }
          }
        }

        const res = await root.DSHApp.app.iterate({
          instruction: text,
          annotationImagePath: annotationImagePath || undefined,
          region,
          domHint: domHint || undefined,
          hasAnnotations: this._strokes.length > 0,
          skipSelfVerify: !this._autoVerify,
          openBuildPanel: true,
        })

        this._submitting = false
        this._open = false
        this._setWindowMovable(true)
        if (res?.sessionId) {
          this._startPoll(res.sessionId)
        } else {
          this._render()
        }
      } catch (err) {
        this._submitting = false
        this._errorText = err?.message || '提交修改失败，请重试'
        this._render()
        this._setupCanvas()
      }
    }

    async _retryBridge() {
      if (this._bridgeRetrying) return
      this._bridgeRetrying = true
      this._bridgeNotice = '正在尝试启动并连接 DeepSeek Harness 与 APP 中心…'
      this._render()
      try {
        let res = null
        if (root.DSHApp?.ensureDSH) {
          res = await root.DSHApp.ensureDSH({ timeoutMs: 20000 })
        } else if (root.dshNative?.dsh?.ensureRunning) {
          res = await root.dshNative.dsh.ensureRunning(20000)
        }
        this._bridgeRetrying = false
        if (res && res.ok !== false) {
          this._bridgeError = ''
          this._bridgeNotice = ''
          this._render()
          return
        }
        this._bridgeError = res?.error || '仍无法连接 DeepSeek Harness，建议按步骤检查或前往 APP 中心排障。'
        this._bridgeNotice = ''
        this._render()
      } catch (err) {
        this._bridgeRetrying = false
        this._bridgeError = err?.message || '仍无法连接 DeepSeek Harness，建议前往 APP 中心排障。'
        this._bridgeNotice = ''
        this._render()
      }
    }

    async _openDSHDesktop() {
      if (!root.dshNative?.dsh?.activateDSH) {
        this._bridgeNotice = '请手动从「应用程序」打开 DeepSeek Harness Desktop。'
        this._render()
        return
      }
      try {
        const res = await root.dshNative.dsh.activateDSH()
        if (res?.ok) {
          this._bridgeNotice = '已打开 DeepSeek Harness，就绪后请点击「重试连接」。'
        } else if (res?.installed === false) {
          this._bridgeNotice = '未在本机检测到 DeepSeek Harness Desktop，请先完成安装。'
        } else {
          this._bridgeNotice = res?.error || '未能自动打开 DeepSeek Harness，请从「应用程序」手动启动。'
        }
      } catch (err) {
        this._bridgeNotice = err?.message || '未能自动打开 DeepSeek Harness，请手动启动。'
      }
      this._render()
    }

    async _openTroubleshoot() {
      const err = this._bridgeError
      try {
        let res = null
        if (root.dshNative?.dsh?.openTroubleshoot) {
          res = await root.dshNative.dsh.openTroubleshoot({ error: err })
        } else if (root.DSHApp?.openTroubleshoot) {
          res = await root.DSHApp.openTroubleshoot({ error: err })
        }
        if (res?.ok) {
          this._bridgeNotice = '已跳转到 DeepSeek Harness，请在「APP 中心」查看排障指引。'
        } else if (res?.installed === false) {
          this._bridgeNotice = '未在本机检测到 DeepSeek Harness，无法打开 APP 中心，请先安装 DeepSeek Harness Desktop。'
        } else if (res?.error) {
          this._bridgeNotice = String(res.error)
        }
      } catch (e) {
        this._bridgeNotice = e?.message || '无法打开 DeepSeek Harness，请确认已安装 DeepSeek Harness Desktop。'
      }
      this._render()
    }

    _render() {
      const showInlineIcon = this._mode === 'inline'
      const showBridgeSheet = Boolean(this._bridgeError)

      this.shadowRoot.innerHTML = `
        <style>
          :host {
            color-scheme: light dark;
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif;
            font-size: 13px;
            line-height: 19px;
          }
          * { box-sizing: border-box; }
          .inline-icon-btn {
            appearance: none;
            width: 28px;
            height: 28px;
            border: 0;
            border-radius: 7px;
            background: transparent;
            color: inherit;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background-color 140ms ease, color 140ms ease;
          }
          .inline-icon-btn:hover { background: rgba(128, 134, 148, 0.16); }
          .inline-icon-btn[data-state="running"] {
            background: rgba(65, 118, 230, 0.16);
            color: #4176E6;
          }

          .qe-btn {
            appearance: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            height: 30px;
            padding: 0 10px;
            border-radius: 9px;
            border: 0;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: 12.5px;
            font-weight: 500;
            cursor: pointer;
            white-space: nowrap;
            transition: background-color 130ms ease, color 130ms ease;
          }
          .qe-btn:hover:not(:disabled) { background: rgba(128, 134, 148, 0.16); }
          .qe-btn-icon { width: 30px; padding: 0; }
          .qe-btn[data-active="true"] { background: #4176E6; color: #fff; }
          .qe-btn-primary { background: #4176E6; color: #fff; }
          .qe-btn-primary:hover:not(:disabled) { background: #3566D1; }

          .qe-sep {
            width: 1px;
            height: 16px;
            background: rgba(128, 134, 148, 0.24);
            margin: 0 2px;
          }

          /* Full-window visual annotation overlay */
          .overlay {
            position: fixed;
            inset: 0;
            z-index: 2147483645;
            background: rgba(17, 18, 20, 0.14);
            user-select: none;
            -webkit-user-select: none;
          }
          .qe-canvas {
            position: absolute;
            inset: 0;
            cursor: crosshair;
            touch-action: none;
          }
          .toolbar {
            position: fixed;
            top: 14px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2147483646;
            display: flex;
            align-items: center;
            gap: 4px;
            padding: 5px 7px;
            border-radius: 13px;
            background: rgba(255, 255, 255, 0.94);
            color: #111214;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18), 0 0 0 1px rgba(17, 18, 20, 0.08);
            backdrop-filter: blur(18px);
          }
          .dock {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2147483646;
            width: min(640px, calc(100vw - 32px));
            padding: 10px 12px;
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.96);
            color: #111214;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(17, 18, 20, 0.10);
            backdrop-filter: blur(18px);
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .dock:focus-within {
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22), 0 0 0 1.5px #4176E6;
          }
          .dock-row {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .dock-foot {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
          }
          .qe-input {
            flex: 1;
            min-width: 0;
            height: 34px;
            border: 0;
            outline: none;
            box-shadow: none;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: 13.5px;
          }
          .qe-input:focus,
          .qe-input:focus-visible {
            outline: none !important;
            box-shadow: none !important;
          }
          .qe-voice-capsule {
            display: inline-flex;
            align-items: center;
            height: 30px;
            max-width: 230px;
            border-radius: 999px;
            background: rgba(128, 134, 148, 0.12);
            overflow: hidden;
            flex-shrink: 0;
          }
          .qe-voice-capsule[data-state="idle"] { border-radius: 8px; }
          .qe-voice-capsule[data-state="recording"],
          .qe-voice-capsule[data-state="recording-locked"] {
            background: rgba(65, 118, 230, 0.14);
            color: #4176E6;
            box-shadow: inset 0 0 0 1px rgba(65, 118, 230, 0.28);
          }
          .qe-voice-capsule[data-state="error"] {
            background: rgba(220, 38, 38, 0.14);
            color: #DC2626;
            box-shadow: inset 0 0 0 1px rgba(220, 38, 38, 0.28);
          }
          .qe-voice {
            height: 100%;
            padding: 0 9px;
            border-radius: 0;
            background: transparent;
          }
          .qe-voice-cancel {
            appearance: none;
            display: none;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 100%;
            border: 0;
            border-left: 1px solid rgba(65, 118, 230, 0.22);
            background: transparent;
            color: inherit;
            cursor: pointer;
          }
          .qe-v-dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
          .qe-v-stop { width: 9px; height: 9px; border-radius: 2px; background: currentColor; }
          .qe-v-bars { display: inline-flex; align-items: center; gap: 2px; height: 14px; }
          .qe-v-bar { width: 2px; border-radius: 999px; background: currentColor; transition: height 80ms ease; }
          .qe-v-timer { font-size: 11.5px; font-variant-numeric: tabular-nums; }
          .qe-send {
            width: 32px;
            height: 32px;
            padding: 0;
            border-radius: 999px;
            background: #4176E6;
            color: #fff;
            border: 0;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            flex-shrink: 0;
          }
          .qe-send:hover:not(:disabled) { background: #3566D1; }
          .qe-send:disabled { opacity: 0.45; cursor: default; }

          .qe-switch-field {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
            user-select: none;
            color: #525866;
            font-size: 12.5px;
          }
          .qe-verify {
            appearance: none;
            box-sizing: border-box;
            position: relative;
            flex: 0 0 auto;
            width: 32px;
            height: 18px;
            padding: 2px;
            border: 0;
            border-radius: 999px;
            background: rgba(128, 134, 148, 0.34);
            cursor: pointer;
            transition: background-color 140ms ease;
          }
          .qe-verify[aria-checked="true"] {
            background: #3964FE;
          }
          .qe-verify-thumb {
            display: block;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #FFFFFF;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18);
            transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
          }
          .qe-verify[aria-checked="true"] .qe-verify-thumb {
            transform: translateX(14px);
          }
          .qe-hint {
            font-size: 11.5px;
            color: #8A909E;
          }
          .qe-err {
            font-size: 12px;
            color: #DC2626;
            margin: 0;
          }

          /* Standardized DSH Bridge Failure Modal */
          .sheet-backdrop {
            position: fixed;
            inset: 0;
            z-index: 2147483647;
            background: rgba(17, 18, 20, 0.34);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }
          .sheet {
            width: min(440px, 100%);
            padding: 20px 22px;
            border-radius: 16px;
            background: #FFFFFF;
            color: #111214;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .sheet h3 { margin: 0; font-size: 15px; font-weight: 600; }
          .sheet p { margin: 0; font-size: 13px; color: #525866; }
          .sheet-steps {
            margin: 2px 0 0;
            padding: 10px 12px 10px 28px;
            border-radius: 10px;
            background: rgba(128, 134, 148, 0.09);
            font-size: 12.5px;
            line-height: 19px;
            color: inherit;
          }
          .sheet-steps li { margin: 2px 0; }
          .sheet-notice {
            margin: 0;
            padding: 8px 10px;
            border-radius: 8px;
            background: rgba(65, 118, 230, 0.10);
            color: #4176E6;
            font-size: 12.5px;
          }
          .sheet-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 6px; }

          @media (prefers-color-scheme: dark) {
            .toolbar, .dock, .sheet {
              background: rgba(30, 32, 36, 0.96);
              color: #EBEDF0;
              box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.10);
            }
            .sheet p, .qe-switch-field { color: #A0A6B2; }
            .sheet-steps { background: rgba(255, 255, 255, 0.06); }
            .sheet-notice { background: rgba(122, 170, 255, 0.16); color: #7AAAFF; }
            .qe-btn[data-active="true"], .qe-btn-primary, .qe-send { background: #679EFE; color: #FFFFFF; }
            .qe-verify { background: rgba(255, 255, 255, 0.22); }
            .qe-verify[aria-checked="true"] { background: #679EFE; }
          }
        </style>

        ${showInlineIcon ? `
          <button
            type="button"
            class="inline-icon-btn qe-open-inline"
            data-state="${esc(this._buildState)}"
            title="${esc(this._buildLabel || '圈选批注快捷修改')}"
            aria-label="圈选批注快捷修改"
          >${this._buildState === 'running' ? ICONS.spinner : ICONS.wand}</button>
        ` : ''}

        ${this._open ? `
          <div class="overlay" data-dsh-no-drag>
            <canvas class="qe-canvas" data-dsh-no-drag></canvas>
            <div class="toolbar" data-dsh-no-drag>
              <button type="button" class="qe-btn qe-tool-box" data-active="${this._tool === 'box'}" title="矩形框选区域">
                ${ICONS.box}<span>框选</span>
              </button>
              <button type="button" class="qe-btn qe-tool-arrow" data-active="${this._tool === 'arrow'}" title="箭头指向标注">
                ${ICONS.arrow}<span>箭头</span>
              </button>
              <button type="button" class="qe-btn qe-tool-pen" data-active="${this._tool === 'pen'}" title="画笔自由批注">
                ${ICONS.pen}<span>画笔</span>
              </button>
              <span class="qe-sep" aria-hidden="true"></span>
              <button type="button" class="qe-btn qe-btn-icon qe-undo" title="撤销 (⌘Z)" aria-label="撤销">
                ${ICONS.undo}
              </button>
              <button type="button" class="qe-btn qe-btn-icon qe-clear" title="清空标注" aria-label="清空标注">
                ${ICONS.trash}
              </button>
              <button type="button" class="qe-btn qe-btn-icon qe-cancel" title="取消 (Esc)" aria-label="取消">
                ${ICONS.close}
              </button>
            </div>
            <div class="dock" data-dsh-no-drag>
              <div class="dock-row">
                <input type="text" class="qe-input" value="${esc(this._instruction)}" placeholder="框选或标注后，输入或按住麦克风说出想怎么改…" />
                ${typeof customElements !== 'undefined' && customElements.get('dsh-voice-input')
                  ? '<dsh-voice-input class="qe-native-voice" compact></dsh-voice-input>'
                  : `<span class="qe-voice-capsule" data-state="${this._voicePhase === 'recording' && this._voiceStyle === 'locked' ? 'recording-locked' : this._voicePhase}">
                      <button type="button" class="qe-btn qe-voice" title="按住说话松开完成，或轻点开启连续录音" aria-label="按住或点按说话">
                        ${this._voiceCapsuleInnerHtml()}
                      </button>
                      <button type="button" class="qe-voice-cancel" style="display:${this._voicePhase === 'recording' && this._voiceStyle === 'locked' ? 'inline-flex' : 'none'}" title="取消录音" aria-label="取消录音">${ICONS.close}</button>
                    </span>`}
                <button type="button" class="qe-send qe-submit" title="提交修改 (Enter)" aria-label="提交修改" ${this._submitting ? 'disabled' : ''}>
                  ${this._submitting ? ICONS.spinner : ICONS.send}
                </button>
              </div>
              <div class="dock-foot">
                <label class="qe-switch-field" title="默认开启：修改完成后由 Agent 自动校验核心功能；关闭后跳过耗时校验">
                  <button type="button" class="qe-verify" role="switch" aria-checked="${this._autoVerify}" aria-label="让 Agent 自动校验 APP 功能">
                    <span class="qe-verify-thumb" aria-hidden="true"></span>
                  </button>
                  <span>让 Agent 自动校验 APP 功能</span>
                </label>
                <span class="qe-hint">Enter 提交 · Esc 取消</span>
              </div>
              ${this._errorText ? `<p class="qe-err">${esc(this._errorText)}</p>` : ''}
            </div>
          </div>
        ` : ''}

        ${showBridgeSheet ? `
          <div class="sheet-backdrop">
            <div class="sheet" role="alertdialog" aria-modal="true">
              <h3>未能连上 DeepSeek Harness 与 APP 中心</h3>
              <p>${esc(this._bridgeError)}</p>
              <ol class="sheet-steps">
                <li>确认已安装并打开 DeepSeek Harness Desktop；</li>
                <li>在 DeepSeek Harness 左侧「插件」中确认已安装并启用「APP 中心」；</li>
                <li>如首次使用，请先在「APP 中心」完成初始化引导。</li>
              </ol>
              ${this._bridgeNotice ? `<p class="sheet-notice">${esc(this._bridgeNotice)}</p>` : ''}
              <div class="sheet-actions">
                <button type="button" class="qe-btn qe-dismiss-err">稍后再试</button>
                ${root.dshNative?.dsh?.activateDSH ? '<button type="button" class="qe-btn qe-open-dsh">打开 DeepSeek Harness</button>' : ''}
                <button type="button" class="qe-btn qe-open-troubleshoot">前往 APP 中心排障</button>
                <button type="button" class="qe-btn qe-btn-primary qe-retry-bridge" ${this._bridgeRetrying ? 'disabled' : ''}>${this._bridgeRetrying ? '正在连接…' : '重试连接'}</button>
              </div>
            </div>
          </div>
        ` : ''}
      `

      this.shadowRoot.querySelector('.qe-open-inline')?.addEventListener('click', () => {
        if ((this._buildState === 'running' || this._buildState === 'question') && this._activeSessionId) {
          root.DSHApp?.app?.openBuildPanel?.(this._activeSessionId).catch(() => {})
        } else {
          void this.openOverlay()
        }
      })
      this.shadowRoot.querySelector('.qe-tool-box')?.addEventListener('click', () => {
        this._tool = 'box'; this._render(); this._setupCanvas()
      })
      this.shadowRoot.querySelector('.qe-tool-arrow')?.addEventListener('click', () => {
        this._tool = 'arrow'; this._render(); this._setupCanvas()
      })
      this.shadowRoot.querySelector('.qe-tool-pen')?.addEventListener('click', () => {
        this._tool = 'pen'; this._render(); this._setupCanvas()
      })
      this.shadowRoot.querySelector('.qe-undo')?.addEventListener('click', () => {
        this._strokes.pop(); this._redrawCanvas()
      })
      this.shadowRoot.querySelector('.qe-clear')?.addEventListener('click', () => {
        this._strokes = []; this._redrawCanvas()
      })
      this.shadowRoot.querySelector('.qe-cancel')?.addEventListener('click', () => this.closeOverlay())
      this.shadowRoot.querySelector('.qe-verify')?.addEventListener('click', () => {
        this._autoVerify = !this._autoVerify
        writeAutoVerifyPref(this._autoVerify)
        this._render()
        this._setupCanvas()
      })

      const inputEl = this.shadowRoot.querySelector('.qe-input')
      inputEl?.addEventListener('input', (ev) => { this._instruction = ev.target.value })
      inputEl?.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' && !ev.shiftKey) {
          ev.preventDefault()
          void this._submitEdit()
        }
      })

      const nativeVoiceEl = this.shadowRoot.querySelector('.qe-native-voice')
      nativeVoiceEl?.addEventListener('dsh-transcript', (ev) => {
        const text = String(ev?.detail?.text || '').trim()
        if (!text) return
        this._instruction = this._instruction ? `${this._instruction} ${text}` : text
        const input = this.shadowRoot?.querySelector('.qe-input')
        if (input) input.value = this._instruction
      })

      const voiceEl = this.shadowRoot.querySelector('.qe-voice')
      voiceEl?.addEventListener('pointerdown', (ev) => {
        if (ev.button !== 0 && ev.pointerType === 'mouse') return
        ev.preventDefault()
        if (this._voicePhase === 'recording' && this._voiceStyle === 'locked') {
          void this._stopVoice()
          return
        }
        if (this._voicePhase === 'starting' && this._voiceStyle === 'locked') {
          this._cancelVoice()
          return
        }
        voiceEl.setPointerCapture?.(ev.pointerId)
        void this._beginVoice('hold')
      })
      voiceEl?.addEventListener('pointerup', (ev) => {
        try {
          if (voiceEl.hasPointerCapture?.(ev.pointerId)) voiceEl.releasePointerCapture(ev.pointerId)
        } catch {}
        if (this._voiceStyle === 'locked') return
        const heldMs = Date.now() - this._voicePressAt
        if (this._voicePhase === 'starting') {
          if (heldMs < 320) {
            this._voiceReleasedAction = 'lock'
            this._voiceStyle = 'locked'
          } else {
            this._voiceReleasedAction = 'cancel'
          }
          return
        }
        if (this._voicePhase === 'recording') {
          if (heldMs < 320) {
            this._voiceStyle = 'locked'
            this._updateVoiceCapsule()
          } else {
            void this._stopVoice()
          }
        }
      })
      voiceEl?.addEventListener('pointercancel', () => {
        if (this._voiceStyle !== 'locked') this._cancelVoice()
      })
      this.shadowRoot.querySelector('.qe-voice-cancel')?.addEventListener('click', (ev) => {
        ev.stopPropagation()
        this._cancelVoice()
      })

      this.shadowRoot.querySelector('.qe-submit')?.addEventListener('click', () => { void this._submitEdit() })
      this.shadowRoot.querySelector('.qe-dismiss-err')?.addEventListener('click', () => {
        this._bridgeError = ''
        this._bridgeNotice = ''
        this._render()
      })
      this.shadowRoot.querySelector('.qe-retry-bridge')?.addEventListener('click', () => { void this._retryBridge() })
      this.shadowRoot.querySelector('.qe-open-dsh')?.addEventListener('click', () => { void this._openDSHDesktop() })
      this.shadowRoot.querySelector('.qe-open-troubleshoot')?.addEventListener('click', () => { void this._openTroubleshoot() })
    }
  }

  if (typeof customElements !== 'undefined' && !customElements.get('dsh-quick-edit')) {
    customElements.define('dsh-quick-edit', DshQuickEdit)
  }

  // Auto-mount hidden host controller for standard titled windows when loaded by native shell enhancer
  function ensureAutoHost() {
    if (typeof document === 'undefined' || !document.body) return
    if (document.querySelector('dsh-quick-edit')) return
    const el = document.createElement('dsh-quick-edit')
    el.setAttribute('data-auto-mounted', 'true')
    document.body.appendChild(el)
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', ensureAutoHost, { once: true })
    } else {
      ensureAutoHost()
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : window)
