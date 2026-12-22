/**
 * App Center Auto-Troubleshoot & System Health Diagnostics (`diagnostics.ts`).
 *
 * Inspects DSH Bridge, runtime.json, remote STT/TTS voice capabilities, CUA provider,
 * native shell binary, and installed app bundles/tokens, with one-click auto-repair.
 */
import { accessSync, constants as fsConstants, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type {
  DiagnosticCheckItem,
  DiagnosticsReport,
} from '../shared/types.ts'
import type { CapabilityBridge } from './bridge.ts'
import { getBundlePath, packageApp } from './packager.ts'
import type { AppRegistry } from './registry.ts'
import {
  getHostService,
  type DshComputerUseService,
  type DshHostContext,
} from './types-dsh.ts'
import { ensureRemoteVoiceCapabilities, getVoiceStatus } from './voice-setup.ts'

export interface DiagnosticsDeps {
  ctx: DshHostContext
  registry: AppRegistry
  bridge: CapabilityBridge
  shellBinaryPath?: string
}

export async function runDiagnostics(deps: DiagnosticsDeps): Promise<DiagnosticsReport> {
  const { ctx, registry, bridge } = deps
  const checks: DiagnosticCheckItem[] = []

  // 1. Bridge & runtime.json
  const bridgeStatus = bridge.getStatus()
  const runtimeFile = join(registry.dataDir, 'runtime.json')
  let runtimeMatches = false
  if (bridgeStatus?.running && existsSync(runtimeFile)) {
    try {
      const parsed = JSON.parse(readFileSync(runtimeFile, 'utf8')) as { httpUrl?: string }
      runtimeMatches = parsed.httpUrl === bridgeStatus.httpUrl
    } catch {
      runtimeMatches = false
    }
  }
  checks.push({
    id: 'bridge',
    title: '底座连接引擎',
    status: bridgeStatus?.running && runtimeMatches ? 'ok' : 'error',
    summary: bridgeStatus?.running && runtimeMatches
      ? '本地底座运行正常，独立 APP 可自动直连'
      : '底座桥接未就绪或运行态文件不一致',
    detail: bridgeStatus?.httpUrl
      ? `${bridgeStatus.httpUrl} · ${runtimeFile}`
      : runtimeFile,
    fixable: true,
  })

  // 2. Voice STT & TTS
  const voice = await getVoiceStatus(ctx)
  checks.push({
    id: 'voice-stt',
    title: '语音输入 (STT)',
    status: voice.sttAvailable ? 'ok' : 'warn',
    summary: voice.sttAvailable
      ? `已就绪（${voice.sttProvider || 'deepseek-asr'}）`
      : '尚未启用远程语音识别服务',
    fixable: !voice.sttAvailable || !voice.sttIsRemote,
  })

  checks.push({
    id: 'voice-tts',
    title: '语音朗读 (TTS)',
    status: voice.ttsAvailable ? 'ok' : 'warn',
    summary: voice.ttsAvailable
      ? `已就绪（${voice.ttsProvider || 'deepseek-tts'}）`
      : '尚未启用远程语音朗读服务',
    fixable: !voice.ttsAvailable || !voice.ttsIsRemote,
  })

  // 3. CUA provider
  const computerUse = getHostService<DshComputerUseService>(ctx, 'computerUse')
  const cuaAccess = getHostService(ctx, 'cuaAccess')
  const cuaAvailable = Boolean(cuaAccess || computerUse?.providerName)
  checks.push({
    id: 'cua',
    title: '桌面操作能力 (CUA)',
    status: cuaAvailable ? 'ok' : 'warn',
    summary: cuaAvailable
      ? `已就绪（${computerUse?.providerName ?? 'cuaAccess'}）`
      : '当前 DSH 会话未开启 CUA 提供方（仅影响需要自动操作桌面的应用）',
    fixable: false,
  })

  // 4. Native macOS Shell Binary
  const shellBin = deps.shellBinaryPath ?? join(registry.pluginRoot, 'native', 'bin', 'dsh-app-shell')
  let shellOk = false
  try {
    accessSync(shellBin, fsConstants.X_OK)
    shellOk = true
  } catch {
    shellOk = false
  }
  checks.push({
    id: 'native-shell',
    title: 'macOS 原生外壳',
    status: shellOk ? 'ok' : 'error',
    summary: shellOk
      ? '原生外壳可执行文件完好'
      : '未找到可执行的原生外壳二进制（请运行 native/build.sh）',
    detail: shellBin,
    fixable: false,
  })

  // 4b. Quick-Edit & Standalone Build Panel Artifacts
  const quickEditFiles = [
    join(registry.pluginRoot, 'build-panel.js'),
    join(registry.pluginRoot, 'sdk', 'dsh-quick-edit.js'),
    join(registry.pluginRoot, 'sdk', 'dsh-ui.js'),
  ]
  const missingQuickEdit = quickEditFiles.filter((p) => !existsSync(p))
  checks.push({
    id: 'quick-edit-artifacts',
    title: '圈选速改与独立构建浮窗产物',
    status: missingQuickEdit.length === 0 ? 'ok' : 'error',
    summary:
      missingQuickEdit.length === 0
        ? 'build-panel.js 与 Quick-Edit/UI SDK 产物完好'
        : `缺少 ${missingQuickEdit.length} 个构建产物（请运行 npm run build）`,
    detail: missingQuickEdit.length > 0 ? missingQuickEdit.join(', ') : undefined,
    fixable: false,
  })

  // 5. Installed APPs & Tokens integrity
  const appIds = registry.listAppIds()
  const missingBundles: string[] = []
  for (const id of appIds) {
    const manifest = registry.readManifest(id)
    if (!manifest) continue
    const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
    if (!existsSync(bundlePath)) {
      missingBundles.push(manifest.name || id)
    }
  }
  checks.push({
    id: 'apps-integrity',
    title: '独立应用与凭据完整性',
    status: missingBundles.length === 0 ? 'ok' : 'warn',
    summary:
      appIds.length === 0
        ? '暂无已创建的独立应用'
        : missingBundles.length === 0
          ? `全部 ${appIds.length} 个应用包与凭据完整`
          : `${missingBundles.length} 个应用尚未安装到 ~/Applications（${missingBundles.slice(0, 3).join('、')}）`,
    fixable: missingBundles.length > 0 && shellOk,
  })

  const hasError = checks.some((c) => c.status === 'error')
  const hasWarn = checks.some((c) => c.status === 'warn')
  return {
    checkedAt: new Date().toISOString(),
    overall: hasError ? 'error' : hasWarn ? 'warn' : 'ok',
    checks,
    bridgeUrl: bridgeStatus?.httpUrl,
  }
}

export async function autoFixDiagnostics(
  deps: DiagnosticsDeps,
  checkIds?: string[],
): Promise<{ fixed: string[]; report: DiagnosticsReport }> {
  const { ctx, registry, bridge } = deps
  const wanted = checkIds && checkIds.length > 0 ? new Set(checkIds) : null
  const shouldFix = (id: string) => !wanted || wanted.has(id)
  const fixed: string[] = []

  // 1. Restart / ensure Bridge + runtime.json
  if (shouldFix('bridge')) {
    try {
      const status = bridge.getStatus()
      const runtimeFile = join(registry.dataDir, 'runtime.json')
      const needsRestart = !status?.running || !existsSync(runtimeFile)
      if (needsRestart) {
        await bridge.stop()
        await bridge.start()
        fixed.push('bridge')
      }
    } catch {
      // Reported in follow-up runDiagnostics
    }
  }

  // 2. Sync remote STT/TTS
  if (shouldFix('voice-stt') || shouldFix('voice-tts')) {
    try {
      await ensureRemoteVoiceCapabilities(ctx)
      fixed.push('voice')
    } catch {
      // Reported in follow-up runDiagnostics
    }
  }

  // 3. Repair missing tokens & bundles
  if (shouldFix('apps-integrity')) {
    const appIds = registry.listAppIds()
    let repairedAny = false
    for (const id of appIds) {
      const manifest = registry.readManifest(id)
      if (!manifest) continue
      const token = registry.getOrCreateToken(id)
      const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
      if (!existsSync(bundlePath)) {
        try {
          packageApp(registry.getAppDir(id), manifest, token, {
            applicationsDir: registry.applicationsDir,
            pluginRoot: registry.pluginRoot,
            shellBinaryPath: deps.shellBinaryPath,
          })
          repairedAny = true
        } catch {
          // continue repairing others
        }
      }
    }
    if (repairedAny) fixed.push('apps-integrity')
  }

  const report = await runDiagnostics(deps)
  return { fixed, report }
}
