/**
 * DSH App Center SDK (Zero-dependency, pure classic-script IIFE / UMD)
 *
 * Usage (Browser / WKWebView classic <script>):
 *   <script src="/sdk/dsh-app-sdk.js"></script>
 *   -> window.DSHApp
 *
 * Usage (ESM — Node or Browser <script type="module">):
 *   import DSHApp, { createDSHApp, encodePcm16Wav } from './dsh-app-sdk.mjs'
 */

;(function initDSHAppSDK(root) {
  class DSHBridgeError extends Error {
    constructor(code, message, status = 0, details = undefined) {
      super(message || code)
      this.name = 'DSHBridgeError'
      this.code = code
      this.status = status
      this.details = details
    }
  }

  function bytesToBase64(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength).toString('base64')
    }
    let binary = ''
    const chunkSize = 0x8000
    for (let i = 0; i < arr.length; i += chunkSize) {
      const sub = arr.subarray(i, Math.min(i + chunkSize, arr.length))
      binary += String.fromCharCode.apply(null, sub)
    }
    return btoa(binary)
  }

  function base64ToBytes(base64) {
    const clean = String(base64 || '').replace(/^data:[^;]+;base64,/, '').trim()
    if (typeof Buffer !== 'undefined') {
      const buf = Buffer.from(clean, 'base64')
      return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength)
    }
    const binary = atob(clean)
    const out = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i)
    }
    return out
  }

  /**
   * Downsample / resample mono Float32 PCM samples and encode to 16-bit PCM RIFF WAV.
   * Default targetSampleRate is 16000 Hz (required by DSH STT).
   */
  function encodePcm16Wav(samples, inputSampleRate, targetSampleRate = 16000) {
    const src = samples instanceof Float32Array ? samples : new Float32Array(samples || [])
    const inRate = Math.max(1, Number(inputSampleRate) || targetSampleRate)
    const outRate = Math.max(1, Number(targetSampleRate) || 16000)

    let resampled
    if (inRate === outRate || src.length === 0) {
      resampled = src
    } else {
      const ratio = inRate / outRate
      const outLen = Math.max(1, Math.round(src.length / ratio))
      resampled = new Float32Array(outLen)
      for (let i = 0; i < outLen; i++) {
        const pos = i * ratio
        const idx = Math.floor(pos)
        const frac = pos - idx
        const s0 = src[idx] ?? 0
        const s1 = src[Math.min(idx + 1, src.length - 1)] ?? s0
        resampled[i] = s0 + (s1 - s0) * frac
      }
    }

    const numSamples = resampled.length
    const dataBytes = numSamples * 2
    const buffer = new ArrayBuffer(44 + dataBytes)
    const view = new DataView(buffer)

    function writeAscii(offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i))
      }
    }

    writeAscii(0, 'RIFF')
    view.setUint32(4, 36 + dataBytes, true)
    writeAscii(8, 'WAVE')
    writeAscii(12, 'fmt ')
    view.setUint32(16, 16, true) // PCM chunk size
    view.setUint16(20, 1, true) // PCM format
    view.setUint16(22, 1, true) // mono
    view.setUint32(24, outRate, true)
    view.setUint32(28, outRate * 2, true) // byte rate (sampleRate * channels * bytesPerSample)
    view.setUint16(32, 2, true) // block align
    view.setUint16(34, 16, true) // bits per sample
    writeAscii(36, 'data')
    view.setUint32(40, dataBytes, true)

    let offset = 44
    for (let i = 0; i < numSamples; i++) {
      const clamped = Math.max(-1, Math.min(1, resampled[i]))
      const int16 = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff)
      view.setInt16(offset, int16, true)
      offset += 2
    }

    return new Uint8Array(buffer)
  }

  function mixToMono(audioBuffer) {
    const chCount = audioBuffer.numberOfChannels || 1
    const len = audioBuffer.length
    if (chCount === 1) {
      return new Float32Array(audioBuffer.getChannelData(0))
    }
    const mono = new Float32Array(len)
    for (let ch = 0; ch < chCount; ch++) {
      const data = audioBuffer.getChannelData(ch)
      for (let i = 0; i < len; i++) {
        mono[i] += data[i] / chCount
      }
    }
    return mono
  }

  async function readNodeRuntimeFile(customPath) {
    if (typeof process === 'undefined' || !process.versions?.node) return null
    try {
      const fs = await import('node:fs')
      const os = await import('node:os')
      const path = await import('node:path')
      const runtimePath =
        customPath ||
        process.env.DSH_APP_CENTER_RUNTIME ||
        path.join(os.homedir(), '.dsh', 'app-center', 'runtime.json')
      if (!fs.existsSync(runtimePath)) return null
      const raw = fs.readFileSync(runtimePath, 'utf8')
      return JSON.parse(raw)
    } catch {
      return null
    }
  }

  function normalizeBaseUrl(url) {
    return String(url || '').replace(/\/+$/, '')
  }

  function buildWsUrl(wsUrl, httpUrl, params) {
    let base = wsUrl
    if (!base && httpUrl) {
      base = normalizeBaseUrl(httpUrl).replace(/^http/i, 'ws') + '/ws'
    }
    if (!base) {
      throw new DSHBridgeError('BRIDGE_NOT_CONFIGURED', 'DSH Bridge wsUrl is not available. Call DSHApp.ensureDSH() first.')
    }
    const u = new URL(base)
    if (!u.pathname || u.pathname === '/') {
      u.pathname = '/ws'
    }
    for (const [k, v] of Object.entries(params || {})) {
      if (v !== undefined && v !== null && v !== '') {
        u.searchParams.set(k, String(v))
      }
    }
    return u.toString()
  }

  function applyNativeShellInsets(win, nativeOverride) {
    if (!win || typeof win !== 'object') return
    const nativeObj = nativeOverride || win.dshNative
    const meta = nativeObj && typeof nativeObj === 'object' ? nativeObj.meta : null
    if (!meta || meta.isNativeShell !== true) return
    const docEl = win.document && win.document.documentElement
    if (!docEl) return
    try {
      const shellStyle =
        typeof meta.titleBarStyle === 'string' && meta.titleBarStyle.trim()
          ? meta.titleBarStyle.trim()
          : 'hiddenInset'
      if (docEl.dataset) {
        docEl.dataset.shell = shellStyle
        docEl.dataset.quickEdit = meta.quickEditEnabled === false ? '0' : '1'
      }
      if (docEl.style && typeof docEl.style.setProperty === 'function') {
        if (shellStyle === 'hiddenInset') {
          docEl.style.setProperty('--dsh-safe-top-left', '78px')
          docEl.style.setProperty('--dsh-safe-top-right', '48px')
        }
        if (
          typeof meta.titleBarHeight === 'number' &&
          Number.isFinite(meta.titleBarHeight) &&
          meta.titleBarHeight > 0
        ) {
          docEl.style.setProperty('--dsh-titlebar-height', `${Math.round(meta.titleBarHeight)}px`)
        }
      }
    } catch {
      // ignore read-only DOM mocks
    }
  }

  function createDSHApp(initialOptions = {}) {
    applyNativeShellInsets(
      typeof globalThis !== 'undefined' ? globalThis : root,
      initialOptions.native || null,
    )
    const state = {
      httpUrl: initialOptions.httpUrl || '',
      wsUrl: initialOptions.wsUrl || '',
      appId: initialOptions.appId || '',
      appToken: initialOptions.appToken || '',
      appDir: initialOptions.appDir || '',
      runtimeFile: initialOptions.runtimeFile || '',
      fetchImpl: initialOptions.fetch || null,
      WebSocketImpl: initialOptions.WebSocket || null,
      nativeOverride: initialOptions.native || null,
      configLoaded: false,
    }

    function getNative() {
      if (state.nativeOverride) return state.nativeOverride
      if (typeof globalThis !== 'undefined' && globalThis.dshNative) {
        return globalThis.dshNative
      }
      return null
    }

    function getEmbedConfig() {
      if (typeof globalThis !== 'undefined' && globalThis.__DSH_APP_EMBED__ && typeof globalThis.__DSH_APP_EMBED__ === 'object') {
        return globalThis.__DSH_APP_EMBED__
      }
      if (typeof globalThis !== 'undefined' && globalThis.location && typeof globalThis.location.href === 'string') {
        try {
          const u = new URL(globalThis.location.href)
          const tokenPathMatch = /^\/v1\/apps\/([^/]+)\/t\/([^/]+)\/ui(?:\/|$)/.exec(u.pathname)
          if (tokenPathMatch) {
            const appId = decodeURIComponent(tokenPathMatch[1])
            const token = decodeURIComponent(tokenPathMatch[2])
            const httpUrl = u.origin
            const wsUrl = httpUrl.replace(/^http/i, 'ws') + '/ws'
            return {
              appId,
              token,
              httpUrl,
              wsUrl,
              embedded: u.searchParams.get('embedded') === '1' || true,
            }
          }
          const match = /^\/v1\/apps\/([^/]+)\/ui(?:\/|$)/.exec(u.pathname)
          if (match) {
            const token = u.searchParams.get('token') || ''
            const appId = decodeURIComponent(match[1])
            const httpUrl = u.origin
            const wsUrl = httpUrl.replace(/^http/i, 'ws') + '/ws'
            return {
              appId,
              token,
              httpUrl,
              wsUrl,
              embedded: u.searchParams.get('embedded') === '1' || true,
            }
          }
        } catch {
          // ignore non-HTTP location
        }
      }
      return null
    }

    function isEmbeddedMode() {
      return !getNative() && Boolean(getEmbedConfig()?.embedded)
    }

    function getFetch() {
      const fn = state.fetchImpl || (typeof globalThis !== 'undefined' ? globalThis.fetch : null)
      if (!fn) {
        throw new DSHBridgeError('FETCH_UNAVAILABLE', 'No fetch implementation available in this runtime.')
      }
      return fn
    }

    function getWebSocketCtor() {
      const ctor = state.WebSocketImpl || (typeof globalThis !== 'undefined' ? globalThis.WebSocket : null)
      if (!ctor) {
        throw new DSHBridgeError('WEBSOCKET_UNAVAILABLE', 'No WebSocket implementation available in this runtime.')
      }
      return ctor
    }

    function configure(patch = {}) {
      if (patch.httpUrl !== undefined) state.httpUrl = patch.httpUrl
      if (patch.wsUrl !== undefined) state.wsUrl = patch.wsUrl
      if (patch.appId !== undefined) state.appId = patch.appId
      if (patch.appToken !== undefined) state.appToken = patch.appToken
      if (patch.appDir !== undefined) state.appDir = patch.appDir
      if (patch.runtimeFile !== undefined) state.runtimeFile = patch.runtimeFile
      if (patch.fetch !== undefined) state.fetchImpl = patch.fetch
      if (patch.WebSocket !== undefined) state.WebSocketImpl = patch.WebSocket
      if (patch.native !== undefined) state.nativeOverride = patch.native
      return getSnapshotConfig()
    }

    function getSnapshotConfig() {
      return {
        httpUrl: state.httpUrl,
        wsUrl: state.wsUrl,
        appId: state.appId,
        appToken: state.appToken,
        appDir: state.appDir,
      }
    }

    function getSyncConfig() {
      const embedCfg = getEmbedConfig()
      return {
        httpUrl: state.httpUrl || (embedCfg && embedCfg.httpUrl) || '',
        wsUrl: state.wsUrl || (embedCfg && embedCfg.wsUrl) || '',
        appId: state.appId || (embedCfg && embedCfg.appId) || '',
        appToken: state.appToken || (embedCfg && (embedCfg.token || embedCfg.appToken)) || '',
        appDir: state.appDir || (embedCfg && embedCfg.appDir) || '',
      }
    }

    function buildFileUrlFromConfig(cfg, rawPath) {
      const input = String(rawPath || '').trim()
      if (!input) return null
      if (/^(?:https?:\/\/|blob:)/i.test(input)) return input
      if (/^data:image\/(?:png|jpeg|jpg|gif|webp|avif|bmp|svg\+xml|x-icon|vnd\.microsoft\.icon)[;,]/i.test(input)) {
        return input
      }
      if (/^(?:javascript|vbscript|data):/i.test(input)) return null
      if (!cfg || !cfg.httpUrl || !cfg.appId || !cfg.appToken) return null
      const base = normalizeBaseUrl(cfg.httpUrl)
      if (/^\/v1\//i.test(input)) {
        try {
          const u = new URL(base + input)
          if (!u.searchParams.has('appId')) u.searchParams.set('appId', cfg.appId)
          if (!u.searchParams.has('token')) u.searchParams.set('token', cfg.appToken)
          return u.toString()
        } catch {
          return null
        }
      }
      const qs = new URLSearchParams({
        path: input,
        appId: cfg.appId,
        token: cfg.appToken,
      })
      return `${base}/v1/system/file?${qs.toString()}`
    }

    async function resolveConfig(forceReload = false) {
      if (forceReload || !state.configLoaded || !state.httpUrl) {
        const native = getNative()
        if (native?.dsh?.getRuntimeConfig) {
          try {
            const cfg = await native.dsh.getRuntimeConfig()
            if (cfg && typeof cfg === 'object') {
              if (cfg.httpUrl && (!state.httpUrl || forceReload)) state.httpUrl = cfg.httpUrl
              if (cfg.wsUrl && (!state.wsUrl || forceReload)) state.wsUrl = cfg.wsUrl
              if (cfg.appId && !state.appId) state.appId = cfg.appId
              if (cfg.appToken && !state.appToken) state.appToken = cfg.appToken
              if (cfg.appDir && !state.appDir) state.appDir = cfg.appDir
            }
          } catch {
            // Fall through to other discovery sources
          }
        } else {
          const embedCfg = getEmbedConfig()
          if (embedCfg && typeof embedCfg === 'object') {
            if (embedCfg.httpUrl && (!state.httpUrl || forceReload)) state.httpUrl = embedCfg.httpUrl
            if (embedCfg.wsUrl && (!state.wsUrl || forceReload)) state.wsUrl = embedCfg.wsUrl
            if (embedCfg.appId && !state.appId) state.appId = embedCfg.appId
            if ((embedCfg.token || embedCfg.appToken) && !state.appToken) {
              state.appToken = embedCfg.token || embedCfg.appToken
            }
            if (embedCfg.appDir && !state.appDir) state.appDir = embedCfg.appDir
          }
          const fileCfg = await readNodeRuntimeFile(state.runtimeFile)
          if (fileCfg && typeof fileCfg === 'object') {
            if (fileCfg.httpUrl && (!state.httpUrl || forceReload)) state.httpUrl = fileCfg.httpUrl
            if (fileCfg.wsUrl && (!state.wsUrl || forceReload)) state.wsUrl = fileCfg.wsUrl
          }
          if (typeof process !== 'undefined' && process.env) {
            if (!state.appId && process.env.DSH_APP_ID) state.appId = process.env.DSH_APP_ID
            if (!state.appToken && process.env.DSH_APP_TOKEN) state.appToken = process.env.DSH_APP_TOKEN
            if (!state.httpUrl && process.env.DSH_BRIDGE_HTTP_URL) state.httpUrl = process.env.DSH_BRIDGE_HTTP_URL
            if (!state.wsUrl && process.env.DSH_BRIDGE_WS_URL) state.wsUrl = process.env.DSH_BRIDGE_WS_URL
          }
        }
        state.configLoaded = true
      }
      return getSnapshotConfig()
    }

    let ensureInFlight = null

    function emitBridgeUnavailable(errMessage) {
      if (typeof globalThis !== 'undefined' && typeof globalThis.dispatchEvent === 'function' && typeof globalThis.CustomEvent === 'function') {
        try {
          globalThis.dispatchEvent(new globalThis.CustomEvent('dsh:bridge-unavailable', {
            detail: { error: String(errMessage || 'Unable to connect to DeepSeek Harness') },
          }))
        } catch {
          // ignore
        }
      }
    }

    async function silentEnsureOnce() {
      if (ensureInFlight) return await ensureInFlight
      ensureInFlight = (async () => {
        try {
          return await ensureDSH({ timeoutMs: 20000 })
        } finally {
          ensureInFlight = null
        }
      })()
      return await ensureInFlight
    }

    async function request(method, path, { body, query, auth = true, signal, expectBinary = false, autoRecover = true, silentError = false } = {}) {
      let cfg = await resolveConfig(false)
      if (!cfg.httpUrl && autoRecover && getNative()?.dsh?.ensureRunning) {
        const ensured = await silentEnsureOnce()
        if (ensured && ensured.ok) {
          cfg = await resolveConfig(true)
        } else if (!silentError) {
          emitBridgeUnavailable(ensured?.error)
        }
      }
      if (!cfg.httpUrl) {
        const err = new DSHBridgeError(
          'BRIDGE_NOT_RUNNING',
          'DSH Desktop Bridge URL not found. Call DSHApp.ensureDSH() or ensure DeepSeek Harness is running.'
        )
        if (!silentError && getNative()) emitBridgeUnavailable(err.message)
        throw err
      }

      const executeFetch = async (activeCfg) => {
        const base = normalizeBaseUrl(activeCfg.httpUrl)
        const url = new URL(base + (path.startsWith('/') ? path : '/' + path))
        if (query && typeof query === 'object') {
          for (const [k, v] of Object.entries(query)) {
            if (v !== undefined && v !== null && v !== '') {
              url.searchParams.set(k, String(v))
            }
          }
        }

        const headers = { Accept: expectBinary ? '*/*' : 'application/json' }
        if (auth) {
          if (activeCfg.appToken) headers['Authorization'] = `Bearer ${activeCfg.appToken}`
          if (activeCfg.appId) headers['X-DSH-App-Id'] = activeCfg.appId
        }

        let serializedBody
        if (body !== undefined) {
          headers['Content-Type'] = 'application/json'
          serializedBody = JSON.stringify(body)
        }

        const fetchFn = getFetch()
        return await fetchFn(url.toString(), {
          method,
          headers,
          body: serializedBody,
          signal,
        })
      }

      let res
      try {
        res = await executeFetch(cfg)
      } catch (err) {
        // Transparent auto-recovery: if DSH restarted on a new port or was closed, silently relaunch & retry once
        if (autoRecover && !signal?.aborted && getNative()?.dsh?.ensureRunning) {
          const ensured = await silentEnsureOnce()
          if (ensured && ensured.ok) {
            cfg = await resolveConfig(true)
            if (cfg.httpUrl) {
              try {
                res = await executeFetch(cfg)
              } catch (retryErr) {
                const finalErr = new DSHBridgeError(
                  'NETWORK_ERROR',
                  `Failed to connect to DSH Bridge: ${retryErr?.message || retryErr}`,
                  0,
                  { cause: retryErr }
                )
                if (!silentError) emitBridgeUnavailable(finalErr.message)
                throw finalErr
              }
            }
          } else {
            const failErr = new DSHBridgeError(
              'BRIDGE_NOT_RUNNING',
              ensured?.error || `Failed to connect to DSH Bridge: ${err?.message || err}`,
              0,
              { cause: err }
            )
            if (!silentError) emitBridgeUnavailable(failErr.message)
            throw failErr
          }
        }
        if (!res) {
          const netErr = new DSHBridgeError(
            'NETWORK_ERROR',
            `Failed to connect to DSH Bridge (${cfg.httpUrl}): ${err?.message || err}`,
            0,
            { cause: err }
          )
          if (!silentError && getNative()) emitBridgeUnavailable(netErr.message)
          throw netErr
        }
      }

      const contentType = (res.headers?.get?.('content-type') || '').toLowerCase()

      if (!res.ok) {
        let errPayload
        try {
          errPayload = contentType.includes('application/json') ? await res.json() : await res.text()
        } catch {
          errPayload = res.statusText
        }
        const message =
          (errPayload && typeof errPayload === 'object' && (errPayload.error || errPayload.message)) ||
          (typeof errPayload === 'string' && errPayload) ||
          `Bridge HTTP ${res.status}`
        const code =
          (errPayload && typeof errPayload === 'object' && errPayload.code) ||
          (res.status === 401 ? 'UNAUTHORIZED' : res.status === 403 ? 'FORBIDDEN' : 'HTTP_ERROR')
        throw new DSHBridgeError(code, message, res.status, errPayload)
      }

      if (expectBinary && !contentType.includes('application/json')) {
        const ab = await res.arrayBuffer()
        const bytes = new Uint8Array(ab)
        return {
          audioBase64: bytesToBase64(bytes),
          mimeType: contentType || 'audio/wav',
          byteLength: bytes.byteLength,
        }
      }

      if (res.status === 204) return { ok: true }
      if (contentType.includes('application/json')) {
        return await res.json()
      }
      const text = await res.text()
      try {
        return JSON.parse(text)
      } catch {
        return { ok: true, text }
      }
    }

    async function ensureDSH(opts = {}) {
      const native = getNative()
      if (native?.dsh?.ensureRunning) {
        const res = await native.dsh.ensureRunning(opts.timeoutMs)
        if (res && res.ok) {
          if (res.httpUrl) state.httpUrl = res.httpUrl
          if (res.wsUrl) state.wsUrl = res.wsUrl
          await resolveConfig(true)
        }
        return res
      }

      // Non-native environment: reload runtime.json and probe /v1/health
      const cfg = await resolveConfig(true)
      if (!cfg.httpUrl) {
        return {
          ok: false,
          httpUrl: '',
          wsUrl: '',
          started: false,
          error: 'DSH Desktop Bridge runtime.json not found. Please start DeepSeek Harness.',
        }
      }
      try {
        const healthRes = await request('GET', '/v1/health', { auth: false })
        return {
          ok: true,
          httpUrl: cfg.httpUrl,
          wsUrl: cfg.wsUrl,
          started: false,
          health: healthRes,
        }
      } catch (err) {
        return {
          ok: false,
          httpUrl: cfg.httpUrl,
          wsUrl: cfg.wsUrl,
          started: false,
          error: err.message,
        }
      }
    }

    async function health() {
      return await request('GET', '/v1/health', { auth: false })
    }

    async function me() {
      return await request('GET', '/v1/app/me')
    }

    // --- Agent Namespace ---
    const activeSubscriptionsBySession = new Map()
    const agent = {
      async createSession({ preset, title, cwd, role, model, reasoningEffort, scopeKey, hidden, pinned } = {}) {
        return await request('POST', '/v1/agent/sessions', {
          body: { preset, title, cwd, role, model, reasoningEffort, scopeKey, hidden, pinned },
        })
      },
      async listSessions(queryOrScopeKey) {
        const query =
          typeof queryOrScopeKey === 'string'
            ? { scopeKey: queryOrScopeKey }
            : queryOrScopeKey
        return await request('GET', '/v1/agent/sessions', { query })
      },
      async getSessionMessages(sessionId, { maxMessages, throughSeq, beforeSeq } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('GET', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/messages`, {
          query: { maxMessages, throughSeq, beforeSeq },
        })
      },
      async updateSession(sessionId, patch = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('PATCH', `/v1/agent/sessions/${encodeURIComponent(sessionId)}`, {
          body: patch || {},
        })
      },
      async deleteSession(sessionId) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('DELETE', `/v1/agent/sessions/${encodeURIComponent(sessionId)}`)
      },
      async prompt(sessionId, { text, attachments, mode } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('POST', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/prompt`, {
          body: { text, attachments, mode },
        })
      },
      async steer(sessionId, text, { attachments } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await agent.prompt(sessionId, { text, attachments, mode: 'steer' })
      },
      async queue(sessionId, text, { attachments } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await agent.prompt(sessionId, { text, attachments, mode: 'queue' })
      },
      async cancel(sessionId) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('POST', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/cancel`, {
          body: {},
        })
      },
      async getState(sessionId) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('GET', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/state`)
      },
      async getMessages(sessionId, { maxMessages, throughSeq, beforeSeq, cursorOnly } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('GET', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/messages`, {
          query: {
            maxMessages,
            throughSeq,
            beforeSeq,
            ...(cursorOnly ? { cursorOnly: 1 } : {}),
          },
        })
      },
      async getLastReply(sessionId) {
        const res = await agent.getMessages(sessionId, { maxMessages: 20 })
        return typeof res?.lastAssistantText === 'string' ? res.lastAssistantText : ''
      },
      async wait(sessionId, { timeoutMs, afterSeq, maxMessages } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('POST', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/wait`, {
          body: { timeoutMs, afterSeq, maxMessages },
        })
      },
      async askAndWait(sessionId, text, { attachments, mode, timeoutMs, maxMessages, afterSeq } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        if (!text || !String(text).trim()) {
          throw new DSHBridgeError('INVALID_ARG', 'text is required for agent.askAndWait')
        }
        // If caller just subscribed via agent.subscribe(sessionId, ...), briefly wait for
        // WS 'subscribed' confirmation (bounded 600ms) so early streaming deltas are never missed.
        const subReady = activeSubscriptionsBySession.get(sessionId)
        if (subReady) {
          let subTimer = null
          try {
            await Promise.race([
              subReady,
              new Promise((resolve) => {
                subTimer = setTimeout(resolve, 600)
              }),
            ])
          } catch {
            // Never block prompt if WS fails
          } finally {
            if (subTimer) clearTimeout(subTimer)
          }
        }
        let cursorAfterSeq = afterSeq
        if (cursorAfterSeq === undefined) {
          try {
            const pre = await agent.getMessages(sessionId, { maxMessages: 1, cursorOnly: true })
            if (typeof pre?.cursor === 'number') cursorAfterSeq = pre.cursor
          } catch {
            // Optional baseline cursor
          }
        }
        await agent.prompt(sessionId, { text: String(text), attachments, mode })
        const waited = await agent.wait(sessionId, {
          timeoutMs,
          afterSeq: cursorAfterSeq,
          maxMessages,
        })
        return {
          ok: true,
          sessionId,
          reason: waited?.reason || 'idle',
          ...(waited?.turnEndReason ? { turnEndReason: waited.turnEndReason } : {}),
          ...(waited?.blocked === true ? { blocked: true } : {}),
          ...(typeof waited?.error === 'string' && waited.error ? { error: waited.error } : {}),
          state: waited?.state || null,
          replyText: typeof waited?.replyText === 'string' ? waited.replyText : '',
          messages: Array.isArray(waited?.messages) ? waited.messages : [],
          records: Array.isArray(waited?.records) ? waited.records : [],
        }
      },
      async getModelCatalog() {
        return await request('GET', '/v1/agent/model-catalog')
      },
      async selectModel(sessionId, { provider, model, reasoningEffort } = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        if (!provider || !model) {
          throw new DSHBridgeError('INVALID_ARG', 'provider and model are required for agent.selectModel')
        }
        return await request('POST', `/v1/agent/sessions/${encodeURIComponent(sessionId)}/select-model`, {
          body: {
            provider,
            model,
            ...(reasoningEffort ? { reasoningEffort } : {}),
          },
        })
      },
      async listModels() {
        return await request('GET', '/v1/agent/models')
      },
      subscribe(sessionId, onEvent, opts = {}) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        const autoReconnect = opts.autoReconnect !== false
        const baseDelay = Math.max(100, Number(opts.reconnectDelayMs) || 500)
        const maxDelay = Math.max(baseDelay, Number(opts.maxReconnectDelayMs) || 10000)

        let closed = false
        let ws = null
        let attempt = 0
        let reconnectTimer = null
        let readyResolved = false
        let resolveReady = null
        const readyPromise = new Promise((resolve) => {
          resolveReady = (val) => {
            if (readyResolved) return
            readyResolved = true
            resolve(Boolean(val))
          }
        })
        activeSubscriptionsBySession.set(sessionId, readyPromise)

        const connect = async () => {
          if (closed) {
            resolveReady?.(false)
            return
          }
          try {
            const cfg = await resolveConfig(false)
            const WS = getWebSocketCtor()
            const url = buildWsUrl(cfg.wsUrl, cfg.httpUrl, {
              appId: cfg.appId,
              token: cfg.appToken,
              sessionId,
            })
            ws = new WS(url)

            const handleOpen = () => {
              attempt = 0
              try {
                ws.send(JSON.stringify({ type: 'subscribe', sessionId }))
              } catch {
                // ignore if closed immediately
              }
              if (typeof opts.onOpen === 'function') opts.onOpen()
            }

            const handleMessage = (ev) => {
              const raw = typeof ev === 'string' ? ev : ev?.data
              let parsed = raw
              if (typeof raw === 'string') {
                try {
                  parsed = JSON.parse(raw)
                } catch {
                  parsed = { type: 'raw', data: raw }
                }
              }
              if (parsed && typeof parsed === 'object' && parsed.sessionId && parsed.sessionId !== sessionId) {
                return
              }
              if (
                parsed &&
                typeof parsed === 'object' &&
                (parsed.type === 'subscribed' || parsed.type === 'snapshot')
              ) {
                resolveReady?.(true)
              }
              if (typeof onEvent === 'function') {
                onEvent(parsed)
              }
            }

            const handleError = (err) => {
              resolveReady?.(false)
              if (typeof opts.onError === 'function') opts.onError(err)
            }

            const handleClose = (ev) => {
              resolveReady?.(false)
              if (typeof opts.onClose === 'function') opts.onClose(ev)
              if (!closed && autoReconnect) {
                const delay = Math.min(maxDelay, baseDelay * Math.pow(2, attempt))
                attempt += 1
                reconnectTimer = setTimeout(() => {
                  connect()
                }, delay)
              }
            }

            if (typeof ws.addEventListener === 'function') {
              ws.addEventListener('open', handleOpen)
              ws.addEventListener('message', handleMessage)
              ws.addEventListener('error', handleError)
              ws.addEventListener('close', handleClose)
            } else {
              ws.onopen = handleOpen
              ws.onmessage = handleMessage
              ws.onerror = handleError
              ws.onclose = handleClose
            }
          } catch (err) {
            resolveReady?.(false)
            if (typeof opts.onError === 'function') opts.onError(err)
            if (!closed && autoReconnect) {
              const delay = Math.min(maxDelay, baseDelay * Math.pow(2, attempt))
              attempt += 1
              reconnectTimer = setTimeout(() => {
                connect()
              }, delay)
            }
          }
        }

        connect()

        const unsubscribe = () => {
          closed = true
          resolveReady?.(false)
          if (activeSubscriptionsBySession.get(sessionId) === readyPromise) {
            activeSubscriptionsBySession.delete(sessionId)
          }
          if (reconnectTimer) {
            clearTimeout(reconnectTimer)
            reconnectTimer = null
          }
          if (ws) {
            try {
              if (ws.readyState === 1) {
                ws.send(JSON.stringify({ type: 'unsubscribe', sessionId }))
              }
              ws.close()
            } catch {
              // ignore
            }
            ws = null
          }
        }

        unsubscribe.close = unsubscribe
        unsubscribe.unsubscribe = unsubscribe
        unsubscribe.ready = readyPromise
        Object.defineProperty(unsubscribe, 'readyState', {
          get() {
            return ws ? ws.readyState : 3
          },
        })
        return unsubscribe
      },
    }

    // --- STT Continuous Auto-Listen & Audio Capture WebSocket Listener Pool ---
    const autoListenListeners = new Set()
    const audioCaptureListeners = new Set()
    const audioImportListeners = new Set()
    let autoListenWs = null
    let autoListenWsConnecting = false
    let autoListenWsReconnectTimer = null
    let autoListenWsAttempt = 0

    function closeAutoListenWs() {
      if (autoListenWsReconnectTimer) {
        clearTimeout(autoListenWsReconnectTimer)
        autoListenWsReconnectTimer = null
      }
      autoListenWsConnecting = false
      autoListenWsAttempt = 0
      if (autoListenWs) {
        const old = autoListenWs
        autoListenWs = null
        try {
          old.close()
        } catch {
          // ignore
        }
      }
    }

    async function ensureAutoListenWs() {
      if (
        autoListenListeners.size === 0 &&
        audioCaptureListeners.size === 0 &&
        audioImportListeners.size === 0
      ) return
      if (autoListenWs && (autoListenWs.readyState === 0 || autoListenWs.readyState === 1)) return
      if (autoListenWsConnecting) return
      autoListenWsConnecting = true
      try {
        const cfg = await resolveConfig(false)
        if (!cfg.wsUrl && !cfg.httpUrl) {
          autoListenWsConnecting = false
          return
        }
        const WS = getWebSocketCtor()
        const url = buildWsUrl(cfg.wsUrl, cfg.httpUrl, {
          appId: cfg.appId,
          token: cfg.appToken,
        })
        const ws = new WS(url)
        autoListenWs = ws
        autoListenWsConnecting = false

        const handleOpen = () => {
          autoListenWsAttempt = 0
        }

        const handleMessage = (ev) => {
          const raw = typeof ev === 'string' ? ev : ev?.data
          let msg = raw
          if (typeof raw === 'string') {
            try {
              msg = JSON.parse(raw)
            } catch {
              return
            }
          }
          if (!msg || typeof msg !== 'object') return
          if (msg.type === 'stt:auto-listen') {
            for (const listener of Array.from(autoListenListeners)) {
              try {
                listener(msg)
              } catch {
                // isolate listener errors
              }
            }
          } else if (msg.type === 'audio:capture') {
            for (const listener of Array.from(audioCaptureListeners)) {
              try {
                listener(msg)
              } catch {
                // isolate listener errors
              }
            }
          } else if (msg.type === 'audio:import') {
            for (const listener of Array.from(audioImportListeners)) {
              try {
                listener(msg)
              } catch {
                // isolate listener errors
              }
            }
          }
        }

        const handleClose = () => {
          if (autoListenWs === ws) autoListenWs = null
          if (
            (autoListenListeners.size > 0 ||
              audioCaptureListeners.size > 0 ||
              audioImportListeners.size > 0) &&
            !autoListenWsReconnectTimer
          ) {
            const delay = Math.min(10000, 400 * Math.pow(2, autoListenWsAttempt))
            autoListenWsAttempt += 1
            autoListenWsReconnectTimer = setTimeout(() => {
              autoListenWsReconnectTimer = null
              void ensureAutoListenWs()
            }, delay)
          }
        }

        if (typeof ws.addEventListener === 'function') {
          ws.addEventListener('open', handleOpen)
          ws.addEventListener('message', handleMessage)
          ws.addEventListener('close', handleClose)
          ws.addEventListener('error', () => {})
        } else {
          ws.onopen = handleOpen
          ws.onmessage = handleMessage
          ws.onclose = handleClose
          ws.onerror = () => {}
        }
      } catch {
        autoListenWsConnecting = false
      }
    }

    // --- STT Namespace ---
    const stt = {
      async catalog() {
        return await request('GET', '/v1/stt/catalog')
      },
      async recordStart() {
        return await request('POST', '/v1/stt/record/start', { body: {} })
      },
      async recordLevel() {
        return await request('GET', '/v1/stt/record/level')
      },
      async recordStop(opts = {}) {
        return await request('POST', '/v1/stt/record/stop', {
          body: {
            transcribe: opts?.transcribe === true,
            language: opts?.language,
            provider: opts?.provider,
          },
        })
      },
      async recordCancel() {
        return await request('POST', '/v1/stt/record/cancel', { body: {} })
      },
      async startAutoListen(opts = {}) {
        const body = {}
        if (opts && typeof opts === 'object') {
          if (typeof opts.silenceMs === 'number' && Number.isFinite(opts.silenceMs)) {
            body.silenceMs = opts.silenceMs
          }
          if (typeof opts.minSpeechMs === 'number' && Number.isFinite(opts.minSpeechMs)) {
            body.minSpeechMs = opts.minSpeechMs
          }
          if (typeof opts.preRollMs === 'number' && Number.isFinite(opts.preRollMs)) {
            body.preRollMs = opts.preRollMs
          }
          if (typeof opts.speechThreshold === 'number' && Number.isFinite(opts.speechThreshold)) {
            body.speechThreshold = opts.speechThreshold
          }
          if (typeof opts.maxUtteranceMs === 'number' && Number.isFinite(opts.maxUtteranceMs)) {
            body.maxUtteranceMs = opts.maxUtteranceMs
          }
          if (typeof opts.levelIntervalMs === 'number' && Number.isFinite(opts.levelIntervalMs)) {
            body.levelIntervalMs = opts.levelIntervalMs
          }
          if (typeof opts.bargeIn === 'boolean') {
            body.bargeIn = opts.bargeIn
          }
          if (typeof opts.transcribe === 'boolean') {
            body.transcribe = opts.transcribe
          }
          if (typeof opts.includeAudio === 'boolean') {
            body.includeAudio = opts.includeAudio
          }
          if (typeof opts.language === 'string' && opts.language.trim()) {
            body.language = opts.language.trim()
          }
          if (typeof opts.provider === 'string' && opts.provider.trim()) {
            body.provider = opts.provider.trim()
          }
        }
        return await request('POST', '/v1/stt/auto-listen/start', { body })
      },
      async pauseAutoListen() {
        return await request('POST', '/v1/stt/auto-listen/pause', { body: {} })
      },
      async resumeAutoListen() {
        return await request('POST', '/v1/stt/auto-listen/resume', { body: {} })
      },
      async stopAutoListen() {
        return await request('POST', '/v1/stt/auto-listen/stop', { body: {} })
      },
      onAutoListenEvent(listener) {
        if (typeof listener !== 'function') {
          throw new DSHBridgeError('INVALID_ARG', 'listener function is required for stt.onAutoListenEvent')
        }
        autoListenListeners.add(listener)
        void ensureAutoListenWs()
        const unsub = () => {
          autoListenListeners.delete(listener)
          if (
            autoListenListeners.size === 0 &&
            audioCaptureListeners.size === 0 &&
            audioImportListeners.size === 0
          ) {
            closeAutoListenWs()
          }
        }
        unsub.close = unsub
        unsub.unsubscribe = unsub
        return unsub
      },
      async transcribe({ wavBase64, audioBase64, language, provider } = {}) {
        const payloadBase64 = wavBase64 || audioBase64
        if (!payloadBase64) {
          throw new DSHBridgeError('INVALID_ARG', 'wavBase64 is required for stt.transcribe')
        }
        return await request('POST', '/v1/stt/transcribe', {
          body: {
            wavBase64: payloadBase64,
            audioBase64: payloadBase64,
            language,
            provider,
          },
        })
      },
      async transcribeWav(wavDataOrBase64, opts = {}) {
        const wavBase64 =
          typeof wavDataOrBase64 === 'string'
            ? wavDataOrBase64
            : bytesToBase64(wavDataOrBase64)
        return await stt.transcribe({
          wavBase64,
          language: opts?.language,
          provider: opts?.provider,
        })
      },
      async startRecording({ language, provider, targetSampleRate = 16000, onLevel } = {}) {
        if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
          throw new DSHBridgeError('AUDIO_UNAVAILABLE', 'Microphone recording requires a browser/WebView with navigator.mediaDevices.getUserMedia.')
        }
        const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext
        if (!AudioCtx) {
          throw new DSHBridgeError('AUDIO_UNAVAILABLE', 'AudioContext is not available in this runtime.')
        }

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        const audioCtx = new AudioCtx()
        if (audioCtx.state === 'suspended') {
          try { await audioCtx.resume() } catch {}
        }
        const source = audioCtx.createMediaStreamSource(stream)
        const chunks = []
        let recording = true

        // Optional live RMS audio level callback for visual waveform feedback
        let analyser = null
        let levelTimer = null
        if (typeof onLevel === 'function' && typeof audioCtx.createAnalyser === 'function') {
          try {
            analyser = audioCtx.createAnalyser()
            analyser.fftSize = 256
            source.connect(analyser)
            const samples = new Float32Array(analyser.fftSize)
            levelTimer = setInterval(() => {
              if (!recording || !analyser) return
              try {
                analyser.getFloatTimeDomainData(samples)
                let sum = 0
                for (let i = 0; i < samples.length; i += 1) {
                  sum += samples[i] * samples[i]
                }
                const rms = Math.sqrt(sum / Math.max(1, samples.length))
                onLevel(Math.min(1, rms * 5))
              } catch {}
            }, 65)
          } catch {
            analyser = null
          }
        }

        // Use MediaRecorder when supported, falling back to PCM capture
        const useMediaRecorder = typeof globalThis.MediaRecorder === 'function'
        let recorder = null
        let processor = null

        if (useMediaRecorder) {
          recorder = new globalThis.MediaRecorder(stream)
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) chunks.push(ev.data)
          }
          recorder.start()
        } else {
          processor = audioCtx.createScriptProcessor(4096, 1, 1)
          processor.onaudioprocess = (ev) => {
            if (!recording) return
            chunks.push(new Float32Array(ev.inputBuffer.getChannelData(0)))
          }
          source.connect(processor)
          processor.connect(audioCtx.destination)
        }

        const cleanup = async () => {
          recording = false
          if (levelTimer) {
            clearInterval(levelTimer)
            levelTimer = null
          }
          if (analyser) {
            try { analyser.disconnect() } catch {}
            analyser = null
          }
          try {
            stream.getTracks().forEach((t) => t.stop())
          } catch {}
          if (processor) {
            try {
              source.disconnect()
              processor.disconnect()
            } catch {}
          }
          try {
            await audioCtx.close()
          } catch {}
        }

        return {
          get isRecording() {
            return recording
          },
          async cancel() {
            if (recorder && recorder.state !== 'inactive') {
              try {
                recorder.stop()
              } catch {}
            }
            await cleanup()
          },
          async stop() {
            if (!recording) {
              throw new DSHBridgeError('INVALID_STATE', 'Recording is already stopped.')
            }
            recording = false
            let wavBytes

            try {
              if (useMediaRecorder && recorder) {
                const blob = await new Promise((resolve, reject) => {
                  recorder.onstop = () => resolve(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }))
                  recorder.onerror = (e) => reject(e.error || new Error('MediaRecorder error'))
                  if (recorder.state !== 'inactive') recorder.stop()
                  else resolve(new Blob(chunks))
                })
                const arrayBuf = await blob.arrayBuffer()
                if (arrayBuf.byteLength < 64) {
                  throw new DSHBridgeError('RECORDING_TOO_SHORT', 'RECORDING_TOO_SHORT')
                }
                const decoded = await audioCtx.decodeAudioData(arrayBuf)
                if (decoded.duration < 0.25) {
                  throw new DSHBridgeError('RECORDING_TOO_SHORT', 'RECORDING_TOO_SHORT')
                }
                const mono = mixToMono(decoded)
                wavBytes = encodePcm16Wav(mono, decoded.sampleRate, targetSampleRate)
              } else {
                let totalLen = 0
                for (const c of chunks) totalLen += c.length
                const merged = new Float32Array(totalLen)
                let offset = 0
                for (const c of chunks) {
                  merged.set(c, offset)
                  offset += c.length
                }
                if (merged.length / (audioCtx.sampleRate || 48000) < 0.25) {
                  throw new DSHBridgeError('RECORDING_TOO_SHORT', 'RECORDING_TOO_SHORT')
                }
                wavBytes = encodePcm16Wav(merged, audioCtx.sampleRate, targetSampleRate)
              }
            } finally {
              await cleanup()
            }

            const wavBase64 = bytesToBase64(wavBytes)
            return await stt.transcribe({ wavBase64, language, provider })
          },
        }
      },
      async recordAndTranscribe(opts = {}) {
        const durationMs = opts.durationMs != null ? Number(opts.durationMs) : opts.signal ? 0 : 5000
        const handle = await stt.startRecording(opts)
        return await new Promise((resolve, reject) => {
          let settled = false
          const finish = async () => {
            if (settled) return
            settled = true
            try {
              resolve(await handle.stop())
            } catch (err) {
              reject(err)
            }
          }

          if (opts.signal) {
            if (opts.signal.aborted) {
              finish()
              return
            }
            opts.signal.addEventListener('abort', finish, { once: true })
          }
          if (durationMs > 0) {
            setTimeout(finish, durationMs)
          }
        })
      },
    }

    // --- Multi-Track Audio Capture, Import/Transcribe & Range Streaming Namespace ---
    const audio = {
      async listSources() {
        return await request('GET', '/v1/audio/sources')
      },
      async startCapture(opts = {}) {
        const body = {}
        if (opts && typeof opts === 'object') {
          if (opts.source === 'mic' || opts.source === 'system' || opts.source === 'both') {
            body.source = opts.source
          }
          if (typeof opts.recordId === 'string' && opts.recordId.trim()) {
            body.recordId = opts.recordId.trim()
          }
          if (typeof opts.targetPid === 'number' && Number.isFinite(opts.targetPid) && opts.targetPid > 0) {
            body.targetPid = Math.floor(opts.targetPid)
          }
          if (typeof opts.silenceMs === 'number' && Number.isFinite(opts.silenceMs)) {
            body.silenceMs = opts.silenceMs
          }
          if (typeof opts.maxSegmentMs === 'number' && Number.isFinite(opts.maxSegmentMs)) {
            body.maxSegmentMs = opts.maxSegmentMs
          }
          if (typeof opts.transcribe === 'boolean') {
            body.transcribe = opts.transcribe
          }
          if (typeof opts.language === 'string' && opts.language.trim()) {
            body.language = opts.language.trim()
          }
          if (typeof opts.provider === 'string' && opts.provider.trim()) {
            body.provider = opts.provider.trim()
          }
        }
        return await request('POST', '/v1/audio/capture/start', { body })
      },
      async pauseCapture() {
        return await request('POST', '/v1/audio/capture/pause', { body: {} })
      },
      async resumeCapture() {
        return await request('POST', '/v1/audio/capture/resume', { body: {} })
      },
      async stopCapture() {
        return await request('POST', '/v1/audio/capture/stop', { body: {} })
      },
      async cancelCapture() {
        return await request('POST', '/v1/audio/capture/cancel', { body: {} })
      },
      async getCaptureStatus() {
        return await request('GET', '/v1/audio/capture/status')
      },
      onCaptureEvent(listener) {
        if (typeof listener !== 'function') {
          throw new DSHBridgeError('INVALID_ARG', 'listener function is required for audio.onCaptureEvent')
        }
        audioCaptureListeners.add(listener)
        void ensureAutoListenWs()
        const unsub = () => {
          audioCaptureListeners.delete(listener)
          if (
            autoListenListeners.size === 0 &&
            audioCaptureListeners.size === 0 &&
            audioImportListeners.size === 0
          ) {
            closeAutoListenWs()
          }
        }
        unsub.close = unsub
        unsub.unsubscribe = unsub
        return unsub
      },
      async uploadFile(fileOrBytes, fileName, opts = {}) {
        const cfg = await resolveConfig(false)
        const name =
          (typeof fileName === 'string' && fileName.trim()) ||
          (fileOrBytes && typeof fileOrBytes.name === 'string' && fileOrBytes.name) ||
          'audio.bin'
        const qs = new URLSearchParams({ fileName: name })
        if (opts && typeof opts.recordId === 'string' && opts.recordId.trim()) {
          qs.set('recordId', opts.recordId.trim())
        }
        const url = `${cfg.httpUrl}/v1/audio/upload?${qs.toString()}`
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cfg.appToken}`,
            'X-DSH-App-Id': cfg.appId,
            'Content-Type': 'application/octet-stream',
          },
          body: fileOrBytes,
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || data.ok === false) {
          throw new DSHBridgeError(
            data.code || `HTTP_${res.status}`,
            data.error || `Audio upload failed (HTTP ${res.status})`,
            { status: res.status, details: data },
          )
        }
        return data
      },
      async importAndTranscribe(opts = {}) {
        if (!opts || typeof opts.filePath !== 'string' || !opts.filePath.trim()) {
          throw new DSHBridgeError('INVALID_ARG', 'filePath is required for audio.importAndTranscribe')
        }
        return await request('POST', '/v1/audio/import-transcribe', {
          body: {
            filePath: opts.filePath.trim(),
            ...(typeof opts.recordId === 'string' && opts.recordId.trim() ? { recordId: opts.recordId.trim() } : {}),
            ...(typeof opts.jobId === 'string' && opts.jobId.trim() ? { jobId: opts.jobId.trim() } : {}),
            ...(typeof opts.language === 'string' && opts.language.trim() ? { language: opts.language.trim() } : {}),
            ...(typeof opts.provider === 'string' && opts.provider.trim() ? { provider: opts.provider.trim() } : {}),
            ...(typeof opts.copyOriginal === 'boolean' ? { copyOriginal: opts.copyOriginal } : {}),
          },
          timeoutMs: 600_000,
        })
      },
      onImportEvent(listener) {
        if (typeof listener !== 'function') {
          throw new DSHBridgeError('INVALID_ARG', 'listener function is required for audio.onImportEvent')
        }
        audioImportListeners.add(listener)
        void ensureAutoListenWs()
        const unsub = () => {
          audioImportListeners.delete(listener)
          if (
            autoListenListeners.size === 0 &&
            audioCaptureListeners.size === 0 &&
            audioImportListeners.size === 0
          ) {
            closeAutoListenWs()
          }
        }
        unsub.close = unsub
        unsub.unsubscribe = unsub
        return unsub
      },
      async getStreamUrl(relOrDataPath) {
        const cfg = await resolveConfig(false)
        const qs = new URLSearchParams({
          path: String(relOrDataPath || ''),
          appId: cfg.appId,
          token: cfg.appToken,
        })
        return `${cfg.httpUrl}/v1/audio/stream?${qs.toString()}`
      },
      async openPermissionSettings(permission) {
        return await request('POST', '/v1/helper/permissions/open', {
          body: { permission },
        })
      },
    }

    // --- TTS Namespace ---
    const tts = {
      async synthesize({ text, voice, format, provider, rate } = {}) {
        if (!text || !String(text).trim()) {
          throw new DSHBridgeError('INVALID_ARG', 'text is required for tts.synthesize')
        }
        return await request('POST', '/v1/tts/synthesize', {
          body: { text: String(text), voice, format, provider, rate },
          expectBinary: true,
        })
      },
      async speak(text, opts = {}) {
        const res = await tts.synthesize({
          text,
          voice: opts.voice,
          format: opts.format || 'wav',
          provider: opts.provider,
          rate: opts.rate,
        })
        const audioBase64 = res?.audioBase64 || res?.wavBase64
        if (!audioBase64) {
          throw new DSHBridgeError('TTS_EMPTY', 'Bridge TTS response did not include audio data.')
        }
        const mimeType = res?.mimeType || (res?.format === 'mp3' ? 'audio/mpeg' : 'audio/wav')

        if (typeof globalThis.Audio === 'function') {
          const audio = new globalThis.Audio(`data:${mimeType};base64,${audioBase64}`)
          if (opts.volume != null) audio.volume = Math.max(0, Math.min(1, Number(opts.volume)))
          return await new Promise((resolve, reject) => {
            const onAbort = () => {
              try {
                audio.pause()
                audio.currentTime = 0
              } catch {}
              resolve({ ok: true, aborted: true })
            }
            if (opts.signal) {
              if (opts.signal.aborted) return onAbort()
              opts.signal.addEventListener('abort', onAbort, { once: true })
            }
            audio.onended = () => resolve({ ok: true, mimeType })
            audio.onerror = () => reject(new DSHBridgeError('AUDIO_PLAYBACK_ERROR', 'Failed to play synthesized TTS audio.'))
            const p = audio.play()
            if (p && typeof p.catch === 'function') {
              p.catch((err) => reject(new DSHBridgeError('AUDIO_PLAYBACK_ERROR', err?.message || 'Audio playback blocked.')))
            }
          })
        }

        const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext
        if (AudioCtx) {
          const ctx = new AudioCtx()
          const bytes = base64ToBytes(audioBase64)
          const decoded = await ctx.decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength))
          const src = ctx.createBufferSource()
          src.buffer = decoded
          src.connect(ctx.destination)
          return await new Promise((resolve) => {
            src.onended = () => {
              ctx.close().catch(() => {})
              resolve({ ok: true, mimeType })
            }
            src.start(0)
          })
        }

        throw new DSHBridgeError('AUDIO_UNAVAILABLE', 'Audio playback is only supported in a browser or WKWebView environment.')
      },
    }

    // --- CUA Namespace ---
    const cua = {
      async status() {
        return await request('GET', '/v1/cua/status')
      },
      async run({ code, action, params } = {}) {
        return await request('POST', '/v1/cua/run', {
          body: { code, action, params },
        })
      },
    }

    // --- Schedule Namespace ---
    const schedule = {
      async list(query) {
        return await request('GET', '/v1/schedule/list', { query })
      },
      async create(spec) {
        return await request('POST', '/v1/schedule/create', { body: spec || {} })
      },
      async update(id, patch) {
        if (!id) throw new DSHBridgeError('INVALID_ARG', 'schedule id is required')
        return await request('POST', '/v1/schedule/update', {
          body: { id, ...(patch || {}), patch: patch || {} },
        })
      },
      async delete(id) {
        if (!id) throw new DSHBridgeError('INVALID_ARG', 'schedule id is required')
        return await request('DELETE', `/v1/schedule/${encodeURIComponent(id)}`)
      },
    }

    // --- Skills & MCP ---
    const skills = {
      async list() {
        return await request('GET', '/v1/skills/list')
      },
    }

    const mcp = {
      async list() {
        return await request('GET', '/v1/mcp/list')
      },
    }

    // --- Native Shell Proxy Helpers ---
    function callNative(ns, method, args) {
      const native = getNative()
      const fn = native?.[ns]?.[method]
      if (typeof fn === 'function') {
        return fn.apply(native[ns], args)
      }
      return Promise.reject(
        new DSHBridgeError(
          'NATIVE_SHELL_UNAVAILABLE',
          `DSHApp.${ns}.${method}() is only available inside the macOS DSH App native shell (window.dshNative not found).`
        )
      )
    }

    function listenNative(ns, method, cb) {
      const native = getNative()
      const fn = native?.[ns]?.[method]
      if (typeof fn === 'function') {
        return fn.call(native[ns], cb)
      }
      if (typeof console !== 'undefined' && typeof console.warn === 'function') {
        console.warn(`[DSHApp] ${ns}.${method}() called outside native shell; listener is a no-op.`)
      }
      return () => {}
    }

    const windowApi = {
      show: () => callNative('window', 'show', []),
      hide: () => callNative('window', 'hide', []),
      focus: () => callNative('window', 'focus', []),
      setTitle: (title) => callNative('window', 'setTitle', [title]),
      setSize: (w, h, opts) => callNative('window', 'setSize', [w, h, opts]),
      center: () => callNative('window', 'center', []),
      minimize: () => callNative('window', 'minimize', []),
      close: (opts) => callNative('window', 'close', [opts]),
      startDrag: () => callNative('window', 'startDrag', []),
      setMovable: (flag) => callNative('window', 'setMovable', [flag]),
      setAlwaysOnTop: (flag) => callNative('window', 'setAlwaysOnTop', [flag]),
      setLevel: (level) => callNative('window', 'setLevel', [level]),
    }

    function getHelperFloating() {
      if (typeof globalThis !== 'undefined' && globalThis.dshFloating) {
        return globalThis.dshFloating
      }
      return null
    }

    const resolveFloatingWindowId = (explicitWindowId) => {
      if (typeof explicitWindowId === 'string' && explicitWindowId.trim()) {
        return explicitWindowId.trim()
      }
      const hf = getHelperFloating()
      if (typeof hf?.windowId === 'string' && hf.windowId.trim()) {
        return hf.windowId.trim()
      }
      return undefined
    }

    const floatingApi = {
      open: (opts = {}) => request('POST', '/v1/floating/open', { body: opts || {} }),
      show: (opts = {}) => {
        const hasExplicitWinId =
          typeof opts?.windowId === 'string' && opts.windowId.trim().length > 0
        if (!hasExplicitWinId && getNative()?.floating?.show) {
          return callNative('floating', 'show', [opts])
        }
        if (opts && (opts.entry || opts.url)) {
          return request('POST', '/v1/floating/open', { body: opts })
        }
        const targetWindowId = resolveFloatingWindowId(opts?.windowId)
        return request('POST', '/v1/floating/show', {
          body: {
            ...(opts && typeof opts === 'object' ? opts : {}),
            ...(targetWindowId ? { windowId: targetWindowId } : {}),
          },
        })
      },
      hide: (opts = {}) => {
        const explicitWinId =
          typeof opts?.windowId === 'string' && opts.windowId.trim()
            ? opts.windowId.trim()
            : undefined
        const hf = getHelperFloating()
        if (hf?.hide && (!explicitWinId || explicitWinId === hf.windowId)) {
          return Promise.resolve(hf.hide())
        }
        if (!explicitWinId && getNative()?.floating?.hide) {
          return callNative('floating', 'hide', [])
        }
        const targetWindowId = resolveFloatingWindowId(explicitWinId)
        return request('POST', '/v1/floating/hide', {
          body: {
            ...(targetWindowId ? { windowId: targetWindowId } : {}),
          },
        })
      },
      toggle: (opts) => {
        if (opts === undefined && getNative()?.floating?.toggle) {
          return callNative('floating', 'toggle', [])
        }
        return request('POST', '/v1/floating/toggle', { body: opts || {} })
      },
      resize: (width, height, opts = {}) => {
        const explicitWinId =
          typeof opts?.windowId === 'string' && opts.windowId.trim()
            ? opts.windowId.trim()
            : undefined
        const hasPosition =
          (typeof opts?.x === 'number' && Number.isFinite(opts.x)) ||
          (typeof opts?.y === 'number' && Number.isFinite(opts.y))
        const hf = getHelperFloating()
        if (
          hf?.resize &&
          !hasPosition &&
          (!explicitWinId || explicitWinId === hf.windowId)
        ) {
          return Promise.resolve(hf.resize(width, height))
        }
        const targetWindowId = resolveFloatingWindowId(explicitWinId)
        return request('POST', '/v1/floating/resize', {
          body: {
            width,
            height,
            animate: opts?.animate !== false,
            ...(targetWindowId ? { windowId: targetWindowId } : {}),
            ...(typeof opts?.x === 'number' && Number.isFinite(opts.x) ? { x: opts.x } : {}),
            ...(typeof opts?.y === 'number' && Number.isFinite(opts.y) ? { y: opts.y } : {}),
          },
        })
      },
      close: (opts = {}) => {
        const closeAll = opts?.closeAll === true
        const explicitWinId =
          typeof opts?.windowId === 'string' && opts.windowId.trim()
            ? opts.windowId.trim()
            : undefined
        const hf = getHelperFloating()
        if (!closeAll && hf?.close && (!explicitWinId || explicitWinId === hf.windowId)) {
          return Promise.resolve(hf.close())
        }
        const targetWindowId = closeAll ? undefined : resolveFloatingWindowId(explicitWinId)
        return request('POST', '/v1/floating/close', {
          body: {
            ...(targetWindowId ? { windowId: targetWindowId } : {}),
            ...(closeAll ? { closeAll: true } : {}),
          },
        })
      },
      setPosition: (x, y, opts = {}) => {
        if (
          typeof x !== 'number' ||
          !Number.isFinite(x) ||
          typeof y !== 'number' ||
          !Number.isFinite(y)
        ) {
          return Promise.reject(
            new DSHBridgeError('INVALID_ARG', 'Valid finite x and y are required for floating.setPosition'),
          )
        }
        const explicitWinId =
          typeof opts?.windowId === 'string' && opts.windowId.trim()
            ? opts.windowId.trim()
            : undefined
        const hf = getHelperFloating()
        if (hf?.setPosition && (!explicitWinId || explicitWinId === hf.windowId)) {
          return Promise.resolve(hf.setPosition(x, y))
        }
        const targetWindowId = resolveFloatingWindowId(explicitWinId)
        return request('POST', '/v1/floating/set-position', {
          body: {
            x,
            y,
            ...(targetWindowId ? { windowId: targetWindowId } : {}),
          },
        })
      },
      setFrame: (frame) => callNative('floating', 'setFrame', [frame]),
      setAlwaysOnTop: (flag) => callNative('floating', 'setAlwaysOnTop', [flag]),
      load: (relPath) => callNative('floating', 'load', [relPath]),
    }

    const trayApi = {
      setVisible: (visible) => callNative('tray', 'setVisible', [visible]),
      setTitle: (title) => callNative('tray', 'setTitle', [title]),
      setTooltip: (tooltip) => callNative('tray', 'setTooltip', [tooltip]),
      setIcon: (icon) => callNative('tray', 'setIcon', [icon]),
      setMenu: (items) => callNative('tray', 'setMenu', [items]),
      onMenuClick: (cb) => listenNative('tray', 'onMenuClick', cb),
    }

    const notifyApi = {
      send: (opts) => callNative('notify', 'send', [opts]),
      onClick: (cb) => listenNative('notify', 'onClick', cb),
    }

    // Shared Bridge event WebSocket for hotkey / floating events in embedded iframe & floating panels
    const hotkeyListeners = new Set()
    let eventWs = null
    let eventWsTimer = null

    const closeEventWsIfIdle = () => {
      if (hotkeyListeners.size > 0) return
      if (eventWsTimer) {
        clearTimeout(eventWsTimer)
        eventWsTimer = null
      }
      if (eventWs) {
        try {
          eventWs.close()
        } catch {}
        eventWs = null
      }
    }

    const ensureEventWs = async () => {
      if (eventWs || hotkeyListeners.size === 0) return
      try {
        const cfg = await resolveConfig(false)
        if (!cfg.httpUrl && !cfg.wsUrl) return
        const WS = getWebSocketCtor()
        const url = buildWsUrl(cfg.wsUrl, cfg.httpUrl, {
          appId: cfg.appId,
          token: cfg.appToken,
        })
        const ws = new WS(url)
        eventWs = ws
        const onMsg = (ev) => {
          const raw = typeof ev === 'string' ? ev : ev?.data
          let parsed = raw
          if (typeof raw === 'string') {
            try {
              parsed = JSON.parse(raw)
            } catch {
              return
            }
          }
          if (parsed && typeof parsed === 'object' && parsed.type === 'hotkey:triggered') {
            for (const fn of hotkeyListeners) {
              try {
                fn({
                  id: parsed.bindingId || parsed.id || '',
                  bindingId: parsed.bindingId || parsed.id || '',
                  appId: parsed.appId || cfg.appId,
                  action: parsed.action || 'custom',
                  shortcut: parsed.shortcut || '',
                  phase: parsed.phase || 'down',
                })
              } catch {}
            }
          }
        }
        const onClose = () => {
          if (eventWs === ws) eventWs = null
          if (hotkeyListeners.size > 0 && !eventWsTimer) {
            eventWsTimer = setTimeout(() => {
              eventWsTimer = null
              void ensureEventWs()
            }, 1000)
          }
        }
        if (typeof ws.addEventListener === 'function') {
          ws.addEventListener('message', onMsg)
          ws.addEventListener('close', onClose)
          ws.addEventListener('error', () => {})
        } else {
          ws.onmessage = onMsg
          ws.onclose = onClose
          ws.onerror = () => {}
        }
      } catch {
        // non-fatal if WebSocket is unavailable in current runtime
      }
    }

    const hotkeyApi = {
      register: (id, shortcut) => callNative('hotkey', 'register', [id, shortcut]),
      unregister: (id) => callNative('hotkey', 'unregister', [id]),
      onTrigger: (cb) => {
        if (typeof cb !== 'function') return () => {}
        const native = getNative()
        if (typeof native?.hotkey?.onTrigger === 'function') {
          return native.hotkey.onTrigger(cb)
        }
        hotkeyListeners.add(cb)
        void ensureEventWs()
        return () => {
          hotkeyListeners.delete(cb)
          closeEventWsIfIdle()
        }
      },
    }

    const systemApi = {
      async openExternal(url) {
        const native = getNative()
        if (typeof native?.system?.openExternal === 'function') {
          return await native.system.openExternal(url)
        }
        return await request('POST', '/v1/system/open-external', { body: { url } })
      },
      async copyText(text) {
        const native = getNative()
        if (typeof native?.system?.copyText === 'function') {
          return await native.system.copyText(text)
        }
        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(String(text ?? ''))
          return { ok: true }
        }
        return await callNative('system', 'copyText', [text])
      },
      async readClipboard() {
        const native = getNative()
        if (typeof native?.system?.readClipboard === 'function') {
          return await native.system.readClipboard()
        }
        if (typeof navigator !== 'undefined' && navigator.clipboard?.readText) {
          return await navigator.clipboard.readText()
        }
        return await callNative('system', 'readClipboard', [])
      },
      async pickFile(opts = {}) {
        const native = getNative()
        if (typeof native?.system?.pickFile === 'function') {
          return await native.system.pickFile(opts)
        }
        return await request('POST', '/v1/system/pick-file', { body: opts || {} })
      },
      async saveFile(opts = {}) {
        const native = getNative()
        if (typeof native?.system?.saveFile === 'function') {
          return await native.system.saveFile(opts)
        }
        return await request('POST', '/v1/system/save-file', { body: opts || {} })
      },
      async readFile(opts) {
        const native = getNative()
        if (typeof native?.system?.readFile === 'function') {
          return await native.system.readFile(opts)
        }
        const payload = typeof opts === 'string' ? { path: opts } : (opts || {})
        return await request('POST', '/v1/system/read-file', { body: payload })
      },
      async writeFile(opts, contentArg, extraOpts) {
        const payload =
          typeof opts === 'string'
            ? {
                path: opts,
                content: contentArg !== undefined ? String(contentArg) : '',
                ...(extraOpts && typeof extraOpts === 'object' ? extraOpts : {}),
              }
            : (opts || {})
        const native = getNative()
        if (typeof native?.system?.writeFile === 'function') {
          return await native.system.writeFile(payload)
        }
        return await request('POST', '/v1/system/write-file', { body: payload })
      },
      async listDir(opts) {
        const native = getNative()
        if (typeof native?.system?.listDir === 'function') {
          return await native.system.listDir(opts)
        }
        const payload = typeof opts === 'string' ? { path: opts } : (opts || {})
        return await request('POST', '/v1/system/list-dir', { body: payload })
      },
      async deleteFile(opts) {
        const native = getNative()
        if (typeof native?.system?.deleteFile === 'function') {
          return await native.system.deleteFile(opts)
        }
        const payload = typeof opts === 'string' ? { path: opts } : (opts || {})
        return await request('POST', '/v1/system/delete-file', { body: payload })
      },
      async renameFile(opts) {
        const native = getNative()
        if (typeof native?.system?.renameFile === 'function') {
          return await native.system.renameFile(opts)
        }
        return await request('POST', '/v1/system/rename-file', { body: opts || {} })
      },
      async mkdir(opts) {
        const native = getNative()
        if (typeof native?.system?.mkdir === 'function') {
          return await native.system.mkdir(opts)
        }
        const payload = typeof opts === 'string' ? { path: opts } : (opts || {})
        return await request('POST', '/v1/system/mkdir', { body: payload })
      },
      async revealInFinder(path) {
        const native = getNative()
        if (typeof native?.system?.revealInFinder === 'function') {
          return await native.system.revealInFinder(path)
        }
        return await request('POST', '/v1/system/reveal-in-finder', { body: { path } })
      },
      getFileUrlSync(filePath) {
        return buildFileUrlFromConfig(getSyncConfig(), filePath)
      },
      async getFileUrl(filePath) {
        const syncHit = buildFileUrlFromConfig(getSyncConfig(), filePath)
        if (syncHit) return syncHit
        const cfg = await resolveConfig(false)
        return buildFileUrlFromConfig(cfg, filePath)
      },
      quit: () => callNative('system', 'quit', []),
    }

    // Eagerly warm runtime config in native shell so synchronous helpers (like getFileUrlSync)
    // work immediately on first render without waiting for the first Bridge RPC.
    if (getNative()?.dsh?.getRuntimeConfig && !state.httpUrl) {
      void resolveConfig(false).catch(() => {})
    }

    // --- Direct Stateless LLM Namespace (Zero-Session) ---
    const llmApi = {
      async getModels() {
        return await request('GET', '/v1/llm/models')
      },
      async complete(opts = {}) {
        const body = {
          role: opts.role === 'auxiliary' ? 'auxiliary' : opts.role === 'primary' ? 'primary' : undefined,
          model: opts.model,
          reasoningEffort:
            typeof opts.reasoningEffort === 'string' && opts.reasoningEffort.trim()
              ? opts.reasoningEffort.trim()
              : undefined,
          system: opts.system,
          prompt: opts.prompt,
          messages: opts.messages,
          images: opts.images,
          allowImageFallback:
            opts.allowImageFallback === true
              ? true
              : opts.allowImageFallback === false
                ? false
                : undefined,
          temperature: opts.temperature,
          maxTokens: opts.maxTokens,
          stop: opts.stop,
          json: opts.json === true ? true : undefined,
          responseFormat: opts.responseFormat,
          jsonSchema: opts.jsonSchema,
          jsonMaxRetries: opts.jsonMaxRetries,
        }
        return await request('POST', '/v1/llm/complete', {
          body,
          signal: opts.signal,
        })
      },
      async stream(opts = {}, onChunk) {
        let cfg = await resolveConfig(false)
        if (!cfg.httpUrl && getNative()?.dsh?.ensureRunning) {
          const ensured = await silentEnsureOnce()
          if (ensured && ensured.ok) {
            cfg = await resolveConfig(true)
          }
        }
        if (!cfg.httpUrl) {
          throw new DSHBridgeError(
            'BRIDGE_NOT_RUNNING',
            'DSH Desktop Bridge URL not found. Call DSHApp.ensureDSH() or ensure DeepSeek Harness is running.'
          )
        }
        const base = normalizeBaseUrl(cfg.httpUrl)
        const url = `${base}/v1/llm/stream`
        const headers = {
          Accept: 'text/event-stream',
          'Content-Type': 'application/json',
        }
        if (cfg.appToken) headers['Authorization'] = `Bearer ${cfg.appToken}`
        if (cfg.appId) headers['X-DSH-App-Id'] = cfg.appId

        const payload = {
          role: opts.role === 'auxiliary' ? 'auxiliary' : opts.role === 'primary' ? 'primary' : undefined,
          model: opts.model,
          reasoningEffort:
            typeof opts.reasoningEffort === 'string' && opts.reasoningEffort.trim()
              ? opts.reasoningEffort.trim()
              : undefined,
          system: opts.system,
          prompt: opts.prompt,
          messages: opts.messages,
          images: opts.images,
          allowImageFallback:
            opts.allowImageFallback === true
              ? true
              : opts.allowImageFallback === false
                ? false
                : undefined,
          temperature: opts.temperature,
          maxTokens: opts.maxTokens,
          stop: opts.stop,
          json: opts.json === true ? true : undefined,
          responseFormat: opts.responseFormat,
          jsonSchema: opts.jsonSchema,
        }

        const fetchFn = getFetch()
        const res = await fetchFn(url, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
          signal: opts.signal,
        })

        if (!res.ok) {
          const ct = (res.headers?.get?.('content-type') || '').toLowerCase()
          let errPayload
          try {
            errPayload = ct.includes('application/json') ? await res.json() : await res.text()
          } catch {
            errPayload = res.statusText
          }
          const msg =
            (errPayload && typeof errPayload === 'object' && (errPayload.error || errPayload.message)) ||
            (typeof errPayload === 'string' && errPayload) ||
            `Bridge HTTP ${res.status}`
          const code =
            (errPayload && typeof errPayload === 'object' && errPayload.code) ||
            (res.status === 401 ? 'UNAUTHORIZED' : res.status === 403 ? 'FORBIDDEN' : 'HTTP_ERROR')
          throw new DSHBridgeError(code, msg, res.status, errPayload)
        }

        let fullText = ''
        let fullReasoning = ''
        let finishReason = 'stop'
        let usage = undefined
        let resolvedModel = opts.model || { provider: '', model: '' }
        let imageFallbackUsed = false
        let streamError = null

        const emitChunk = (chunk) => {
          if (!chunk || typeof chunk !== 'object') return
          if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
            fullText += chunk.text
          } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') {
            fullReasoning += chunk.text
          } else if (chunk.type === 'usage' && chunk.usage) {
            usage = chunk.usage
          } else if (chunk.type === 'done') {
            if (typeof chunk.text === 'string') fullText = chunk.text
            if (typeof chunk.reasoning === 'string') fullReasoning = chunk.reasoning
            if (typeof chunk.finishReason === 'string') finishReason = chunk.finishReason
            if (chunk.usage) usage = chunk.usage
            if (chunk.model) resolvedModel = chunk.model
            if (chunk.imageFallbackUsed === true) imageFallbackUsed = true
          } else if (chunk.type === 'error') {
            streamError = new DSHBridgeError(
              chunk.code || 'LLM_STREAM_ERROR',
              chunk.error || 'LLM stream failed',
              500,
              chunk
            )
          }
          if (typeof onChunk === 'function') {
            onChunk(chunk)
          }
        }

        const processBlock = (block) => {
          const lines = block.split(/\r?\n/)
          const dataLines = []
          for (const line of lines) {
            if (line.startsWith('data:')) {
              dataLines.push(line.slice(5).trimStart())
            }
          }
          if (dataLines.length === 0) return
          const raw = dataLines.join('\n').trim()
          if (!raw || raw === '[DONE]') return
          try {
            emitChunk(JSON.parse(raw))
          } catch {
            // ignore malformed SSE chunk
          }
        }

        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader()
          const decoder = new TextDecoder()
          let buffer = ''
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            buffer += decoder.decode(value, { stream: true })
            let sepIdx
            while ((sepIdx = buffer.search(/\r?\n\r?\n/)) !== -1) {
              const block = buffer.slice(0, sepIdx)
              const m = /^\r?\n\r?\n/.exec(buffer.slice(sepIdx))
              buffer = buffer.slice(sepIdx + (m ? m[0].length : 2))
              processBlock(block)
            }
          }
          buffer += decoder.decode()
          if (buffer.trim()) processBlock(buffer)
        } else {
          const text = await res.text()
          for (const block of text.split(/\r?\n\r?\n/)) {
            if (block.trim()) processBlock(block)
          }
        }

        if (streamError) {
          throw streamError
        }

        return {
          ok: true,
          text: fullText,
          ...(imageFallbackUsed ? { imageFallbackUsed: true } : {}),
          ...(fullReasoning ? { reasoning: fullReasoning } : {}),
          finishReason,
          ...(usage ? { usage } : {}),
          model: resolvedModel,
        }
      },
    }

    // --- OCR Namespace ---
    const ocrApi = {
      async recognize(opts = {}) {
        const filePath = typeof opts?.filePath === 'string' ? opts.filePath.trim() : ''
        const base64 = typeof opts?.base64 === 'string' ? opts.base64.trim() : ''
        const dataUrl = typeof opts?.dataUrl === 'string' ? opts.dataUrl.trim() : ''
        if (!filePath && !base64 && !dataUrl) {
          throw new DSHBridgeError(
            'INVALID_ARG',
            'One of filePath, base64, or dataUrl is required for ocr.recognize',
          )
        }
        const body = {
          ...(filePath ? { filePath } : {}),
          ...(base64 ? { base64 } : {}),
          ...(dataUrl ? { dataUrl } : {}),
          ...(typeof opts.fileName === 'string' && opts.fileName.trim()
            ? { fileName: opts.fileName.trim() }
            : {}),
          ...(typeof opts.mimeType === 'string' && opts.mimeType.trim()
            ? { mimeType: opts.mimeType.trim() }
            : {}),
          ...(typeof opts.purpose === 'string' && opts.purpose.trim()
            ? { purpose: opts.purpose.trim() }
            : {}),
          ...(opts.engine === 'deepseek' || opts.engine === 'apple' || opts.engine === 'auto'
            ? { engine: opts.engine }
            : {}),
          ...(Array.isArray(opts.languages)
            ? { languages: opts.languages.filter((l) => typeof l === 'string' && l.trim()) }
            : {}),
          ...(opts.recognitionLevel === 'accurate' || opts.recognitionLevel === 'fast'
            ? { recognitionLevel: opts.recognitionLevel }
            : {}),
          ...(typeof opts.usesLanguageCorrection === 'boolean'
            ? { usesLanguageCorrection: opts.usesLanguageCorrection }
            : {}),
          ...(typeof opts.timeoutMs === 'number' && Number.isFinite(opts.timeoutMs)
            ? { timeoutMs: opts.timeoutMs }
            : {}),
        }
        return await request('POST', '/v1/ocr', {
          body,
          signal: opts.signal,
        })
      },

      async recognizeLocal(opts = {}) {
        const filePath = typeof opts?.filePath === 'string' ? opts.filePath.trim() : ''
        const base64 = typeof opts?.base64 === 'string' ? opts.base64.trim() : ''
        const dataUrl = typeof opts?.dataUrl === 'string' ? opts.dataUrl.trim() : ''
        if (!filePath && !base64 && !dataUrl) {
          throw new DSHBridgeError(
            'INVALID_ARG',
            'One of filePath, base64, or dataUrl is required for ocr.recognizeLocal',
          )
        }
        const body = {
          ...(filePath ? { filePath } : {}),
          ...(base64 ? { base64 } : {}),
          ...(dataUrl ? { dataUrl } : {}),
          ...(Array.isArray(opts.languages)
            ? { languages: opts.languages.filter((l) => typeof l === 'string' && l.trim()) }
            : {}),
          ...(opts.recognitionLevel === 'accurate' || opts.recognitionLevel === 'fast'
            ? { recognitionLevel: opts.recognitionLevel }
            : {}),
          ...(typeof opts.usesLanguageCorrection === 'boolean'
            ? { usesLanguageCorrection: opts.usesLanguageCorrection }
            : {}),
        }
        return await request('POST', '/v1/ocr/local', {
          body,
          signal: opts.signal,
        })
      },
    }

    // --- Web Search Namespace ---
    const searchApi = {
      async web(opts = {}) {
        const query = typeof opts?.query === 'string' ? opts.query.trim() : ''
        const mode = typeof opts?.mode === 'string' && opts.mode.trim() ? opts.mode.trim() : undefined
        const imageUrl = typeof opts?.imageUrl === 'string' ? opts.imageUrl.trim() : ''
        if (!query && !(mode === 'image_to_image' && imageUrl)) {
          throw new DSHBridgeError(
            'INVALID_ARG',
            'query is required for search.web (or imageUrl when mode is image_to_image)',
          )
        }
        const body = {
          query,
          ...(mode ? { mode } : {}),
          ...(imageUrl ? { imageUrl } : {}),
          ...(typeof opts.maxResults === 'number' && Number.isFinite(opts.maxResults)
            ? { maxResults: opts.maxResults }
            : {}),
          ...(typeof opts.needContent === 'boolean' ? { needContent: opts.needContent } : {}),
          ...(typeof opts.timeoutMs === 'number' && Number.isFinite(opts.timeoutMs)
            ? { timeoutMs: opts.timeoutMs }
            : {}),
        }
        return await request('POST', '/v1/search', {
          body,
          signal: opts.signal,
        })
      },
    }

    // --- Network Proxy Namespace (CORS-free authenticated fetch via local Bridge) ---
    const netApi = {
      async fetch(url, opts = {}) {
        if (!url || typeof url !== 'string') {
          throw new DSHBridgeError('INVALID_ARG', 'url is required for net.fetch')
        }
        return await request('POST', '/v1/net/fetch', {
          body: {
            url,
            method: opts.method || 'GET',
            headers: opts.headers,
            body: opts.body,
            responseType: opts.responseType === 'base64' ? 'base64' : 'text',
            timeoutMs: opts.timeoutMs,
          },
          signal: opts.signal,
        })
      },
    }

    // --- Per-APP Capabilities Namespace (UI-RPC handler registration + cross-app discovery & invocation) ---
    const capabilityHandlers = new Map()
    let capWs = null
    let capWsConnecting = false
    let capWsReconnectTimer = null
    let capWsAttempt = 0

    function sendCapRegister(ws) {
      if (!ws || ws.readyState !== 1) return
      try {
        ws.send(JSON.stringify({
          type: 'capability:register',
          actions: Array.from(capabilityHandlers.keys()),
        }))
      } catch {
        // ignore send errors on closing socket
      }
    }

    function closeCapabilityWs() {
      if (capWsReconnectTimer) {
        clearTimeout(capWsReconnectTimer)
        capWsReconnectTimer = null
      }
      capWsConnecting = false
      capWsAttempt = 0
      if (capWs) {
        const old = capWs
        capWs = null
        try {
          old.close()
        } catch {
          // ignore
        }
      }
    }

    async function ensureCapabilityWs() {
      if (capabilityHandlers.size === 0) return
      if (capWs && (capWs.readyState === 0 || capWs.readyState === 1)) {
        if (capWs.readyState === 1) sendCapRegister(capWs)
        return
      }
      if (capWsConnecting) return
      capWsConnecting = true
      try {
        const cfg = await resolveConfig(false)
        if (!cfg.wsUrl && !cfg.httpUrl) {
          capWsConnecting = false
          return
        }
        const WS = getWebSocketCtor()
        const url = buildWsUrl(cfg.wsUrl, cfg.httpUrl, {
          appId: cfg.appId,
          token: cfg.appToken,
        })
        const ws = new WS(url)
        capWs = ws
        capWsConnecting = false

        const handleOpen = () => {
          capWsAttempt = 0
          sendCapRegister(ws)
        }

        const handleMessage = async (ev) => {
          const raw = typeof ev === 'string' ? ev : ev?.data
          if (typeof raw !== 'string') return
          let msg
          try {
            msg = JSON.parse(raw)
          } catch {
            return
          }
          if (!msg || typeof msg !== 'object' || msg.type !== 'capability:invoke') return
          const requestId = msg.requestId
          const action = msg.action
          if (typeof requestId !== 'string' || typeof action !== 'string') return
          const handler = capabilityHandlers.get(action)
          if (typeof handler !== 'function') {
            try {
              ws.send(JSON.stringify({
                type: 'capability:result',
                requestId,
                ok: false,
                error: `No UI capability handler registered for action "${action}".`,
              }))
            } catch {
              // ignore
            }
            return
          }
          try {
            const result = await handler(msg.input)
            ws.send(JSON.stringify({
              type: 'capability:result',
              requestId,
              ok: true,
              result,
            }))
          } catch (err) {
            try {
              ws.send(JSON.stringify({
                type: 'capability:result',
                requestId,
                ok: false,
                error: err instanceof Error ? err.message : String(err),
              }))
            } catch {
              // ignore
            }
          }
        }

        const handleClose = () => {
          if (capWs === ws) capWs = null
          if (capabilityHandlers.size > 0 && !capWsReconnectTimer) {
            const delay = Math.min(10000, 400 * Math.pow(2, capWsAttempt))
            capWsAttempt += 1
            capWsReconnectTimer = setTimeout(() => {
              capWsReconnectTimer = null
              void ensureCapabilityWs()
            }, delay)
          }
        }

        if (typeof ws.addEventListener === 'function') {
          ws.addEventListener('open', handleOpen)
          ws.addEventListener('message', handleMessage)
          ws.addEventListener('close', handleClose)
        } else {
          ws.onopen = handleOpen
          ws.onmessage = handleMessage
          ws.onclose = handleClose
        }
      } catch {
        capWsConnecting = false
        if (capabilityHandlers.size > 0 && !capWsReconnectTimer) {
          const delay = Math.min(10000, 500 * Math.pow(2, capWsAttempt))
          capWsAttempt += 1
          capWsReconnectTimer = setTimeout(() => {
            capWsReconnectTimer = null
            void ensureCapabilityWs()
          }, delay)
        }
      }
    }

    const capabilitiesApi = {
      registerHandler(action, fn) {
        if (!action || typeof action !== 'string') {
          throw new DSHBridgeError('INVALID_ARG', 'action name is required for capabilities.registerHandler')
        }
        if (typeof fn !== 'function') {
          throw new DSHBridgeError('INVALID_ARG', 'handler function is required for capabilities.registerHandler')
        }
        const key = action.trim()
        capabilityHandlers.set(key, fn)
        void ensureCapabilityWs()
        return () => {
          if (capabilityHandlers.get(key) === fn) {
            capabilitiesApi.unregisterHandler(key)
          }
        }
      },
      unregisterHandler(action) {
        if (!action || typeof action !== 'string') return
        const key = action.trim()
        capabilityHandlers.delete(key)
        if (capabilityHandlers.size === 0) {
          closeCapabilityWs()
        } else if (capWs && capWs.readyState === 1) {
          sendCapRegister(capWs)
        }
      },
      async list(appId) {
        const query = typeof appId === 'string' && appId.trim() ? { appId: appId.trim() } : undefined
        return await request('GET', '/v1/capabilities', { query })
      },
      async invoke(appId, action, input, options) {
        if (!appId || typeof appId !== 'string') {
          throw new DSHBridgeError('INVALID_ARG', 'appId is required for capabilities.invoke')
        }
        if (!action || typeof action !== 'string') {
          throw new DSHBridgeError('INVALID_ARG', 'action is required for capabilities.invoke')
        }
        return await request(
          'POST',
          `/v1/capabilities/${encodeURIComponent(appId.trim())}/${encodeURIComponent(action.trim())}`,
          {
            body: {
              ...(input !== undefined ? { input } : {}),
              ...(options && typeof options === 'object' ? { options } : {}),
            },
          },
        )
      },
    }

    const dshApi = {
      async delegateSession(opts = {}) {
        const prompt = typeof opts?.prompt === 'string' ? opts.prompt.trim() : ''
        if (!prompt) {
          throw new DSHBridgeError('INVALID_ARG', 'prompt is required for dsh.delegateSession')
        }
        return await request('POST', '/v1/dsh/delegate-session', {
          body: {
            ...(typeof opts.title === 'string' ? { title: opts.title } : {}),
            prompt,
            ...(typeof opts.cwd === 'string' ? { cwd: opts.cwd } : {}),
            ...(opts.createDir !== undefined ? { createDir: opts.createDir !== false } : {}),
            ...(typeof opts.preset === 'string' ? { preset: opts.preset } : {}),
            ...(typeof opts.contextSummary === 'string' ? { contextSummary: opts.contextSummary } : {}),
            ...(opts.metadata && typeof opts.metadata === 'object' ? { metadata: opts.metadata } : {}),
            ...(opts.autoOpen === true ? { autoOpen: true } : {}),
            ...(opts.model && typeof opts.model === 'object' ? { model: opts.model } : {}),
          },
        })
      },
      async openSession(sessionId) {
        if (!sessionId || typeof sessionId !== 'string' || !sessionId.trim()) {
          throw new DSHBridgeError('INVALID_ARG', 'sessionId is required for dsh.openSession')
        }
        return await request('POST', '/v1/dsh/open-session', {
          body: { sessionId: sessionId.trim() },
        })
      },
      async listDelegatedSessions() {
        return await request('GET', '/v1/dsh/delegated-sessions')
      },
      async listLiveSessions(opts = {}) {
        const includeHidden = opts?.includeHidden === true
        return await request('GET', '/v1/dsh/live-sessions', {
          query: { includeHidden: includeHidden ? 'true' : 'false' },
        })
      },
      async promptSession(sessionId, opts = {}) {
        if (!sessionId || typeof sessionId !== 'string' || !sessionId.trim()) {
          throw new DSHBridgeError('INVALID_ARG', 'sessionId is required for dsh.promptSession')
        }
        const text = typeof opts?.text === 'string' ? opts.text.trim() : ''
        if (!text) {
          throw new DSHBridgeError('INVALID_ARG', 'text is required for dsh.promptSession')
        }
        return await request('POST', '/v1/dsh/prompt-session', {
          body: {
            sessionId: sessionId.trim(),
            text,
            ...(opts.mode === 'steer' || opts.mode === 'queue' ? { mode: opts.mode } : {}),
            ...(Array.isArray(opts.attachments) ? { attachments: opts.attachments } : {}),
            ...(opts.model && typeof opts.model === 'object' ? { model: opts.model } : {}),
          },
        })
      },
      subscribeLiveSessions(onUpdate, opts = {}) {
        const autoReconnect = opts.autoReconnect !== false
        const baseDelay = Math.max(100, Number(opts.reconnectDelayMs) || 500)
        const maxDelay = Math.max(baseDelay, Number(opts.maxReconnectDelayMs) || 10000)
        const enableFallbackPoll = opts.fallbackPoll !== false
        const fallbackPollMs = Math.max(1000, Number(opts.fallbackPollMs) || 2500)

        let closed = false
        let ws = null
        let wsActive = false
        let attempt = 0
        let reconnectTimer = null
        let pollTimer = null

        const stopFallbackPoll = () => {
          if (pollTimer) {
            clearInterval(pollTimer)
            pollTimer = null
          }
        }

        const startFallbackPoll = () => {
          if (closed || !enableFallbackPoll || wsActive || pollTimer) return
          pollTimer = setInterval(() => {
            if (closed || wsActive) {
              stopFallbackPoll()
              return
            }
            if (typeof onUpdate === 'function') {
              onUpdate({
                type: 'dsh:timeline-update',
                reason: 'poll',
                at: new Date().toISOString(),
              })
            }
          }, fallbackPollMs)
        }

        const scheduleReconnect = () => {
          if (closed || !autoReconnect || reconnectTimer) return
          const delay = Math.min(maxDelay, baseDelay * Math.pow(2, attempt))
          attempt += 1
          reconnectTimer = setTimeout(() => {
            reconnectTimer = null
            void connect()
          }, delay)
        }

        const connect = async () => {
          if (closed) return
          try {
            const cfg = await resolveConfig(false)
            const WS = getWebSocketCtor()
            const url = buildWsUrl(cfg.wsUrl, cfg.httpUrl, {
              appId: cfg.appId,
              token: cfg.appToken,
            })
            ws = new WS(url)

            const handleOpen = () => {
              attempt = 0
              wsActive = true
              stopFallbackPoll()
              try {
                ws.send(JSON.stringify({ type: 'subscribe-live-sessions' }))
              } catch {
                // ignore
              }
              if (typeof opts.onOpen === 'function') opts.onOpen()
            }

            const handleMessage = (ev) => {
              const raw = typeof ev === 'string' ? ev : ev?.data
              let parsed = raw
              if (typeof raw === 'string') {
                try {
                  parsed = JSON.parse(raw)
                } catch {
                  return
                }
              }
              if (parsed && typeof parsed === 'object' && parsed.type === 'dsh:timeline-update') {
                if (typeof onUpdate === 'function') {
                  onUpdate(parsed)
                }
              }
            }

            const handleError = (err) => {
              if (typeof opts.onError === 'function') opts.onError(err)
            }

            const handleClose = (ev) => {
              wsActive = false
              if (typeof opts.onClose === 'function') opts.onClose(ev)
              if (!closed) {
                startFallbackPoll()
                scheduleReconnect()
              }
            }

            if (typeof ws.addEventListener === 'function') {
              ws.addEventListener('open', handleOpen)
              ws.addEventListener('message', handleMessage)
              ws.addEventListener('error', handleError)
              ws.addEventListener('close', handleClose)
            } else {
              ws.onopen = handleOpen
              ws.onmessage = handleMessage
              ws.onerror = handleError
              ws.onclose = handleClose
            }
          } catch (err) {
            wsActive = false
            if (typeof opts.onError === 'function') opts.onError(err)
            if (!closed) {
              startFallbackPoll()
              scheduleReconnect()
            }
          }
        }

        void connect()

        const unsubscribe = () => {
          closed = true
          wsActive = false
          stopFallbackPoll()
          if (reconnectTimer) {
            clearTimeout(reconnectTimer)
            reconnectTimer = null
          }
          if (ws) {
            try {
              if (ws.readyState === 1) {
                ws.send(JSON.stringify({ type: 'unsubscribe-live-sessions' }))
              }
              ws.close()
            } catch {
              // ignore
            }
            ws = null
          }
        }

        unsubscribe.close = unsubscribe
        unsubscribe.unsubscribe = unsubscribe
        Object.defineProperty(unsubscribe, 'readyState', {
          get() {
            return ws ? ws.readyState : 3
          },
        })
        return unsubscribe
      },
    }

    const captureApi = {
      async screen(opts = {}) {
        const body = {}
        if (opts && typeof opts === 'object') {
          if (opts.mode === 'region' || opts.mode === 'screen') body.mode = opts.mode
          if (typeof opts.maxDimension === 'number' && Number.isFinite(opts.maxDimension)) {
            body.maxDimension = opts.maxDimension
          }
          if (opts.save === true) body.save = true
          if (typeof opts.filename === 'string' && opts.filename.trim()) {
            body.filename = opts.filename.trim()
          }
        }
        return await request('POST', '/v1/capture/screen', { body })
      },
      async clipboard() {
        return await request('GET', '/v1/capture/clipboard')
      },
    }

    // --- Declarative App Settings Namespace (`GET/PATCH /v1/settings` + WS `settings:changed`) ---
    const settingsListeners = new Set()
    let settingsWs = null
    let settingsWsConnecting = false
    let settingsWsReconnectTimer = null
    let settingsWsAttempt = 0

    function closeSettingsWs() {
      if (settingsWsReconnectTimer) {
        clearTimeout(settingsWsReconnectTimer)
        settingsWsReconnectTimer = null
      }
      settingsWsConnecting = false
      settingsWsAttempt = 0
      if (settingsWs) {
        const old = settingsWs
        settingsWs = null
        try {
          old.close()
        } catch {
          // ignore
        }
      }
    }

    async function ensureSettingsWs() {
      if (settingsListeners.size === 0) return
      if (settingsWs && (settingsWs.readyState === 0 || settingsWs.readyState === 1)) return
      if (settingsWsConnecting) return
      settingsWsConnecting = true
      try {
        const cfg = await resolveConfig(false)
        if (!cfg.wsUrl && !cfg.httpUrl) {
          settingsWsConnecting = false
          return
        }
        const WS = getWebSocketCtor()
        const url = buildWsUrl(cfg.wsUrl, cfg.httpUrl, {
          appId: cfg.appId,
          token: cfg.appToken,
        })
        const ws = new WS(url)
        settingsWs = ws
        settingsWsConnecting = false

        const handleOpen = () => {
          settingsWsAttempt = 0
        }

        const handleMessage = (ev) => {
          const raw = typeof ev === 'string' ? ev : ev?.data
          if (typeof raw !== 'string') return
          let msg
          try {
            msg = JSON.parse(raw)
          } catch {
            return
          }
          if (!msg || typeof msg !== 'object' || msg.type !== 'settings:changed') return
          const values = msg.values && typeof msg.values === 'object' ? msg.values : {}
          const meta = {
            changedKeys: Array.isArray(msg.changedKeys) ? msg.changedKeys : [],
            updatedAt: msg.updatedAt,
          }
          for (const listener of Array.from(settingsListeners)) {
            try {
              listener(values, meta)
            } catch {
              // isolate listener errors
            }
          }
        }

        const handleClose = () => {
          if (settingsWs === ws) settingsWs = null
          if (settingsListeners.size > 0 && !settingsWsReconnectTimer) {
            const delay = Math.min(10000, 400 * Math.pow(2, settingsWsAttempt))
            settingsWsAttempt += 1
            settingsWsReconnectTimer = setTimeout(() => {
              settingsWsReconnectTimer = null
              void ensureSettingsWs()
            }, delay)
          }
        }

        if (typeof ws.addEventListener === 'function') {
          ws.addEventListener('open', handleOpen)
          ws.addEventListener('message', handleMessage)
          ws.addEventListener('close', handleClose)
        } else {
          ws.onopen = handleOpen
          ws.onmessage = handleMessage
          ws.onclose = handleClose
        }
      } catch {
        settingsWsConnecting = false
      }
    }

    const settingsApi = {
      async get(key) {
        const res = await request('GET', '/v1/settings')
        const values =
          res && typeof res.values === 'object' && res.values !== null ? res.values : {}
        if (typeof key === 'string' && key.trim()) {
          return values[key.trim()]
        }
        return values
      },
      async getSchema() {
        const res = await request('GET', '/v1/settings')
        return Array.isArray(res?.schema) ? res.schema : []
      },
      async set(keyOrPatch, value) {
        let patch
        if (typeof keyOrPatch === 'string') {
          patch = { [keyOrPatch]: value }
        } else if (keyOrPatch && typeof keyOrPatch === 'object' && !Array.isArray(keyOrPatch)) {
          patch = keyOrPatch
        } else {
          throw new DSHBridgeError(
            'INVALID_ARG',
            'settings.set expects (key, value) or a plain object patch',
          )
        }
        const res = await request('PATCH', '/v1/settings', { body: { values: patch } })
        return res && typeof res.values === 'object' && res.values !== null ? res.values : {}
      },
      onChange(cb) {
        if (typeof cb !== 'function') {
          throw new DSHBridgeError('INVALID_ARG', 'callback function is required for settings.onChange')
        }
        settingsListeners.add(cb)
        void ensureSettingsWs()
        const unsub = () => {
          settingsListeners.delete(cb)
          if (settingsListeners.size === 0) {
            closeSettingsWs()
          }
        }
        unsub.close = unsub
        unsub.unsubscribe = unsub
        return unsub
      },
    }

    const screenshotActionsApi = {
      async list() {
        return await request('GET', '/v1/screenshot-actions')
      },
      async invoke(id, payload = {}) {
        if (!id || typeof id !== 'string' || !id.trim()) {
          throw new DSHBridgeError('INVALID_ARG', 'id is required for screenshotActions.invoke')
        }
        const body = payload && typeof payload === 'object' ? payload : {}
        return await request(
          'POST',
          `/v1/screenshot-actions/${encodeURIComponent(id.trim())}/invoke`,
          { body },
        )
      },
    }

    const appApi = {
      async reload() {
        const native = getNative()
        if (typeof native?.app?.reload === 'function') {
          return await native.app.reload()
        }
        if (typeof globalThis !== 'undefined' && globalThis.location?.reload) {
          globalThis.location.reload()
          return { ok: true }
        }
        return await callNative('app', 'reload', [])
      },
      captureScreenshot: () => callNative('app', 'captureScreenshot', []),
      saveFeedbackScreenshot: (opts) => callNative('app', 'saveFeedbackScreenshot', [opts]),
      async iterate(payload = {}) {
        return await request('POST', '/v1/app/iterate', { body: payload })
      },
      async getIterateStatus(sessionId) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('GET', `/v1/app/iterate/${encodeURIComponent(sessionId)}/status`, {
          silentError: true,
        })
      },
      async openBuildPanel(sessionId) {
        if (!sessionId) throw new DSHBridgeError('INVALID_ARG', 'sessionId is required')
        return await request('POST', '/v1/app/build-panel/open', { body: { sessionId } })
      },
    }

    const quickEditApi = {
      setStatus: (opts) => callNative('quickEdit', 'setStatus', [opts]),
      onToggle: (cb) => listenNative('quickEdit', 'onToggle', cb),
    }

    const openTroubleshoot = (opts) => callNative('dsh', 'openTroubleshoot', [opts || {}])
    const openAppCenter = (opts) => callNative('dsh', 'openAppCenter', [opts || {}])

    const client = {
      get isNativeShell() {
        return Boolean(getNative())
      },
      get isEmbedded() {
        return isEmbeddedMode()
      },
      configure,
      getRuntimeConfig: () => resolveConfig(false),
      ensureDSH,
      openTroubleshoot,
      openAppCenter,
      health,
      me,
      agent,
      stt,
      audio,
      tts,
      cua,
      schedule,
      skills,
      mcp,
      llm: llmApi,
      ocr: ocrApi,
      search: searchApi,
      net: netApi,
      capabilities: capabilitiesApi,
      capture: captureApi,
      screenshotActions: screenshotActionsApi,
      settings: settingsApi,
      dsh: dshApi,
      app: appApi,
      quickEdit: quickEditApi,
      window: windowApi,
      floating: floatingApi,
      tray: trayApi,
      notify: notifyApi,
      hotkey: hotkeyApi,
      system: systemApi,
      createDSHApp,
      DSHBridgeError,
      encodePcm16Wav,
      bytesToBase64,
      base64ToBytes,
    }

    return client
  }

  // Zero-TCC DOM -> SVG foreignObject -> Canvas live viewport screenshot serializer
  const SCREENSHOT_STYLE_PROPS = [
    'display',
    'position',
    'top',
    'right',
    'bottom',
    'left',
    'z-index',
    'box-sizing',
    'width',
    'height',
    'min-width',
    'min-height',
    'max-width',
    'max-height',
    'margin',
    'padding',
    'overflow',
    'overflow-x',
    'overflow-y',
    'visibility',
    'opacity',
    'transform',
    'transform-origin',
    'clip-path',
    'vertical-align',
    'flex',
    'flex-direction',
    'flex-wrap',
    'justify-content',
    'align-items',
    'align-content',
    'align-self',
    'gap',
    'row-gap',
    'column-gap',
    'grid-template-columns',
    'grid-template-rows',
    'grid-column',
    'grid-row',
    'place-items',
    'background-color',
    'background-image',
    'background-size',
    'background-position',
    'background-repeat',
    'border-top',
    'border-right',
    'border-bottom',
    'border-left',
    'border-radius',
    'outline',
    'box-shadow',
    'color',
    'font-family',
    'font-size',
    'font-weight',
    'font-style',
    'line-height',
    'letter-spacing',
    'text-align',
    'text-decoration',
    'text-transform',
    'text-overflow',
    'white-space',
    'word-break',
    'overflow-wrap',
    'list-style',
    'fill',
    'stroke',
    'stroke-width',
    'stroke-linecap',
    'stroke-linejoin',
    'stroke-dasharray',
    'fill-opacity',
    'stroke-opacity',
  ]

  function sanitizeBgImageForSvg(val) {
    if (!val || val === 'none') return ''
    // Keep pure CSS gradients and inline data: URLs; drop external url(...) to prevent canvas tainting
    if (/url\s*\(\s*['"]?(?!data:)/i.test(val)) return 'none'
    return val
  }

  function inlineComputedStylesToElement(origEl, cloneEl, getStyle) {
    let cs
    try {
      cs = getStyle(origEl)
    } catch {
      return null
    }
    if (!cs) return null
    const parts = []
    for (let i = 0; i < SCREENSHOT_STYLE_PROPS.length; i += 1) {
      const prop = SCREENSHOT_STYLE_PROPS[i]
      let val = ''
      try {
        val = typeof cs.getPropertyValue === 'function' ? cs.getPropertyValue(prop) : cs[prop]
      } catch {
        continue
      }
      if (!val || val === 'initial' || val === 'auto' && prop !== 'overflow' && prop !== 'margin') {
        continue
      }
      if (prop === 'background-image') {
        val = sanitizeBgImageForSvg(val)
        if (!val) continue
      }
      if (prop === 'box-shadow' && val === 'none') continue
      if (prop === 'transform' && val === 'none') continue
      if (prop === 'clip-path' && val === 'none') continue
      if (prop === 'outline' && val.startsWith('0px')) continue
      if (prop === 'opacity' && val === '1') continue
      parts.push(`${prop}:${val}`)
    }
    if (parts.length > 0 && cloneEl && typeof cloneEl.setAttribute === 'function') {
      cloneEl.setAttribute('style', parts.join(';'))
    }
    return cs
  }

  function tryInlineImageElement(doc, origImg, cloneImg) {
    const src = origImg.currentSrc || origImg.getAttribute?.('src') || origImg.src || ''
    if (!src) return
    if (/^data:image\//i.test(src)) {
      cloneImg.setAttribute('src', src)
      return
    }
    if (origImg.complete && origImg.naturalWidth > 0 && origImg.naturalHeight > 0) {
      try {
        const c = doc.createElement('canvas')
        const w = Math.min(2048, origImg.naturalWidth)
        const h = Math.min(2048, origImg.naturalHeight)
        c.width = w
        c.height = h
        const c2d = c.getContext?.('2d')
        if (c2d) {
          c2d.drawImage(origImg, 0, 0, w, h)
          const dataUrl = c.toDataURL('image/png')
          if (dataUrl && dataUrl.startsWith('data:image/')) {
            cloneImg.setAttribute('src', dataUrl)
            return
          }
        }
      } catch {
        // Cross-origin tainted image: strip src so SVG/canvas stays untainted
      }
    }
    try {
      cloneImg.removeAttribute?.('src')
      cloneImg.removeAttribute?.('srcset')
    } catch {
      // ignore
    }
  }

  async function captureViewportScreenshot(win, doc) {
    if (!win || !doc || !doc.body || typeof win.getComputedStyle !== 'function') {
      return { ok: false, error: 'DOM capture APIs unavailable' }
    }
    const vw = Math.max(1, Math.round(win.innerWidth || doc.documentElement?.clientWidth || 800))
    const vh = Math.max(1, Math.round(win.innerHeight || doc.documentElement?.clientHeight || 600))
    const dpr = Math.min(2, Math.max(1, Number(win.devicePixelRatio) || 1))

    let rootBg = ''
    try {
      const bodyBg = win.getComputedStyle(doc.body)?.backgroundColor || ''
      const htmlBg = doc.documentElement
        ? win.getComputedStyle(doc.documentElement)?.backgroundColor || ''
        : ''
      const isTransparent = (c) => !c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)'
      const isDark = doc.documentElement?.dataset?.theme === 'dark'
      const fallbackBg = isDark ? '#18181b' : '#ffffff'
      rootBg = !isTransparent(bodyBg) ? bodyBg : !isTransparent(htmlBg) ? htmlBg : fallbackBg
    } catch {
      rootBg = '#ffffff'
    }

    const clonedBody = doc.body.cloneNode(true)
    const maxNodes = 4500
    let visited = 0
    const queue = [[doc.body, clonedBody]]

    while (queue.length > 0 && visited < maxNodes) {
      const pair = queue.shift()
      const orig = pair[0]
      const clone = pair[1]
      if (!orig || !clone || orig.nodeType !== 1 || clone.nodeType !== 1) continue
      visited += 1

      const tag = String(orig.tagName || '').toLowerCase()
      if (tag === 'script' || tag === 'noscript' || tag === 'link' || tag === 'meta' || tag === 'title') {
        clone.parentNode?.removeChild?.(clone)
        continue
      }

      const cs = inlineComputedStylesToElement(orig, clone, win.getComputedStyle.bind(win))
      if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) {
        if (orig !== doc.body) {
          clone.parentNode?.removeChild?.(clone)
          continue
        }
      }

      if (tag === 'canvas') {
        let canvasUrl = ''
        try {
          canvasUrl = orig.toDataURL('image/png')
        } catch {
          canvasUrl = ''
        }
        if (canvasUrl && canvasUrl.startsWith('data:image/') && clone.parentNode) {
          const img = doc.createElement('img')
          img.setAttribute('src', canvasUrl)
          const styleAttr = clone.getAttribute?.('style') || ''
          if (styleAttr) img.setAttribute('style', styleAttr)
          clone.parentNode.replaceChild(img, clone)
          continue
        }
      } else if (tag === 'img') {
        tryInlineImageElement(doc, orig, clone)
      } else if (tag === 'iframe') {
        if (clone.parentNode) {
          const placeholder = doc.createElement('div')
          const styleAttr = clone.getAttribute?.('style') || ''
          if (styleAttr) placeholder.setAttribute('style', styleAttr)
          clone.parentNode.replaceChild(placeholder, clone)
          continue
        }
      } else if (tag === 'svg') {
        try {
          if (!clone.getAttribute?.('xmlns')) {
            clone.setAttribute?.('xmlns', 'http://www.w3.org/2000/svg')
          }
          const rect = typeof orig.getBoundingClientRect === 'function' ? orig.getBoundingClientRect() : null
          if (rect && rect.width > 0 && rect.height > 0) {
            if (!clone.getAttribute?.('width')) clone.setAttribute?.('width', String(Math.round(rect.width)))
            if (!clone.getAttribute?.('height')) clone.setAttribute?.('height', String(Math.round(rect.height)))
          }
        } catch {
          // ignore
        }
      } else if (tag === 'input') {
        const inputType = String(orig.type || 'text').toLowerCase()
        if (inputType === 'checkbox' || inputType === 'radio') {
          if (orig.checked) clone.setAttribute?.('checked', 'checked')
          else clone.removeAttribute?.('checked')
        } else if (inputType !== 'password') {
          clone.setAttribute?.('value', String(orig.value ?? ''))
        }
      } else if (tag === 'textarea') {
        clone.textContent = String(orig.value ?? '')
      }

      const origChildren = orig.children
      const cloneChildren = clone.children
      if (origChildren && cloneChildren) {
        const count = Math.min(origChildren.length, cloneChildren.length)
        for (let i = 0; i < count; i += 1) {
          queue.push([origChildren[i], cloneChildren[i]])
        }
      }
    }

    const wrapper = doc.createElement('div')
    wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml')
    const scrollX = Number(win.scrollX || win.pageXOffset || 0)
    const scrollY = Number(win.scrollY || win.pageYOffset || 0)
    wrapper.setAttribute(
      'style',
      `width:${vw}px;height:${vh}px;overflow:hidden;margin:0;padding:0;background:${rootBg};position:relative;`,
    )
    if (scrollX !== 0 || scrollY !== 0) {
      const existingStyle = clonedBody.getAttribute?.('style') || ''
      clonedBody.setAttribute?.(
        'style',
        `${existingStyle};transform:translate(${-scrollX}px,${-scrollY}px);transform-origin:0 0;`,
      )
    }
    wrapper.appendChild(clonedBody)

    let xhtml = ''
    try {
      const Serializer = win.XMLSerializer || (typeof XMLSerializer !== 'undefined' ? XMLSerializer : null)
      xhtml = Serializer ? new Serializer().serializeToString(wrapper) : wrapper.outerHTML || ''
    } catch {
      xhtml = wrapper.outerHTML || ''
    }
    if (!xhtml) {
      return { ok: false, error: 'Failed to serialize DOM viewport' }
    }

    const svgMarkup =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}" height="${vh}" viewBox="0 0 ${vw} ${vh}">` +
      `<foreignObject x="0" y="0" width="100%" height="100%">${xhtml}</foreignObject>` +
      `</svg>`
    const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`

    const ImgCtor = win.Image || (typeof Image !== 'undefined' ? Image : null)
    if (!ImgCtor) {
      return { ok: false, error: 'Image constructor unavailable' }
    }

    const loadedImg = await new Promise((resolveImg) => {
      let done = false
      const finish = (val) => {
        if (done) return
        done = true
        clearTimeout(timer)
        resolveImg(val)
      }
      const timer = setTimeout(() => finish(null), 1500)
      const img = new ImgCtor()
      img.onload = () => finish(img)
      img.onerror = () => finish(null)
      img.src = svgDataUrl
    })

    if (!loadedImg) {
      return { ok: false, error: 'Failed to rasterize SVG viewport snapshot' }
    }

    const renderAtScale = (scale, mimeType, quality) => {
      const outCanvas = doc.createElement('canvas')
      outCanvas.width = Math.max(1, Math.round(vw * scale))
      outCanvas.height = Math.max(1, Math.round(vh * scale))
      const ctx2d = outCanvas.getContext?.('2d')
      if (!ctx2d) return ''
      ctx2d.scale(scale, scale)
      ctx2d.fillStyle = rootBg
      ctx2d.fillRect(0, 0, vw, vh)
      ctx2d.drawImage(loadedImg, 0, 0, vw, vh)
      return quality !== undefined
        ? outCanvas.toDataURL(mimeType, quality)
        : outCanvas.toDataURL(mimeType)
    }

    try {
      let dataUrl = renderAtScale(dpr, 'image/png')
      // Guard against oversized payloads (> 5.5MB raw base64 chars -> ~4.1MB bytes)
      if (dataUrl && dataUrl.length > 5_500_000 && dpr > 1) {
        dataUrl = renderAtScale(1, 'image/png')
      }
      if (dataUrl && dataUrl.length > 5_500_000) {
        dataUrl = renderAtScale(1, 'image/jpeg', 0.88)
      }
      if (!dataUrl || !dataUrl.startsWith('data:image/')) {
        return { ok: false, error: 'Empty rasterized screenshot' }
      }
      return { ok: true, dataUrl, width: vw, height: vh }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Canvas export blocked',
      }
    }
  }

  // Listen for DSH parent theme synchronization & zero-TCC screenshot capture when embedded in DSH sidebar iframe
  if (
    typeof root !== 'undefined' &&
    typeof root.addEventListener === 'function' &&
    typeof root.document !== 'undefined' &&
    !root.__DSH_THEME_LISTENER_ATTACHED__
  ) {
    root.__DSH_THEME_LISTENER_ATTACHED__ = true
    root.addEventListener('message', (ev) => {
      const data = ev && ev.data
      if (!data || typeof data !== 'object') return

      if (data.type === 'dsh-theme') {
        const theme = data.theme === 'dark' ? 'dark' : data.theme === 'light' ? 'light' : null
        if (!theme) return
        try {
          const docEl = root.document.documentElement
          if (docEl) {
            docEl.dataset.theme = theme
            docEl.style.colorScheme = theme
          }
          if (typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function') {
            root.dispatchEvent(new root.CustomEvent('dsh:theme-change', { detail: { theme } }))
          }
        } catch {
          // ignore
        }
        return
      }

      if (data.type === 'dsh-capture-screenshot' && typeof data.requestId === 'string') {
        const requestId = data.requestId
        const replyTarget =
          ev.source && typeof ev.source.postMessage === 'function'
            ? ev.source
            : root.parent && typeof root.parent.postMessage === 'function'
              ? root.parent
              : null
        if (!replyTarget) return
        void captureViewportScreenshot(root, root.document)
          .then((res) => {
            try {
              replyTarget.postMessage(
                {
                  type: 'dsh-capture-screenshot-result',
                  requestId,
                  ok: Boolean(res && res.ok),
                  ...(res && res.ok && res.dataUrl ? { dataUrl: res.dataUrl } : {}),
                  ...(res && !res.ok && res.error ? { error: res.error } : {}),
                },
                '*',
              )
            } catch {
              // ignore postMessage failures
            }
          })
          .catch((err) => {
            try {
              replyTarget.postMessage(
                {
                  type: 'dsh-capture-screenshot-result',
                  requestId,
                  ok: false,
                  error: err instanceof Error ? err.message : String(err),
                },
                '*',
              )
            } catch {
              // ignore
            }
          })
      }
    })
  }

  applyNativeShellInsets(root)

  const DSHApp = createDSHApp()
  const sdkExports = {
    DSHApp,
    createDSHApp,
    DSHBridgeError,
    encodePcm16Wav,
    bytesToBase64,
    base64ToBytes,
  }

  if (root && typeof root === 'object') {
    root.DSHApp = DSHApp
    root.__DSHAppSDK__ = sdkExports
  }
  if (typeof module !== 'undefined' && module && module.exports) {
    module.exports = sdkExports
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this)
