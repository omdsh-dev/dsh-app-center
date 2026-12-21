/**
 * DSH App Center Reusable Quick-Edit & Bridge-Recovery Widget (/sdk/dsh-quick-edit.js)
 *
 * Provides:
 *  1. <dsh-quick-edit> reusable Web Component:
 *     - Can be auto-mounted as an invisible host controller toggled by the native macOS
 *       titlebar trailing icon (`quickEdit:toggle`), OR placed directly in any page
 *       with `<dsh-quick-edit mode="inline">` to display the trigger & live progress bar directly!
 *     - Full-window visual annotation overlay: Rectangle box-select + Freehand pen + Undo/Clear
 *     - Voice hold-to-talk (DSH STT) + Text input + Submit -> standard App Center `startIterate`
 *     - Compact floating progress card showing live Timeline step + one-click jump to App Center
 *       CreateStudio + automatic UI hot-reload (`DSHApp.app.reload()`) on completion.
 *  2. Standardized native-shell DSH Bridge Failure overlay (only shown if auto-launch & retry fail),
 *     with "重试" and "前往 APP 中心自动排障" (`DSHApp.openTroubleshoot()`).
 */
;(function initDSHQuickEdit(root) {
  if (root.__dshQuickEditRegistered) return
  root.__dshQuickEditRegistered = true

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec))
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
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

  class DshQuickEdit extends HTMLElement {
    constructor() {
      super()
      this._mode = 'overlay' // 'overlay' | 'inline'
      this._open = false
      this._tool = 'box' // 'box' | 'pen'
      this._strokes = [] // { type: 'box', x, y, w, h } | { type: 'pen', points: [{x,y}] }
      this._drawing = null
      this._screenshotUrl = ''
      this._screenshotSize = { w: 0, h: 0 }
      this._instruction = ''
      this._submitting = false
      this._errorText = ''
      this._voiceState = 'idle' // idle | recording | transcribing
      this._voiceStarting = false
      this._voiceReleased = false
      this._voiceHandle = null

      // Active iteration status
      this._activeSessionId = ''
      this._buildState = 'idle' // idle | running | question | done | error
      this._buildLabel = ''
      this._buildStep = ''
      this._buildStartedAt = 0
      this._pollTimer = null
      this._statusPopoverOpen = false

      // Bridge error state
      this._bridgeError = ''

      this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() { return ['mode'] }

    connectedCallback() {
      this._mode = this.getAttribute('mode') === 'inline' ? 'inline' : 'overlay'
      this._render()

      this._unsubToggle = root.dshNative?.quickEdit?.onToggle?.(() => {
        if (this._buildState === 'running' || this._buildState === 'question') {
          this._statusPopoverOpen = !this._statusPopoverOpen
          this._render()
        } else if (this._open) {
          this.closeOverlay()
        } else {
          void this.openOverlay()
        }
      })

      this._onBridgeError = (ev) => {
        const err = ev?.detail?.error || '无法连接 DeepSeek Harness 能力引擎'
        this._bridgeError = String(err)
        this._render()
      }
      root.addEventListener?.('dsh:bridge-unavailable', this._onBridgeError)

      this._onKeyDown = (ev) => {
        if (ev.key === 'Escape' && this._open) {
          ev.preventDefault()
          this.closeOverlay()
        }
      }
      root.addEventListener?.('keydown', this._onKeyDown)
    }

    disconnectedCallback() {
      this._unsubToggle?.()
      root.removeEventListener?.('dsh:bridge-unavailable', this._onBridgeError)
      root.removeEventListener?.('keydown', this._onKeyDown)
      this._stopPoll()
      this._cancelVoice()
    }

    attributeChangedCallback(name, _oldVal, newVal) {
      if (name === 'mode') {
        this._mode = newVal === 'inline' ? 'inline' : 'overlay'
        if (this.isConnected) this._render()
      }
    }

    async openOverlay() {
      this._strokes = []
      this._drawing = null
      this._instruction = ''
      this._errorText = ''
      this._screenshotUrl = ''
      this._statusPopoverOpen = false

      // Capture clean window screenshot BEFORE showing overlay (uses WKWebView.takeSnapshot -> zero OS prompt)
      if (root.DSHApp?.app?.captureScreenshot) {
        try {
          const snap = await root.DSHApp.app.captureScreenshot()
          if (snap?.ok && snap.dataUrl) {
            this._screenshotUrl = snap.dataUrl
            this._screenshotSize = { w: snap.width || window.innerWidth, h: snap.height || window.innerHeight }
          }
        } catch {
          // Proceed with live transparent overlay even if snapshot unavailable
        }
      }

      this._open = true
      this._render()
      this._setupCanvas()
      this.shadowRoot.querySelector('.qe-input')?.focus()
    }

    closeOverlay() {
      this._open = false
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
      this._buildLabel = '修改中…'
      this._buildStep = '正在分析圈选区域与修改需求'
      this._buildStartedAt = Date.now()
      this._statusPopoverOpen = true
      this._syncNativeTitlebarStatus()
      this._render()

      const tick = async () => {
        if (!this._activeSessionId || this._activeSessionId !== sessionId) return
        try {
          const st = await root.DSHApp.app.getIterateStatus(sessionId)
          if (this._activeSessionId !== sessionId) return

          const pending = Array.isArray(st?.pendingInput) ? st.pendingInput : []
          const needsAttention = pending.includes('question') || pending.includes('approval')
          const stepTitle = st?.currentStep || st?.liveActivity?.detail || ''

          if (needsAttention) {
            this._buildState = 'question'
            this._buildLabel = '待确认'
            this._buildStep = pending.includes('question') ? 'Agent 发起确认提问，请在 APP 中心查看' : '需要操作确认，请在 APP 中心查看'
            this._statusPopoverOpen = true
            this._syncNativeTitlebarStatus()
            this._render()
          } else if (st?.running) {
            this._buildState = 'running'
            this._buildLabel = `修改中 ${formatMmSs((Date.now() - this._buildStartedAt) / 1000)}`
            this._buildStep = stepTitle || '正在修改代码并验证'
            this._syncNativeTitlebarStatus()
            this._render()
          } else if (st?.lastError) {
            this._buildState = 'error'
            this._buildLabel = '修改失败'
            this._buildStep = String(st.lastError)
            this._syncNativeTitlebarStatus()
            this._render()
            this._stopPoll()
            return
          } else {
            // Finished cleanly! Auto hot-reload the running window
            this._buildState = 'done'
            this._buildLabel = '已更新'
            this._buildStep = '修改完成，正在刷新界面…'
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
        this._pollTimer = setTimeout(() => { void tick() }, 1800)
      }

      this._pollTimer = setTimeout(() => { void tick() }, 1400)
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

      canvas.onpointerdown = (ev) => {
        if (ev.button !== 0) return
        canvas.setPointerCapture?.(ev.pointerId)
        const x = ev.clientX
        const y = ev.clientY
        if (this._tool === 'box') {
          this._drawing = { type: 'box', startX: x, startY: y, x, y, w: 0, h: 0 }
        } else {
          this._drawing = { type: 'pen', points: [{ x, y }] }
        }
        this._redrawCanvas()
      }

      canvas.onpointermove = (ev) => {
        if (!this._drawing) return
        const x = ev.clientX
        const y = ev.clientY
        if (this._drawing.type === 'box') {
          this._drawing.x = Math.min(this._drawing.startX, x)
          this._drawing.y = Math.min(this._drawing.startY, y)
          this._drawing.w = Math.abs(x - this._drawing.startX)
          this._drawing.h = Math.abs(y - this._drawing.startY)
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
        } else if (finished.type === 'pen' && finished.points.length > 2) {
          this._strokes.push(finished)
        }
        this._redrawCanvas()
      }

      canvas.onpointerup = endDraw
      canvas.onpointercancel = endDraw
      this._redrawCanvas()
    }

    async _startVoice() {
      if (this._voiceStarting || this._voiceState !== 'idle') return
      if (!root.DSHApp?.stt?.startRecording) {
        this._errorText = '当前环境暂不支持语音输入'
        this._render()
        return
      }
      this._voiceStarting = true
      this._voiceReleased = false
      this._voiceState = 'recording'
      this._errorText = ''
      this._updateVoiceBtn()
      try {
        const handle = await root.DSHApp.stt.startRecording({})
        this._voiceStarting = false
        if (this._voiceReleased) {
          await handle.cancel().catch(() => {})
          this._voiceState = 'idle'
          this._updateVoiceBtn()
          return
        }
        this._voiceHandle = handle
      } catch (err) {
        this._voiceStarting = false
        this._voiceState = 'idle'
        this._errorText = err?.message || '麦克风不可用'
        this._render()
      }
    }

    async _stopVoice() {
      if (this._voiceState !== 'recording') return
      if (this._voiceStarting) {
        this._voiceReleased = true
        this._voiceState = 'idle'
        this._updateVoiceBtn()
        return
      }
      const handle = this._voiceHandle
      this._voiceHandle = null
      if (!handle) {
        this._voiceState = 'idle'
        this._updateVoiceBtn()
        return
      }
      this._voiceState = 'transcribing'
      this._updateVoiceBtn()
      try {
        const res = await handle.stop()
        const text = String(res?.text || res?.transcript || '').trim()
        this._voiceState = 'idle'
        if (text) {
          this._instruction = this._instruction ? `${this._instruction} ${text}` : text
          const input = this.shadowRoot?.querySelector('.qe-input')
          if (input) input.value = this._instruction
        }
        this._updateVoiceBtn()
      } catch (err) {
        this._voiceState = 'idle'
        this._errorText = err?.message || '语音转写失败'
        this._render()
      }
    }

    _cancelVoice() {
      this._voiceReleased = true
      if (this._voiceHandle) {
        const h = this._voiceHandle
        this._voiceHandle = null
        h.cancel().catch(() => {})
      }
      this._voiceState = 'idle'
    }

    _updateVoiceBtn() {
      const btn = this.shadowRoot?.querySelector('.qe-voice')
      if (!btn) return
      btn.setAttribute('data-state', this._voiceState)
      btn.textContent = this._voiceState === 'recording'
        ? '松开转写…'
        : this._voiceState === 'transcribing'
          ? '转写中…'
          : '按住说话'
    }

    async _submitEdit() {
      const input = this.shadowRoot?.querySelector('.qe-input')
      const text = (input ? input.value : this._instruction).trim()
      if (!text) {
        this._errorText = '请先输入或说出想怎么修改'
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
        })

        this._submitting = false
        this._open = false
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
      this._bridgeError = ''
      this._render()
      if (root.DSHApp?.ensureDSH) {
        const res = await root.DSHApp.ensureDSH({ timeoutMs: 20000 })
        if (!res || res.ok === false) {
          this._bridgeError = res?.error || '仍无法连接 DeepSeek Harness，建议前往 APP 中心自动排障。'
          this._render()
        }
      }
    }

    _openTroubleshoot() {
      const err = this._bridgeError
      if (root.DSHApp?.openTroubleshoot) {
        root.DSHApp.openTroubleshoot({ error: err }).catch(() => {})
      }
    }

    _openCreateStudio() {
      if (root.DSHApp?.openAppCenter) {
        root.DSHApp.openAppCenter({
          view: 'create',
          sessionId: this._activeSessionId || undefined,
        }).catch(() => {})
      }
    }

    _render() {
      const showInlineBar = this._mode === 'inline'
      const showStatusPopover = this._statusPopoverOpen && this._buildState !== 'idle'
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
          .inline-bar {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 4px 6px 4px 10px;
            border-radius: 999px;
            background: rgba(128, 134, 148, 0.12);
            color: inherit;
          }
          .qe-btn {
            appearance: none;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            height: 28px;
            padding: 0 11px;
            border-radius: 8px;
            border: 0;
            background: rgba(128, 134, 148, 0.14);
            color: inherit;
            font: inherit;
            font-size: 12.5px;
            font-weight: 500;
            cursor: pointer;
            white-space: nowrap;
          }
          .qe-btn:hover { background: rgba(128, 134, 148, 0.22); }
          .qe-btn-primary { background: #4176E6; color: #fff; }
          .qe-btn-primary:hover { background: #3566D1; }
          .qe-btn[data-active="true"] { background: #4176E6; color: #fff; }
          .qe-btn[data-state="recording"] { background: rgba(220, 38, 38, 0.16); color: #DC2626; }

          /* Full-window visual annotation overlay */
          .overlay {
            position: fixed;
            inset: 0;
            z-index: 2147483645;
            background: rgba(17, 18, 20, 0.18);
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
            gap: 6px;
            padding: 6px 8px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.94);
            color: #111214;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18), 0 0 0 1px rgba(17, 18, 20, 0.08);
            backdrop-filter: blur(16px);
          }
          .dock {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2147483646;
            width: min(620px, calc(100vw - 32px));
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
          .dock-row {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .qe-input {
            flex: 1;
            min-width: 0;
            height: 34px;
            border: 0;
            outline: none;
            background: transparent;
            color: inherit;
            font: inherit;
            font-size: 13.5px;
          }
          .qe-err {
            font-size: 12px;
            color: #DC2626;
            margin: 0;
          }

          /* Top-right compact progress popover */
          .popover {
            position: fixed;
            top: 12px;
            right: 14px;
            z-index: 2147483644;
            width: 310px;
            padding: 12px 14px;
            border-radius: 14px;
            background: rgba(255, 255, 255, 0.96);
            color: #111214;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16), 0 0 0 1px rgba(17, 18, 20, 0.08);
            backdrop-filter: blur(16px);
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .pop-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-weight: 600; }
          .pop-step { font-size: 12.5px; color: #525866; }
          .pop-foot { display: flex; align-items: center; justify-content: flex-end; gap: 6px; }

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
            width: min(400px, 100%);
            padding: 18px 20px;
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
          .sheet-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }

          @media (prefers-color-scheme: dark) {
            .toolbar, .dock, .popover, .sheet {
              background: rgba(30, 32, 36, 0.96);
              color: #EBEDF0;
              box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.10);
            }
            .pop-step, .sheet p { color: #A0A6B2; }
            .qe-btn-primary { background: #7AAAFF; color: #0D1117; }
          }
        </style>

        ${showInlineBar ? `
          <div class="inline-bar">
            <span>${this._buildState !== 'idle' ? esc(this._buildLabel || '修改中…') : '界面速改'}</span>
            <button type="button" class="qe-btn qe-btn-primary qe-open-inline">圈选修改</button>
            ${this._activeSessionId ? '<button type="button" class="qe-btn qe-open-studio">查看进度</button>' : ''}
          </div>
        ` : ''}

        ${this._open ? `
          <div class="overlay">
            <canvas class="qe-canvas"></canvas>
            <div class="toolbar">
              <button type="button" class="qe-btn qe-tool-box" data-active="${this._tool === 'box'}">框选区域</button>
              <button type="button" class="qe-btn qe-tool-pen" data-active="${this._tool === 'pen'}">画笔批注</button>
              <button type="button" class="qe-btn qe-undo">撤销</button>
              <button type="button" class="qe-btn qe-clear">清空</button>
              <button type="button" class="qe-btn qe-cancel">取消 (Esc)</button>
            </div>
            <div class="dock">
              <div class="dock-row">
                <input type="text" class="qe-input" value="${esc(this._instruction)}" placeholder="在画面上框选或画图后，输入或按住说出想要怎么改…" />
                <button type="button" class="qe-btn qe-voice" data-state="${this._voiceState}">按住说话</button>
                <button type="button" class="qe-btn qe-btn-primary qe-submit" ${this._submitting ? 'disabled' : ''}>${this._submitting ? '提交中…' : '提交修改'}</button>
              </div>
              ${this._errorText ? `<p class="qe-err">${esc(this._errorText)}</p>` : ''}
            </div>
          </div>
        ` : ''}

        ${showStatusPopover ? `
          <div class="popover">
            <div class="pop-head">
              <span>${esc(this._buildLabel || '正在修改应用')}</span>
              <button type="button" class="qe-btn qe-close-pop" style="height:22px;padding:0 7px;">×</button>
            </div>
            <div class="pop-step">${esc(this._buildStep)}</div>
            <div class="pop-foot">
              ${this._buildState === 'question'
                ? '<button type="button" class="qe-btn qe-btn-primary qe-open-studio">前往 APP 中心确认</button>'
                : '<button type="button" class="qe-btn qe-open-studio">在 APP 中心查看</button>'}
            </div>
          </div>
        ` : ''}

        ${showBridgeSheet ? `
          <div class="sheet-backdrop">
            <div class="sheet" role="alertdialog" aria-modal="true">
              <h3>未能自动连上 DeepSeek Harness</h3>
              <p>已尝试自动拉起底座服务但仍未响应。你可以重试，或前往 APP 中心运行一键自动排障。</p>
              <div class="sheet-actions">
                <button type="button" class="qe-btn qe-dismiss-err">稍后再试</button>
                <button type="button" class="qe-btn qe-retry-bridge">重试</button>
                <button type="button" class="qe-btn qe-btn-primary qe-open-troubleshoot">打开 APP 中心自动排障</button>
              </div>
            </div>
          </div>
        ` : ''}
      `

      this.shadowRoot.querySelector('.qe-open-inline')?.addEventListener('click', () => { void this.openOverlay() })
      this.shadowRoot.querySelector('.qe-tool-box')?.addEventListener('click', () => {
        this._tool = 'box'; this._render(); this._setupCanvas()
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
      this.shadowRoot.querySelector('.qe-submit')?.addEventListener('click', () => { void this._submitEdit() })

      const input = this.shadowRoot.querySelector('.qe-input')
      if (input) {
        input.addEventListener('input', (e) => { this._instruction = e.target.value })
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            void this._submitEdit()
          }
        })
      }

      const voiceBtn = this.shadowRoot.querySelector('.qe-voice')
      if (voiceBtn) {
        voiceBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault()
          voiceBtn.setPointerCapture?.(e.pointerId)
          void this._startVoice()
        })
        voiceBtn.addEventListener('pointerup', () => { void this._stopVoice() })
        voiceBtn.addEventListener('pointercancel', () => { this._cancelVoice(); this._updateVoiceBtn() })
      }

      this.shadowRoot.querySelector('.qe-close-pop')?.addEventListener('click', () => {
        this._statusPopoverOpen = false
        this._render()
      })
      this.shadowRoot.querySelectorAll('.qe-open-studio').forEach((btn) => {
        btn.addEventListener('click', () => this._openCreateStudio())
      })
      this.shadowRoot.querySelector('.qe-dismiss-err')?.addEventListener('click', () => {
        this._bridgeError = ''
        this._render()
      })
      this.shadowRoot.querySelector('.qe-retry-bridge')?.addEventListener('click', () => {
        void this._retryBridge()
      })
      this.shadowRoot.querySelector('.qe-open-troubleshoot')?.addEventListener('click', () => {
        this._openTroubleshoot()
      })
    }
  }

  if (typeof customElements !== 'undefined' && !customElements.get('dsh-quick-edit')) {
    customElements.define('dsh-quick-edit', DshQuickEdit)
  }

  // Auto-mount invisible controller on standard titled native-shell windows if not already embedded
  if (typeof document !== 'undefined' && root.dshNative?.meta?.quickEditEnabled === true) {
    const ensureMounted = () => {
      if (!document.body) return
      if (!document.querySelector('dsh-quick-edit')) {
        const el = document.createElement('dsh-quick-edit')
        el.setAttribute('mode', 'overlay')
        document.body.appendChild(el)
      }
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', ensureMounted, { once: true })
    } else {
      ensureMounted()
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : window)
