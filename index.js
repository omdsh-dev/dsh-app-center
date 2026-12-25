/* Built from src/host/index.ts by scripts/build.mjs — do not edit directly. */

// src/host/index.ts
import { spawn as spawn3 } from "node:child_process";
import { existsSync as existsSync11, realpathSync as realpathSync5 } from "node:fs";
import { join as join10, resolve as resolve9, sep as sep5 } from "node:path";

// src/shared/types.ts
var HIGH_RISK_CAPABILITIES = ["cua"];
var APP_CENTER_RPC_CHANNEL = "/app-center";
var CURRENT_ONBOARDING_VERSION = 3;
var DEFAULT_LLM_MAX_CONCURRENCY = 20;
var MIN_LLM_MAX_CONCURRENCY = 1;
var MAX_LLM_MAX_CONCURRENCY = 100;
function normalizeLlmMaxConcurrency(value) {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return DEFAULT_LLM_MAX_CONCURRENCY;
  return Math.max(MIN_LLM_MAX_CONCURRENCY, Math.min(MAX_LLM_MAX_CONCURRENCY, Math.floor(num)));
}
var PRESET_ORDINARY_ID = "app-center-ordinary";
var PRESET_PROFESSIONAL_ID = "app-center-professional";
function normalizePluginScopes(input) {
  return {
    betterPtc: input?.betterPtc === "all" ? "all" : "app-center-only",
    betterAsk: input?.betterAsk === "all" ? "all" : "app-center-only",
    visualChat: input?.visualChat === "app-center-only" ? "app-center-only" : "all"
  };
}
function deriveHasMainView(manifest) {
  if (typeof manifest.hasMainView === "boolean") return manifest.hasMainView;
  const rt = manifest.runtime;
  if (!rt) return true;
  if (rt.type === "custom" && !rt.entry) return false;
  if (rt.window?.showOnLaunch === false && (rt.tray?.enabled || rt.floating?.enabled)) {
    return false;
  }
  return Boolean(rt.entry ?? "ui/index.html");
}
function resolveDisplayMode(manifest, fallbackForLegacyBundleInstalled = false) {
  const hasMain = deriveHasMainView(manifest);
  if (!hasMain) return "app";
  if (manifest.displayMode === "sidebar" || manifest.displayMode === "app" || manifest.displayMode === "both") {
    return manifest.displayMode;
  }
  return fallbackForLegacyBundleInstalled ? "app" : "sidebar";
}
function normalizeCapabilities(input) {
  return {
    agent: Boolean(input?.agent ?? true),
    stt: Boolean(input?.stt ?? false),
    tts: Boolean(input?.tts ?? false),
    cua: Boolean(input?.cua ?? false),
    schedule: Boolean(input?.schedule ?? false),
    mcp: Boolean(input?.mcp ?? false),
    skills: Boolean(input?.skills ?? false),
    workspace: Boolean(input?.workspace ?? true)
  };
}

// src/host/bridge.ts
import { spawn } from "node:child_process";
import { createHash as createHash2, randomUUID } from "node:crypto";
import { chmodSync as chmodSync3, existsSync as existsSync5, mkdirSync as mkdirSync4, readFileSync as readFileSync5, unlinkSync, writeFileSync as writeFileSync4 } from "node:fs";
import { createServer } from "node:http";
import { dirname as dirname3, join as join5, resolve as resolve5 } from "node:path";

// src/host/live-activity.ts
import { basename } from "node:path";
var MAX_TRACKED_SESSIONS = 64;
var MAX_RECENT_ACTIONS = 4;
var MAX_DETAIL_LEN = 60;
var MAX_LIVE_STREAM_CHARS = 24e3;
function sanitizeShort(input, maxLen = MAX_DETAIL_LEN) {
  if (typeof input !== "string") return void 0;
  const collapsed = input.replace(/[\r\n\t\x00-\x1f]+/g, " ").replace(/\s+/g, " ").trim();
  if (!collapsed) return void 0;
  return collapsed.length > maxLen ? `${collapsed.slice(0, maxLen - 1)}\u2026` : collapsed;
}
function safeBaseName(pathVal) {
  if (typeof pathVal !== "string" || !pathVal.trim()) return void 0;
  const base = basename(pathVal.trim());
  return sanitizeShort(base, 48);
}
function safeCommandSummary(cmdVal) {
  if (typeof cmdVal !== "string") return void 0;
  const firstLine = cmdVal.trim().split(/[\r\n;&|]+/)[0]?.trim();
  if (!firstLine) return void 0;
  const tokens = firstLine.split(/\s+/).filter((t) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(t));
  if (tokens.length === 0) return void 0;
  const head = tokens[0];
  const second = tokens[1] && !tokens[1].startsWith("-") ? tokens[1] : void 0;
  return sanitizeShort(second ? `${head} ${second}` : head, 44);
}
function safeUrlHostOrQuery(args) {
  const query = args.query ?? args.q ?? args.search;
  if (typeof query === "string" && query.trim()) {
    return sanitizeShort(query, 48);
  }
  const urlVal = args.url ?? args.uri;
  if (typeof urlVal === "string" && urlVal.trim()) {
    try {
      const parsed = new URL(urlVal.trim());
      return sanitizeShort(parsed.hostname, 48);
    } catch {
      return sanitizeShort(urlVal, 40);
    }
  }
  return void 0;
}
function parseToolArgs(raw) {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw === "string" && raw.trim().startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
    }
  }
  return {};
}
function extractSanitizedToolDetail(toolName, rawArgs) {
  const name2 = toolName.toLowerCase();
  const args = parseToolArgs(rawArgs);
  if (name2.includes("write") || name2.includes("edit") || name2.includes("read") || name2.includes("fs") || name2.includes("file") || name2.includes("glob") || name2.includes("grep") || name2.includes("patch")) {
    return safeBaseName(args.path ?? args.file_path ?? args.filePath ?? args.target ?? args.filename) ?? sanitizeShort(args.pattern ?? args.query, 44);
  }
  if (name2.includes("bash") || name2.includes("shell") || name2.includes("pwsh") || name2.includes("exec")) {
    return safeCommandSummary(args.command ?? args.cmd ?? args.script);
  }
  if (name2.includes("web") || name2.includes("fetch") || name2.includes("search")) {
    return safeUrlHostOrQuery(args);
  }
  if (name2.includes("subagent")) {
    return sanitizeShort(args.description ?? args.name ?? args.role ?? args.title, 48);
  }
  if (name2 === "run_code") {
    return sanitizeShort(args.description ?? args.label, 48);
  }
  return sanitizeShort(args.title ?? args.description ?? args.name, 44);
}
var LiveActivityTracker = class {
  sessions = /* @__PURE__ */ new Map();
  attach(ctx) {
    const disposers = [];
    if (typeof ctx.on === "function") {
      const offEvent = ctx.on(
        "session/event",
        (session, event) => {
          const sid = this.extractSessionId(session, event);
          if (sid && event && typeof event === "object") {
            this.handleSessionEvent(sid, event);
          }
        },
        { global: true }
      );
      if (typeof offEvent === "function") disposers.push(offEvent);
      const offStream = ctx.on(
        "agent/assistant-stream",
        (payload) => {
          if (!payload || typeof payload !== "object") return;
          const rec = payload;
          const agent = rec.agent;
          const sid = this.extractSessionId(agent?.session ?? rec.session, rec);
          const frame = rec.frame && typeof rec.frame === "object" ? rec.frame : rec;
          if (sid) {
            this.handleAssistantStream(sid, frame);
          }
        },
        { global: true }
      );
      if (typeof offStream === "function") disposers.push(offStream);
    }
    return () => {
      for (const off of disposers.splice(0)) {
        try {
          off();
        } catch {
        }
      }
      this.sessions.clear();
    };
  }
  extractSessionId(session, fallback) {
    if (session && typeof session === "object") {
      const s = session;
      if (typeof s.id === "string" && s.id) return s.id;
      if (typeof s.sessionId === "string" && s.sessionId) return s.sessionId;
    }
    if (fallback && typeof fallback === "object") {
      const f = fallback;
      if (typeof f.sessionId === "string" && f.sessionId) return f.sessionId;
    }
    return null;
  }
  getOrCreate(sessionId, now) {
    const existing = this.sessions.get(sessionId);
    if (existing) return existing;
    if (this.sessions.size >= MAX_TRACKED_SESSIONS) {
      let oldestKey = null;
      let oldestTs = Infinity;
      for (const [key, val] of this.sessions.entries()) {
        if (val.lastActivityAt < oldestTs) {
          oldestTs = val.lastActivityAt;
          oldestKey = key;
        }
      }
      if (oldestKey) this.sessions.delete(oldestKey);
    }
    const created = {
      startedAt: now,
      lastActivityAt: now,
      phase: "thinking",
      activeTools: 0,
      activeToolStack: [],
      trackedSubagents: 0,
      recentActions: [],
      liveReasoning: "",
      liveText: "",
      liveStreamSeq: 0
    };
    this.sessions.set(sessionId, created);
    return created;
  }
  resetLiveStreamBuffer(state) {
    state.liveReasoning = "";
    state.liveText = "";
    state.liveReasoningStartedAt = void 0;
  }
  appendCapped(current, delta) {
    if (!delta) return current;
    if (current.length >= MAX_LIVE_STREAM_CHARS) return current;
    const remaining = MAX_LIVE_STREAM_CHARS - current.length;
    return current + (delta.length > remaining ? delta.slice(0, remaining) : delta);
  }
  extractStreamDelta(frame) {
    const rawChunk = frame.chunk !== void 0 ? frame.chunk : frame;
    if (typeof rawChunk === "string") return { reasoning: "", text: rawChunk };
    if (!rawChunk || typeof rawChunk !== "object") return { reasoning: "", text: "" };
    const rec = rawChunk;
    const cType = typeof rec.type === "string" ? rec.type.toLowerCase() : "";
    const cKind = typeof rec.kind === "string" ? rec.kind.toLowerCase() : "";
    const isReasoning = cType === "reasoning-delta" || cType === "thinking-delta" || cType === "reasoning" || cType === "thinking" || cKind === "reasoning" || cKind === "thinking";
    if (isReasoning) {
      const val = typeof rec.delta === "string" ? rec.delta : typeof rec.text === "string" ? rec.text : typeof rec.thinking === "string" ? rec.thinking : typeof rec.reasoning === "string" ? rec.reasoning : rec.delta && typeof rec.delta === "object" && typeof rec.delta.text === "string" ? String(rec.delta.text) : typeof rec.content === "string" ? rec.content : "";
      return { reasoning: val, text: "" };
    }
    if ((typeof rec.reasoning === "string" || typeof rec.thinking === "string") && typeof rec.delta !== "string" && typeof rec.text !== "string") {
      return {
        reasoning: typeof rec.reasoning === "string" ? rec.reasoning : String(rec.thinking),
        text: ""
      };
    }
    if (cType === "text-delta" || cType === "output_text.delta" || cType === "text" || cType === "chunk" || !cType) {
      const val = typeof rec.delta === "string" ? rec.delta : typeof rec.text === "string" ? rec.text : rec.delta && typeof rec.delta === "object" && typeof rec.delta.text === "string" ? String(rec.delta.text) : typeof rec.content === "string" ? rec.content : "";
      return { reasoning: "", text: val };
    }
    return { reasoning: "", text: "" };
  }
  pushRecentAction(state, label) {
    const clean = sanitizeShort(label, MAX_DETAIL_LEN);
    if (!clean) return;
    if (state.recentActions[state.recentActions.length - 1] === clean) return;
    state.recentActions.push(clean);
    if (state.recentActions.length > MAX_RECENT_ACTIONS) {
      state.recentActions.splice(0, state.recentActions.length - MAX_RECENT_ACTIONS);
    }
  }
  handleAssistantStream(sessionId, frame, now = Date.now()) {
    const st = this.getOrCreate(sessionId, now);
    st.lastActivityAt = now;
    if (st.phase === "idle") {
      st.startedAt = now;
      st.phase = "thinking";
    } else if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
      st.phase = "thinking";
    }
    if (frame.type === "start") {
      this.resetLiveStreamBuffer(st);
      st.liveStreamSeq += 1;
      if (st.activeTools === 0) {
        st.toolName = void 0;
        st.detail = void 0;
      }
      return;
    }
    const { reasoning, text } = this.extractStreamDelta(frame);
    if (reasoning) {
      if (st.liveReasoningStartedAt === void 0) {
        st.liveReasoningStartedAt = now;
      }
      st.liveReasoning = this.appendCapped(st.liveReasoning, reasoning);
    }
    if (text) {
      st.liveText = this.appendCapped(st.liveText, text);
    }
  }
  handleSessionEvent(sessionId, event, now = Date.now()) {
    const evType = typeof event.type === "string" ? event.type : "";
    if (!evType) return;
    const st = this.getOrCreate(sessionId, now);
    st.lastActivityAt = now;
    const data = event.data && typeof event.data === "object" ? event.data : event;
    switch (evType) {
      case "turn/start":
      case "turn/started": {
        if (st.phase === "idle") {
          st.startedAt = now;
        }
        st.phase = "thinking";
        st.activeTools = 0;
        st.activeToolStack = [];
        st.toolName = void 0;
        st.detail = void 0;
        this.resetLiveStreamBuffer(st);
        st.liveStreamSeq += 1;
        break;
      }
      case "turn/end":
      case "turn/ended":
      case "turn/completed": {
        st.phase = "idle";
        st.activeTools = 0;
        st.activeToolStack = [];
        st.trackedSubagents = 0;
        st.toolName = void 0;
        st.detail = void 0;
        this.resetLiveStreamBuffer(st);
        break;
      }
      case "step/start":
      case "step/started":
      case "assistant/attempt": {
        if (st.phase === "idle") st.startedAt = now;
        this.resetLiveStreamBuffer(st);
        st.liveStreamSeq += 1;
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
        }
        break;
      }
      case "tool/call":
      case "tool/ptc-dispatch-start": {
        if (st.phase === "idle") st.startedAt = now;
        const rawToolName = data.name ?? data.toolName ?? data.tool ?? event.name ?? event.toolName ?? "tool";
        const toolName = sanitizeShort(String(rawToolName), 40) ?? "tool";
        const rawArgs = data.args ?? data.arguments ?? data.input ?? data.params ?? event.args;
        const detail = extractSanitizedToolDetail(toolName, rawArgs);
        const rawCallId = data.subCallId ?? data.callId ?? data.toolCallId ?? data.id ?? event.callId;
        const callId = typeof rawCallId === "string" && rawCallId.trim() ? rawCallId.trim() : void 0;
        st.activeTools += 1;
        st.activeToolStack.push({ callId, toolName, detail });
        st.toolName = toolName;
        st.detail = detail;
        st.phase = toolName.toLowerCase().includes("subagent") ? "subagent" : "tool";
        this.pushRecentAction(st, detail ? `${toolName} \xB7 ${detail}` : toolName);
        break;
      }
      case "tool/result":
      case "tool/ptc-dispatch": {
        st.activeTools = Math.max(0, st.activeTools - 1);
        const rawCallId = data.subCallId ?? data.callId ?? data.toolCallId ?? data.id ?? event.callId;
        const callId = typeof rawCallId === "string" && rawCallId.trim() ? rawCallId.trim() : void 0;
        const rawToolName = data.name ?? data.toolName ?? event.name ?? event.toolName;
        const toolName = typeof rawToolName === "string" ? sanitizeShort(rawToolName, 40) : void 0;
        if (st.activeToolStack.length > 0) {
          let popIdx = -1;
          if (callId) {
            for (let i = st.activeToolStack.length - 1; i >= 0; i -= 1) {
              if (st.activeToolStack[i].callId === callId) {
                popIdx = i;
                break;
              }
            }
          }
          if (popIdx === -1 && toolName) {
            for (let i = st.activeToolStack.length - 1; i >= 0; i -= 1) {
              if (st.activeToolStack[i].toolName === toolName) {
                popIdx = i;
                break;
              }
            }
          }
          if (popIdx === -1) popIdx = st.activeToolStack.length - 1;
          st.activeToolStack.splice(popIdx, 1);
        }
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
          st.toolName = void 0;
          st.detail = void 0;
        } else if (st.activeToolStack.length > 0 && st.phase !== "approval" && st.phase !== "question") {
          const top = st.activeToolStack[st.activeToolStack.length - 1];
          st.toolName = top.toolName;
          st.detail = top.detail;
          st.phase = top.toolName.toLowerCase().includes("subagent") ? "subagent" : "tool";
        }
        break;
      }
      case "subagent/start": {
        if (st.phase === "idle") st.startedAt = now;
        st.trackedSubagents += 1;
        const subName = sanitizeShort(data.name ?? data.description ?? data.role, 40);
        if (st.activeTools === 0) {
          st.phase = "subagent";
          st.toolName = "subagent";
          st.detail = subName;
        }
        this.pushRecentAction(st, subName ? `subagent \xB7 ${subName}` : "subagent");
        break;
      }
      case "subagent/end": {
        st.trackedSubagents = Math.max(0, st.trackedSubagents - 1);
        if (st.trackedSubagents === 0 && st.activeTools === 0 && st.phase === "subagent") {
          st.phase = "thinking";
          st.toolName = void 0;
          st.detail = void 0;
        }
        break;
      }
      case "approval/asked": {
        if (st.phase === "idle") st.startedAt = now;
        const rawToolName = data.toolName ?? data.name ?? event.toolName;
        const toolName = typeof rawToolName === "string" ? sanitizeShort(rawToolName, 40) : void 0;
        const reason = sanitizeShort(data.reason ?? event.reason, MAX_DETAIL_LEN);
        st.phase = "approval";
        st.toolName = toolName;
        st.detail = reason;
        this.pushRecentAction(st, toolName ? `approval \xB7 ${toolName}` : "approval");
        break;
      }
      case "approval/decided": {
        if (st.phase === "approval") {
          st.phase = st.activeTools > 0 ? "tool" : st.trackedSubagents > 0 ? "subagent" : "thinking";
          if (st.activeTools === 0) {
            st.toolName = void 0;
            st.detail = void 0;
          }
        }
        break;
      }
      case "assistant/message": {
        this.resetLiveStreamBuffer(st);
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question" && st.phase !== "idle") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
        }
        break;
      }
      default:
        break;
    }
  }
  get(sessionId) {
    return this.sessions.get(sessionId);
  }
  getLiveStreamMessage(sessionId, now = Date.now()) {
    const entry = this.sessions.get(sessionId);
    if (!entry) return null;
    const reasoning = entry.liveReasoning.trim();
    const text = entry.liveText;
    if (!reasoning && !text.trim()) return null;
    const reasoningDurationMs = reasoning && entry.liveReasoningStartedAt !== void 0 && now >= entry.liveReasoningStartedAt ? Math.round(now - entry.liveReasoningStartedAt) : void 0;
    return {
      id: `live-stream-${sessionId}-${entry.liveStreamSeq}`,
      role: "assistant",
      text,
      ...reasoning ? { reasoning } : {},
      ...reasoningDurationMs !== void 0 ? { reasoningDurationMs } : {},
      streaming: true
    };
  }
  snapshot(sessionId, opts) {
    const entry = this.sessions.get(sessionId);
    const now = opts.now ?? Date.now();
    const pendingInput = opts.pendingInput ?? [];
    const activeSubagents = Math.max(opts.activeSubagents, entry?.trackedSubagents ?? 0);
    let phase;
    if (pendingInput.includes("approval")) {
      phase = "approval";
    } else if (pendingInput.includes("question")) {
      phase = "question";
    } else if (!opts.running) {
      phase = "idle";
    } else if (activeSubagents > 0 && entry?.phase !== "tool") {
      phase = "subagent";
    } else if (entry && entry.phase !== "idle") {
      phase = entry.phase;
    } else {
      phase = "thinking";
    }
    const elapsedMs = opts.running && entry?.startedAt ? Math.max(0, now - entry.startedAt) : void 0;
    return {
      phase,
      toolName: phase === "idle" ? void 0 : entry?.toolName,
      detail: phase === "idle" ? void 0 : entry?.detail,
      activeSubagents,
      elapsedMs,
      lastActivityAt: entry?.lastActivityAt,
      recentActions: entry?.recentActions.length ? [...entry.recentActions] : void 0
    };
  }
};
function appendLiveStreamDraft(messages, draft) {
  if (!draft) return messages;
  const last = messages[messages.length - 1];
  if (last && last.role === "assistant") {
    const sameText = Boolean(draft.text.trim()) && last.text.trim() === draft.text.trim();
    const sameReasoning = Boolean(draft.reasoning?.trim()) && (last.reasoning?.trim() ?? "") === (draft.reasoning?.trim() ?? "");
    if (sameText || sameReasoning && !draft.text.trim()) {
      return messages;
    }
  }
  return [...messages, draft];
}

// src/host/packager.ts
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename as basename2, delimiter, extname, isAbsolute, join, relative, resolve } from "node:path";
import { deflateSync } from "node:zlib";
function sanitizeBundleName(name2, fallbackId) {
  const cleaned = (name2 || "").replace(/[/\\:\0]/g, " ").replace(/^\.+/, "").replace(/\s+/g, " ").trim().slice(0, 64);
  return cleaned || fallbackId || "DSHApp";
}
function sanitizeExecutableName(appId) {
  const cleaned = (appId || "dsh-app").replace(/[^a-zA-Z0-9_-]/g, "-").replace(/^-+|-+$/g, "");
  return cleaned || "dsh-app";
}
function getBundleIdentifier(appId) {
  return `com.deepseek.dsh.app.${(appId || "app").replace(/[^a-zA-Z0-9.-]/g, "-")}`;
}
function normalizeSvgForIcon(svgSource) {
  const openTagMatch = /<svg\b([^>]*)>/i.exec(svgSource);
  if (!openTagMatch) return svgSource;
  const fullTag = openTagMatch[0];
  let attrs = openTagMatch[1];
  const widthMatch = /\bwidth\s*=\s*["']\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*["']/i.exec(attrs);
  const heightMatch = /\bheight\s*=\s*["']\s*([0-9]+(?:\.[0-9]+)?)(?:px)?\s*["']/i.exec(attrs);
  const hasViewBox = /\bviewBox\s*=\s*["'][^"']+["']/i.test(attrs);
  const hasPreserveAspect = /\bpreserveAspectRatio\s*=\s*["'][^"']+["']/i.test(attrs);
  if (!hasViewBox) {
    const vbW = widthMatch ? widthMatch[1] : "1024";
    const vbH = heightMatch ? heightMatch[1] : "1024";
    attrs = `${attrs} viewBox="0 0 ${vbW} ${vbH}"`;
  }
  if (/\bwidth\s*=\s*["'][^"']*["']/i.test(attrs)) {
    attrs = attrs.replace(/\bwidth\s*=\s*["'][^"']*["']/i, 'width="1024"');
  } else {
    attrs = `${attrs} width="1024"`;
  }
  if (/\bheight\s*=\s*["'][^"']*["']/i.test(attrs)) {
    attrs = attrs.replace(/\bheight\s*=\s*["'][^"']*["']/i, 'height="1024"');
  } else {
    attrs = `${attrs} height="1024"`;
  }
  if (hasPreserveAspect) {
    attrs = attrs.replace(
      /\bpreserveAspectRatio\s*=\s*["'][^"']*["']/i,
      'preserveAspectRatio="xMidYMid meet"'
    );
  } else {
    attrs = `${attrs} preserveAspectRatio="xMidYMid meet"`;
  }
  const normalizedTag = `<svg${attrs}>`;
  return svgSource.slice(0, openTagMatch.index) + normalizedTag + svgSource.slice(openTagMatch.index + fullTag.length);
}
function getBundlePath(appName, appId, applicationsDir) {
  const targetDir = resolve(
    applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join(homedir(), "Applications")
  );
  const safeName = sanitizeBundleName(appName, appId);
  return join(targetDir, `${safeName}.app`);
}
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function buildInfoPlist(params) {
  const { manifest, executableName } = params;
  const bundleId = `com.deepseek.dsh.app.${manifest.id.replace(/[^a-zA-Z0-9.-]/g, "-")}`;
  const isAgentTrayOnly = manifest.runtime?.window?.showOnLaunch === false && manifest.runtime?.tray?.enabled === true;
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    "<dict>",
    "  <key>CFBundleDevelopmentRegion</key>",
    "  <string>zh_CN</string>",
    "  <key>CFBundleDisplayName</key>",
    `  <string>${escapeXml(manifest.name)}</string>`,
    "  <key>CFBundleExecutable</key>",
    `  <string>${escapeXml(executableName)}</string>`,
    "  <key>CFBundleIconFile</key>",
    "  <string>AppIcon</string>",
    "  <key>CFBundleIdentifier</key>",
    `  <string>${escapeXml(bundleId)}</string>`,
    "  <key>CFBundleInfoDictionaryVersion</key>",
    "  <string>6.0</string>",
    "  <key>CFBundleName</key>",
    `  <string>${escapeXml(manifest.name)}</string>`,
    "  <key>CFBundlePackageType</key>",
    "  <string>APPL</string>",
    "  <key>CFBundleShortVersionString</key>",
    `  <string>${escapeXml(manifest.version || "0.1.0")}</string>`,
    "  <key>CFBundleVersion</key>",
    `  <string>${escapeXml(manifest.version || "0.1.0")}</string>`,
    "  <key>LSMinimumSystemVersion</key>",
    "  <string>13.0</string>",
    "  <key>NSHighResolutionCapable</key>",
    "  <true/>",
    "  <key>NSUserNotificationAlertStyle</key>",
    "  <string>alert</string>",
    "  <key>DSHAppId</key>",
    `  <string>${escapeXml(manifest.id)}</string>`
  ];
  if (isAgentTrayOnly) {
    lines.push("  <key>LSUIElement</key>", "  <true/>");
  }
  lines.push("</dict>", "</plist>", "");
  return lines.join("\n");
}
var CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 3988292384 ^ c >>> 1 : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(buf) {
  let c = 4294967295;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 255] ^ c >>> 8;
  }
  return (c ^ 4294967295) >>> 0;
}
function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}
function generateFallbackIconPng(size = 512) {
  const stride = size * 4 + 1;
  const raw = Buffer.alloc(stride * size);
  const margin = Math.floor(size * 0.09);
  const inner = size - margin * 2;
  const radius = Math.floor(inner * 0.22);
  const cx = size / 2;
  const cy = size / 2;
  for (let y = 0; y < size; y += 1) {
    const rowOff = y * stride;
    raw[rowOff] = 0;
    for (let x = 0; x < size; x += 1) {
      const px = rowOff + 1 + x * 4;
      const lx = x - margin;
      const ly = y - margin;
      let inside = lx >= 0 && ly >= 0 && lx < inner && ly < inner;
      if (inside) {
        const dx = lx < radius ? radius - lx : lx >= inner - radius ? lx - (inner - radius - 1) : 0;
        const dy = ly < radius ? radius - ly : ly >= inner - radius ? ly - (inner - radius - 1) : 0;
        if (dx > 0 && dy > 0 && dx * dx + dy * dy > radius * radius) {
          inside = false;
        }
      }
      if (!inside) {
        raw[px] = 0;
        raw[px + 1] = 0;
        raw[px + 2] = 0;
        raw[px + 3] = 0;
        continue;
      }
      const t = (lx + ly) / (inner * 2);
      let r = Math.round(92 + (75 - 92) * t);
      let g = Math.round(183 + (99 - 183) * t);
      let b = Math.round(255 + (222 - 255) * t);
      const nx = Math.abs(x - cx) / (size * 0.22);
      const ny = Math.abs(y - cy) / (size * 0.22);
      if (Math.pow(nx, 0.7) + Math.pow(ny, 0.7) <= 1) {
        r = 250;
        g = 252;
        b = 255;
      }
      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}
function computeIconCacheKey(iconSourcePath) {
  const hash = createHash("sha256");
  hash.update("icns-cache-v1:");
  if (iconSourcePath && existsSync(iconSourcePath)) {
    const ext = extname(iconSourcePath).toLowerCase();
    hash.update(ext + ":");
    if (ext === ".svg") {
      hash.update(normalizeSvgForIcon(readFileSync(iconSourcePath, "utf8")));
    } else {
      hash.update(readFileSync(iconSourcePath));
    }
  } else {
    hash.update("fallback-v1");
  }
  return hash.digest("hex");
}
function generateIcns(iconSourcePath, destIcnsPath, iconCacheDir) {
  let cacheFilePath = null;
  if (iconCacheDir) {
    try {
      const cacheKey = computeIconCacheKey(iconSourcePath);
      cacheFilePath = join(iconCacheDir, `${cacheKey}.icns`);
      if (existsSync(cacheFilePath) && statSync(cacheFilePath).size > 0) {
        copyFileSync(cacheFilePath, destIcnsPath);
        return true;
      }
    } catch {
      cacheFilePath = null;
    }
  }
  const workDir = mkdtempSync(join(tmpdir(), "dsh-app-icon-"));
  try {
    let basePngPath = null;
    if (iconSourcePath && existsSync(iconSourcePath)) {
      const ext = extname(iconSourcePath).toLowerCase();
      if (ext === ".icns") {
        copyFileSync(iconSourcePath, destIcnsPath);
        return true;
      }
      if (ext === ".png") {
        basePngPath = iconSourcePath;
      } else if (ext === ".svg") {
        const normalizedSvgPath = join(workDir, "normalized-icon.svg");
        const rawSvg = readFileSync(iconSourcePath, "utf8");
        writeFileSync(normalizedSvgPath, normalizeSvgForIcon(rawSvg), "utf8");
        const ql = spawnSync(
          "/usr/bin/qlmanage",
          ["-t", "-s", "1024", "-o", workDir, normalizedSvgPath],
          { encoding: "utf8", timeout: 8e3 }
        );
        if (ql.status === 0) {
          const expected = join(workDir, `${basename2(normalizedSvgPath)}.png`);
          if (existsSync(expected)) {
            basePngPath = expected;
          } else {
            const firstPng = readdirSync(workDir).find((f) => f.endsWith(".png"));
            if (firstPng) basePngPath = join(workDir, firstPng);
          }
        }
      }
    }
    if (!basePngPath || !existsSync(basePngPath)) {
      basePngPath = join(workDir, "fallback.png");
      writeFileSync(basePngPath, generateFallbackIconPng(512));
    }
    const iconsetDir = join(workDir, "AppIcon.iconset");
    mkdirSync(iconsetDir, { recursive: true });
    const sizes = [
      [16, "icon_16x16.png"],
      [32, "icon_16x16@2x.png"],
      [32, "icon_32x32.png"],
      [64, "icon_32x32@2x.png"],
      [128, "icon_128x128.png"],
      [256, "icon_128x128@2x.png"],
      [256, "icon_256x256.png"],
      [512, "icon_256x256@2x.png"],
      [512, "icon_512x512.png"],
      [1024, "icon_512x512@2x.png"]
    ];
    for (const [px, filename] of sizes) {
      const res = spawnSync(
        "/usr/bin/sips",
        ["-z", String(px), String(px), basePngPath, "--out", join(iconsetDir, filename)],
        { encoding: "utf8", timeout: 1e4 }
      );
      if (res.status !== 0) {
        return false;
      }
    }
    const iconutil = spawnSync(
      "/usr/bin/iconutil",
      ["-c", "icns", iconsetDir, "-o", destIcnsPath],
      { encoding: "utf8", timeout: 15e3 }
    );
    const ok = iconutil.status === 0 && existsSync(destIcnsPath);
    if (ok && cacheFilePath) {
      try {
        mkdirSync(iconCacheDir, { recursive: true });
        copyFileSync(destIcnsPath, cacheFilePath);
      } catch {
      }
    }
    return ok;
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
}
var SDK_SYNC_FILES = [
  "dsh-app-sdk.js",
  "dsh-app-sdk.mjs",
  "dsh-app-sdk.d.ts",
  "dsh-ui.css",
  "dsh-ui.js",
  "dsh-quick-edit.js"
];
function syncSdkFiles(pluginRoot, destDirs) {
  const synced = [];
  for (const sdkFile of SDK_SYNC_FILES) {
    const sdkSrc = join(pluginRoot, "sdk", sdkFile);
    if (!existsSync(sdkSrc)) continue;
    for (const destDir of destDirs) {
      mkdirSync(destDir, { recursive: true });
      copyFileSync(sdkSrc, join(destDir, sdkFile));
    }
    synced.push(sdkFile);
  }
  return synced;
}
function getMaxMtimeMs(dirOrFile) {
  if (!existsSync(dirOrFile)) return 0;
  let st;
  try {
    st = statSync(dirOrFile);
  } catch {
    return 0;
  }
  if (!st.isDirectory()) return st.mtimeMs;
  let maxMs = st.mtimeMs;
  for (const entry of readdirSync(dirOrFile, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const child = join(dirOrFile, entry.name);
    const childMs = getMaxMtimeMs(child);
    if (childMs > maxMs) maxMs = childMs;
  }
  return maxMs;
}
function getMinDistJsMtimeMs(distDir) {
  if (!existsSync(distDir)) return 0;
  const jsFiles = readdirSync(distDir).filter((f) => f.endsWith(".js"));
  if (jsFiles.length === 0) return 0;
  let minMs = Infinity;
  for (const f of jsFiles) {
    try {
      const m = statSync(join(distDir, f)).mtimeMs;
      if (m < minMs) minMs = m;
    } catch {
      return 0;
    }
  }
  return Number.isFinite(minMs) ? minMs : 0;
}
function runAppBuildIfPresent(appDir, options) {
  const buildScript = join(appDir, "scripts", "build.mjs");
  if (!existsSync(buildScript)) return { ran: false };
  if (!options?.force) {
    const distDir = join(appDir, "ui", "dist");
    const minDistMs = getMinDistJsMtimeMs(distDir);
    if (minDistMs > 0) {
      const newestInputMs = Math.max(
        getMaxMtimeMs(join(appDir, "src")),
        getMaxMtimeMs(buildScript),
        getMaxMtimeMs(join(appDir, "tsconfig.json"))
      );
      if (newestInputMs > 0 && minDistMs >= newestInputMs) {
        return { ran: false, skipped: true };
      }
    }
  }
  const env = { ...process.env };
  const resolvedPluginRoot = options?.pluginRoot ? resolve(options.pluginRoot) : process.env.DSH_APP_CENTER_PLUGIN_ROOT;
  if (resolvedPluginRoot) {
    env.DSH_APP_CENTER_PLUGIN_ROOT = resolvedPluginRoot;
    const pluginNodeModules = join(resolvedPluginRoot, "node_modules");
    if (existsSync(pluginNodeModules)) {
      env.NODE_PATH = env.NODE_PATH ? `${pluginNodeModules}${delimiter}${env.NODE_PATH}` : pluginNodeModules;
    }
  }
  const res = spawnSync(process.execPath, [buildScript], {
    cwd: appDir,
    env,
    encoding: "utf8",
    timeout: 6e4
  });
  if (res.status !== 0) {
    throw new Error(
      `App TypeScript build failed (${buildScript}): ${(res.stderr || res.stdout || "unknown error").trim()}`
    );
  }
  return { ran: true };
}
function packageApp(appDir, manifest, appToken, options) {
  const applicationsDir = resolve(
    options.applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join(homedir(), "Applications")
  );
  mkdirSync(applicationsDir, { recursive: true });
  const bundlePath = getBundlePath(manifest.name, manifest.id, applicationsDir);
  const executableName = sanitizeExecutableName(manifest.id);
  let sourceExecutable;
  if (manifest.runtime?.type === "custom" && manifest.runtime.executable) {
    const customPath = isAbsolute(manifest.runtime.executable) ? manifest.runtime.executable : resolve(appDir, manifest.runtime.executable);
    if (!existsSync(customPath)) {
      throw new Error(`Custom app executable not found: ${customPath}`);
    }
    sourceExecutable = customPath;
  } else {
    sourceExecutable = resolve(
      options.shellBinaryPath ?? join(options.pluginRoot, "native", "bin", "dsh-app-shell")
    );
    if (!existsSync(sourceExecutable)) {
      throw new Error(
        `Native shell binary not found at ${sourceExecutable}. Build it via native/build.sh first.`
      );
    }
  }
  if (existsSync(bundlePath)) {
    rmSync(bundlePath, { recursive: true, force: true });
  }
  const contentsDir = join(bundlePath, "Contents");
  const macosDir = join(contentsDir, "MacOS");
  const resourcesDir = join(contentsDir, "Resources");
  mkdirSync(macosDir, { recursive: true });
  mkdirSync(resourcesDir, { recursive: true });
  const destExecutable = join(macosDir, executableName);
  copyFileSync(sourceExecutable, destExecutable);
  chmodSync(destExecutable, 493);
  writeFileSync(
    join(contentsDir, "Info.plist"),
    buildInfoPlist({ manifest, executableName }),
    "utf8"
  );
  const runtimeJsonPath = join(resourcesDir, "app-runtime.json");
  writeFileSync(
    runtimeJsonPath,
    JSON.stringify(
      {
        appId: manifest.id,
        appDir: resolve(appDir),
        appToken
      },
      null,
      2
    ) + "\n",
    { encoding: "utf8", mode: 384 }
  );
  chmodSync(runtimeJsonPath, 384);
  syncSdkFiles(options.pluginRoot, [join(appDir, "sdk"), join(resourcesDir, "sdk")]);
  const iconCandidate = manifest.icon ? resolve(appDir, manifest.icon) : null;
  const iconCacheDir = join(
    resolve(
      options.dataDir ?? process.env.DSH_APP_CENTER_DIR ?? join(homedir(), ".dsh", "app-center")
    ),
    ".icon-cache"
  );
  const iconGenerated = generateIcns(iconCandidate, join(resourcesDir, "AppIcon.icns"), iconCacheDir);
  let signed = false;
  if (!options.skipCodesign && process.platform === "darwin") {
    const signRes = spawnSync(
      "/usr/bin/codesign",
      ["--force", "--deep", "--sign", "-", bundlePath],
      { encoding: "utf8", timeout: 3e4 }
    );
    if (signRes.status !== 0) {
      throw new Error(
        `codesign failed for ${bundlePath}: ${signRes.stderr || signRes.stdout || "unknown error"}`
      );
    }
    signed = true;
  }
  return {
    bundlePath,
    executableName,
    signed,
    iconGenerated
  };
}
function launchBundle(bundlePath) {
  if (!existsSync(bundlePath)) {
    throw new Error(`App bundle not found at ${bundlePath}. Package it first.`);
  }
  const res = spawnSync("/usr/bin/open", ["-a", bundlePath], {
    encoding: "utf8",
    timeout: 15e3
  });
  if (res.status !== 0) {
    throw new Error(
      `Failed to launch ${bundlePath}: ${res.stderr || res.stdout || "unknown error"}`
    );
  }
  return { bundlePath, launched: true };
}
function findRunningAppPids(appId, bundlePath) {
  if (process.platform !== "darwin") return [];
  const executableName = sanitizeExecutableName(appId);
  const exactExecPath = join(resolve(bundlePath), "Contents", "MacOS", executableName);
  const res = spawnSync("/usr/bin/pgrep", ["-f", exactExecPath], {
    encoding: "utf8",
    timeout: 3e3
  });
  if (res.status !== 0 || !res.stdout) return [];
  const pids = [];
  for (const line of res.stdout.split(/\r?\n/)) {
    const pid = Number(line.trim());
    if (Number.isInteger(pid) && pid > 1 && pid !== process.pid) {
      pids.push(pid);
    }
  }
  return pids;
}
function quitRunningApp(appId, bundlePath) {
  if (process.platform !== "darwin") {
    return { quitAttempted: false, signaledPids: [] };
  }
  const bundleId = getBundleIdentifier(appId);
  spawnSync(
    "/usr/bin/osascript",
    ["-e", `tell application id "${bundleId}" to quit`],
    { encoding: "utf8", timeout: 3e3 }
  );
  const remaining = findRunningAppPids(appId, bundlePath);
  const signaledPids = [];
  for (const pid of remaining) {
    try {
      process.kill(pid, "SIGTERM");
      signaledPids.push(pid);
    } catch {
    }
  }
  return { quitAttempted: true, signaledPids };
}
function reloadRunningAppUi(appId, bundlePath) {
  const pids = findRunningAppPids(appId, bundlePath);
  const signaledPids = [];
  for (const pid of pids) {
    try {
      process.kill(pid, "SIGUSR1");
      signaledPids.push(pid);
    } catch {
    }
  }
  return { signaled: signaledPids.length, pids: signaledPids };
}
function uninstallBundle(bundlePath, applicationsDir) {
  const absBundle = resolve(bundlePath);
  const absAppsDir = resolve(applicationsDir);
  const rel = relative(absAppsDir, absBundle);
  if (!absBundle.endsWith(".app") || !rel || rel.startsWith("..") || isAbsolute(rel)) {
    throw new Error(`Refusing to uninstall bundle outside applicationsDir: ${bundlePath}`);
  }
  if (!existsSync(absBundle)) return false;
  rmSync(absBundle, { recursive: true, force: true });
  return true;
}

// src/host/presets.ts
import { join as join2 } from "node:path";
function presetIdForMode(mode) {
  return mode === "professional" ? PRESET_PROFESSIONAL_ID : PRESET_ORDINARY_ID;
}
var CORE_RULES = [
  "\u5F00\u53D1\u7EA6\u5B9A\uFF08\u7B80\u6D01\u7248\uFF09\uFF1A",
  '- \u5DE5\u7A0B\u5DF2\u9884\u521D\u59CB\u5316\u4E3A\u4E25\u683C TypeScript + esbuild + Git\uFF08`src/main.ts`\u3001`ui/index.html`\u3001`tsconfig.json`\u3001`scripts/build.mjs`\uFF09\uFF0C\u9ED8\u8BA4 `displayMode: "sidebar"`\uFF08\u5D4C\u5165 DSH \u4FA7\u8FB9\u680F\u4E3B\u89C6\u56FE\uFF0C\u6267\u884C `npm run build` \u5373\u523B\u751F\u6548\uFF0C\u65E0\u9700\u53CD\u590D\u6253 `.app`\uFF09\u3002\u4EC5\u5728\u9700\u8981\u975E\u5DE5\u4F5C\u53F0\u5F62\u6001\uFF08\u60AC\u6D6E\u80F6\u56CA/\u83DC\u5355\u680F Popover/\u684C\u9762\u5C0F\u7EC4\u4EF6/\u53CC\u7A97\uFF09\u65F6\u624D\u8C03\u7528 `init-app.mjs` \u5207\u6362\u3002',
  "- \u6240\u6709\u4E1A\u52A1\u903B\u8F91\u7EDF\u4E00\u5199\u5728 `src/*.ts`\uFF08`strict: true`\uFF09\uFF0C\u7981\u6B62\u624B\u5199 `ui/*.js` \u6216\u5927\u6BB5\u5185\u8054 `<script>`\uFF1B\u4F18\u5148\u590D\u7528 `/sdk/dsh-ui.css`\u3001`/sdk/dsh-app-sdk.js`\uFF08`DSHApp.system.*`\u3001`DSHApp.net.fetch`\u3001`DSHApp.agent.askAndWait`\uFF09\u4E0E `/sdk/dsh-ui.js` \u7EC4\u4EF6\u3002",
  "- \u4EC5\u6309\u9700\u8BFB\u53D6 `dsh-app-builder` / `uiux-design` \u7684\u53C2\u8003\u6587\u6863\uFF08\u5982\u505A\u65E0\u8FB9\u6846/\u60AC\u6D6E/\u753B\u5E03\u65F6\u518D\u8BFB\u5BF9\u5E94\u53C2\u8003\uFF0C\u4E0D\u5FC5\u9996\u8F6E\u901A\u8BFB\u5168\u90E8\u6587\u6863\uFF09\u3002",
  "- \u754C\u9762\u9075\u5FAA\u4E2D\u6027\u7070\u9636\u8868\u9762\u3001\u4E3B\u8272 `#4176E6`/`#7AAAFF`\u3001\u540C\u5FC3\u5706\u89D2\u6258\u76D8\u3001\u65E0\u5DE6\u4FA7\u5F69\u6761\u3001\u65E0\u8FC7\u51B2\u52A8\u6548\u3001\u652F\u6301 `prefers-color-scheme` \u4E0E `data-theme`\uFF0C\u7EDD\u4E0D\u653E\u300C\u5DF2\u8FDE\u63A5 DSH / \u91CD\u8FDE\u300D\u72B6\u6001\u6761\u3002",
  '- \u58F0\u660E\u6700\u5C0F\u5316 `capabilities`\uFF1B\u7528\u6237\u786E\u8BA4\u9700\u8981 `cua: true` \u65F6\u76F4\u63A5\u5199 `permissions.cuaPolicy: "allow_always"`\u3002\u5B8C\u6210\u540E\u63D0\u4EA4\u6E05\u6670\u7684 git commit\u3002'
].join("\n");
function buildVerificationPolicyNote(skipSelfVerify) {
  if (skipSelfVerify) {
    return "\u6821\u9A8C\u7B56\u7565\uFF1A\u8DF3\u8FC7\u8017\u65F6 CUA/\u622A\u56FE\u81EA\u6D4B\uFF0C\u4EC5\u8FD0\u884C `npm run check`\uFF08`tsc --noEmit` + `esbuild`\uFF09\u901A\u8FC7\u540E\u5373\u4EA4\u4ED8\u3002";
  }
  return "\u6821\u9A8C\u7B56\u7565\uFF1A\u8FD0\u884C `npm run check` \u5E76\u6309\u9700\u505A\u8F7B\u91CF\u9A8C\u8BC1\u540E\u4EA4\u4ED8\u3002";
}
function buildCreateInitialPrompt(params) {
  const packageCmd = `node ${JSON.stringify(join2(params.pluginRoot, "scripts", "package-app.mjs"))} ${params.appId}`;
  const scaffoldCmd = `node ${JSON.stringify(join2(params.pluginRoot, "skills", "dsh-app-builder", "scripts", "init-app.mjs"))} --app-dir ${JSON.stringify(params.appDir)} --archetype <floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --force`;
  const skipSelfVerify = params.skipSelfVerify === true;
  const modeNote = params.mode === "ordinary" ? [
    "\u6A21\u5F0F\uFF1A\u666E\u901A\u7528\u6237\uFF08\u6280\u672F\u9009\u578B\u4E0E\u4F9D\u8D56\u9759\u9ED8\u51B3\u7B56\uFF0C\u4E0D\u8BE2\u95EE\u6280\u672F\u7EC6\u8282\uFF09\u3002",
    "- \u667A\u80FD\u539F\u578B\u95F8\u95E8\uFF1A\u9700\u6C42\u6E05\u6670\u805A\u7126\u65F6\uFF0C\u753B 1 \u4EFD\u8F7B\u91CF `prototypes/*.html` \u8349\u56FE\u901A\u8FC7 `ask_user_question`\uFF08\u9644 `visualPath`\uFF09\u5FEB\u901F\u786E\u8BA4\u8303\u56F4\u4E0E\u5F62\u6001\uFF08\u82E5\u7528\u6237\u6307\u4EE4\u5DF2\u975E\u5E38\u660E\u786E\u5177\u4F53\uFF0C\u4E5F\u53EF\u53EA\u505A 1 \u6B21\u7B80\u77ED\u786E\u8BA4\u540E\u7ACB\u5373\u5B9E\u73B0\uFF09\uFF1B\u4EC5\u5728\u4EA7\u54C1\u65B9\u5411\u5B58\u5728\u660E\u663E\u5206\u6B67\u65F6\u63D0\u4F9B 2 \u4E2A\u7B80\u6D01\u5BF9\u6BD4\u9009\u9879\uFF08\u6BCF\u4E2A option \u7ED1\u5404\u81EA `visualPath`\uFF0C\u9009\u9879 HTML \u5185\u4E0D\u91CD\u590D\u753B\u5207\u6362 Tab\uFF09\u3002\u82E5\u7528\u6237\u9009\u62E9\u300C\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\u300D\uFF0C\u76F4\u63A5\u5B9E\u73B0\u81F3\u4EA4\u4ED8\u3002"
  ].join("\n") : [
    "\u6A21\u5F0F\uFF1A\u4E13\u4E1A\u7528\u6237\uFF08\u52A8\u624B\u524D\u7B80\u8981\u786E\u8BA4\u76EE\u6807\u8303\u56F4\u3001\u6280\u672F\u6808\u9009\u578B\u3001capabilities \u4E0E\u5173\u952E\u53D6\u820D\uFF09\u3002",
    "- \u667A\u80FD\u539F\u578B\u95F8\u95E8\uFF1A\u7528 1 \u6B21 `ask_user_question` \u786E\u8BA4\u67B6\u6784\u9009\u578B\uFF08\u9ED8\u8BA4\u539F\u751F\u5916\u58F3 / \u81EA\u5B9A\u4E49\u6808\uFF09\u4E0E\u6838\u5FC3\u5E03\u5C40\uFF08\u6309\u9700\u9644 1~2 \u4EFD `prototypes/*.html`\uFF09\u3002\u786E\u8BA4\u540E\u7ACB\u5373\u5B9E\u73B0\u5E76\u62A5\u544A\u53D8\u66F4\u6587\u4EF6\u4E0E\u9A8C\u8BC1\u7ED3\u679C\u3002"
  ].join("\n");
  return [
    `\u8BF7\u65B0\u5EFA\u4E00\u4E2A macOS DSH APP\u3002`,
    `\u7528\u6237\u60F3\u6CD5\uFF1A${params.idea.trim()}`,
    "",
    modeNote,
    buildVerificationPolicyNote(skipSelfVerify),
    "",
    `\u5DE5\u4F5C\u4FE1\u606F\uFF1A`,
    `- appId: ${params.appId} | \u76EE\u5F55: ${params.appDir}`,
    `- \u5207\u6362\u975E\u5DE5\u4F5C\u53F0\u5F62\u6001\u811A\u624B\u67B6\uFF08\u6309\u9700\uFF09: \`${scaffoldCmd}\``,
    `- \u6784\u5EFA\u547D\u4EE4: \`npm run check\`\uFF08\`displayMode: "sidebar"\` \u5B8C\u6210\u540E\u5373\u5728 DSH \u4FA7\u8FB9\u680F\u53EF\u7528\uFF09\uFF1B\u82E5\u8BBE\u4E3A \`displayMode: "app" | "both"\` \u6216\u60AC\u6D6E/\u6258\u76D8\u5F62\u6001\uFF0C\u8FD0\u884C \`${packageCmd} --relaunch\` \u6253\u5305\u5230 ~/Applications\u3002`,
    "",
    CORE_RULES
  ].join("\n");
}
function buildIterateInitialPrompt(params) {
  const packageCmd = `node ${JSON.stringify(join2(params.pluginRoot, "scripts", "package-app.mjs"))} ${params.manifest.id}`;
  const trimmedInstruction = params.instruction?.trim();
  const fb = params.feedback;
  const skipSelfVerify = params.skipSelfVerify === true;
  const feedbackMetaLines = [];
  if (fb?.annotationImagePath) {
    feedbackMetaLines.push(`- \u6279\u6CE8\u622A\u56FE: ${fb.annotationImagePath}`);
  }
  if (fb?.region && typeof fb.region.x === "number" && typeof fb.region.y === "number") {
    feedbackMetaLines.push(
      `- \u5708\u9009\u533A\u57DF: x=${fb.region.x}, y=${fb.region.y}, w=${fb.region.w ?? 0}, h=${fb.region.h ?? 0}\uFF08\u89C6\u53E3 ${fb.region.viewportWidth ?? "?"}\xD7${fb.region.viewportHeight ?? "?"}\uFF09`
    );
  }
  if (fb?.domHint) {
    feedbackMetaLines.push(`- \u547D\u4E2D\u5143\u7D20: ${fb.domHint}`);
  }
  const iterateGuidance = trimmedInstruction ? fb ? [
    `\u5708\u9009\u901F\u6539\u9700\u6C42\uFF1A${trimmedInstruction}`,
    ...feedbackMetaLines,
    "- \u9700\u6C42\u660E\u786E\u65F6\u76F4\u63A5\u4FEE\u6539\u4EE3\u7801\u3001\u8FD0\u884C `npm run check` \u5E76\u6267\u884C\u70ED\u5237\u65B0\uFF08\u65E0\u9700\u591A\u4F59\u539F\u578B\u786E\u8BA4\uFF09\uFF1B\u4EC5\u5728\u5927\u5E45\u91CD\u6784\u6216\u660E\u663E\u6B67\u4E49\u65F6\u7B80\u77ED\u786E\u8BA4\u3002"
  ].join("\n") : [
    `\u8FED\u4EE3\u9700\u6C42\uFF1A${trimmedInstruction}`,
    "- \u5148\u8BFB\u76F8\u5173\u6E90\u7801\uFF1B\u9700\u6C42\u6E05\u6670\u5219\u76F4\u63A5\u5B9E\u73B0\uFF0C\u6709\u6B67\u4E49\u5148\u53D1 1 \u4E2A\u7EAF\u6587\u672C `ask_user_question`\uFF08`allowTextOnly: true`\uFF09\uFF0C\u6D89\u53CA\u5927\u5E03\u5C40\u8C03\u6574\u65F6\u9644 1 \u4EFD\u7B80\u6D01\u539F\u578B\u786E\u8BA4\u3002"
  ].join("\n") : [
    "\u7528\u6237\u5C1A\u672A\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF1A\u7B2C\u4E00\u6B65\u7ACB\u523B\u8C03\u7528\u7EAF\u6587\u672C `ask_user_question`\uFF08`allowTextOnly: true`\uFF0C\u4E0D\u5148\u5199\u539F\u578B\uFF09\u76F4\u63A5\u8BE2\u95EE\u672C\u6B21\u60F3\u505A\u4EC0\u4E48\u4FEE\u6539\u3002"
  ].join("\n");
  const isSidebarOnly = params.manifest.displayMode === "sidebar";
  const finishCmd = isSidebarOnly ? "`npm run check`\uFF08\u4FA7\u8FB9\u680F\u89C6\u56FE\u5237\u65B0\u5373\u751F\u6548\uFF09" : `\`npm run check && ${packageCmd} --reload-ui\`\uFF08\u4EC5\u524D\u7AEF\u6539\u52A8\uFF09\u6216 \`--relaunch\`\uFF08\u914D\u7F6E/\u56FE\u6807\u6539\u52A8\uFF09`;
  return [
    `\u8BF7\u7EE7\u7EED\u8FED\u4EE3 macOS DSH APP\u300C${params.manifest.name}\u300D\uFF08id: ${params.manifest.id}\uFF0C\u76EE\u5F55: ${params.appDir}\uFF09\u3002`,
    "",
    iterateGuidance,
    buildVerificationPolicyNote(skipSelfVerify),
    `- \u4EA4\u4ED8\u547D\u4EE4: ${finishCmd}`,
    "",
    CORE_RULES
  ].join("\n");
}

// src/host/registry.ts
import { spawnSync as spawnSync2 } from "node:child_process";
import { randomBytes, timingSafeEqual } from "node:crypto";
import {
  chmodSync as chmodSync2,
  cpSync,
  existsSync as existsSync2,
  mkdirSync as mkdirSync2,
  readdirSync as readdirSync2,
  readFileSync as readFileSync2,
  realpathSync,
  rmSync as rmSync2,
  statSync as statSync2,
  writeFileSync as writeFileSync2
} from "node:fs";
import { homedir as homedir2 } from "node:os";
import { dirname, join as join3, resolve as resolve2, sep } from "node:path";
import { fileURLToPath } from "node:url";

// src/host/types-dsh.ts
function getHostService(ctx, serviceName) {
  if (typeof ctx.get === "function") {
    return ctx.get(serviceName);
  }
  return ctx[serviceName];
}

// src/host/registry.ts
var APP_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,62}$/;
var MAX_INLINE_ICON_BYTES = 64 * 1024;
var MAX_INLINE_RASTER_ICON_BYTES = 512 * 1024;
var MAX_STAT_CACHE_ENTRIES = 256;
var GENERIC_SESSION_TITLES = /* @__PURE__ */ new Set([
  "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD",
  "APP \u8FD0\u884C\u4F1A\u8BDD",
  "Untitled",
  "New Session",
  "\u65B0\u4F1A\u8BDD"
]);
var SESSION_TITLE_REMINDER_BLOCK_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi;
var SESSION_TITLE_REMINDER_UNCLOSED_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*$/gi;
function cleanSessionTitle(raw) {
  if (typeof raw !== "string" || !raw) return "";
  let text = raw;
  for (let i = 0; i < 4; i += 1) {
    const next = text.replace(SESSION_TITLE_REMINDER_BLOCK_RE, " ");
    if (next === text) break;
    text = next;
  }
  text = text.replace(SESSION_TITLE_REMINDER_UNCLOSED_RE, " ");
  text = text.replace(/```[\s\S]*?```/g, " ").replace(/```[\s\S]*$/g, " ");
  const markerIdx = text.lastIndexOf("\u3010\u7528\u6237\u95EE\u9898\u3011");
  if (markerIdx >= 0) {
    text = text.slice(markerIdx + "\u3010\u7528\u6237\u95EE\u9898\u3011".length).replace(/^[:：\s]+/, "");
  }
  text = text.replace(/\s+/g, " ").trim();
  if (text.length > 60) {
    return `${text.slice(0, 59).trimEnd()}\u2026`;
  }
  return text;
}
function isMeaningfulSessionTitle(title) {
  if (typeof title !== "string") return false;
  const trimmed = cleanSessionTitle(title);
  return trimmed.length > 0 && !GENERIC_SESSION_TITLES.has(trimmed);
}
function truncatePromptAsTitle(prompt) {
  const cleaned = cleanSessionTitle(prompt ?? "");
  if (!cleaned) return void 0;
  return cleaned.length > 36 ? `${cleaned.slice(0, 36)}\u2026` : cleaned;
}
function isChildSessionEntry(entry) {
  const origin = entry.origin ?? entry.header?.origin;
  const parentId = entry.parentSessionId ?? entry.header?.parentSession;
  return origin === "subagent" || origin === "side" || Boolean(parentId);
}
function isRunningSubagentOf(entry, parentSessionId) {
  const origin = entry.origin ?? entry.header?.origin;
  const parentId = entry.parentSessionId ?? entry.header?.parentSession;
  return origin === "subagent" && parentId === parentSessionId && Boolean(entry.running);
}
function normalizeShortcutKey(shortcut) {
  return String(shortcut || "").trim().toLowerCase().replace(/\s+/g, "");
}
function normalizeHotkeyAction(action) {
  if (action === "toggle-floating" || action === "focus-app" || action === "custom") {
    return action;
  }
  return "toggle-floating";
}
function normalizeHotkeyBinding(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rec = raw;
  const id = typeof rec.id === "string" ? rec.id.trim() : "";
  const appId = typeof rec.appId === "string" ? rec.appId.trim() : "";
  const shortcut = typeof rec.shortcut === "string" ? rec.shortcut.trim() : "";
  if (!id || !appId || !shortcut) return null;
  return {
    id,
    appId,
    shortcut,
    action: normalizeHotkeyAction(rec.action),
    label: typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : id,
    enabled: rec.enabled !== false
  };
}
function normalizeModelChoice(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const rec = raw;
  const provider = typeof rec.provider === "string" ? rec.provider.trim() : "";
  const model = typeof rec.model === "string" ? rec.model.trim() : "";
  if (!provider || !model) return null;
  const reasoningEffort = typeof rec.reasoningEffort === "string" && rec.reasoningEffort.trim() ? rec.reasoningEffort.trim() : void 0;
  return { provider, model, ...reasoningEffort ? { reasoningEffort } : {} };
}
function deriveFormFactor(manifest) {
  const runtime = manifest.runtime;
  const trayEnabled = Boolean(runtime?.tray?.enabled);
  const floatingEnabled = Boolean(runtime?.floating?.enabled);
  const showOnLaunch = runtime?.window?.showOnLaunch !== false;
  if (trayEnabled && !showOnLaunch) return "tray";
  if (floatingEnabled && !showOnLaunch) return "floating";
  if (trayEnabled && !runtime?.window) return "tray";
  if (floatingEnabled) return "floating";
  return "window";
}
function derivePrimaryShortcut(manifest) {
  const hotkey = manifest.runtime?.hotkeys?.find(
    (item) => typeof item?.shortcut === "string" && item.shortcut.trim().length > 0
  )?.shortcut;
  if (hotkey) return hotkey.trim();
  const floatingShortcut = manifest.runtime?.floating?.shortcut;
  if (typeof floatingShortcut === "string" && floatingShortcut.trim().length > 0) {
    return floatingShortcut.trim();
  }
  return void 0;
}
function resolvePluginRoot(startDir) {
  let current = startDir ? resolve2(startDir) : dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 6; i += 1) {
    const pkgPath = join3(current, "package.json");
    if (existsSync2(pkgPath)) {
      try {
        const parsed = JSON.parse(readFileSync2(pkgPath, "utf8"));
        if (parsed?.name === "dsh-app-center") {
          return current;
        }
      } catch {
      }
    }
    const parent = dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return resolve2(dirname(fileURLToPath(import.meta.url)));
}
function isValidAppId(appId) {
  return typeof appId === "string" && APP_ID_PATTERN.test(appId);
}
function normalizePathSafe(p) {
  const abs = resolve2(p);
  try {
    return existsSync2(abs) ? realpathSync(abs) : abs;
  } catch {
    return abs;
  }
}
function pathMatchesAppDir(cwd, appDirReal) {
  if (!cwd) return false;
  const cwdReal = normalizePathSafe(cwd);
  return cwdReal === appDirReal || cwdReal.startsWith(appDirReal + sep);
}
function writeJsonFile(filePath, data, mode) {
  mkdirSync2(dirname(filePath), { recursive: true });
  const text = JSON.stringify(data, null, 2) + "\n";
  writeFileSync2(filePath, text, { encoding: "utf8", mode });
  if (mode !== void 0) {
    try {
      chmodSync2(filePath, mode);
    } catch {
    }
  }
}
function readJsonFile(filePath, fallback) {
  if (!existsSync2(filePath)) return fallback;
  try {
    return JSON.parse(readFileSync2(filePath, "utf8"));
  } catch {
    return fallback;
  }
}
function slugifyAppId(input) {
  const ascii = input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
  if (ascii.length >= 2 && APP_ID_PATTERN.test(ascii)) {
    return ascii;
  }
  const suffix = `${Date.now().toString(36)}-${randomBytes(2).toString("hex")}`;
  return `app-${suffix}`;
}
function deriveAppDisplayName(idea, explicitName) {
  const trimmedName = explicitName?.trim();
  if (trimmedName) return trimmedName.slice(0, 60);
  const firstLine = idea.trim().split(/\r?\n/)[0]?.replace(/^[「『"']|[」』"']$/g, "").trim();
  if (!firstLine) return "\u65B0\u5EFA APP";
  return firstLine.length > 24 ? `${firstLine.slice(0, 24)}\u2026` : firstLine;
}
function toEpochMs(val) {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  if (typeof val === "string") {
    const parsed = Date.parse(val);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}
var AppRegistry = class {
  dataDir;
  appsDir;
  applicationsDir;
  pluginRoot;
  statePath;
  tokensPath;
  sessionsPath;
  pendingNavPath;
  statCache = /* @__PURE__ */ new Map();
  constructor(options) {
    this.dataDir = resolve2(
      options?.dataDir ?? process.env.DSH_APP_CENTER_DIR ?? join3(homedir2(), ".dsh", "app-center")
    );
    this.appsDir = join3(this.dataDir, "apps");
    this.applicationsDir = resolve2(
      options?.applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join3(homedir2(), "Applications")
    );
    this.pluginRoot = resolve2(options?.pluginRoot ?? resolvePluginRoot());
    this.statePath = join3(this.dataDir, "state.json");
    this.tokensPath = join3(this.dataDir, "tokens.json");
    this.sessionsPath = join3(this.dataDir, "app-sessions.json");
    this.pendingNavPath = join3(this.dataDir, "pending-nav.json");
  }
  ensureDataDirs() {
    mkdirSync2(this.dataDir, { recursive: true });
    mkdirSync2(this.appsDir, { recursive: true });
  }
  getAppDir(appId) {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`);
    }
    return join3(this.appsDir, appId);
  }
  /* ---------------- Mode & Global Policy State ---------------- */
  readHostState() {
    return readJsonFile(this.statePath, { mode: null, defaultCuaPolicy: "ask" });
  }
  getMode() {
    const state = this.readHostState();
    if (state.mode === "ordinary" || state.mode === "professional") {
      return state.mode;
    }
    return null;
  }
  setMode(mode) {
    if (mode !== "ordinary" && mode !== "professional") {
      throw new Error(`Invalid mode: "${String(mode)}"`);
    }
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      mode,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return mode;
  }
  getDefaultCuaPolicy() {
    const state = this.readHostState();
    return state.defaultCuaPolicy === "deny" ? "deny" : "ask";
  }
  setDefaultCuaPolicy(policy) {
    if (policy !== "ask" && policy !== "deny") {
      throw new Error(`Invalid defaultCuaPolicy: "${String(policy)}"`);
    }
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      defaultCuaPolicy: policy,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return policy;
  }
  getOnboardingCompletedVersion() {
    const state = this.readHostState();
    const v = state.onboardingCompletedVersion;
    return typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
  }
  getPluginScopes() {
    const state = this.readHostState();
    return normalizePluginScopes(state.pluginScopes);
  }
  setPluginScopes(patch) {
    this.ensureDataDirs();
    const prev = this.readHostState();
    const current = normalizePluginScopes(prev.pluginScopes);
    const next = normalizePluginScopes({
      betterPtc: patch.betterPtc ?? current.betterPtc,
      betterAsk: patch.betterAsk ?? current.betterAsk,
      visualChat: patch.visualChat ?? current.visualChat
    });
    writeJsonFile(this.statePath, {
      ...prev,
      pluginScopes: next,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return next;
  }
  /* ---------------- Centralized Global Hotkeys ---------------- */
  listHotkeys() {
    const state = this.readHostState();
    if (!Array.isArray(state.hotkeys)) return [];
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    for (const item of state.hotkeys) {
      const norm = normalizeHotkeyBinding(item);
      if (!norm || seen.has(norm.id)) continue;
      seen.add(norm.id);
      out.push(norm);
    }
    return out;
  }
  writeHotkeys(hotkeys) {
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      hotkeys,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return hotkeys;
  }
  setHotkey(binding) {
    const norm = normalizeHotkeyBinding(binding);
    if (!norm) {
      throw new Error("Invalid hotkey binding: id, appId, and shortcut are required.");
    }
    const existing = this.listHotkeys();
    const conflicts = [];
    const normKey = normalizeShortcutKey(norm.shortcut);
    if (norm.enabled) {
      for (const other of existing) {
        if (other.id === norm.id || !other.enabled) continue;
        if (normalizeShortcutKey(other.shortcut) === normKey) {
          conflicts.push({
            id: norm.id,
            shortcut: norm.shortcut,
            error: `Shortcut "${norm.shortcut}" conflicts with "${other.label}" (${other.appId}).`
          });
        }
      }
    }
    const idx = existing.findIndex((h) => h.id === norm.id);
    const next = [...existing];
    if (idx >= 0) next[idx] = norm;
    else next.push(norm);
    this.writeHotkeys(next);
    return { binding: norm, hotkeys: next, conflicts };
  }
  removeHotkey(id) {
    const existing = this.listHotkeys();
    const next = existing.filter((h) => h.id !== id);
    if (next.length === existing.length) {
      return { removed: false, hotkeys: existing };
    }
    this.writeHotkeys(next);
    return { removed: true, hotkeys: next };
  }
  removeHotkeysForApp(appId) {
    const existing = this.listHotkeys();
    const next = existing.filter((h) => h.appId !== appId);
    if (next.length !== existing.length) {
      this.writeHotkeys(next);
    }
    return next;
  }
  /**
   * Registers default hotkeys declared in an app's `app.json` (`runtime.hotkeys` and
   * `runtime.floating.shortcut`) without overriding existing user-edited bindings.
   * Conflicting shortcuts are added disabled and reported cleanly without throwing.
   */
  registerDefaultHotkeysForApp(manifest) {
    const existing = this.listHotkeys();
    const byId = new Set(existing.map((h) => h.id));
    const usedEnabledShortcuts = new Set(
      existing.filter((h) => h.enabled).map((h) => normalizeShortcutKey(h.shortcut))
    );
    const declared = [];
    if (Array.isArray(manifest.runtime?.hotkeys)) {
      for (const hk of manifest.runtime.hotkeys) {
        if (!hk || typeof hk.shortcut !== "string" || !hk.shortcut.trim()) continue;
        const hkId = `${manifest.id}:${(hk.id || "hotkey").trim()}`;
        const action = hk.action === "focus-app" || hk.action === "custom" || hk.action === "toggle-floating" ? hk.action : "toggle-floating";
        declared.push({
          id: hkId,
          appId: manifest.id,
          shortcut: hk.shortcut.trim(),
          action,
          label: hk.label?.trim() || `${manifest.name} \xB7 ${hk.id || "\u5FEB\u6377\u952E"}`,
          enabled: true
        });
      }
    }
    const floatingShortcut = manifest.runtime?.floating?.shortcut?.trim();
    if (floatingShortcut && !declared.some((d) => d.action === "toggle-floating")) {
      declared.push({
        id: `${manifest.id}:toggle-floating`,
        appId: manifest.id,
        shortcut: floatingShortcut,
        action: "toggle-floating",
        label: `${manifest.name} \xB7 \u60AC\u6D6E\u80F6\u56CA`,
        enabled: true
      });
    }
    const added = [];
    const conflicts = [];
    const next = [...existing];
    for (const candidate of declared) {
      if (byId.has(candidate.id)) continue;
      const key = normalizeShortcutKey(candidate.shortcut);
      if (usedEnabledShortcuts.has(key)) {
        const disabledCandidate = { ...candidate, enabled: false };
        conflicts.push({
          id: candidate.id,
          shortcut: candidate.shortcut,
          error: `Default shortcut "${candidate.shortcut}" is already used by another binding.`
        });
        next.push(disabledCandidate);
        added.push(disabledCandidate);
      } else {
        usedEnabledShortcuts.add(key);
        next.push(candidate);
        added.push(candidate);
      }
      byId.add(candidate.id);
    }
    if (added.length > 0) {
      this.writeHotkeys(next);
    }
    return { added, conflicts, hotkeys: next };
  }
  syncAllAppDefaultHotkeys() {
    const allConflicts = [];
    for (const appId of this.listAppIds()) {
      const manifest = this.readManifest(appId);
      if (!manifest) continue;
      const res = this.registerDefaultHotkeysForApp(manifest);
      allConflicts.push(...res.conflicts);
    }
    return { hotkeys: this.listHotkeys(), conflicts: allConflicts };
  }
  getAppModelsConfig() {
    const state = this.readHostState();
    return {
      primary: normalizeModelChoice(state.appModels?.primary),
      auxiliary: normalizeModelChoice(state.appModels?.auxiliary)
    };
  }
  setAppModelsConfig(patch) {
    this.ensureDataDirs();
    const prev = this.readHostState();
    const current = this.getAppModelsConfig();
    const next = {
      primary: patch.primary === void 0 ? current.primary : normalizeModelChoice(patch.primary),
      auxiliary: patch.auxiliary === void 0 ? current.auxiliary : normalizeModelChoice(patch.auxiliary)
    };
    writeJsonFile(this.statePath, {
      ...prev,
      appModels: next,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return next;
  }
  getLlmMaxConcurrency() {
    const state = this.readHostState();
    return normalizeLlmMaxConcurrency(state.llmMaxConcurrency);
  }
  setLlmMaxConcurrency(value) {
    const clamped = normalizeLlmMaxConcurrency(value);
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      llmMaxConcurrency: clamped,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return clamped;
  }
  completeOnboarding(params) {
    if (params.mode !== "ordinary" && params.mode !== "professional") {
      throw new Error(`Invalid mode: "${String(params.mode)}"`);
    }
    const version = typeof params.version === "number" && Number.isFinite(params.version) && params.version >= 1 ? Math.floor(params.version) : 1;
    const scopes = normalizePluginScopes(params.pluginScopes);
    this.ensureDataDirs();
    const prev = this.readHostState();
    writeJsonFile(this.statePath, {
      ...prev,
      mode: params.mode,
      onboardingCompletedVersion: version,
      pluginScopes: scopes,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return {
      onboardingCompletedVersion: version,
      mode: params.mode,
      pluginScopes: scopes
    };
  }
  /* ---------------- Cross-Window Pending Navigation Intents ---------------- */
  writePendingNav(nav) {
    this.ensureDataDirs();
    const record = {
      ...nav,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    writeJsonFile(this.pendingNavPath, record);
    return record;
  }
  peekPendingNav() {
    const raw = readJsonFile(this.pendingNavPath, null);
    if (!raw || typeof raw !== "object" || typeof raw.view !== "string") return null;
    const ageMs = Date.now() - toEpochMs(raw.createdAt);
    if (ageMs > 5 * 6e4) {
      try {
        rmSync2(this.pendingNavPath, { force: true });
      } catch {
      }
      return null;
    }
    return raw;
  }
  consumePendingNav() {
    const nav = this.peekPendingNav();
    if (existsSync2(this.pendingNavPath)) {
      try {
        rmSync2(this.pendingNavPath, { force: true });
      } catch {
      }
    }
    return nav;
  }
  /* ---------------- Per-App Bridge Tokens (0600) ---------------- */
  readTokens() {
    return readJsonFile(this.tokensPath, {});
  }
  writeTokens(tokens) {
    this.ensureDataDirs();
    writeJsonFile(this.tokensPath, tokens, 384);
  }
  getOrCreateToken(appId) {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`);
    }
    const tokens = this.readTokens();
    const existing = tokens[appId];
    if (typeof existing === "string" && existing.length >= 32) {
      return existing;
    }
    const generated = randomBytes(32).toString("base64url");
    tokens[appId] = generated;
    this.writeTokens(tokens);
    return generated;
  }
  verifyToken(appId, candidateToken) {
    if (!isValidAppId(appId) || typeof candidateToken !== "string" || !candidateToken) {
      return false;
    }
    const tokens = this.readTokens();
    const expected = tokens[appId];
    if (typeof expected !== "string" || !expected) {
      return false;
    }
    const expectedBuf = Buffer.from(expected, "utf8");
    const candidateBuf = Buffer.from(candidateToken, "utf8");
    if (expectedBuf.length !== candidateBuf.length) {
      return false;
    }
    return timingSafeEqual(expectedBuf, candidateBuf);
  }
  /* ---------------- Manifest Read / Write ---------------- */
  readManifest(appId) {
    if (!isValidAppId(appId)) return null;
    const manifestPath = join3(this.appsDir, appId, "app.json");
    if (!existsSync2(manifestPath)) return null;
    try {
      const raw = JSON.parse(readFileSync2(manifestPath, "utf8"));
      if (!raw || typeof raw !== "object") return null;
      const schemaVersion = raw.schemaVersion === 2 ? 2 : 1;
      return {
        schemaVersion,
        id: typeof raw.id === "string" && isValidAppId(raw.id) ? raw.id : appId,
        name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : appId,
        description: typeof raw.description === "string" ? raw.description : "",
        version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "0.1.0",
        icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
        displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" ? raw.displayMode : void 0,
        hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
        source: raw.source && typeof raw.source === "object" ? raw.source : void 0,
        category: typeof raw.category === "string" ? raw.category : void 0,
        highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        mode: raw.mode === "ordinary" || raw.mode === "professional" ? raw.mode : void 0,
        runtime: raw.runtime ?? {
          type: "native-shell",
          entry: "ui/index.html",
          window: { width: 960, height: 680, showOnLaunch: true }
        },
        capabilities: normalizeCapabilities(raw.capabilities),
        permissions: {
          cuaPolicy: raw.permissions?.cuaPolicy === "allow_always" || raw.permissions?.cuaPolicy === "deny" ? raw.permissions.cuaPolicy : "ask"
        }
      };
    } catch {
      return null;
    }
  }
  writeManifest(appId, manifest) {
    const appDir = this.getAppDir(appId);
    mkdirSync2(appDir, { recursive: true });
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const normalized = {
      ...manifest,
      schemaVersion: 2,
      id: appId,
      capabilities: normalizeCapabilities(manifest.capabilities),
      permissions: {
        cuaPolicy: manifest.permissions?.cuaPolicy ?? "ask"
      },
      createdAt: manifest.createdAt ?? now,
      updatedAt: now
    };
    writeJsonFile(join3(appDir, "app.json"), normalized);
    return normalized;
  }
  listAppIds() {
    if (!existsSync2(this.appsDir)) return [];
    const entries = readdirSync2(this.appsDir, { withFileTypes: true });
    const ids = [];
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (!isValidAppId(entry.name)) continue;
      if (existsSync2(join3(this.appsDir, entry.name, "app.json"))) {
        ids.push(entry.name);
      }
    }
    return ids.sort();
  }
  /* ---------------- Draft Creation ---------------- */
  createDraftApp(params) {
    this.ensureDataDirs();
    const displayName = deriveAppDisplayName(params.idea, params.name);
    let baseId = slugifyAppId(params.name?.trim() || displayName);
    let appId = baseId;
    let attempt = 2;
    while (existsSync2(join3(this.appsDir, appId))) {
      appId = `${baseId.slice(0, 50)}-${attempt}`;
      attempt += 1;
    }
    const appDir = this.getAppDir(appId);
    mkdirSync2(appDir, { recursive: true });
    const templateDir = join3(this.pluginRoot, "templates", "app");
    if (existsSync2(templateDir)) {
      cpSync(templateDir, appDir, { recursive: true, force: true });
    }
    for (const sdkFile of [
      "dsh-app-sdk.js",
      "dsh-app-sdk.mjs",
      "dsh-app-sdk.d.ts",
      "dsh-ui.css",
      "dsh-ui.js",
      "dsh-quick-edit.js"
    ]) {
      const sdkSrc = join3(this.pluginRoot, "sdk", sdkFile);
      if (existsSync2(sdkSrc)) {
        const sdkDestDir = join3(appDir, "sdk");
        mkdirSync2(sdkDestDir, { recursive: true });
        cpSync(sdkSrc, join3(sdkDestDir, sdkFile), { force: true });
      }
    }
    mkdirSync2(join3(appDir, "src"), { recursive: true });
    mkdirSync2(join3(appDir, "ui"), { recursive: true });
    mkdirSync2(join3(appDir, "scripts"), { recursive: true });
    writeJsonFile(join3(appDir, "tsconfig.json"), {
      compilerOptions: {
        target: "ES2022",
        module: "ESNext",
        moduleResolution: "bundler",
        moduleDetection: "force",
        lib: ["ES2022", "DOM", "DOM.Iterable"],
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        isolatedModules: true,
        verbatimModuleSyntax: true
      },
      include: ["src/**/*.ts", "src/**/*.tsx", "src/**/*.d.ts"]
    });
    writeJsonFile(join3(appDir, "package.json"), {
      name: appId,
      version: "0.1.0",
      private: true,
      type: "module",
      scripts: {
        build: "node scripts/build.mjs",
        typecheck: "node scripts/build.mjs --typecheck-only",
        check: "node scripts/build.mjs --check"
      }
    });
    const buildScript = `/**
 * TypeScript build & typecheck script (strict TS -> ui/dist/*.js via esbuild).
 */
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PLUGIN_ROOT_FALLBACK = ${JSON.stringify(this.pluginRoot)}
const args = new Set(process.argv.slice(2))
const runCheck = args.has('--check') || args.has('--typecheck-only')
const typecheckOnly = args.has('--typecheck-only')
const ENTRIES = { main: 'src/main.ts' }

function resolvePackage(pkgName) {
  for (const base of [ROOT, PLUGIN_ROOT_FALLBACK]) {
    const pkgJson = join(base, 'package.json')
    if (!existsSync(pkgJson)) continue
    try {
      return createRequire(pkgJson).resolve(pkgName)
    } catch {
      // try next root
    }
  }
  return null
}

function resolveTscBin() {
  for (const c of [
    join(ROOT, 'node_modules', '.bin', 'tsc'),
    join(PLUGIN_ROOT_FALLBACK, 'node_modules', '.bin', 'tsc'),
  ]) {
    if (existsSync(c)) return c
  }
  return 'tsc'
}

if (runCheck) {
  const tc = spawnSync(resolveTscBin(), ['-p', join(ROOT, 'tsconfig.json'), '--noEmit'], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (tc.status !== 0) process.exit(tc.status ?? 1)
  if (typecheckOnly) process.exit(0)
}

const esbuildPath = resolvePackage('esbuild')
if (!esbuildPath) {
  console.error('[app-build] Could not resolve esbuild.')
  process.exit(1)
}
const esbuild = createRequire(import.meta.url)(esbuildPath)
const outDir = join(ROOT, 'ui', 'dist')
mkdirSync(outDir, { recursive: true })

for (const [name, relEntry] of Object.entries(ENTRIES)) {
  const entryAbs = join(ROOT, relEntry)
  if (!existsSync(entryAbs)) continue
  await esbuild.build({
    entryPoints: [entryAbs],
    outfile: join(outDir, \`\${name}.js\`),
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'safari16',
    sourcemap: 'inline',
  })
}
`;
    writeFileSync2(join3(appDir, "scripts", "build.mjs"), buildScript, "utf8");
    writeFileSync2(
      join3(appDir, "src", "types.d.ts"),
      `/// <reference path="../sdk/dsh-app-sdk.d.ts" />

export interface DshUiApi {
  __initialized?: boolean
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
}

declare global {
  interface Window {
    DSHUI?: DshUiApi
  }
}
`,
      "utf8"
    );
    const safeHtmlName = displayName.replace(/[<>&"]/g, "");
    writeFileSync2(
      join3(appDir, "src", "main.ts"),
      `/**
 * ${safeHtmlName} \u2014 Main entrypoint (strict TypeScript).
 */
const root = document.getElementById('app')

function render(): void {
  if (!root) return
  root.innerHTML = \`
    <section class="dsh-tray">
      <div class="dsh-card" style="display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:15px;font-weight:600;color:var(--ui-ink-1);">${safeHtmlName}</div>
        <p style="margin:0;font-size:13px;color:var(--ui-ink-2);">TypeScript \u5DE5\u7A0B\u5DF2\u5C31\u7EEA\u3002</p>
      </div>
    </section>
  \`
}

render()
export {}
`,
      "utf8"
    );
    writeFileSync2(
      join3(appDir, "ui", "styles.css"),
      `html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: hidden;
}

body {
  display: flex;
  flex-direction: column;
}

.app-shell {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 12px;
  overflow-y: auto;
}
`,
      "utf8"
    );
    writeFileSync2(
      join3(appDir, "ui", "index.html"),
      `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeHtmlName}</title>
  <link rel="stylesheet" href="/sdk/dsh-ui.css" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body>
  <dsh-titlebar title="${safeHtmlName}"></dsh-titlebar>
  <div id="app" class="app-shell"></div>
  <script src="/sdk/dsh-app-sdk.js"></script>
  <script src="/sdk/dsh-ui.js"></script>
  <script src="./dist/main.js"></script>
</body>
</html>
`,
      "utf8"
    );
    writeFileSync2(
      join3(appDir, ".gitignore"),
      `node_modules/
ui/dist/
.dsh-feedback/
prototypes/
.DS_Store
*.log
`,
      "utf8"
    );
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const manifest = {
      schemaVersion: 2,
      id: appId,
      name: displayName,
      description: params.idea.trim().slice(0, 200),
      version: "0.1.0",
      icon: "icon.svg",
      displayMode: params.displayMode ?? "sidebar",
      hasMainView: true,
      source: {
        kind: "created",
        installedAt: now,
        updatedAt: now
      },
      createdAt: now,
      updatedAt: now,
      mode: params.mode ?? this.getMode() ?? "ordinary",
      runtime: {
        type: "native-shell",
        entry: "ui/index.html",
        window: {
          width: 980,
          height: 680,
          minWidth: 680,
          minHeight: 480,
          resizable: true,
          showOnLaunch: true,
          title: displayName,
          titleBarStyle: "hiddenInset",
          quickEdit: true
        },
        tray: {
          enabled: false,
          tooltip: displayName,
          hideOnClose: true
        },
        hotkeys: []
      },
      capabilities: normalizeCapabilities({
        agent: true,
        workspace: true
      }),
      permissions: {
        cuaPolicy: "ask"
      }
    };
    const saved = this.writeManifest(appId, manifest);
    const appToken = this.getOrCreateToken(appId);
    if (!existsSync2(join3(appDir, ".git"))) {
      try {
        const res = spawnSync2("git", ["init", "-b", "main"], { cwd: appDir, encoding: "utf8", timeout: 3e3 });
        if (res.status !== 0) {
          spawnSync2("git", ["init"], { cwd: appDir, encoding: "utf8", timeout: 3e3 });
        }
      } catch {
      }
    }
    return { appId, appDir, manifest: saved, appToken };
  }
  /* ---------------- Metadata & Display Mode Editing ---------------- */
  updateAppMeta(params, options) {
    const manifest = this.readManifest(params.appId);
    if (!manifest) {
      throw new Error(`App not found: "${params.appId}"`);
    }
    const appDir = this.getAppDir(params.appId);
    const oldName = manifest.name;
    const oldBundlePath = getBundlePath(oldName, manifest.id, this.applicationsDir);
    const oldBundleInstalled = existsSync2(oldBundlePath);
    let nextName = manifest.name;
    if (typeof params.name === "string") {
      const trimmed = params.name.trim().slice(0, 64);
      if (!trimmed) {
        throw new Error("App name cannot be empty.");
      }
      nextName = trimmed;
    }
    let nextDescription = manifest.description;
    if (typeof params.description === "string") {
      nextDescription = params.description.trim().slice(0, 500);
    }
    let nextIcon = manifest.icon;
    let iconChanged = false;
    if (typeof params.iconSvg === "string" && params.iconSvg.trim()) {
      const svg = params.iconSvg.trim();
      if (!svg.includes("<svg") || /<script\b/i.test(svg)) {
        throw new Error("Invalid iconSvg: must contain <svg> and no <script>.");
      }
      if (Buffer.byteLength(svg, "utf8") > 128 * 1024) {
        throw new Error("iconSvg exceeds 128 KiB limit.");
      }
      writeFileSync2(join3(appDir, "icon.svg"), svg, "utf8");
      nextIcon = "icon.svg";
      iconChanged = true;
    } else if (typeof params.iconDataUrl === "string" && params.iconDataUrl.trim()) {
      const m = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]+)$/.exec(
        params.iconDataUrl.trim()
      );
      if (!m) {
        throw new Error("Invalid iconDataUrl: expected base64 PNG/JPEG/WebP data URL.");
      }
      const ext = m[1] === "jpeg" ? "jpg" : m[1];
      const buf = Buffer.from(m[2].replace(/\s+/g, ""), "base64");
      if (buf.length === 0 || buf.length > 1024 * 1024) {
        throw new Error("iconDataUrl decoded size must be between 1 byte and 1 MiB.");
      }
      const filename = `icon.${ext}`;
      writeFileSync2(join3(appDir, filename), buf);
      nextIcon = filename;
      iconChanged = true;
    }
    const hasMainView = deriveHasMainView(manifest);
    let nextDisplayMode = resolveDisplayMode(manifest, oldBundleInstalled);
    if (params.displayMode === "sidebar" || params.displayMode === "app" || params.displayMode === "both") {
      nextDisplayMode = hasMainView ? params.displayMode : "app";
    }
    const nextManifest = {
      ...manifest,
      name: nextName,
      description: nextDescription,
      icon: nextIcon,
      displayMode: nextDisplayMode,
      hasMainView,
      runtime: manifest.runtime ? {
        ...manifest.runtime,
        window: manifest.runtime.window ? { ...manifest.runtime.window, title: nextName } : void 0,
        tray: manifest.runtime.tray ? { ...manifest.runtime.tray, tooltip: nextName } : void 0
      } : void 0
    };
    const saved = this.writeManifest(params.appId, nextManifest);
    const newBundlePath = getBundlePath(saved.name, saved.id, this.applicationsDir);
    const quitFn = options?.quitRunningApp ?? quitRunningApp;
    const wantsBundle = nextDisplayMode === "app" || nextDisplayMode === "both";
    if (!wantsBundle) {
      if (existsSync2(oldBundlePath)) {
        try {
          quitFn(saved.id, oldBundlePath);
        } catch {
        }
        uninstallBundle(oldBundlePath, this.applicationsDir);
      }
      if (newBundlePath !== oldBundlePath && existsSync2(newBundlePath)) {
        try {
          quitFn(saved.id, newBundlePath);
        } catch {
        }
        uninstallBundle(newBundlePath, this.applicationsDir);
      }
    } else {
      const nameChanged = oldBundlePath !== newBundlePath;
      if (nameChanged && existsSync2(oldBundlePath)) {
        try {
          quitFn(saved.id, oldBundlePath);
        } catch {
        }
        uninstallBundle(oldBundlePath, this.applicationsDir);
      }
      if (!existsSync2(newBundlePath) || nameChanged || iconChanged) {
        if (existsSync2(newBundlePath)) {
          try {
            quitFn(saved.id, newBundlePath);
          } catch {
          }
        }
        const token = this.getOrCreateToken(saved.id);
        packageApp(appDir, saved, token, {
          applicationsDir: this.applicationsDir,
          dataDir: this.dataDir,
          pluginRoot: this.pluginRoot,
          shellBinaryPath: options?.shellBinaryPath,
          skipCodesign: options?.skipCodesign
        });
      }
    }
    return saved;
  }
  /* ---------------- Capabilities & CUA Policy ---------------- */
  updateCapabilities(appId, patch, cuaPolicy) {
    const manifest = this.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const mergedCaps = {
      ...normalizeCapabilities(manifest.capabilities),
      ...patch
    };
    const nextManifest = {
      ...manifest,
      capabilities: mergedCaps,
      permissions: {
        cuaPolicy: cuaPolicy ?? manifest.permissions?.cuaPolicy ?? "ask"
      }
    };
    return this.writeManifest(appId, nextManifest);
  }
  setCuaPolicy(appId, policy) {
    const manifest = this.readManifest(appId);
    if (!manifest) return;
    this.writeManifest(appId, {
      ...manifest,
      permissions: {
        cuaPolicy: policy
      }
    });
  }
  /* ---------------- Session Role Tags & Discovery ---------------- */
  readSessionTags() {
    return readJsonFile(this.sessionsPath, {});
  }
  writeSessionTags(tags) {
    this.ensureDataDirs();
    writeJsonFile(this.sessionsPath, tags);
  }
  tagSession(sessionId, appId, role, presetId, meta) {
    if (!sessionId || !isValidAppId(appId)) return null;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const cleanedTitle = meta?.title !== void 0 ? cleanSessionTitle(meta.title) : "";
    const nextMessageCount = typeof meta?.messageCount === "number" && Number.isFinite(meta.messageCount) && meta.messageCount >= 0 ? Math.floor(meta.messageCount) : prev?.messageCount;
    const record = {
      appId,
      role,
      presetId: presetId ?? prev?.presetId,
      scopeKey: meta?.scopeKey !== void 0 ? meta.scopeKey : prev?.scopeKey,
      title: cleanedTitle || prev?.title,
      initialPrompt: meta?.initialPrompt?.trim() || prev?.initialPrompt,
      hidden: meta?.hidden !== void 0 ? meta.hidden : prev?.hidden ?? role === "runtime",
      preview: meta?.preview !== void 0 ? meta.preview : prev?.preview,
      ...meta?.pinned !== void 0 ? { pinned: Boolean(meta.pinned) } : prev?.pinned !== void 0 ? { pinned: Boolean(prev.pinned) } : {},
      ...nextMessageCount !== void 0 ? { messageCount: nextMessageCount } : {},
      createdAt: prev?.createdAt ?? now,
      updatedAt: now
    };
    tags[sessionId] = record;
    this.writeSessionTags(tags);
    return record;
  }
  getSessionTag(sessionId) {
    if (!sessionId) return null;
    const tags = this.readSessionTags();
    return tags[sessionId] ?? null;
  }
  updateSessionTag(sessionId, patch) {
    if (!sessionId) return null;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    if (!prev) return null;
    const onlyPinnedChanged = patch.pinned !== void 0 && patch.title === void 0 && patch.scopeKey === void 0 && patch.preview === void 0 && patch.hidden === void 0 && patch.messageCount === void 0;
    const nextMessageCount = typeof patch.messageCount === "number" && Number.isFinite(patch.messageCount) && patch.messageCount >= 0 ? Math.floor(patch.messageCount) : void 0;
    const next = {
      ...prev,
      ...patch.title !== void 0 ? { title: cleanSessionTitle(patch.title) } : {},
      ...patch.scopeKey !== void 0 ? { scopeKey: patch.scopeKey } : {},
      ...patch.preview !== void 0 ? { preview: patch.preview } : {},
      ...patch.hidden !== void 0 ? { hidden: patch.hidden } : {},
      ...patch.pinned !== void 0 ? { pinned: Boolean(patch.pinned) } : {},
      ...nextMessageCount !== void 0 ? { messageCount: nextMessageCount } : {},
      updatedAt: onlyPinnedChanged ? prev.updatedAt ?? prev.createdAt : (/* @__PURE__ */ new Date()).toISOString()
    };
    tags[sessionId] = next;
    this.writeSessionTags(tags);
    return next;
  }
  deleteSessionTag(sessionId) {
    if (!sessionId) return false;
    const tags = this.readSessionTags();
    if (!Object.hasOwn(tags, sessionId)) return false;
    delete tags[sessionId];
    this.writeSessionTags(tags);
    return true;
  }
  listHiddenSessionIds() {
    const tags = this.readSessionTags();
    const ids = [];
    for (const [sid, rec] of Object.entries(tags)) {
      if (rec && (rec.hidden === true || rec.hidden === void 0 && rec.role === "runtime")) {
        ids.push(sid);
      }
    }
    return ids;
  }
  buildFloatingUrl(manifest, bridgeHttpUrl, entryOverride) {
    const rawEntry = entryOverride || manifest.runtime?.floating?.entry || manifest.runtime?.entry || "ui/index.html";
    const normalizedEntry = rawEntry.replace(/^\/+/, "").replace(/^ui\/+/, "") || "index.html";
    const token = this.getOrCreateToken(manifest.id);
    const base = bridgeHttpUrl.replace(/\/+$/, "");
    return `${base}/v1/apps/${encodeURIComponent(manifest.id)}/t/${encodeURIComponent(token)}/ui/${normalizedEntry}?embedded=1&floating=1`;
  }
  async resolveSessionCwd(entry, persistence) {
    const direct = entry.cwd ?? entry.header?.cwd;
    if (typeof direct === "string" && direct.trim()) return direct;
    const sid = entry.id ?? entry.sessionId;
    if (!sid || !persistence?.stat) return void 0;
    if (this.statCache.has(sid)) {
      return this.statCache.get(sid) ?? void 0;
    }
    try {
      const st = await persistence.stat(sid);
      const resolved = st?.cwd ?? st?.header?.cwd ?? null;
      if (this.statCache.size >= MAX_STAT_CACHE_ENTRIES) {
        const firstKey = this.statCache.keys().next().value;
        if (firstKey !== void 0) this.statCache.delete(firstKey);
      }
      this.statCache.set(sid, resolved);
      return resolved ?? void 0;
    } catch {
      return void 0;
    }
  }
  async discoverAllHostSessions(ctx, signal) {
    if (!ctx) return [];
    const controller = getHostService(ctx, "sessionController");
    if (!controller?.list) return [];
    const effectiveSignal = signal ?? new AbortController().signal;
    try {
      const raw = await controller.list({}, effectiveSignal);
      if (Array.isArray(raw)) return raw;
      if (raw && typeof raw === "object") {
        if (Array.isArray(raw.sessions)) return raw.sessions;
        if (Array.isArray(raw.items)) return raw.items;
      }
      return [];
    } catch {
      return [];
    }
  }
  async listSessionsForApp(appId, ctx, prefetchedSessions) {
    const appDirReal = normalizePathSafe(this.getAppDir(appId));
    const tags = this.readSessionTags();
    const persistence = ctx ? getHostService(ctx, "sessionPersistence") : void 0;
    const hostSessions = prefetchedSessions ?? await this.discoverAllHostSessions(ctx);
    const seen = /* @__PURE__ */ new Set();
    const build = [];
    const runtime = [];
    for (const entry of hostSessions) {
      if (isChildSessionEntry(entry)) continue;
      const sid = entry.id ?? entry.sessionId;
      if (!sid || seen.has(sid)) continue;
      const tag = tags[sid];
      const cwd = await this.resolveSessionCwd(entry, persistence);
      const matchesApp = tag?.appId === appId || pathMatchesAppDir(cwd, appDirReal);
      if (!matchesApp) continue;
      seen.add(sid);
      const agentPreset = entry.agentPreset ?? entry.preset ?? entry.header?.agentPreset ?? tag?.presetId;
      const role = tag?.role ?? (typeof agentPreset === "string" && agentPreset.startsWith("app-center-") ? "build" : "build");
      const dshTitle = (isMeaningfulSessionTitle(entry.title) ? cleanSessionTitle(entry.title) : void 0) || (isMeaningfulSessionTitle(entry.name) ? cleanSessionTitle(entry.name) : void 0) || (isMeaningfulSessionTitle(entry.header?.title) ? cleanSessionTitle(entry.header.title) : void 0);
      const tagTitle = isMeaningfulSessionTitle(tag?.title) ? cleanSessionTitle(tag.title) : void 0;
      const resolvedTitle = (role === "runtime" ? tagTitle || dshTitle : dshTitle || tagTitle) || truncatePromptAsTitle(tag?.initialPrompt) || (role === "runtime" ? "APP \u8FD0\u884C\u4F1A\u8BDD" : "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD");
      const entryUpdated = entry.updatedAt ?? entry.header?.updatedAt;
      const tagUpdated = tag?.updatedAt ?? tag?.createdAt;
      const updatedAt = toEpochMs(tagUpdated) > toEpochMs(entryUpdated) ? tagUpdated : entryUpdated ?? tagUpdated;
      const info = {
        id: sid,
        title: resolvedTitle,
        initialPrompt: tag?.initialPrompt,
        scopeKey: tag?.scopeKey,
        hidden: tag?.hidden ?? role === "runtime",
        preview: tag?.preview,
        pinned: Boolean(tag?.pinned),
        ...typeof tag?.messageCount === "number" ? { messageCount: tag.messageCount } : {},
        role,
        running: Boolean(entry.running),
        cwd,
        agentPreset,
        createdAt: entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt,
        updatedAt
      };
      if (role === "runtime") runtime.push(info);
      else build.push(info);
    }
    for (const [sid, tag] of Object.entries(tags)) {
      if (tag.appId !== appId || seen.has(sid)) continue;
      const info = {
        id: sid,
        title: (isMeaningfulSessionTitle(tag.title) ? cleanSessionTitle(tag.title) : void 0) || truncatePromptAsTitle(tag.initialPrompt) || (tag.role === "runtime" ? "APP \u8FD0\u884C\u4F1A\u8BDD" : "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD"),
        initialPrompt: tag.initialPrompt,
        scopeKey: tag.scopeKey,
        hidden: tag.hidden ?? tag.role === "runtime",
        preview: tag.preview,
        pinned: Boolean(tag.pinned),
        ...typeof tag.messageCount === "number" ? { messageCount: tag.messageCount } : {},
        role: tag.role,
        running: false,
        cwd: appDirReal,
        agentPreset: tag.presetId,
        createdAt: tag.createdAt,
        updatedAt: tag.updatedAt ?? tag.createdAt
      };
      if (tag.role === "runtime") runtime.push(info);
      else build.push(info);
    }
    const byPinnedAndUpdatedDesc = (a, b) => {
      const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      if (pinDiff !== 0) return pinDiff;
      return toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt);
    };
    build.sort(byPinnedAndUpdatedDesc);
    runtime.sort(byPinnedAndUpdatedDesc);
    return { build, runtime };
  }
  readIconPreview(appDir, iconFile) {
    const appDirReal = normalizePathSafe(appDir);
    const tryReadSvg = (relPath) => {
      if (!relPath.toLowerCase().endsWith(".svg")) return void 0;
      const iconPath = resolve2(appDir, relPath);
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync2(iconPath)) return void 0;
      try {
        const st = statSync2(iconPath);
        if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES) return void 0;
        const content = readFileSync2(iconPath, "utf8");
        if (!content.includes("<svg") || /<script\b/i.test(content)) return void 0;
        return content;
      } catch {
        return void 0;
      }
    };
    const tryReadRasterDataUrl = (relPath) => {
      const lower = relPath.toLowerCase();
      let mime = null;
      if (lower.endsWith(".png")) mime = "image/png";
      else if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) mime = "image/jpeg";
      else if (lower.endsWith(".webp")) mime = "image/webp";
      if (!mime) return void 0;
      const iconPath = resolve2(appDir, relPath);
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync2(iconPath)) return void 0;
      try {
        const st = statSync2(iconPath);
        if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_ICON_BYTES) return void 0;
        const b64 = readFileSync2(iconPath).toString("base64");
        return `data:${mime};base64,${b64}`;
      } catch {
        return void 0;
      }
    };
    const declaredSvg = tryReadSvg(iconFile);
    if (declaredSvg) return { iconSvg: declaredSvg };
    const declaredRaster = tryReadRasterDataUrl(iconFile);
    if (declaredRaster) return { iconDataUrl: declaredRaster };
    const fallbackPng = tryReadRasterDataUrl("icon.png");
    if (fallbackPng) return { iconDataUrl: fallbackPng };
    const fallbackSvg = tryReadSvg("icon.svg");
    if (fallbackSvg) return { iconSvg: fallbackSvg };
    return {};
  }
  buildSummary(manifest, sessions, bridgeHttpUrl) {
    const appDir = this.getAppDir(manifest.id);
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.applicationsDir);
    const bundleInstalled = existsSync2(bundlePath);
    const running = bundleInstalled ? findRunningAppPids(manifest.id, bundlePath).length > 0 : false;
    const runningSessionCount = sessions.build.filter((s) => s.running).length + sessions.runtime.filter((s) => s.running).length;
    const hasMainView = deriveHasMainView(manifest);
    const displayMode = resolveDisplayMode(manifest, bundleInstalled);
    let embedUrl;
    if (hasMainView && bridgeHttpUrl) {
      const rawEntry = manifest.runtime?.entry || "ui/index.html";
      const normalizedEntry = rawEntry.replace(/^\/+/, "").replace(/^ui\/+/, "") || "index.html";
      const token = this.getOrCreateToken(manifest.id);
      const base = bridgeHttpUrl.replace(/\/+$/, "");
      embedUrl = `${base}/v1/apps/${encodeURIComponent(manifest.id)}/t/${encodeURIComponent(token)}/ui/${normalizedEntry}?embedded=1`;
    }
    const { iconSvg, iconDataUrl } = this.readIconPreview(appDir, manifest.icon);
    const fallbackTime = (/* @__PURE__ */ new Date(0)).toISOString();
    return {
      id: manifest.id,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      appDir,
      bundlePath,
      bundleInstalled,
      running,
      runtimeType: manifest.runtime?.type === "custom" ? "custom" : "native-shell",
      formFactor: deriveFormFactor(manifest),
      displayMode,
      hasMainView,
      source: manifest.source,
      embedUrl,
      primaryShortcut: derivePrimaryShortcut(manifest),
      capabilities: normalizeCapabilities(manifest.capabilities),
      cuaPolicy: manifest.permissions?.cuaPolicy ?? "ask",
      mode: manifest.mode,
      createdAt: manifest.createdAt ?? fallbackTime,
      updatedAt: manifest.updatedAt ?? manifest.createdAt ?? fallbackTime,
      buildSessionCount: sessions.build.length,
      runtimeSessionCount: sessions.runtime.length,
      runningSessionCount
    };
  }
  async countActiveSubagents(parentSessionId, ctx, signal) {
    if (!parentSessionId || !ctx) return 0;
    const hostSessions = await this.discoverAllHostSessions(ctx, signal);
    let count = 0;
    for (const entry of hostSessions) {
      if (isRunningSubagentOf(entry, parentSessionId)) {
        count += 1;
      }
    }
    return count;
  }
  async listActiveBuilds(ctx, prefetchedSessions, liveActivity) {
    const ids = this.listAppIds();
    if (ids.length === 0) return [];
    const hostSessions = prefetchedSessions ?? await this.discoverAllHostSessions(ctx);
    const active = [];
    for (const id of ids) {
      const manifest = this.readManifest(id);
      if (!manifest) continue;
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions);
      for (const s of sessions.build) {
        if (!s.running) continue;
        const updatedIso = typeof s.updatedAt === "number" ? new Date(s.updatedAt).toISOString() : typeof s.updatedAt === "string" ? s.updatedAt : void 0;
        const snap = liveActivity ? liveActivity.snapshot(s.id, { running: true, activeSubagents: 0, pendingInput: [] }) : void 0;
        active.push({
          appId: manifest.id,
          appName: manifest.name,
          sessionId: s.id,
          title: s.title,
          initialPrompt: s.initialPrompt,
          running: true,
          phase: snap?.phase,
          detail: snap?.detail,
          updatedAt: updatedIso
        });
      }
    }
    active.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt));
    return active;
  }
  async listAppSummaries(ctx, bridgeHttpUrl) {
    const ids = this.listAppIds();
    if (ids.length === 0) return [];
    const hostSessions = await this.discoverAllHostSessions(ctx);
    const summaries = [];
    for (const id of ids) {
      const manifest = this.readManifest(id);
      if (!manifest) continue;
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions);
      summaries.push(this.buildSummary(manifest, sessions, bridgeHttpUrl));
    }
    summaries.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt));
    return summaries;
  }
  async getAppDetail(appId, ctx, bridgeHttpUrl) {
    const manifest = this.readManifest(appId);
    if (!manifest) return null;
    const sessions = await this.listSessionsForApp(appId, ctx);
    const app = this.buildSummary(manifest, sessions, bridgeHttpUrl);
    return { app, manifest, sessions };
  }
  /* ---------------- Deletion ---------------- */
  deleteAppRecord(appId, options) {
    const manifest = this.readManifest(appId);
    const bundlePath = manifest ? getBundlePath(manifest.name, manifest.id, this.applicationsDir) : void 0;
    const tokens = this.readTokens();
    if (Object.hasOwn(tokens, appId)) {
      delete tokens[appId];
      this.writeTokens(tokens);
    }
    const tags = this.readSessionTags();
    let tagsChanged = false;
    for (const [sid, rec] of Object.entries(tags)) {
      if (rec.appId === appId) {
        delete tags[sid];
        tagsChanged = true;
      }
    }
    if (tagsChanged) {
      this.writeSessionTags(tags);
    }
    this.removeHotkeysForApp(appId);
    if (options?.removeFiles) {
      const appDir = this.getAppDir(appId);
      if (existsSync2(appDir)) {
        rmSync2(appDir, { recursive: true, force: true });
      }
    }
    return { bundlePath };
  }
};

// src/host/visual-files.ts
import { existsSync as existsSync3, realpathSync as realpathSync2, statSync as statSync3, readFileSync as readFileSync3 } from "node:fs";
import { extname as extname2, isAbsolute as isAbsolute2, relative as relative2, resolve as resolve3 } from "node:path";
var MAX_VISUAL_FILE_BYTES = 256 * 1024;
function isContainedIn(targetRealPath, rootPath) {
  if (!rootPath) return false;
  let rootReal;
  try {
    rootReal = existsSync3(rootPath) ? realpathSync2(rootPath) : resolve3(rootPath);
  } catch {
    rootReal = resolve3(rootPath);
  }
  const rel = relative2(rootReal, targetRealPath);
  return rel === "" || !rel.startsWith("..") && !isAbsolute2(rel);
}
function readVisualHtmlFile(options) {
  const raw = typeof options.visualPath === "string" ? options.visualPath.trim() : "";
  if (!raw) {
    throw new Error("visualPath is required");
  }
  if (raw.includes("\0")) {
    throw new Error("visualPath contains invalid null byte");
  }
  const ext = extname2(raw).toLowerCase();
  if (ext !== ".html" && ext !== ".htm") {
    throw new Error(`Only .html/.htm visual files are allowed (got "${ext || "none"}")`);
  }
  const allowedRoots = [options.sessionCwd, options.appDir, options.dataDir].filter(
    (p) => typeof p === "string" && p.trim().length > 0
  );
  if (allowedRoots.length === 0) {
    throw new Error("No allowed root directories configured for visual file read");
  }
  let candidate;
  if (isAbsolute2(raw)) {
    candidate = resolve3(raw);
  } else {
    const baseDir = options.sessionCwd || options.appDir || options.dataDir;
    candidate = resolve3(baseDir, raw);
  }
  if (!existsSync3(candidate)) {
    throw new Error(`Visual file not found: ${raw}`);
  }
  const realTarget = realpathSync2(candidate);
  const realExt = extname2(realTarget).toLowerCase();
  if (realExt !== ".html" && realExt !== ".htm") {
    throw new Error("Resolved visual file target must be .html or .htm");
  }
  const withinAllowedRoot = allowedRoots.some((root) => isContainedIn(realTarget, root));
  if (!withinAllowedRoot) {
    throw new Error("Access denied: visualPath escapes allowed session/app directories");
  }
  const st = statSync3(realTarget);
  if (!st.isFile()) {
    throw new Error("visualPath must point to a regular file");
  }
  if (st.size > MAX_VISUAL_FILE_BYTES) {
    throw new Error(
      `Visual file exceeds size limit (${st.size} bytes > ${MAX_VISUAL_FILE_BYTES} bytes)`
    );
  }
  const html = readFileSync3(realTarget, "utf8");
  return {
    html,
    resolvedPath: realTarget
  };
}

// src/host/bridge-system.ts
import { execFile } from "node:child_process";
import { lookup } from "node:dns/promises";
import {
  existsSync as existsSync4,
  mkdirSync as mkdirSync3,
  readdirSync as readdirSync3,
  readFileSync as readFileSync4,
  realpathSync as realpathSync3,
  renameSync,
  rmSync as rmSync3,
  statSync as statSync4,
  writeFileSync as writeFileSync3
} from "node:fs";
import { createRequire } from "node:module";
import { isIP } from "node:net";
import { homedir as homedir3 } from "node:os";
import { basename as basename3, dirname as dirname2, extname as extname3, isAbsolute as isAbsolute3, join as join4, relative as relative3, resolve as resolve4, sep as sep2 } from "node:path";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var MAX_SYSTEM_FILE_BYTES = 50 * 1024 * 1024;
var MAX_NET_FETCH_BYTES = 50 * 1024 * 1024;
var MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".cjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".wasm": "application/wasm",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".map": "application/json; charset=utf-8"
};
function getMimeType(filePath) {
  return MIME_TYPES[extname3(filePath).toLowerCase()] ?? "application/octet-stream";
}
function resolveJailedFile(rootDir, relUrlPath) {
  const realRoot = existsSync4(rootDir) ? realpathSync3(rootDir) : resolve4(rootDir);
  let decoded = "";
  try {
    decoded = decodeURIComponent(relUrlPath);
  } catch {
    return null;
  }
  const cleanRel = decoded.replace(/^\/+/, "");
  if (!cleanRel || cleanRel.includes("\0") || cleanRel.split("/").includes("..")) {
    return null;
  }
  const candidate = resolve4(realRoot, cleanRel);
  if (candidate !== realRoot && !candidate.startsWith(realRoot + sep2)) {
    return null;
  }
  if (!existsSync4(candidate)) return null;
  const realCandidate = realpathSync3(candidate);
  if (realCandidate !== realRoot && !realCandidate.startsWith(realRoot + sep2)) {
    return null;
  }
  const st = statSync4(realCandidate);
  if (!st.isFile()) return null;
  return realCandidate;
}
var GENUI_ASSET_FILENAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.js$/;
function resolveGenuiAssetFile(pluginRoot, filename) {
  if (!GENUI_ASSET_FILENAME_RE.test(filename)) return null;
  let pkgJsonPath = null;
  try {
    const req = createRequire(join4(resolve4(pluginRoot), "package.json"));
    pkgJsonPath = req.resolve("@changfenhuang/dsh-genui/package.json");
  } catch {
    const direct = join4(resolve4(pluginRoot), "node_modules", "@changfenhuang", "dsh-genui", "package.json");
    if (existsSync4(direct)) pkgJsonPath = direct;
  }
  if (!pkgJsonPath) return null;
  const assetsDir = join4(dirname2(pkgJsonPath), "lib", "assets");
  return resolveJailedFile(assetsDir, filename);
}
function injectEmbedBootstrapScript(html, embedConfig) {
  const serialized = JSON.stringify(embedConfig).replace(/</g, "\\u003c");
  const tag = `<script>window.__DSH_APP_EMBED__=${serialized};</script>`;
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `  ${tag}
</head>`);
  }
  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b[^>]*>/i, (m) => `${m}
  ${tag}`);
  }
  return `${tag}
${html}`;
}
var BLOCKED_PATH_PREFIXES = () => {
  const home = homedir3();
  return [
    join4(home, ".ssh"),
    join4(home, ".gnupg"),
    join4(home, ".aws"),
    join4(home, ".kube"),
    join4(home, ".netrc"),
    join4(home, ".dsh", "app-center", "tokens.json"),
    join4(home, ".dsh", "app-center", "runtime.json"),
    "/etc/shadow",
    "/etc/sudoers",
    "/private/etc/shadow",
    "/private/etc/sudoers"
  ].map((p) => resolve4(p));
};
function isBlockedSensitivePath(targetPath) {
  const abs = resolve4(targetPath);
  let real = abs;
  try {
    if (existsSync4(abs)) {
      real = realpathSync3(abs);
    } else {
      const parent = dirname2(abs);
      if (existsSync4(parent)) {
        real = join4(realpathSync3(parent), basename3(abs));
      }
    }
  } catch {
    real = abs;
  }
  for (const blocked of BLOCKED_PATH_PREFIXES()) {
    if (abs === blocked || abs.startsWith(blocked + sep2) || real === blocked || real.startsWith(blocked + sep2)) {
      return true;
    }
  }
  return false;
}
function resolveAppSystemPath(appDir, inputPath, opts) {
  const raw = typeof inputPath === "string" ? inputPath.trim() : "";
  if (!raw) {
    if (opts?.allowDefaultToAppDir) return resolve4(appDir);
    throw new Error("path is required.");
  }
  if (raw.includes("\0")) {
    throw new Error("Invalid path.");
  }
  const expanded = raw.startsWith("~/") ? join4(homedir3(), raw.slice(2)) : raw;
  const resolvedPath = isAbsolute3(expanded) ? resolve4(expanded) : resolve4(appDir, expanded);
  if (isBlockedSensitivePath(resolvedPath)) {
    throw new Error(`Access denied to protected system path: ${resolvedPath}`);
  }
  return resolvedPath;
}
function escapeAppleScriptString(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
async function systemPickFile(opts) {
  if (process.platform !== "darwin") {
    throw new Error("File picker is only supported on macOS.");
  }
  const chooseDir = Boolean(opts.directories || opts.canChooseDirectories) && opts.files !== true;
  const promptText = escapeAppleScriptString(opts.title || (chooseDir ? "\u9009\u62E9\u6587\u4EF6\u5939" : "\u9009\u62E9\u6587\u4EF6"));
  const multiple = opts.multiple === true;
  const exts = (opts.allowedExtensions ?? opts.extensions ?? []).map((e) => String(e).replace(/^\./, "").trim()).filter((e) => /^[a-zA-Z0-9._-]+$/.test(e));
  const clauses = [`with prompt "${promptText}"`];
  if (multiple) clauses.push("with multiple selections allowed");
  if (!chooseDir && exts.length > 0) {
    clauses.push(`of type {${exts.map((e) => `"${e}"`).join(", ")}}`);
  }
  if (opts.defaultDir && existsSync4(opts.defaultDir)) {
    clauses.push(`default location (POSIX file "${escapeAppleScriptString(resolve4(opts.defaultDir))}")`);
  }
  const cmd = chooseDir ? `choose folder ${clauses.join(" ")}` : `choose file ${clauses.join(" ")}`;
  const script = multiple ? `try
set picked to ${cmd}
set outText to ""
repeat with f in picked
  set outText to outText & (POSIX path of f) & linefeed
end repeat
return outText
on error number -128
return "__CANCELED__"
end try` : `try
set picked to ${cmd}
return POSIX path of picked
on error number -128
return "__CANCELED__"
end try`;
  const { stdout } = await execFileAsync("/usr/bin/osascript", ["-e", script], {
    encoding: "utf8",
    timeout: 12e4
  });
  const raw = stdout.trim();
  if (!raw || raw === "__CANCELED__") {
    return { canceled: true, paths: [] };
  }
  const paths = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((p) => p.length > 1 ? p.replace(/\/+$/, "") : p);
  return { canceled: paths.length === 0, paths };
}
async function systemSaveFile(opts) {
  if (process.platform !== "darwin") {
    throw new Error("Save dialog is only supported on macOS.");
  }
  const clauses = [`with prompt "${escapeAppleScriptString(opts.title || "\u4FDD\u5B58\u6587\u4EF6")}"`];
  if (opts.defaultName && opts.defaultName.trim()) {
    clauses.push(`default name "${escapeAppleScriptString(opts.defaultName.trim())}"`);
  }
  if (opts.defaultDir && existsSync4(opts.defaultDir)) {
    clauses.push(`default location (POSIX file "${escapeAppleScriptString(resolve4(opts.defaultDir))}")`);
  }
  const script = `try
set p to choose file name ${clauses.join(" ")}
return POSIX path of p
on error number -128
return "__CANCELED__"
end try`;
  const { stdout } = await execFileAsync("/usr/bin/osascript", ["-e", script], {
    encoding: "utf8",
    timeout: 12e4
  });
  const raw = stdout.trim();
  if (!raw || raw === "__CANCELED__") {
    return { canceled: true, path: "" };
  }
  return { canceled: false, path: raw };
}
function systemReadFile(appDir, opts) {
  const filePath = resolveAppSystemPath(appDir, opts.path);
  if (!existsSync4(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const st = statSync4(filePath);
  if (!st.isFile()) {
    throw new Error(`Not a regular file: ${filePath}`);
  }
  const limit = typeof opts.maxBytes === "number" && opts.maxBytes > 0 ? Math.min(opts.maxBytes, MAX_SYSTEM_FILE_BYTES) : MAX_SYSTEM_FILE_BYTES;
  if (st.size > limit) {
    throw new Error(`File size (${st.size} bytes) exceeds limit (${limit} bytes).`);
  }
  const encoding = opts.encoding === "base64" ? "base64" : "utf8";
  const buf = readFileSync4(filePath);
  return {
    ok: true,
    path: filePath,
    name: basename3(filePath),
    size: buf.length,
    encoding,
    content: encoding === "base64" ? buf.toString("base64") : buf.toString("utf8")
  };
}
function systemWriteFile(appDir, opts) {
  const filePath = resolveAppSystemPath(appDir, opts.path);
  const encoding = opts.encoding === "base64" ? "base64" : "utf8";
  const content = typeof opts.content === "string" ? opts.content : "";
  const buf = encoding === "base64" ? Buffer.from(content, "base64") : Buffer.from(content, "utf8");
  if (buf.length > MAX_SYSTEM_FILE_BYTES) {
    throw new Error(`Write size (${buf.length} bytes) exceeds 50 MiB limit.`);
  }
  mkdirSync3(dirname2(filePath), { recursive: true });
  writeFileSync3(filePath, buf);
  return {
    ok: true,
    path: filePath,
    bytes: buf.length
  };
}
function assertNotProtectedRootTarget(appDir, targetPath, verb) {
  const absTarget = resolve4(targetPath);
  const realTarget = existsSync4(absTarget) ? realpathSync3(absTarget) : absTarget;
  const protectedDirs = [
    "/",
    resolve4(homedir3()),
    resolve4(appDir)
  ].map((p) => existsSync4(p) ? realpathSync3(p) : resolve4(p));
  for (const prot of protectedDirs) {
    if (realTarget === prot || prot.startsWith(realTarget + sep2) || absTarget === prot || prot.startsWith(absTarget + sep2)) {
      throw new Error(`Refusing to ${verb} protected root or ancestor directory: ${absTarget}`);
    }
  }
}
function systemDeleteFile(appDir, opts) {
  const filePath = resolveAppSystemPath(appDir, opts.path);
  assertNotProtectedRootTarget(appDir, filePath, "delete");
  if (!existsSync4(filePath)) {
    throw new Error(`Path not found: ${filePath}`);
  }
  const st = statSync4(filePath);
  if (st.isDirectory() && opts.recursive !== true) {
    throw new Error(`Refusing to delete directory without recursive: true (${filePath})`);
  }
  rmSync3(filePath, { recursive: opts.recursive === true, force: false });
  return { ok: true, path: filePath, deleted: true };
}
function systemRenameFile(appDir, opts) {
  const fromPath = resolveAppSystemPath(appDir, opts.from);
  const toPath = resolveAppSystemPath(appDir, opts.to);
  assertNotProtectedRootTarget(appDir, fromPath, "rename");
  assertNotProtectedRootTarget(appDir, toPath, "overwrite");
  if (!existsSync4(fromPath)) {
    throw new Error(`Source path not found: ${fromPath}`);
  }
  if (fromPath !== toPath && existsSync4(toPath) && opts.overwrite !== true) {
    throw new Error(`Destination already exists: ${toPath}`);
  }
  mkdirSync3(dirname2(toPath), { recursive: true });
  renameSync(fromPath, toPath);
  return { ok: true, from: fromPath, to: toPath };
}
function systemMkdir(appDir, opts) {
  const targetDir = resolveAppSystemPath(appDir, opts.path);
  mkdirSync3(targetDir, { recursive: opts.recursive !== false });
  return { ok: true, path: targetDir };
}
function systemListDir(appDir, opts) {
  const targetDir = resolveAppSystemPath(appDir, opts.path, { allowDefaultToAppDir: true });
  if (!existsSync4(targetDir)) {
    return { ok: true, path: targetDir, entries: [] };
  }
  const st = statSync4(targetDir);
  if (!st.isDirectory()) {
    throw new Error(`Not a directory: ${targetDir}`);
  }
  const recursive = opts.recursive === true;
  const includeHidden = opts.includeHidden === true;
  const maxDepth = typeof opts.maxDepth === "number" && opts.maxDepth >= 0 ? Math.min(opts.maxDepth, 8) : 4;
  const entries = [];
  const walk = (dir, depth) => {
    if (entries.length >= 2e3) return;
    for (const dirent of readdirSync3(dir, { withFileTypes: true })) {
      if (entries.length >= 2e3) return;
      if (dirent.name === ".DS_Store" || dirent.name === "node_modules" || dirent.name === ".git") {
        continue;
      }
      if (!includeHidden && dirent.name.startsWith(".")) {
        continue;
      }
      const full = join4(dir, dirent.name);
      let childStat;
      try {
        childStat = statSync4(full);
      } catch {
        continue;
      }
      const isDirectory = childStat.isDirectory();
      entries.push({
        name: dirent.name,
        path: full,
        relativePath: relative3(targetDir, full),
        isDirectory,
        size: isDirectory ? 0 : childStat.size,
        mtimeMs: childStat.mtimeMs
      });
      if (recursive && isDirectory && depth < maxDepth) {
        walk(full, depth + 1);
      }
    }
  };
  walk(targetDir, 0);
  entries.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
    return a.relativePath.localeCompare(b.relativePath);
  });
  return { ok: true, path: targetDir, entries };
}
async function systemRevealInFinder(appDir, targetPath) {
  const resolved = resolveAppSystemPath(appDir, targetPath);
  if (!existsSync4(resolved)) {
    throw new Error(`Path not found: ${resolved}`);
  }
  if (process.platform === "darwin") {
    await execFileAsync("/usr/bin/open", ["-R", resolved]);
  }
  return { ok: true, path: resolved };
}
async function systemOpenExternal(appDir, target) {
  const raw = String(target || "").trim();
  if (!raw) throw new Error("url or path is required.");
  if (/^(https?:|mailto:)/i.test(raw)) {
    if (process.platform === "darwin") {
      await execFileAsync("/usr/bin/open", [raw]);
    }
    return { ok: true };
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    throw new Error(`Unsupported URL scheme: ${raw.split(":")[0]}`);
  }
  const resolved = resolveAppSystemPath(appDir, raw);
  if (!existsSync4(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  if (process.platform === "darwin") {
    await execFileAsync("/usr/bin/open", [resolved]);
  }
  return { ok: true };
}
function isPrivateOrReservedIp(ip) {
  const normalized = ip.trim().toLowerCase();
  const ver = isIP(normalized);
  if (ver === 4) {
    const parts = normalized.split(".").map(Number);
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return true;
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (ver === 6) {
    if (normalized === "::" || normalized === "::1") return true;
    if (normalized.startsWith("::ffff:")) {
      const mapped = normalized.slice(7);
      if (isIP(mapped) === 4) return isPrivateOrReservedIp(mapped);
    }
    if (/^(fc|fd)/i.test(normalized)) return true;
    if (/^fe[89ab]/i.test(normalized)) return true;
    if (/^ff/i.test(normalized)) return true;
    return false;
  }
  return true;
}
async function assertSafePublicUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Unsupported protocol "${parsed.protocol}". Only http and https are allowed.`);
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!hostname || hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local") || hostname.endsWith(".internal")) {
    throw new Error(`Blocked private/local hostname: "${hostname}"`);
  }
  if (isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error(`Blocked private/reserved IP address: "${hostname}"`);
    }
    return parsed;
  }
  const records = await lookup(hostname, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error(`DNS resolution failed for "${hostname}"`);
  }
  for (const rec of records) {
    if (isPrivateOrReservedIp(rec.address)) {
      throw new Error(`Blocked URL resolving to private/reserved IP (${rec.address})`);
    }
  }
  return parsed;
}
async function netFetchProxy(opts, parentSignal) {
  const method = String(opts.method || "GET").toUpperCase();
  if (!["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"].includes(method)) {
    throw new Error(`Unsupported HTTP method: "${method}"`);
  }
  const timeoutMs = typeof opts.timeoutMs === "number" && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0 ? Math.min(opts.timeoutMs, 6e4) : 3e4;
  const reqHeaders = {
    "User-Agent": "DSH-App-Center/0.5 (macOS)"
  };
  if (opts.headers && typeof opts.headers === "object") {
    for (const [k, v] of Object.entries(opts.headers)) {
      const lk = k.toLowerCase();
      if (lk === "host" || lk === "connection" || lk === "content-length") continue;
      if (typeof v === "string") reqHeaders[k] = v;
    }
  }
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeoutMs);
  const onParentAbort = () => ac.abort();
  parentSignal?.addEventListener("abort", onParentAbort, { once: true });
  try {
    let currentUrl = opts.url;
    let resp = null;
    for (let hop = 0; hop < 6; hop += 1) {
      const safeUrl = await assertSafePublicUrl(currentUrl);
      resp = await fetch(safeUrl.toString(), {
        method: hop === 0 ? method : "GET",
        headers: reqHeaders,
        body: hop === 0 && method !== "GET" && method !== "HEAD" ? opts.body : void 0,
        redirect: "manual",
        signal: ac.signal
      });
      if (resp.status >= 300 && resp.status < 400) {
        const loc = resp.headers.get("location");
        if (!loc) break;
        currentUrl = new URL(loc, safeUrl).toString();
        continue;
      }
      break;
    }
    if (!resp) {
      throw new Error("No response received.");
    }
    const contentLength = Number(resp.headers.get("content-length") ?? 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_NET_FETCH_BYTES) {
      throw new Error(`Remote response exceeds 50 MiB limit (${contentLength} bytes).`);
    }
    const chunks = [];
    let total = 0;
    if (resp.body) {
      const reader = resp.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          total += value.byteLength;
          if (total > MAX_NET_FETCH_BYTES) {
            await reader.cancel();
            throw new Error("Remote response exceeded 50 MiB limit while streaming.");
          }
          chunks.push(Buffer.from(value.buffer, value.byteOffset, value.byteLength));
        }
      }
    }
    const buf = Buffer.concat(chunks);
    const responseType = opts.responseType === "base64" ? "base64" : "text";
    const outHeaders = {};
    resp.headers.forEach((val, key) => {
      outHeaders[key] = val;
    });
    return {
      ok: resp.ok,
      status: resp.status,
      statusText: resp.statusText,
      url: resp.url || currentUrl,
      contentType: resp.headers.get("content-type") || "application/octet-stream",
      headers: outHeaders,
      body: responseType === "base64" ? buf.toString("base64") : buf.toString("utf8"),
      byteLength: buf.length
    };
  } finally {
    clearTimeout(timer);
    parentSignal?.removeEventListener("abort", onParentAbort);
  }
}

// src/host/bridge.ts
var WS_MAGIC_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
var MAX_HTTP_BODY_BYTES = 16 * 1024 * 1024;
var MAX_LLM_BODY_BYTES = 36 * 1024 * 1024;
var MAX_DIRECT_LLM_IMAGES = 4;
var MAX_DIRECT_LLM_IMAGE_BYTES = 6 * 1024 * 1024;
var MAX_WRITE_BODY_BYTES = 70 * 1024 * 1024;
var MAX_WS_FRAME_BYTES = 2 * 1024 * 1024;
var PUBLIC_SDK_FILES = new Set(SDK_SYNC_FILES);
var ALLOWED_IMAGE_MEDIA_TYPES = /* @__PURE__ */ new Set([
  "image/png",
  "image/jpeg",
  "image/webp"
]);
var MAX_TOOL_INPUT_CHARS = 3e3;
var MAX_TOOL_CODE_CHARS = 8e3;
var MAX_TOOL_OUTPUT_CHARS = 4e3;
var MAX_TOOL_SUMMARY_CHARS = 80;
var MAX_CONTEXT_INJECTION_CHARS = 4e3;
var INTERNAL_REMINDER_BLOCK_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi;
var INTERNAL_REMINDER_UNCLOSED_RE = /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*$/gi;
var CONTEXT_INJECTION_BLOCK_RE = /<(system-reminder|skill_content)(?:\s([^>]*))?>([\s\S]*?)<\/\1>/gi;
var CONTEXT_INJECTION_UNCLOSED_RE = /<(system-reminder|skill_content)(?:\s([^>]*))?>([\s\S]*)$/i;
function cleanInstructionPath(raw) {
  return raw.trim().replace(/^['"`(\[]+/, "").replace(/\s*\([^)]*\)\s*$/, "").replace(/['"`)\],:;]+$/, "").trim();
}
function extractInstructionPaths(body) {
  const paths = [];
  const seen = /* @__PURE__ */ new Set();
  const addPath = (candidate) => {
    const cleaned = cleanInstructionPath(candidate);
    if (!cleaned || seen.has(cleaned)) return;
    seen.add(cleaned);
    paths.push(cleaned);
  };
  const fromRe = /Instructions from:\s*([^\r\n]+)/gi;
  let m;
  while ((m = fromRe.exec(body)) !== null) {
    for (const part of m[1].split(",")) {
      addPath(part);
    }
  }
  if (paths.length === 0) {
    const mdRe = /(?:~\/|\/|\.\.?\/)?(?:[\w.@+-]+\/)*(?:AGENTS|CLAUDE)\.md\b/gi;
    while ((m = mdRe.exec(body)) !== null) {
      addPath(m[0]);
    }
  }
  return paths;
}
function classifyContextInjection(tagName, attrs, body) {
  const lowerTag = tagName.toLowerCase();
  if (lowerTag === "skill_content") {
    const nameMatch = /\bname\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i.exec(attrs);
    const skillName = (nameMatch?.[1] ?? nameMatch?.[2] ?? nameMatch?.[3] ?? "").trim();
    return {
      label: skillName || "skill-catalog"
    };
  }
  if (/instructions from:/i.test(body) || /\b(?:AGENTS|CLAUDE)\.md\b/i.test(body)) {
    const paths = extractInstructionPaths(body);
    if (paths.length > 0) {
      return {
        label: paths.join(", "),
        tags: paths.map((p) => `${p} \u5DF2\u8F7D\u5165`)
      };
    }
  }
  if (/time sampled while preparing turn|browser time zone/i.test(body)) {
    return { label: "time-context" };
  }
  if (/(?:skill[-_\s]?catalog|available[-_\s]?skills|skill_content|skills?\s+(?:are\s+)?available|<available_skills>)/i.test(
    body
  )) {
    return { label: "skill-catalog" };
  }
  if (/\b(?:runtime(?:\s+context)?|working directory|current working directory|platform|workspace)\b/i.test(body)) {
    return { label: "runtime-context" };
  }
  return { label: "context-injection" };
}
function extractContextInjectionsFromText(text, idPrefix = "ctx") {
  if (typeof text !== "string" || !text) return [];
  const records = [];
  let idx = 0;
  const pushBlock = (tagName, attrs, rawBody) => {
    const trimmed = rawBody.trim();
    if (!trimmed) return;
    idx += 1;
    const { label, tags } = classifyContextInjection(tagName, attrs, trimmed);
    records.push({
      id: `${idPrefix}-${idx}`,
      label,
      ...tags && tags.length > 0 ? { tags } : {},
      content: capString(trimmed, MAX_CONTEXT_INJECTION_CHARS)
    });
  };
  const closedRe = new RegExp(CONTEXT_INJECTION_BLOCK_RE.source, "gi");
  let remainder = "";
  let lastIndex = 0;
  let match;
  while ((match = closedRe.exec(text)) !== null) {
    remainder += text.slice(lastIndex, match.index);
    lastIndex = match.index + match[0].length;
    pushBlock(match[1] ?? "system-reminder", match[2] ?? "", match[3] ?? "");
  }
  remainder += text.slice(lastIndex);
  const unclosedMatch = CONTEXT_INJECTION_UNCLOSED_RE.exec(remainder);
  if (unclosedMatch) {
    pushBlock(
      unclosedMatch[1] ?? "system-reminder",
      unclosedMatch[2] ?? "",
      unclosedMatch[3] ?? ""
    );
  }
  return records;
}
function extractContextInjectionsFromEvent(ev, idPrefix) {
  const evType = typeof ev.type === "string" ? ev.type : "";
  const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
  const messageObj = data.message && typeof data.message === "object" ? data.message : data;
  const isMetaOrSynthetic = ev.isMeta === true || data.isMeta === true || messageObj.isMeta === true || ev.synthetic === true || data.synthetic === true || messageObj.synthetic === true || ev.hidden === true || data.hidden === true || messageObj.hidden === true;
  if (evType !== "user/message" && !isMetaOrSynthetic) {
    return [];
  }
  const content = messageObj.content ?? data.content ?? ev.content;
  const rawText = extractTextFromContent(content);
  if (!rawText) return [];
  return extractContextInjectionsFromText(rawText, idPrefix);
}
function stripInternalReminderMarkup(text) {
  if (typeof text !== "string" || !text) return "";
  let cleaned = text;
  for (let i = 0; i < 4; i += 1) {
    const next = cleaned.replace(INTERNAL_REMINDER_BLOCK_RE, "");
    if (next === cleaned) break;
    cleaned = next;
  }
  return cleaned.replace(INTERNAL_REMINDER_UNCLOSED_RE, "").replace(/\n{3,}/g, "\n\n").trim();
}
function cleanSessionPreview(raw, maxLen = 120) {
  let text = stripInternalReminderMarkup(raw);
  const markerIdx = text.lastIndexOf("\u3010\u7528\u6237\u95EE\u9898\u3011");
  if (markerIdx >= 0) {
    text = text.slice(markerIdx + "\u3010\u7528\u6237\u95EE\u9898\u3011".length).replace(/^[:：\s]+/, "");
  }
  text = text.replace(/\s+/g, " ").trim();
  if (text.length > maxLen) {
    return `${text.slice(0, maxLen - 1).trimEnd()}\u2026`;
  }
  return text;
}
function capString(value, maxChars) {
  if (value.length <= maxChars) return value;
  return `${value.slice(0, Math.max(0, maxChars - 1))}\u2026`;
}
function stringifyToolInput(raw) {
  if (raw === void 0 || raw === null) return void 0;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    return trimmed ? capString(trimmed, MAX_TOOL_INPUT_CHARS) : void 0;
  }
  try {
    const serialized = JSON.stringify(raw, null, 2);
    return serialized ? capString(serialized, MAX_TOOL_INPUT_CHARS) : void 0;
  } catch {
    const fallback = String(raw).trim();
    return fallback ? capString(fallback, MAX_TOOL_INPUT_CHARS) : void 0;
  }
}
function pickFirstCodeLine(code) {
  const lines = code.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return "";
  const nonComment = lines.find(
    (l) => !l.startsWith("#") && !l.startsWith("//") && !l.startsWith("/*") && !l.startsWith("*")
  );
  return nonComment ?? lines[0];
}
function summarizeToolInput(raw) {
  if (raw === void 0 || raw === null) return void 0;
  let parsed = raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return void 0;
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        parsed = JSON.parse(trimmed);
      } catch {
        parsed = trimmed;
      }
    } else {
      parsed = trimmed;
    }
  }
  let candidate = "";
  if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
    const obj = parsed;
    const primaryKeys = [
      "description",
      "path",
      "file_path",
      "filePath",
      "filepath",
      "target_path",
      "targetPath",
      "dir",
      "directory",
      "command",
      "cmd",
      "shell_command",
      "query",
      "q",
      "pattern",
      "regex",
      "search",
      "keyword",
      "url",
      "href"
    ];
    for (const key of primaryKeys) {
      const v = obj[key];
      if (typeof v === "string" && v.trim()) {
        candidate = v.trim();
        break;
      }
    }
    if (!candidate) {
      for (const codeKey of ["code", "script", "source", "expression"]) {
        const v = obj[codeKey];
        if (typeof v === "string" && v.trim()) {
          candidate = pickFirstCodeLine(v);
          break;
        }
      }
    }
    if (!candidate) {
      for (const key of ["title", "name", "prompt", "message", "text", "goal", "task"]) {
        const v = obj[key];
        if (typeof v === "string" && v.trim()) {
          candidate = pickFirstCodeLine(v);
          break;
        }
      }
    }
    if (!candidate) {
      for (const v of Object.values(obj)) {
        if (typeof v === "string" && v.trim()) {
          candidate = pickFirstCodeLine(v);
          break;
        }
      }
    }
    if (!candidate) {
      try {
        const compact = JSON.stringify(obj);
        if (compact && compact !== "{}") candidate = compact;
      } catch {
      }
    }
  } else if (typeof parsed === "string") {
    candidate = pickFirstCodeLine(parsed);
  } else if (Array.isArray(parsed) && parsed.length > 0) {
    try {
      candidate = JSON.stringify(parsed);
    } catch {
      candidate = String(parsed);
    }
  }
  const singleLine = candidate.replace(/\s+/g, " ").trim();
  if (!singleLine) return void 0;
  return singleLine.length > MAX_TOOL_SUMMARY_CHARS ? `${singleLine.slice(0, MAX_TOOL_SUMMARY_CHARS - 1).trimEnd()}\u2026` : singleLine;
}
function extractToolOutputText(raw) {
  if (raw === void 0 || raw === null) return "";
  if (typeof raw === "string") return raw;
  if (Array.isArray(raw)) {
    const parts = [];
    for (const item of raw) {
      if (typeof item === "string") {
        if (item) parts.push(item);
      } else if (item && typeof item === "object") {
        const rec = item;
        if (typeof rec.text === "string") {
          parts.push(rec.text);
        } else if ("content" in rec) {
          const nested = extractToolOutputText(rec.content);
          if (nested) parts.push(nested);
        } else {
          try {
            parts.push(JSON.stringify(rec));
          } catch {
          }
        }
      }
    }
    return parts.join("\n");
  }
  if (typeof raw === "object") {
    const rec = raw;
    if (typeof rec.text === "string") return rec.text;
    if (typeof rec.stdout === "string" || typeof rec.stderr === "string") {
      const outParts = [];
      if (typeof rec.stdout === "string" && rec.stdout) outParts.push(rec.stdout);
      if (typeof rec.stderr === "string" && rec.stderr) outParts.push(rec.stderr);
      if (outParts.length > 0) return outParts.join("\n");
    }
    if ("output" in rec && rec.output !== void 0) return extractToolOutputText(rec.output);
    if ("result" in rec && rec.result !== void 0) return extractToolOutputText(rec.result);
    if ("content" in rec && rec.content !== void 0) return extractToolOutputText(rec.content);
    if (typeof rec.message === "string") return rec.message;
    try {
      return JSON.stringify(rec, null, 2);
    } catch {
      return String(rec);
    }
  }
  return String(raw);
}
function capToolSummary(raw) {
  const singleLine = raw.replace(/\s+/g, " ").trim();
  if (!singleLine) return void 0;
  return singleLine.length > MAX_TOOL_SUMMARY_CHARS ? `${singleLine.slice(0, MAX_TOOL_SUMMARY_CHARS - 1).trimEnd()}\u2026` : singleLine;
}
function parseRunCodeArguments(raw) {
  if (raw === void 0 || raw === null) return {};
  let parsed = raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return {};
    if (trimmed.startsWith("{")) {
      try {
        parsed = JSON.parse(trimmed);
      } catch {
        return {};
      }
    } else {
      return {};
    }
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  const obj = parsed;
  const rawDesc = typeof obj.description === "string" ? obj.description.trim() : "";
  const rawCode = typeof obj.code === "string" ? obj.code : typeof obj.script === "string" ? obj.script : typeof obj.source === "string" ? obj.source : "";
  return {
    ...rawDesc ? { description: rawDesc } : {},
    ...rawCode.trim() ? { code: rawCode } : {}
  };
}
function enrichToolTraceWithArgs(trace, toolName, rawArgs) {
  if (rawArgs === void 0 || rawArgs === null) return;
  if (toolName === "run_code") {
    const { code, description } = parseRunCodeArguments(rawArgs);
    if (description) {
      const cleanDesc = capToolSummary(description);
      if (cleanDesc) trace.summary = cleanDesc;
    } else if (!trace.summary) {
      const fallbackSummary = summarizeToolInput(rawArgs);
      if (fallbackSummary) trace.summary = fallbackSummary;
    }
    if (code) {
      const hadCode = Boolean(trace.code);
      const cappedCode = capString(code, MAX_TOOL_CODE_CHARS);
      if (!hadCode || cappedCode.length > (trace.code?.length ?? 0)) {
        trace.code = cappedCode;
      }
      const cappedInput = capString(code, MAX_TOOL_INPUT_CHARS);
      if (!hadCode || !trace.input || cappedInput.length > trace.input.length) {
        trace.input = cappedInput;
      }
    } else if (!trace.input) {
      const fallbackInput = stringifyToolInput(rawArgs);
      if (fallbackInput) trace.input = fallbackInput;
    }
    return;
  }
  const nextSummary = summarizeToolInput(rawArgs);
  if (nextSummary && !trace.summary) {
    trace.summary = nextSummary;
  }
  const nextInput = stringifyToolInput(rawArgs);
  if (nextInput && (!trace.input || nextInput.length > trace.input.length)) {
    trace.input = nextInput;
  }
}
function buildToolTraceFromCall(toolName, callId, rawArgs) {
  const trace = {
    ...callId ? { id: callId } : {},
    name: toolName
  };
  enrichToolTraceWithArgs(trace, toolName, rawArgs);
  return trace;
}
function extractReasoningFromContent(content, fallback) {
  const parts = [];
  if (Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const rec = block;
      if (rec.type === "reasoning" || rec.type === "thinking") {
        const chunk = typeof rec.text === "string" && rec.text.trim() ? rec.text : typeof rec.thinking === "string" && rec.thinking.trim() ? rec.thinking : typeof rec.reasoning === "string" && rec.reasoning.trim() ? rec.reasoning : rec.content !== void 0 ? extractTextFromContent(rec.content) : "";
        if (chunk.trim()) parts.push(chunk.trim());
      }
    }
  }
  if (parts.length === 0 && typeof fallback === "string" && fallback.trim()) {
    parts.push(fallback.trim());
  }
  return parts.length > 0 ? parts.join("\n\n") : void 0;
}
function hasNonTextUserAttachment(content) {
  if (!Array.isArray(content)) return false;
  for (const block of content) {
    if (!block || typeof block !== "object") continue;
    const rec = block;
    const bType = typeof rec.type === "string" ? rec.type : "";
    if (bType === "text" || bType === "thinking" || bType === "reasoning" || bType === "tool-call" || bType === "tool_use" || bType === "tool-result" || bType === "tool_result") {
      continue;
    }
    if (bType === "image" || bType === "image_url" || bType === "file" || bType === "audio" || bType === "video" || bType === "document" || bType === "attachment" || Boolean(rec.attachment && typeof rec.attachment === "object")) {
      return true;
    }
  }
  return false;
}
function parseEventTimestampMs(ev, data) {
  const raw = ev.time ?? ev.timestamp ?? ev.createdAt ?? data.time ?? data.timestamp ?? data.createdAt;
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw === "string" && raw.trim()) {
    const parsed = Date.parse(raw);
    if (Number.isFinite(parsed)) return parsed;
  }
  return void 0;
}
function parseNonNegativeDurationMs(...candidates) {
  for (const c of candidates) {
    if (typeof c === "number" && Number.isFinite(c) && c >= 0) {
      return Math.round(c);
    }
  }
  return void 0;
}
function extractToolResultsFromEvent(ev) {
  const results = [];
  const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
  const messageObj = data.message && typeof data.message === "object" ? data.message : data;
  const tsMs = parseEventTimestampMs(ev, data);
  const evType = typeof ev.type === "string" ? ev.type : "";
  if (evType === "tool/result" || evType === "tool-result" || evType === "tool_result") {
    const messageSource = messageObj.source && typeof messageObj.source === "object" ? messageObj.source : void 0;
    const dataSource = data.source && typeof data.source === "object" ? data.source : void 0;
    const callIdCandidate = data.toolCallId ?? data.callId ?? data.tool_use_id ?? messageObj.toolCallId ?? messageObj.callId ?? messageObj.tool_use_id ?? messageSource?.toolCallId ?? messageSource?.callId ?? dataSource?.toolCallId ?? dataSource?.callId ?? ev.toolCallId ?? ev.callId ?? ev.tool_use_id ?? data.id ?? ev.id;
    const callId = typeof callIdCandidate === "string" && callIdCandidate.trim() ? callIdCandidate.trim() : void 0;
    const nameCandidate = data.toolName ?? data.name ?? messageObj.toolName ?? messageObj.name ?? messageSource?.toolName ?? messageSource?.name ?? dataSource?.toolName ?? dataSource?.name ?? ev.toolName ?? ev.name;
    const toolName = typeof nameCandidate === "string" && nameCandidate.trim() ? nameCandidate.trim() : void 0;
    const rawError = data.error ?? messageObj.error ?? ev.error;
    const isError = data.isError === true || data.is_error === true || messageObj.isError === true || messageObj.is_error === true || messageSource?.isError === true || ev.isError === true || ev.is_error === true || data.status === "error" || messageObj.status === "error" || ev.status === "error" || data.ok === false || Boolean(rawError && rawError !== false);
    const rawOut = data.output ?? data.result ?? data.content ?? messageObj.output ?? messageObj.result ?? messageObj.content ?? ev.output ?? ev.result ?? ev.content ?? (rawError && rawError !== true ? rawError : void 0);
    const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS);
    const durationMs = parseNonNegativeDurationMs(
      data.durationMs,
      data.duration_ms,
      data.elapsedMs,
      messageObj.durationMs,
      messageObj.duration_ms,
      messageObj.elapsedMs,
      ev.durationMs,
      ev.duration_ms,
      ev.elapsedMs
    );
    results.push({ callId, toolName, output, isError, durationMs, tsMs });
    return results;
  }
  const content = messageObj.content ?? data.content ?? ev.content;
  if (Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const rec = block;
      if (rec.type !== "tool-result" && rec.type !== "tool_result") continue;
      const callIdCandidate = rec.toolCallId ?? rec.callId ?? rec.tool_use_id ?? rec.id;
      const callId = typeof callIdCandidate === "string" && callIdCandidate.trim() ? callIdCandidate.trim() : void 0;
      const nameCandidate = rec.toolName ?? rec.name;
      const toolName = typeof nameCandidate === "string" && nameCandidate.trim() ? nameCandidate.trim() : void 0;
      const rawError = rec.error;
      const isError = rec.isError === true || rec.is_error === true || rec.status === "error" || rec.ok === false || Boolean(rawError && rawError !== false);
      const rawOut = rec.output ?? rec.result ?? rec.content ?? rec.text ?? (rawError && rawError !== true ? rawError : void 0);
      const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS);
      const durationMs = parseNonNegativeDurationMs(
        rec.durationMs,
        rec.duration_ms,
        rec.elapsedMs
      );
      results.push({ callId, toolName, output, isError, durationMs, tsMs });
    }
  }
  return results;
}
function extractTextFromContent(content) {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    const parts = [];
    for (const block of content) {
      if (typeof block === "string") {
        parts.push(block);
      } else if (block && typeof block === "object") {
        const rec = block;
        if (rec.type === "text" && typeof rec.text === "string") {
          parts.push(rec.text);
        } else if (typeof rec.text === "string" && rec.type !== "thinking" && rec.type !== "reasoning" && rec.type !== "tool-result" && rec.type !== "tool_result" && rec.type !== "tool-call" && rec.type !== "tool_use") {
          parts.push(rec.text);
        }
      }
    }
    return parts.join("");
  }
  if (content && typeof content === "object") {
    const rec = content;
    if (typeof rec.text === "string") return rec.text;
    if ("content" in rec) return extractTextFromContent(rec.content);
  }
  return "";
}
function unwrapSessionEvent(record) {
  if (!record || typeof record !== "object") return null;
  const rec = record;
  if (rec.type === "event" && rec.event && typeof rec.event === "object") {
    return rec.event;
  }
  if (typeof rec.type === "string") {
    return rec;
  }
  return null;
}
function extractMessageFromEvent(ev) {
  const evType = ev.type;
  if (evType !== "assistant/message" && evType !== "user/message") return null;
  const role = evType === "assistant/message" ? "assistant" : "user";
  const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
  const messageObj = data.message && typeof data.message === "object" ? data.message : data;
  const content = messageObj.content ?? data.content ?? ev.content;
  if (role === "user") {
    const isMetaUser = ev.isMeta === true || data.isMeta === true || messageObj.isMeta === true || ev.synthetic === true || data.synthetic === true || messageObj.synthetic === true || ev.hidden === true || data.hidden === true || messageObj.hidden === true;
    if (isMetaUser) return null;
  }
  const rawText = extractTextFromContent(content);
  const text = role === "user" ? stripInternalReminderMarkup(rawText) : rawText;
  if (role === "user" && !text && !hasNonTextUserAttachment(content)) {
    return null;
  }
  const seq = typeof ev.seq === "number" ? ev.seq : void 0;
  const tsRaw = ev.time ?? ev.timestamp ?? ev.createdAt ?? data.time ?? data.timestamp ?? data.createdAt;
  const timestamp = typeof tsRaw === "string" ? tsRaw : typeof tsRaw === "number" ? new Date(tsRaw).toISOString() : void 0;
  const id = typeof messageObj.id === "string" && messageObj.id || typeof ev.id === "string" && ev.id || (seq !== void 0 ? `msg-${seq}` : randomUUID());
  const reasoning = role === "assistant" ? extractReasoningFromContent(
    content,
    messageObj.reasoning ?? messageObj.thinking ?? data.reasoning ?? data.thinking
  ) : void 0;
  const tools = [];
  const visuals = [];
  if (role === "assistant" && Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== "object") continue;
      const rec = block;
      if (rec.type === "tool-call" || rec.type === "tool_use") {
        const toolName = typeof rec.name === "string" && rec.name ? rec.name : typeof rec.toolName === "string" && rec.toolName ? rec.toolName : "";
        if (!toolName) continue;
        const callId = typeof rec.id === "string" && rec.id || typeof rec.toolCallId === "string" && rec.toolCallId || typeof rec.callId === "string" && rec.callId || void 0;
        const rawArgs = rec.arguments !== void 0 ? rec.arguments : rec.input;
        tools.push(buildToolTraceFromCall(toolName, callId, rawArgs));
        if (toolName === "render_visual") {
          if (typeof rawArgs === "string") {
            try {
              const parsed = JSON.parse(rawArgs);
              if (parsed && typeof parsed === "object") visuals.push(parsed);
            } catch {
            }
          } else if (rawArgs && typeof rawArgs === "object" && !Array.isArray(rawArgs)) {
            visuals.push(rawArgs);
          }
        }
      }
    }
  }
  return {
    id,
    role,
    text,
    ...reasoning ? { reasoning } : {},
    content,
    seq,
    timestamp,
    createdAt: timestamp,
    ...tools.length > 0 ? { tools } : {},
    ...visuals.length > 0 ? { visuals } : {}
  };
}
function extractMessagesFromRecords(records) {
  const messages = [];
  let lastAssistantText = "";
  if (!Array.isArray(records)) {
    return { messages, lastAssistantText };
  }
  const toolTraceById = /* @__PURE__ */ new Map();
  const allTraces = [];
  const ptcSubCallById = /* @__PURE__ */ new Map();
  let ptcSubCallCounter = 0;
  let pendingContextInjections = [];
  let injectionBatchIndex = 0;
  let turnStartTsMs;
  let hasExplicitTurnStart = false;
  let stepStartTsMs;
  let seenAssistantInTurn = false;
  const attachToolResult = (res) => {
    let target = res.callId ? toolTraceById.get(res.callId) : void 0;
    if (!target && res.toolName) {
      for (let i = allTraces.length - 1; i >= 0; i -= 1) {
        const candidate = allTraces[i];
        if (candidate.trace.name === res.toolName && (candidate.trace.status === void 0 || candidate.trace.status === "running")) {
          target = candidate;
          break;
        }
      }
    }
    if (!target) return;
    target.trace.status = res.isError ? "error" : "done";
    if (res.output) {
      target.trace.output = res.output;
    }
    if (res.durationMs !== void 0) {
      target.trace.durationMs = res.durationMs;
    } else if (target.callTsMs !== void 0 && res.tsMs !== void 0 && res.tsMs >= target.callTsMs) {
      target.trace.durationMs = Math.round(res.tsMs - target.callTsMs);
    }
  };
  const resolvePtcParentTrace = (data) => {
    const rootCallId = typeof data.rootCallId === "string" && data.rootCallId.trim() ? data.rootCallId.trim() : void 0;
    const parentCallId = typeof data.parentCallId === "string" && data.parentCallId.trim() ? data.parentCallId.trim() : void 0;
    const direct = (rootCallId ? toolTraceById.get(rootCallId) : void 0) ?? (parentCallId ? toolTraceById.get(parentCallId) : void 0);
    if (direct) return direct;
    if (!rootCallId && !parentCallId) {
      for (let i = allTraces.length - 1; i >= 0; i -= 1) {
        const candidate = allTraces[i];
        if (candidate.trace.name === "run_code" && (candidate.trace.status === void 0 || candidate.trace.status === "running")) {
          return candidate;
        }
      }
    }
    return void 0;
  };
  for (const record of records) {
    const ev = unwrapSessionEvent(record);
    if (!ev) continue;
    const evType = typeof ev.type === "string" ? ev.type : "";
    const data = ev.data && typeof ev.data === "object" ? ev.data : ev;
    const messageObj = data.message && typeof data.message === "object" ? data.message : data;
    const evTsMs = parseEventTimestampMs(ev, data);
    const toolResults = extractToolResultsFromEvent(ev);
    for (const tr of toolResults) {
      attachToolResult(tr);
    }
    if (evType === "tool/call") {
      const callIdRaw = data.callId ?? data.toolCallId ?? data.id ?? ev.callId ?? ev.toolCallId;
      const callId = typeof callIdRaw === "string" && callIdRaw.trim() ? callIdRaw.trim() : void 0;
      const nameRaw = data.name ?? data.toolName ?? ev.name ?? ev.toolName;
      const toolName = typeof nameRaw === "string" && nameRaw.trim() ? nameRaw.trim() : "";
      const rawArgs = data.arguments !== void 0 ? data.arguments : data.args !== void 0 ? data.args : data.input !== void 0 ? data.input : ev.arguments ?? ev.args ?? ev.input;
      let entry = callId ? toolTraceById.get(callId) : void 0;
      if (!entry && toolName) {
        for (let i = allTraces.length - 1; i >= 0; i -= 1) {
          const candidate = allTraces[i];
          if (candidate.trace.name === toolName && candidate.trace.status === void 0 && (!callId || !candidate.trace.id)) {
            entry = candidate;
            break;
          }
        }
      }
      if (entry) {
        if (callId && !entry.trace.id) {
          entry.trace.id = callId;
          toolTraceById.set(callId, entry);
        }
        if (evTsMs !== void 0) {
          entry.callTsMs = evTsMs;
        }
        if (entry.trace.status === void 0) {
          entry.trace.status = "running";
        }
        enrichToolTraceWithArgs(entry.trace, entry.trace.name || toolName, rawArgs);
      } else if (toolName) {
        const trace = buildToolTraceFromCall(toolName, callId, rawArgs);
        trace.status = "running";
        const newEntry = { trace, callTsMs: evTsMs };
        allTraces.push(newEntry);
        if (callId) {
          toolTraceById.set(callId, newEntry);
        }
        const lastMsg = messages[messages.length - 1];
        if (seenAssistantInTurn && lastMsg && lastMsg.role === "assistant") {
          if (!Array.isArray(lastMsg.tools)) lastMsg.tools = [];
          lastMsg.tools.push(trace);
        }
      }
      continue;
    }
    if (evType === "tool/ptc-dispatch-start" || evType === "tool/ptc-dispatch") {
      const parentEntry = resolvePtcParentTrace(data);
      if (!parentEntry) continue;
      if (!Array.isArray(parentEntry.trace.subCalls)) {
        parentEntry.trace.subCalls = [];
      }
      const rawSubId = data.subCallId ?? data.callId ?? data.id ?? ev.subCallId;
      const subCallId = typeof rawSubId === "string" && rawSubId.trim() ? rawSubId.trim() : void 0;
      const rawSubName = data.name ?? data.toolName ?? ev.name ?? ev.toolName;
      const subName = typeof rawSubName === "string" && rawSubName.trim() ? rawSubName.trim() : "tool";
      const subArgs = data.arguments !== void 0 ? data.arguments : data.args !== void 0 ? data.args : data.input !== void 0 ? data.input : ev.arguments ?? ev.args ?? ev.input;
      const subSummary = summarizeToolInput(subArgs);
      const subInput = stringifyToolInput(subArgs);
      let subEntry = subCallId ? ptcSubCallById.get(subCallId) : void 0;
      if (!subEntry && evType === "tool/ptc-dispatch" && !subCallId) {
        const runningMatch = [...parentEntry.trace.subCalls].reverse().find((s) => s.name === subName && s.status === "running");
        if (runningMatch) {
          subEntry = ptcSubCallById.get(runningMatch.id) ?? { subCall: runningMatch };
        }
      }
      if (!subEntry) {
        const resolvedId = subCallId ?? `${parentEntry.trace.id ?? "ptc"}:ptc:${++ptcSubCallCounter}`;
        const subCall = {
          id: resolvedId,
          name: subName,
          ...subSummary ? { summary: subSummary } : {},
          ...subInput ? { input: subInput } : {},
          status: "running"
        };
        parentEntry.trace.subCalls.push(subCall);
        subEntry = {
          subCall,
          startTsMs: evType === "tool/ptc-dispatch-start" ? evTsMs : void 0
        };
        ptcSubCallById.set(resolvedId, subEntry);
      } else {
        if (subSummary && !subEntry.subCall.summary) {
          subEntry.subCall.summary = subSummary;
        }
        if (subInput && (!subEntry.subCall.input || subInput.length > subEntry.subCall.input.length)) {
          subEntry.subCall.input = subInput;
        }
        if (evType === "tool/ptc-dispatch-start" && evTsMs !== void 0 && subEntry.startTsMs === void 0) {
          subEntry.startTsMs = evTsMs;
        }
      }
      if (evType === "tool/ptc-dispatch") {
        const rawError = data.error ?? ev.error;
        const isError = data.isError === true || data.is_error === true || ev.isError === true || ev.is_error === true || data.status === "error" || data.ok === false || Boolean(rawError && rawError !== false);
        const rawOut = data.output ?? data.result ?? data.content ?? ev.output ?? ev.result ?? ev.content ?? (rawError && rawError !== true ? rawError : void 0);
        const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS);
        subEntry.subCall.status = isError ? "error" : "done";
        if (output) {
          subEntry.subCall.output = output;
        }
        const explicitSubDur = parseNonNegativeDurationMs(
          data.durationMs,
          data.duration_ms,
          data.elapsedMs,
          ev.durationMs,
          ev.duration_ms,
          ev.elapsedMs
        );
        if (explicitSubDur !== void 0) {
          subEntry.subCall.durationMs = explicitSubDur;
        } else if (subEntry.startTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= subEntry.startTsMs) {
          subEntry.subCall.durationMs = Math.round(evTsMs - subEntry.startTsMs);
        }
      }
      continue;
    }
    const seqTag = typeof ev.seq === "number" ? String(ev.seq) : String(++injectionBatchIndex);
    const extractedInjections = extractContextInjectionsFromEvent(ev, `ctx-${seqTag}`);
    if (extractedInjections.length > 0) {
      pendingContextInjections.push(...extractedInjections);
    }
    if (evType === "step/start" || evType === "step/started" || evType === "step.start" || evType === "step.started") {
      if (evTsMs !== void 0) {
        stepStartTsMs = evTsMs;
      }
      continue;
    }
    if (evType === "step/end" || evType === "step/ended" || evType === "step/completed" || evType === "step.end") {
      stepStartTsMs = void 0;
      continue;
    }
    if (evType === "turn/start" || evType === "turn/started" || evType === "turn.start" || evType === "turn.started") {
      if (evTsMs !== void 0) {
        turnStartTsMs = evTsMs;
        hasExplicitTurnStart = true;
        seenAssistantInTurn = false;
        stepStartTsMs = void 0;
      }
      continue;
    }
    if (evType === "turn/end" || evType === "turn/ended" || evType === "turn/completed" || evType === "turn.end" || evType === "turn.completed" || evType === "turn/finished") {
      const lastMsg = messages[messages.length - 1];
      if (seenAssistantInTurn && lastMsg && lastMsg.role === "assistant") {
        const turnDur = parseNonNegativeDurationMs(
          data.turnDurationMs,
          data.durationMs,
          data.duration_ms,
          data.elapsedMs,
          ev.turnDurationMs,
          ev.durationMs,
          ev.duration_ms,
          ev.elapsedMs
        ) ?? (turnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= turnStartTsMs ? Math.round(evTsMs - turnStartTsMs) : void 0);
        if (turnDur !== void 0) {
          lastMsg.turnDurationMs = turnDur;
          lastMsg.durationMs = turnDur;
        }
      }
      hasExplicitTurnStart = false;
      stepStartTsMs = void 0;
      continue;
    }
    const msg = extractMessageFromEvent(ev);
    if (!msg) {
      if (evType === "user/message" && toolResults.length === 0 && evTsMs !== void 0 && turnStartTsMs === void 0) {
        turnStartTsMs = evTsMs;
      }
      continue;
    }
    if (msg.role === "user") {
      stepStartTsMs = void 0;
      if (seenAssistantInTurn) {
        turnStartTsMs = evTsMs;
        hasExplicitTurnStart = false;
        seenAssistantInTurn = false;
      } else if (!hasExplicitTurnStart && evTsMs !== void 0) {
        turnStartTsMs = evTsMs;
      }
      messages.push(msg);
      continue;
    }
    seenAssistantInTurn = true;
    if (pendingContextInjections.length > 0) {
      msg.contextInjections = pendingContextInjections;
      pendingContextInjections = [];
    }
    if (msg.reasoning) {
      const explicitReasoningDur = parseNonNegativeDurationMs(
        data.reasoningDurationMs,
        messageObj.reasoningDurationMs,
        ev.reasoningDurationMs
      );
      if (explicitReasoningDur !== void 0) {
        msg.reasoningDurationMs = explicitReasoningDur;
      } else if (stepStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= stepStartTsMs) {
        msg.reasoningDurationMs = Math.round(evTsMs - stepStartTsMs);
      }
    }
    stepStartTsMs = void 0;
    const explicitDurationMs = parseNonNegativeDurationMs(
      data.durationMs,
      data.duration_ms,
      data.elapsedMs,
      messageObj.durationMs,
      messageObj.duration_ms,
      messageObj.elapsedMs,
      ev.durationMs,
      ev.duration_ms,
      ev.elapsedMs
    );
    if (explicitDurationMs !== void 0) {
      msg.durationMs = explicitDurationMs;
    } else if (turnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= turnStartTsMs) {
      msg.durationMs = Math.round(evTsMs - turnStartTsMs);
    }
    messages.push(msg);
    if (msg.text) {
      lastAssistantText = msg.text;
    }
    if (Array.isArray(msg.tools) && msg.tools.length > 0) {
      for (const trace of msg.tools) {
        const entry = { trace, callTsMs: evTsMs };
        allTraces.push(entry);
        if (trace.id) {
          toolTraceById.set(trace.id, entry);
        }
      }
    }
  }
  return { messages, lastAssistantText };
}
async function readSessionMessages(controller, sessionId, signal, maxMessages = 60) {
  const address = { kind: "session", sessionId };
  let best = {
    messages: [],
    lastAssistantText: ""
  };
  try {
    if (typeof controller.page === "function") {
      const page = await controller.page({ address, maxMessages }, signal);
      const extracted = extractMessagesFromRecords(page?.records);
      if (extracted.messages.length > 0 || extracted.lastAssistantText) {
        return extracted;
      }
      best = extracted;
    }
  } catch {
  }
  try {
    if (typeof controller.events === "function") {
      const page = await controller.events({ address, maxMessages }, signal);
      const extracted = extractMessagesFromRecords(page?.records);
      if (extracted.messages.length > 0 || extracted.lastAssistantText) {
        return extracted;
      }
      best = extracted;
    }
  } catch {
  }
  return best;
}
function parseModalitiesForVision(val) {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const inputSide = val.includes("->") ? val.split("->")[0] : val;
    if (/\b(?:image|images|vision|multimodal)\b/i.test(inputSide)) return true;
    if (/\btext\b/i.test(inputSide)) return false;
    return void 0;
  }
  if (Array.isArray(val)) {
    const strItems = val.filter((v) => typeof v === "string" && v.trim().length > 0);
    if (strItems.length === 0) return void 0;
    return strItems.some((item) => /image|vision|photo|picture|multimodal/i.test(item));
  }
  if (val && typeof val === "object") {
    const rec = val;
    if ("input" in rec) {
      const fromInput = parseModalitiesForVision(rec.input);
      if (fromInput !== void 0) return fromInput;
    }
    for (const key of ["image", "images", "vision", "imageInput", "image_input", "multimodal"]) {
      if (typeof rec[key] === "boolean") return rec[key];
    }
  }
  return void 0;
}
function extractSupportsVisionFromRecord(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const rec = raw;
  for (const key of [
    "supportsVision",
    "supports_vision",
    "vision",
    "supportsImages",
    "supports_images",
    "supportsImage",
    "supportsImageInput",
    "imageInput",
    "image_input",
    "multimodal"
  ]) {
    if (typeof rec[key] === "boolean") return rec[key];
  }
  for (const key of ["inputModalities", "input_modalities", "modalities"]) {
    if (key in rec && rec[key] !== void 0) {
      const parsed = parseModalitiesForVision(rec[key]);
      if (parsed !== void 0) return parsed;
    }
  }
  for (const nestedKey of ["capabilities", "features", "architecture", "spec", "meta"]) {
    const nested = rec[nestedKey];
    if (nested && typeof nested === "object" && !Array.isArray(nested)) {
      const nRec = nested;
      for (const key of [
        "supportsVision",
        "vision",
        "image",
        "images",
        "imageInput",
        "image_input",
        "multimodal"
      ]) {
        if (typeof nRec[key] === "boolean") return nRec[key];
      }
      for (const key of ["inputModalities", "input_modalities", "modalities", "modality"]) {
        if (key in nRec && nRec[key] !== void 0) {
          const parsed = parseModalitiesForVision(nRec[key]);
          if (parsed !== void 0) return parsed;
        }
      }
    }
  }
  return void 0;
}
async function enrichCatalogWithVisionInfo(ctx, catalog) {
  if (catalog.groups.length === 0) return catalog;
  const llm = getHostService(ctx, "llm");
  if (!llm || typeof llm.resolveModelInfo !== "function" && typeof llm.listModels !== "function") {
    return catalog;
  }
  const needsEnrichment = catalog.groups.some(
    (g) => g.models.some((m) => m.supportsVision === void 0)
  );
  if (!needsEnrichment) return catalog;
  const enrichedGroups = await Promise.all(
    catalog.groups.map(async (group) => {
      const groupNeeds = group.models.some(
        (m) => m.supportsVision === void 0
      );
      if (!groupNeeds) return group;
      let listedMap = null;
      if (typeof llm.listModels === "function") {
        try {
          const rawListed = await llm.listModels(group.id);
          if (Array.isArray(rawListed)) {
            listedMap = /* @__PURE__ */ new Map();
            for (const item of rawListed) {
              if (item && typeof item === "object" && typeof item.id === "string") {
                listedMap.set(String(item.id), item);
              }
            }
          }
        } catch {
        }
      }
      const models = await Promise.all(
        group.models.map(async (model) => {
          if (model.supportsVision !== void 0) {
            return model;
          }
          let supportsVision = listedMap ? extractSupportsVisionFromRecord(listedMap.get(model.id)) : void 0;
          if (typeof llm.resolveModelInfo === "function") {
            try {
              const info = await llm.resolveModelInfo(group.id, model.id);
              const fromInfo = extractSupportsVisionFromRecord(info);
              if (fromInfo !== void 0) supportsVision = fromInfo;
            } catch {
            }
          }
          if (supportsVision === void 0) return model;
          return { ...model, supportsVision };
        })
      );
      return { ...group, models };
    })
  );
  return {
    ...catalog,
    groups: enrichedGroups
  };
}
function normalizeModelCatalog(raw) {
  const empty = {
    default: null,
    routableProviders: [],
    groups: [],
    failures: []
  };
  if (!raw || typeof raw !== "object") return empty;
  const rec = raw;
  const defRaw = rec.default && typeof rec.default === "object" ? rec.default : null;
  const defaultSel = defRaw && typeof defRaw.provider === "string" && typeof defRaw.model === "string" ? {
    provider: defRaw.provider,
    model: defRaw.model,
    ...typeof defRaw.reasoningEffort === "string" ? { reasoningEffort: defRaw.reasoningEffort } : {}
  } : null;
  const groups = Array.isArray(rec.groups) ? rec.groups.filter((g) => Boolean(g && typeof g === "object")).map((g) => ({
    id: String(g.id ?? ""),
    name: String(g.name ?? g.id ?? ""),
    models: Array.isArray(g.models) ? g.models.filter((m) => Boolean(m && typeof m === "object")).map((m) => {
      const rRaw = m.reasoning && typeof m.reasoning === "object" ? m.reasoning : null;
      const efforts = rRaw && Array.isArray(rRaw.efforts) ? rRaw.efforts.filter((e) => Boolean(e && typeof e === "object")).map((e) => ({
        id: String(e.id ?? ""),
        name: String(e.name ?? e.id ?? ""),
        ...typeof e.description === "string" ? { description: e.description } : {}
      })).filter((e) => e.id.length > 0) : [];
      const supportsVision = extractSupportsVisionFromRecord(m);
      return {
        id: String(m.id ?? ""),
        name: String(m.name ?? m.id ?? ""),
        ...typeof m.description === "string" ? { description: m.description } : {},
        ...supportsVision !== void 0 ? { supportsVision } : {},
        ...efforts.length > 0 ? {
          reasoning: {
            efforts,
            ...typeof rRaw?.defaultEffort === "string" ? { defaultEffort: rRaw.defaultEffort } : {}
          }
        } : {}
      };
    }).filter((m) => m.id.length > 0) : []
  })).filter((g) => g.id.length > 0 && g.models.length > 0) : [];
  const failures = Array.isArray(rec.failures) ? rec.failures.filter((f) => Boolean(f && typeof f === "object")).map((f) => ({
    id: String(f.id ?? ""),
    name: String(f.name ?? f.id ?? ""),
    message: String(f.message ?? "Load failed")
  })).filter((f) => f.id.length > 0) : [];
  const routableProviders = Array.isArray(rec.routableProviders) ? rec.routableProviders.filter((p) => typeof p === "string") : groups.map((g) => g.id);
  return { default: defaultSel, routableProviders, groups, failures };
}
async function resolveHostModelCatalog(ctx) {
  const empty = {
    default: null,
    routableProviders: [],
    groups: [],
    failures: []
  };
  const controller = getHostService(ctx, "sessionController");
  if (typeof controller?.modelCatalog === "function") {
    try {
      const normalized = normalizeModelCatalog(await controller.modelCatalog());
      if (normalized.groups.length > 0 || normalized.failures.length > 0) {
        return await enrichCatalogWithVisionInfo(ctx, normalized);
      }
    } catch {
    }
  }
  const llm = getHostService(ctx, "llm");
  if (!llm || typeof llm.listProviders !== "function" || typeof llm.listModels !== "function") {
    return empty;
  }
  let defaultSel = null;
  const defaultModelSvc = getHostService(ctx, "agentDefaultModel");
  if (typeof defaultModelSvc?.currentSelection === "function") {
    try {
      const rawDef = defaultModelSvc.currentSelection();
      if (rawDef && typeof rawDef.provider === "string" && typeof rawDef.model === "string") {
        defaultSel = {
          provider: rawDef.provider,
          model: rawDef.model,
          ...typeof rawDef.reasoningEffort === "string" ? { reasoningEffort: rawDef.reasoningEffort } : {}
        };
      }
    } catch {
    }
  }
  let providers = [];
  try {
    const rawProviders = llm.listProviders();
    if (Array.isArray(rawProviders)) providers = rawProviders;
  } catch {
    return { ...empty, default: defaultSel };
  }
  const groups = [];
  const failures = [];
  await Promise.all(
    providers.map(async (provider) => {
      if (!provider || typeof provider.id !== "string" || !provider.id) return;
      const providerName = typeof provider.name === "string" && provider.name ? provider.name : provider.id;
      try {
        const rawModels = await llm.listModels(provider.id);
        const modelList = Array.isArray(rawModels) ? rawModels : [];
        const entries = await Promise.all(
          modelList.filter(
            (m) => Boolean(m && typeof m.id === "string" && m.id)
          ).map(async (model) => {
            let reasoning;
            let supportsVision = extractSupportsVisionFromRecord(model);
            if (typeof llm.resolveModelInfo === "function") {
              try {
                const info = await llm.resolveModelInfo(provider.id, model.id);
                const infoVision = extractSupportsVisionFromRecord(info);
                if (infoVision !== void 0) supportsVision = infoVision;
                const rawEfforts = info?.reasoning?.efforts;
                if (Array.isArray(rawEfforts) && rawEfforts.length > 0) {
                  const efforts = rawEfforts.filter((e) => Boolean(e && typeof e.id === "string" && e.id)).map((e) => ({
                    id: e.id,
                    name: typeof e.name === "string" && e.name ? e.name : e.id,
                    ...typeof e.description === "string" ? { description: e.description } : {}
                  }));
                  if (efforts.length > 0) {
                    reasoning = {
                      efforts,
                      ...typeof info?.reasoning?.defaultEffort === "string" ? { defaultEffort: info.reasoning.defaultEffort } : {}
                    };
                  }
                }
              } catch {
              }
            }
            return {
              id: model.id,
              name: typeof model.name === "string" && model.name ? model.name : model.id,
              ...typeof model.description === "string" ? { description: model.description } : {},
              ...supportsVision !== void 0 ? { supportsVision } : {},
              ...reasoning ? { reasoning } : {}
            };
          })
        );
        if (entries.length > 0) {
          groups.push({ id: provider.id, name: providerName, models: entries });
        }
      } catch (err) {
        failures.push({
          id: provider.id,
          name: providerName,
          message: err instanceof Error ? err.message : String(err)
        });
      }
    })
  );
  return {
    default: defaultSel,
    routableProviders: groups.map((g) => g.id),
    groups,
    failures
  };
}
function parseModelSelection(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const rec = raw;
  const provider = typeof rec.provider === "string" ? rec.provider.trim() : "";
  const model = typeof rec.model === "string" ? rec.model.trim() : "";
  if (!provider || !model) return void 0;
  const reasoningEffort = typeof rec.reasoningEffort === "string" && rec.reasoningEffort.trim() ? rec.reasoningEffort.trim() : void 0;
  return { provider, model, ...reasoningEffort ? { reasoningEffort } : {} };
}
function resolveDefaultAppModels(catalog) {
  let matched = null;
  for (const g of catalog.groups) {
    const isDeepSeekProvider = /deepseek/i.test(g.id) || /deepseek/i.test(g.name);
    if (!isDeepSeekProvider) continue;
    for (const m of g.models) {
      if (/flash/i.test(m.id) || /flash/i.test(m.name)) {
        matched = {
          provider: g.id,
          model: m.id,
          efforts: m.reasoning?.efforts,
          defaultEffort: m.reasoning?.defaultEffort,
          isFlash: true
        };
        break;
      }
    }
    if (matched) break;
  }
  if (!matched) {
    for (const g of catalog.groups) {
      for (const m of g.models) {
        const label = `${g.id} ${g.name} ${m.id} ${m.name}`;
        if (/deepseek/i.test(label) && /flash/i.test(label)) {
          matched = {
            provider: g.id,
            model: m.id,
            efforts: m.reasoning?.efforts,
            defaultEffort: m.reasoning?.defaultEffort,
            isFlash: true
          };
          break;
        }
      }
      if (matched) break;
    }
  }
  if (!matched && catalog.default) {
    const g = catalog.groups.find((x) => x.id === catalog.default?.provider);
    const m = g?.models.find((x) => x.id === catalog.default?.model);
    matched = {
      provider: catalog.default.provider,
      model: catalog.default.model,
      efforts: m?.reasoning?.efforts,
      defaultEffort: m?.reasoning?.defaultEffort ?? catalog.default.reasoningEffort,
      isFlash: /flash/i.test(catalog.default.model)
    };
  }
  if (!matched && catalog.groups.length > 0 && catalog.groups[0].models.length > 0) {
    const g = catalog.groups[0];
    const m = g.models[0];
    matched = {
      provider: g.id,
      model: m.id,
      efforts: m.reasoning?.efforts,
      defaultEffort: m.reasoning?.defaultEffort,
      isFlash: /flash/i.test(m.id) || /flash/i.test(m.name)
    };
  }
  if (!matched) {
    return { primary: null, auxiliary: null };
  }
  const pickEffort = (preferred) => {
    const efforts = matched.efforts;
    if (Array.isArray(efforts) && efforts.length > 0) {
      const exact = efforts.find((e) => e.id.toLowerCase() === preferred);
      if (exact) return exact.id;
      return preferred === "high" ? efforts[efforts.length - 1].id : efforts[0].id;
    }
    if (matched.isFlash) return preferred;
    return matched.defaultEffort;
  };
  const primaryEffort = pickEffort("high");
  const auxiliaryEffort = pickEffort("low");
  return {
    primary: {
      provider: matched.provider,
      model: matched.model,
      ...primaryEffort ? { reasoningEffort: primaryEffort } : {}
    },
    auxiliary: {
      provider: matched.provider,
      model: matched.model,
      ...auxiliaryEffort ? { reasoningEffort: auxiliaryEffort } : {}
    }
  };
}
async function resolveAppModelsState(ctx, registry) {
  const catalog = await resolveHostModelCatalog(ctx);
  const configured = registry.getAppModelsConfig();
  const defaults = resolveDefaultAppModels(catalog);
  return {
    catalog,
    state: {
      configured,
      effective: {
        primary: configured.primary ?? defaults.primary,
        auxiliary: configured.auxiliary ?? defaults.auxiliary
      }
    }
  };
}
var STRICT_JSON_PROMPT_SUFFIX = "Return ONLY valid JSON with no surrounding markdown code fences or extra commentary. \u4EC5\u8F93\u51FA\u5408\u6CD5 JSON\uFF0C\u7981\u6B62 Markdown \u4EE3\u7801\u5757\u6216\u4EFB\u4F55\u89E3\u91CA\u6587\u5B57\u3002";
var AsyncConcurrencyQueue = class {
  limit;
  active = 0;
  waiters = [];
  constructor(maxConcurrency = DEFAULT_LLM_MAX_CONCURRENCY) {
    this.limit = normalizeLlmMaxConcurrency(maxConcurrency);
  }
  getStats() {
    return {
      active: this.active,
      queued: this.waiters.length,
      maxConcurrency: this.limit
    };
  }
  setLimit(nextLimit) {
    this.limit = normalizeLlmMaxConcurrency(nextLimit);
    this.drain();
    return this.getStats();
  }
  createRelease() {
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.active = Math.max(0, this.active - 1);
      this.drain();
    };
  }
  drain() {
    while (this.active < this.limit && this.waiters.length > 0) {
      const next = this.waiters.shift();
      if (next.settled) continue;
      if (next.signal && next.onAbort) {
        next.signal.removeEventListener("abort", next.onAbort);
      }
      if (next.signal?.aborted) {
        next.settled = true;
        next.reject(new Error("Aborted while waiting in LLM concurrency queue"));
        continue;
      }
      next.settled = true;
      this.active += 1;
      next.resolve(this.createRelease());
    }
  }
  acquire(signal) {
    if (signal?.aborted) {
      return Promise.reject(new Error("Aborted before acquiring LLM concurrency slot"));
    }
    if (this.active < this.limit && this.waiters.length === 0) {
      this.active += 1;
      return Promise.resolve(this.createRelease());
    }
    return new Promise((resolve10, reject) => {
      const waiter = {
        resolve: resolve10,
        reject,
        signal,
        settled: false
      };
      if (signal) {
        const onAbort = () => {
          if (waiter.settled) return;
          waiter.settled = true;
          const idx = this.waiters.indexOf(waiter);
          if (idx >= 0) this.waiters.splice(idx, 1);
          reject(new Error("Aborted while waiting in LLM concurrency queue"));
        };
        waiter.onAbort = onAbort;
        signal.addEventListener("abort", onAbort, { once: true });
      }
      this.waiters.push(waiter);
    });
  }
};
function extractOutermostBalancedJson(text) {
  let start = -1;
  let openChar = "";
  let closeChar = "";
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "{" || ch === "[") {
      start = i;
      openChar = ch;
      closeChar = ch === "{" ? "}" : "]";
      break;
    }
  }
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === openChar) {
      depth += 1;
    } else if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) {
        return text.slice(start, i + 1);
      }
    }
  }
  return null;
}
function parseStrictJsonOutput(rawText) {
  const trimmed = String(rawText ?? "").trim();
  if (!trimmed) {
    return { ok: false, error: "Empty response text" };
  }
  let firstError = "Invalid JSON";
  try {
    const value = JSON.parse(trimmed);
    return { ok: true, value, normalizedText: trimmed };
  } catch (err) {
    firstError = err instanceof Error ? err.message : String(err);
  }
  const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
  let match;
  while ((match = fenceRegex.exec(trimmed)) !== null) {
    const candidate = match[1].trim();
    if (!candidate) continue;
    try {
      const value = JSON.parse(candidate);
      return { ok: true, value, normalizedText: candidate };
    } catch {
    }
  }
  const balanced = extractOutermostBalancedJson(trimmed);
  if (balanced) {
    try {
      const value = JSON.parse(balanced);
      return { ok: true, value, normalizedText: balanced };
    } catch {
    }
  }
  return { ok: false, error: firstError };
}
function resolveStructuredJsonSpec(body) {
  const maxRetriesRaw = typeof body.jsonMaxRetries === "number" && Number.isFinite(body.jsonMaxRetries) ? Math.floor(body.jsonMaxRetries) : 3;
  const maxRetries = Math.max(0, Math.min(5, maxRetriesRaw));
  if (body.jsonSchema && typeof body.jsonSchema === "object" && !Array.isArray(body.jsonSchema)) {
    const schemaObj = body.jsonSchema;
    return {
      requested: true,
      responseFormat: { type: "json_schema", json_schema: schemaObj },
      jsonSchema: schemaObj,
      maxRetries
    };
  }
  if (body.responseFormat === "json_object") {
    return {
      requested: true,
      responseFormat: { type: "json_object" },
      maxRetries
    };
  }
  if (body.responseFormat && typeof body.responseFormat === "object" && !Array.isArray(body.responseFormat)) {
    const rf = body.responseFormat;
    if (rf.type === "json_schema" && rf.json_schema && typeof rf.json_schema === "object" && !Array.isArray(rf.json_schema)) {
      const schemaObj = rf.json_schema;
      return {
        requested: true,
        responseFormat: { type: "json_schema", json_schema: schemaObj },
        jsonSchema: schemaObj,
        maxRetries
      };
    }
    if (rf.type === "json_object") {
      return {
        requested: true,
        responseFormat: { type: "json_object" },
        maxRetries
      };
    }
  }
  if (body.json === true) {
    return {
      requested: true,
      responseFormat: { type: "json_object" },
      maxRetries
    };
  }
  return { requested: false, maxRetries: 0 };
}
function isImageUnsupportedError(errMsg, errCode, errStatus) {
  const code = String(errCode || "").toUpperCase();
  if (code === "ABORTED" || code === "INVALID_CREDENTIAL" || code === "QUOTA_EXCEEDED" || code === "ACCOUNT_QUOTA_EXCEEDED" || code === "RATE_LIMITED" || code === "TRANSPORT" || code === "TRANSPORT_ERROR" || code === "NETWORK_ERROR" || code === "TIMEOUT" || code === "ETIMEDOUT" || code === "ECONNRESET" || code === "ECONNREFUSED" || code === "ENOTFOUND" || code === "SERVICE_UNAVAILABLE" || code === "BAD_GATEWAY" || code === "GATEWAY_TIMEOUT" || code === "OVERLOADED") {
    return false;
  }
  if (errStatus === 401 || errStatus === 403 || errStatus === 408 || errStatus === 429 || errStatus === 502 || errStatus === 503 || errStatus === 504) {
    return false;
  }
  if (/\b(?:transport\s+failed|network\s+error|timed?\s*out|socket\s+hang\s+up|econnreset|econnrefused|fetch\s+failed)\b/i.test(
    errMsg
  )) {
    return false;
  }
  if (/IMAGE_UNSUPPORTED|UNSUPPORTED_IMAGE|VISION_NOT_SUPPORTED|MULTIMODAL_NOT_SUPPORTED/i.test(code)) {
    return true;
  }
  const haystack = `${code} ${errMsg}`;
  return /(?:does\s+not|doesn't|not|cannot|can't|unable\s+to|no)\s+(?:support|accept|handle|process|allow|include)[\s\S]{0,40}\b(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(
    haystack
  ) || /\b(?:image|images|image_url|input_image|vision|multimodal)\b[\s\S]{0,40}(?:not\s+supported|unsupported|not\s+allowed|not\s+accepted|not\s+enabled|only\s+supported\s+by|disabled|disallowed)/i.test(
    haystack
  ) || /\b(?:input_modalities|inputModalities)\b[\s\S]{0,60}\b(?:image|vision|unsupported|not\s+supported|not\s+allowed|does\s+not\s+include|only|invalid|mismatch)\b/i.test(
    haystack
  ) || /\b(?:unsupported|invalid|not\s+supported|missing)\b[\s\S]{0,40}\b(?:input_modalities|inputModalities)\b/i.test(
    haystack
  ) || /\bunsupported\s+(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(haystack) || /\b(?:unsupported|invalid|unknown)\s+(?:content\s+type|part\s+type|modality|modalities|variant)[\s\S]{0,40}\b(?:image|image_url|input_image|vision)\b/i.test(
    haystack
  ) || /\b(?:text[\s-]only|only\s+supports?\s+text|expected\s+[`'"]?text[`'"]?)\b/i.test(haystack);
}
function shouldSilentFallbackFromNativeJson(errMsg, errCode, errStatus) {
  if (isImageUnsupportedError(errMsg, errCode, errStatus)) {
    return false;
  }
  const code = String(errCode || "").toUpperCase();
  if (code === "ABORTED" || code === "INVALID_CREDENTIAL" || code === "QUOTA_EXCEEDED" || code === "ACCOUNT_QUOTA_EXCEEDED") {
    return false;
  }
  if (errStatus === 401 || errStatus === 403 || errStatus === 429) {
    return false;
  }
  if (errStatus === 400 || errStatus === 422) {
    return true;
  }
  return /response.?format|json_schema|json_object|structured|unsupported|unknown.*param|invalid.*param|not.*support|unrecognized|extra_forbidden|bad.?request|schema/i.test(
    `${code} ${errMsg}`
  );
}
function normalizeImageMediaType(raw) {
  if (typeof raw !== "string") return null;
  const lower = raw.trim().toLowerCase();
  const normalized = lower === "image/jpg" ? "image/jpeg" : lower;
  if (ALLOWED_IMAGE_MEDIA_TYPES.has(normalized)) {
    return normalized;
  }
  return null;
}
function parseImageDataUrl(url) {
  const match = /^data:([^;,]+);base64,([\s\S]+)$/i.exec(url.trim());
  if (!match) {
    throw new Error(
      "Unsupported image URL: expected a base64 data URL (data:image/png|jpeg|webp;base64,...)."
    );
  }
  const mediaType = normalizeImageMediaType(match[1]);
  if (!mediaType) {
    throw new Error(
      `Unsupported image mediaType "${match[1]}". Allowed: image/png, image/jpeg, image/webp.`
    );
  }
  return { mediaType, data: match[2] };
}
function validateAndNormalizeImagePart(mediaTypeRaw, dataRaw, nameRaw) {
  const trimmed = dataRaw.trim();
  let mediaType;
  let rawBase64;
  if (/^data:/i.test(trimmed)) {
    const parsed = parseImageDataUrl(trimmed);
    if (mediaTypeRaw !== void 0 && mediaTypeRaw !== null && String(mediaTypeRaw).trim() !== "") {
      const explicitMime = normalizeImageMediaType(mediaTypeRaw);
      if (!explicitMime) {
        throw new Error(
          `Unsupported image mediaType "${String(mediaTypeRaw)}". Allowed: image/png, image/jpeg, image/webp.`
        );
      }
    }
    mediaType = parsed.mediaType;
    rawBase64 = parsed.data;
  } else {
    const resolvedMime = normalizeImageMediaType(mediaTypeRaw);
    if (!resolvedMime) {
      throw new Error(
        `Unsupported or missing image mediaType "${String(mediaTypeRaw ?? "")}". Allowed: image/png, image/jpeg, image/webp.`
      );
    }
    mediaType = resolvedMime;
    rawBase64 = trimmed;
  }
  const cleanBase64 = rawBase64.replace(/\s+/g, "");
  if (!cleanBase64 || cleanBase64.length % 4 === 1 || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64)) {
    throw new Error("Image data must be a valid non-empty base64 string.");
  }
  const padding = cleanBase64.endsWith("==") ? 2 : cleanBase64.endsWith("=") ? 1 : 0;
  const decodedBytes = Math.floor(cleanBase64.length * 3 / 4) - padding;
  if (decodedBytes <= 0) {
    throw new Error("Image data must be non-empty.");
  }
  if (decodedBytes > MAX_DIRECT_LLM_IMAGE_BYTES) {
    throw new Error(
      `Image exceeds maximum allowed size of ${MAX_DIRECT_LLM_IMAGE_BYTES} bytes (6 MiB).`
    );
  }
  const name2 = typeof nameRaw === "string" && nameRaw.trim() ? nameRaw.trim().slice(0, 120) : void 0;
  return {
    type: "image",
    mediaType,
    data: cleanBase64,
    ...name2 ? { name: name2 } : {}
  };
}
function normalizeImageInputItem(raw) {
  if (typeof raw === "string") {
    return validateAndNormalizeImagePart(void 0, raw);
  }
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const rec = raw;
    if (rec.type === "image_url" || "image_url" in rec) {
      const urlVal = typeof rec.image_url === "string" ? rec.image_url : rec.image_url && typeof rec.image_url === "object" && !Array.isArray(rec.image_url) ? rec.image_url.url : void 0;
      if (typeof urlVal !== "string" || !urlVal.trim()) {
        throw new Error("image_url part requires a non-empty url string.");
      }
      return validateAndNormalizeImagePart(void 0, urlVal, rec.name);
    }
    if (typeof rec.data !== "string" || !rec.data.trim()) {
      throw new Error("Image input requires a non-empty base64 data string.");
    }
    return validateAndNormalizeImagePart(rec.mediaType ?? rec.mimeType, rec.data, rec.name);
  }
  throw new Error(
    "Invalid image input: expected a base64 data URL string or { mediaType, data } object."
  );
}
function normalizeMessageContentParts(content, allowImages, imageCounter) {
  if (typeof content === "string") {
    return content ? [{ type: "text", text: content }] : [];
  }
  if (Array.isArray(content)) {
    const parts = [];
    for (const block of content) {
      if (typeof block === "string") {
        if (block) parts.push({ type: "text", text: block });
        continue;
      }
      if (!block || typeof block !== "object" || Array.isArray(block)) continue;
      const rec = block;
      if (rec.type === "image" || rec.type === "image_url") {
        if (!allowImages) continue;
        imageCounter.count += 1;
        if (imageCounter.count > MAX_DIRECT_LLM_IMAGES) {
          throw new Error(
            `Too many images in LLM request (maximum ${MAX_DIRECT_LLM_IMAGES}).`
          );
        }
        parts.push(normalizeImageInputItem(rec));
      } else if (rec.type === "text" && typeof rec.text === "string") {
        if (rec.text) parts.push({ type: "text", text: rec.text });
      } else if (typeof rec.text === "string" && rec.type !== "thinking" && rec.type !== "reasoning") {
        if (rec.text) parts.push({ type: "text", text: rec.text });
      }
    }
    return parts;
  }
  const fallbackText = extractTextFromContent(content);
  return fallbackText ? [{ type: "text", text: fallbackText }] : [];
}
function isImageContentPart(part) {
  if (!part || typeof part !== "object") return false;
  const rec = part;
  if (rec.type === "image" || rec.type === "image_url") return true;
  if (rec.attachment && typeof rec.attachment === "object" && typeof rec.attachment.mediaType === "string" && String(rec.attachment.mediaType).toLowerCase().startsWith("image/")) {
    return true;
  }
  return false;
}
function isInlineImageContentPart(part) {
  if (!part || typeof part !== "object") return false;
  const rec = part;
  return rec.type === "image" && typeof rec.data === "string" && typeof rec.mediaType === "string" && !rec.attachment;
}
function imageExtensionForMediaType(mediaType) {
  if (mediaType === "image/png") return "png";
  if (mediaType === "image/webp") return "webp";
  return "jpg";
}
function messagesHaveImages(messages) {
  for (const msg of messages) {
    if (!Array.isArray(msg.content)) continue;
    for (const part of msg.content) {
      if (isImageContentPart(part)) {
        return true;
      }
    }
  }
  return false;
}
function stripImagesFromMessages(messages) {
  const out = [];
  for (const msg of messages) {
    if (!Array.isArray(msg.content)) {
      out.push(msg);
      continue;
    }
    const textParts = msg.content.filter((part) => !isImageContentPart(part));
    if (textParts.length > 0) {
      out.push({ ...msg, content: textParts });
    } else if (msg.role === "user") {
      out.push({
        ...msg,
        content: [{ type: "text", text: "[image omitted: model does not support image input]" }]
      });
    }
  }
  return out;
}
function stripImagesFromLlmOptions(opts) {
  return {
    ...opts,
    messages: stripImagesFromMessages(opts.messages)
  };
}
async function materializeLlmImageParts(ctx, genOpts) {
  if (!messagesHaveImages(genOpts.messages)) {
    return genOpts;
  }
  const attachments = getHostService(ctx, "attachments");
  if (typeof attachments?.saveImage !== "function") {
    return genOpts;
  }
  let changed = false;
  const nextMessages = [];
  for (const msg of genOpts.messages) {
    if (!Array.isArray(msg.content)) {
      nextMessages.push(msg);
      continue;
    }
    let msgChanged = false;
    const nextContent = [];
    for (const part of msg.content) {
      if (!isInlineImageContentPart(part)) {
        nextContent.push(part);
        continue;
      }
      const buf = Buffer.from(part.data, "base64");
      const ext = imageExtensionForMediaType(part.mediaType);
      const ref = await attachments.saveImage({
        data: buf,
        mediaType: part.mediaType,
        name: part.name || `llm-image.${ext}`
      });
      if (!ref || typeof ref.attachmentId !== "string" || !ref.attachmentId) {
        throw new Error("DSH attachments.saveImage() returned an invalid attachment reference.");
      }
      const resolvedName = ref.name || part.name;
      const attachment = {
        attachmentId: ref.attachmentId,
        mediaType: ref.mediaType ?? part.mediaType,
        bytes: ref.bytes ?? buf.byteLength,
        ...typeof ref.width === "number" ? { width: ref.width } : {},
        ...typeof ref.height === "number" ? { height: ref.height } : {},
        ...resolvedName ? { name: resolvedName } : {}
      };
      nextContent.push({
        type: "image",
        attachment
      });
      msgChanged = true;
      changed = true;
    }
    nextMessages.push(msgChanged ? { ...msg, content: nextContent } : msg);
  }
  return changed ? { ...genOpts, messages: nextMessages } : genOpts;
}
function appendStrongJsonSystemPrompt(existingSystem, jsonSchema) {
  const parts = [];
  if (existingSystem && existingSystem.trim()) {
    parts.push(existingSystem.trim());
  }
  if (jsonSchema) {
    parts.push(`Required JSON schema:
${JSON.stringify(jsonSchema)}`);
  }
  const combined = parts.join("\n\n");
  if (!combined.includes("\u4EC5\u8F93\u51FA\u5408\u6CD5 JSON")) {
    parts.push(STRICT_JSON_PROMPT_SUFFIX);
  }
  return parts.join("\n\n");
}
function buildDirectLlmOptions(body, resolvedModel, signal, structuredSpec) {
  const systemParts = [];
  if (typeof body.system === "string" && body.system.trim()) {
    systemParts.push(body.system.trim());
  }
  const imageCounter = { count: 0 };
  const outMessages = [];
  if (Array.isArray(body.messages)) {
    for (const raw of body.messages) {
      if (!raw || typeof raw !== "object") continue;
      const rec = raw;
      const role = typeof rec.role === "string" ? rec.role.trim().toLowerCase() : "user";
      if (role === "system") {
        const text = extractTextFromContent(rec.content);
        if (text) systemParts.push(text);
      } else if (role === "assistant") {
        const text = extractTextFromContent(rec.content);
        if (!text) continue;
        outMessages.push({
          role: "assistant",
          id: randomUUID(),
          content: [{ type: "text", text }],
          source: {
            kind: "model",
            provider: resolvedModel.provider,
            model: resolvedModel.model
          }
        });
      } else {
        const parts = normalizeMessageContentParts(rec.content, true, imageCounter);
        if (parts.length === 0) continue;
        outMessages.push({
          role: "user",
          content: parts
        });
      }
    }
  }
  if (typeof body.prompt === "string" && body.prompt.trim()) {
    outMessages.push({
      role: "user",
      content: [{ type: "text", text: body.prompt }]
    });
  }
  if (body.images !== void 0) {
    if (!Array.isArray(body.images)) {
      throw new Error("images must be an array.");
    }
    if (body.images.length > 0) {
      const topImages = [];
      for (const rawImg of body.images) {
        imageCounter.count += 1;
        if (imageCounter.count > MAX_DIRECT_LLM_IMAGES) {
          throw new Error(
            `Too many images in LLM request (maximum ${MAX_DIRECT_LLM_IMAGES}).`
          );
        }
        topImages.push(normalizeImageInputItem(rawImg));
      }
      let targetUserMsg;
      for (let i = outMessages.length - 1; i >= 0; i -= 1) {
        if (outMessages[i].role === "user") {
          targetUserMsg = outMessages[i];
          break;
        }
      }
      if (targetUserMsg && Array.isArray(targetUserMsg.content)) {
        targetUserMsg.content = [...targetUserMsg.content, ...topImages];
      } else {
        outMessages.push({
          role: "user",
          content: topImages
        });
      }
    }
  }
  if (outMessages.length === 0) {
    throw new Error("LLM request requires non-empty prompt, messages, or images.");
  }
  if (structuredSpec?.requested || body.json === true) {
    const combined = systemParts.join("\n\n");
    if (structuredSpec?.jsonSchema && !combined.includes("Required JSON schema")) {
      systemParts.push(`Required JSON schema:
${JSON.stringify(structuredSpec.jsonSchema)}`);
    }
    if (!/\bjson\b/i.test(combined)) {
      systemParts.push(STRICT_JSON_PROMPT_SUFFIX);
    }
  }
  const system = systemParts.length > 0 ? systemParts.join("\n\n") : void 0;
  const temperature = typeof body.temperature === "number" && Number.isFinite(body.temperature) ? body.temperature : void 0;
  const maxTokens = typeof body.maxTokens === "number" && Number.isFinite(body.maxTokens) && body.maxTokens > 0 ? Math.floor(body.maxTokens) : void 0;
  const stop = Array.isArray(body.stop) ? body.stop.filter((s) => typeof s === "string" && s.length > 0) : void 0;
  return {
    provider: resolvedModel.provider,
    model: resolvedModel.model,
    ...resolvedModel.reasoningEffort ? { reasoningEffort: resolvedModel.reasoningEffort } : {},
    ...system ? { system } : {},
    messages: outMessages,
    ...temperature !== void 0 ? { temperature } : {},
    ...maxTokens !== void 0 ? { maxTokens } : {},
    ...stop && stop.length > 0 ? { stop } : {},
    ...structuredSpec?.responseFormat ? { responseFormat: structuredSpec.responseFormat } : {},
    signal
  };
}
function classifyStreamChunk(chunk) {
  if (typeof chunk === "string") return { text: chunk, reasoning: "" };
  if (!chunk || typeof chunk !== "object") return { text: "", reasoning: "" };
  const rec = chunk;
  const chunkType = typeof rec.type === "string" ? rec.type : void 0;
  const chunkKind = typeof rec.kind === "string" ? rec.kind : void 0;
  const isReasoningChunk = chunkType === "reasoning-delta" || chunkType === "thinking-delta" || chunkType === "reasoning" || chunkType === "thinking" || chunkKind === "reasoning" || chunkKind === "thinking";
  if (isReasoningChunk) {
    const reasoningText = typeof rec.delta === "string" ? rec.delta : typeof rec.text === "string" ? rec.text : typeof rec.thinking === "string" ? rec.thinking : typeof rec.reasoning === "string" ? rec.reasoning : rec.delta && typeof rec.delta === "object" && typeof rec.delta.text === "string" ? String(rec.delta.text) : typeof rec.content === "string" ? rec.content : "";
    return { text: "", reasoning: reasoningText, kind: "reasoning" };
  }
  if ((typeof rec.reasoning === "string" || typeof rec.thinking === "string") && typeof rec.delta !== "string" && typeof rec.text !== "string") {
    return {
      text: "",
      reasoning: typeof rec.reasoning === "string" ? rec.reasoning : String(rec.thinking),
      kind: "reasoning"
    };
  }
  const text = extractStreamChunkText(chunk);
  return {
    text,
    reasoning: "",
    ...chunkType ? { kind: chunkType } : {}
  };
}
function extractStreamChunkText(chunk) {
  if (typeof chunk === "string") return chunk;
  if (!chunk || typeof chunk !== "object") return "";
  const rec = chunk;
  if (typeof rec.delta === "string") return rec.delta;
  if (typeof rec.text === "string") return rec.text;
  if (rec.delta && typeof rec.delta === "object") {
    const d = rec.delta;
    if (typeof d.text === "string") return d.text;
  }
  if (typeof rec.content === "string") return rec.content;
  return "";
}
function encodeWsFrame(opcode, payload) {
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 128 | opcode & 15;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 128 | opcode & 15;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 128 | opcode & 15;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}
var WsClient = class {
  socket;
  appId;
  buffer = Buffer.alloc(0);
  fragmentedOpcode = null;
  fragmentedChunks = [];
  closed = false;
  subscriptions = /* @__PURE__ */ new Map();
  constructor(socket, appId, onMessage, onClose) {
    this.socket = socket;
    this.appId = appId;
    socket.on("data", (chunk) => {
      if (this.closed) return;
      this.buffer = Buffer.concat([this.buffer, chunk]);
      this.drainFrames(onMessage);
    });
    const cleanup = () => {
      if (this.closed) return;
      this.closed = true;
      this.clearSubscriptions();
      onClose(this);
    };
    socket.on("close", cleanup);
    socket.on("end", cleanup);
    socket.on("error", cleanup);
  }
  sendJson(payload) {
    if (this.closed || this.socket.destroyed) return;
    try {
      const data = Buffer.from(JSON.stringify(payload), "utf8");
      this.socket.write(encodeWsFrame(1, data));
    } catch {
      this.close();
    }
  }
  hasSubscription(sessionId) {
    return this.subscriptions.has(sessionId);
  }
  setSubscription(sessionId, stopFn) {
    this.removeSubscription(sessionId);
    this.subscriptions.set(sessionId, stopFn);
  }
  removeSubscription(sessionId) {
    const stop = this.subscriptions.get(sessionId);
    if (stop) {
      this.subscriptions.delete(sessionId);
      try {
        stop();
      } catch {
      }
    }
  }
  clearSubscriptions() {
    for (const stop of this.subscriptions.values()) {
      try {
        stop();
      } catch {
      }
    }
    this.subscriptions.clear();
  }
  close(code = 1e3) {
    if (this.closed) return;
    this.closed = true;
    this.clearSubscriptions();
    try {
      const buf = Buffer.alloc(2);
      buf.writeUInt16BE(code, 0);
      this.socket.write(encodeWsFrame(8, buf));
    } catch {
    }
    this.socket.destroy();
  }
  drainFrames(onMessage) {
    while (this.buffer.length >= 2) {
      const b0 = this.buffer[0];
      const b1 = this.buffer[1];
      const fin = (b0 & 128) !== 0;
      const opcode = b0 & 15;
      const masked = (b1 & 128) !== 0;
      let payloadLen = b1 & 127;
      let offset = 2;
      if (payloadLen === 126) {
        if (this.buffer.length < 4) return;
        payloadLen = this.buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (this.buffer.length < 10) return;
        const bigLen = this.buffer.readBigUInt64BE(2);
        if (bigLen > BigInt(MAX_WS_FRAME_BYTES)) {
          this.close(1009);
          return;
        }
        payloadLen = Number(bigLen);
        offset = 10;
      }
      if (payloadLen > MAX_WS_FRAME_BYTES) {
        this.close(1009);
        return;
      }
      const maskLen = masked ? 4 : 0;
      const totalLen = offset + maskLen + payloadLen;
      if (this.buffer.length < totalLen) return;
      let payload = Buffer.from(this.buffer.subarray(offset + maskLen, totalLen));
      if (masked) {
        const maskKey = this.buffer.subarray(offset, offset + 4);
        for (let i = 0; i < payload.length; i += 1) {
          payload[i] ^= maskKey[i & 3];
        }
      }
      this.buffer = this.buffer.subarray(totalLen);
      if (opcode === 8) {
        this.close(1e3);
        return;
      }
      if (opcode === 9) {
        try {
          this.socket.write(encodeWsFrame(10, payload));
        } catch {
          this.close();
        }
        continue;
      }
      if (opcode === 10) {
        continue;
      }
      if (opcode === 1 || opcode === 2) {
        if (fin) {
          if (opcode === 1) onMessage(this, payload.toString("utf8"));
        } else {
          this.fragmentedOpcode = opcode;
          this.fragmentedChunks = [payload];
        }
      } else if (opcode === 0 && this.fragmentedOpcode !== null) {
        this.fragmentedChunks.push(payload);
        if (fin) {
          const full = Buffer.concat(this.fragmentedChunks);
          const op = this.fragmentedOpcode;
          this.fragmentedOpcode = null;
          this.fragmentedChunks = [];
          if (op === 1) onMessage(this, full.toString("utf8"));
        }
      }
    }
  }
};
function wrapPcm16AsWav(pcm, sampleRate = 24e3, channels = 1) {
  if (pcm.length >= 12 && pcm.subarray(0, 4).toString("ascii") === "RIFF") {
    return pcm;
  }
  const bitsPerSample = 16;
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0, "ascii");
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8, "ascii");
  header.write("fmt ", 12, "ascii");
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36, "ascii");
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}
async function collectTtsBytes(result) {
  let sampleRate = 24e3;
  if (result instanceof Uint8Array) {
    return { pcm: Buffer.from(result), sampleRate };
  }
  if (result && typeof result === "object") {
    const obj = result;
    if (typeof obj.sampleRate === "number" && obj.sampleRate > 0) {
      sampleRate = obj.sampleRate;
    }
    if (obj.audio instanceof Uint8Array) {
      return { pcm: Buffer.from(obj.audio), sampleRate };
    }
    if (typeof obj.audioBase64 === "string") {
      return { pcm: Buffer.from(obj.audioBase64, "base64"), sampleRate };
    }
    if (Symbol.asyncIterator in obj) {
      const chunks = [];
      for await (const item of obj) {
        if (item instanceof Uint8Array) {
          chunks.push(Buffer.from(item));
        } else if (item && typeof item === "object") {
          const rec = item;
          if (typeof rec.sampleRate === "number" && rec.sampleRate > 0) {
            sampleRate = rec.sampleRate;
          }
          const bytes = rec.pcm ?? rec.audio ?? rec.chunk ?? rec.data;
          if (bytes instanceof Uint8Array) {
            chunks.push(Buffer.from(bytes));
          } else if (typeof bytes === "string") {
            chunks.push(Buffer.from(bytes, "base64"));
          }
        }
      }
      return { pcm: Buffer.concat(chunks), sampleRate };
    }
  }
  return { pcm: Buffer.alloc(0), sampleRate };
}
var CapabilityBridge = class {
  ctx;
  registry;
  permissions;
  liveActivity;
  helperManager;
  llmQueue;
  host;
  requestedPort;
  wsPollIntervalMs;
  runtimeFilePath;
  wsClients = /* @__PURE__ */ new Set();
  buildPanels = /* @__PURE__ */ new Map();
  pendingBuildPanelSessions = /* @__PURE__ */ new Map();
  // sessionId -> appId (claimed before spawn)
  pendingPanelQuestions = /* @__PURE__ */ new Map();
  rememberedPanelQuestions = /* @__PURE__ */ new Map();
  disposeQuestionListener = null;
  server = null;
  boundPort = 0;
  startedAt = "";
  stopped = false;
  constructor(ctx, registry, permissions, options) {
    this.ctx = ctx;
    this.registry = registry;
    this.permissions = permissions;
    this.liveActivity = options?.liveActivity;
    this.helperManager = options?.helperManager;
    this.llmQueue = new AsyncConcurrencyQueue(registry.getLlmMaxConcurrency());
    this.host = options?.host ?? "127.0.0.1";
    this.requestedPort = options?.port ?? 0;
    this.wsPollIntervalMs = options?.wsPollIntervalMs ?? 750;
    this.runtimeFilePath = join5(registry.dataDir, "runtime.json");
    this.attachBuildPanelQuestionListener();
  }
  getLlmQueueStats() {
    return this.llmQueue.getStats();
  }
  setLlmMaxConcurrency(limit) {
    return this.llmQueue.setLimit(limit);
  }
  getStatus() {
    if (!this.server || this.boundPort === 0 || this.stopped) return null;
    return {
      running: true,
      host: this.host,
      port: this.boundPort,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      startedAt: this.startedAt,
      runtimeFile: this.runtimeFilePath
    };
  }
  async start() {
    this.stopped = false;
    if (this.server && this.boundPort !== 0) {
      return this.getStatus();
    }
    const server = createServer((req, res) => {
      void this.handleHttp(req, res);
    });
    server.on("upgrade", (req, socket) => {
      this.handleUpgrade(req, socket);
    });
    this.server = server;
    await new Promise((resolve10, reject) => {
      server.once("error", reject);
      server.listen(this.requestedPort, this.host, () => {
        server.removeListener("error", reject);
        resolve10();
      });
    });
    if (this.stopped) {
      this.server = null;
      this.boundPort = 0;
      server.closeAllConnections?.();
      await new Promise((resolve10) => {
        server.close(() => resolve10());
      });
      return {
        running: false,
        host: this.host,
        port: 0,
        httpUrl: "",
        wsUrl: "",
        startedAt: "",
        runtimeFile: this.runtimeFilePath
      };
    }
    const addr = server.address();
    this.boundPort = addr.port;
    this.startedAt = (/* @__PURE__ */ new Date()).toISOString();
    const runtimeRecord = {
      version: 1,
      pid: process.pid,
      host: this.host,
      port: this.boundPort,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      startedAt: this.startedAt
    };
    mkdirSync4(dirname3(this.runtimeFilePath), { recursive: true });
    writeFileSync4(
      this.runtimeFilePath,
      JSON.stringify(runtimeRecord, null, 2) + "\n",
      { encoding: "utf8", mode: 384 }
    );
    try {
      chmodSync3(this.runtimeFilePath, 384);
    } catch {
    }
    this.attachBuildPanelQuestionListener();
    this.helperManager?.setBridgeUrl(`http://${this.host}:${this.boundPort}`);
    return this.getStatus();
  }
  broadcastToApp(appId, payload) {
    let sent = 0;
    for (const client of this.wsClients) {
      if (client.appId === appId) {
        client.sendJson(payload);
        sent += 1;
      }
    }
    return sent;
  }
  buildFloatingPanelOptions(appId, overrides) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App "${appId}" not found.`);
    }
    const status = this.getStatus();
    if (!status?.httpUrl) {
      throw new Error("Capability Bridge is not running.");
    }
    const fl = manifest.runtime?.floating;
    const url = typeof overrides?.url === "string" && overrides.url.trim() || this.registry.buildFloatingUrl(manifest, status.httpUrl, overrides?.entry);
    return {
      appId,
      url,
      title: overrides?.title ?? fl?.title ?? manifest.name,
      width: overrides?.width ?? fl?.width ?? 440,
      height: overrides?.height ?? fl?.height ?? 72,
      ...typeof overrides?.x === "number" ? { x: overrides.x } : typeof fl?.x === "number" ? { x: fl.x } : {},
      ...typeof overrides?.y === "number" ? { y: overrides.y } : typeof fl?.y === "number" ? { y: fl.y } : {},
      mode: overrides?.mode ?? ((fl?.height ?? 72) <= 120 ? "capsule" : "panel"),
      alwaysOnTop: overrides?.alwaysOnTop ?? fl?.alwaysOnTop ?? true,
      resizable: overrides?.resizable ?? false,
      movable: overrides?.movable ?? fl?.movableByBackground ?? true
    };
  }
  async openAppFloating(appId, overrides) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const opts = this.buildFloatingPanelOptions(appId, overrides);
    return await this.helperManager.floatingOpen(opts);
  }
  async toggleAppFloating(appId, overrides) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const opts = this.buildFloatingPanelOptions(appId, overrides);
    return await this.helperManager.floatingToggle(opts);
  }
  async closeAppFloating(appId) {
    if (!this.helperManager) {
      throw new Error("HelperManager is unavailable.");
    }
    const res = await this.helperManager.floatingClose(appId);
    return { ok: Boolean(res.ok), visible: false };
  }
  findLiveBuildPanelAppId(sessionId) {
    for (const [panelAppId, entry] of this.buildPanels.entries()) {
      if (entry.sessionId === sessionId && !entry.proc.killed && entry.proc.exitCode === null) {
        return panelAppId;
      }
    }
    return this.pendingBuildPanelSessions.get(sessionId);
  }
  handoffPendingPanelQuestion(sessionId) {
    const entry = this.pendingPanelQuestions.get(sessionId);
    if (entry) {
      entry.handoff();
    }
  }
  attachBuildPanelQuestionListener() {
    if (this.disposeQuestionListener) return;
    const ctxOn = this.ctx.on;
    if (typeof ctxOn !== "function") return;
    const dispose = ctxOn.call(
      this.ctx,
      "user-questions/request",
      (rawRequest, rawNext) => {
        const next = typeof rawNext === "function" ? rawNext : () => Promise.resolve(void 0);
        if (!rawRequest || typeof rawRequest !== "object") {
          return next();
        }
        const reqObj = rawRequest;
        const sessionId = typeof reqObj.agent?.id === "string" && reqObj.agent.id || typeof reqObj.agent?.session?.id === "string" && reqObj.agent.session.id || typeof reqObj.sessionId === "string" && reqObj.sessionId || "";
        if (!sessionId || !Array.isArray(reqObj.questions) || reqObj.questions.length === 0) {
          return next();
        }
        if (this.registry.getSessionTag(sessionId) || this.findLiveBuildPanelAppId(sessionId)) {
          const callId = typeof reqObj.wait?.callId === "string" ? reqObj.wait.callId : void 0;
          this.rememberedPanelQuestions.set(sessionId, {
            key: callId || randomUUID(),
            callId,
            questions: reqObj.questions
          });
        }
        const panelAppId = this.findLiveBuildPanelAppId(sessionId);
        if (!panelAppId) {
          return next();
        }
        if (reqObj.signal?.aborted) {
          return next();
        }
        return new Promise((resolvePromise, rejectPromise) => {
          let settled = false;
          const cleanup = () => {
            reqObj.signal?.removeEventListener("abort", onAbort);
            if (this.pendingPanelQuestions.get(sessionId)?.key === entryKey) {
              this.pendingPanelQuestions.delete(sessionId);
            }
          };
          const onAbort = () => {
            if (settled) return;
            settled = true;
            cleanup();
            const err = new Error("ask_user_question was aborted before the user answered");
            err.name = "UserQuestionError";
            err.code = "ASK_ABORTED";
            rejectPromise(err);
          };
          const entryKey = randomUUID();
          reqObj.signal?.addEventListener("abort", onAbort, { once: true });
          this.pendingPanelQuestions.set(sessionId, {
            key: entryKey,
            sessionId,
            appId: panelAppId,
            callId: typeof reqObj.wait?.callId === "string" ? reqObj.wait.callId : void 0,
            questions: reqObj.questions ?? [],
            answer: (payload) => {
              if (settled) return;
              settled = true;
              cleanup();
              resolvePromise(payload);
            },
            handoff: () => {
              if (settled) return;
              settled = true;
              cleanup();
              void Promise.resolve(next()).then(resolvePromise, rejectPromise);
            },
            cancel: () => {
              if (settled) return;
              settled = true;
              cleanup();
              const err = new Error("the user cancelled ask_user_question");
              err.name = "UserQuestionError";
              err.code = "ASK_CANCELLED";
              rejectPromise(err);
            }
          });
        });
      },
      { global: true, prepend: true }
    );
    if (typeof dispose === "function") {
      this.disposeQuestionListener = dispose;
    }
  }
  async stop() {
    this.stopped = true;
    if (this.disposeQuestionListener) {
      try {
        this.disposeQuestionListener();
      } catch {
      }
      this.disposeQuestionListener = null;
    }
    for (const entry of [...this.pendingPanelQuestions.values()]) {
      entry.handoff();
    }
    this.pendingPanelQuestions.clear();
    for (const client of this.wsClients) {
      client.close(1001);
    }
    this.wsClients.clear();
    for (const entry of this.buildPanels.values()) {
      try {
        if (!entry.proc.killed) entry.proc.kill("SIGTERM");
      } catch {
      }
    }
    this.buildPanels.clear();
    if (this.server) {
      const srv = this.server;
      this.server = null;
      this.boundPort = 0;
      srv.closeAllConnections?.();
      await new Promise((resolve10) => {
        srv.close(() => resolve10());
      });
    }
    if (existsSync5(this.runtimeFilePath)) {
      try {
        const parsed = JSON.parse(readFileSync5(this.runtimeFilePath, "utf8"));
        if (parsed.pid === process.pid) {
          unlinkSync(this.runtimeFilePath);
        }
      } catch {
      }
    }
  }
  /* ---------------- Auth & HTTP Utilities ---------------- */
  authenticateRequest(req, url) {
    const headerAppId = typeof req.headers["x-dsh-app-id"] === "string" ? req.headers["x-dsh-app-id"].trim() : "";
    const appId = headerAppId || (url.searchParams.get("appId") ?? "").trim();
    let token = "";
    const authHeader = typeof req.headers.authorization === "string" ? req.headers.authorization.trim() : "";
    if (authHeader.toLowerCase().startsWith("bearer ")) {
      token = authHeader.slice(7).trim();
    } else {
      token = (url.searchParams.get("token") ?? "").trim();
    }
    if (!appId || !token) return null;
    if (!this.registry.verifyToken(appId, token)) return null;
    return { appId };
  }
  setCorsHeaders(res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type, X-DSH-App-Id");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  }
  sendJson(res, status, payload) {
    this.setCorsHeaders(res);
    const body = JSON.stringify(payload);
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Length": Buffer.byteLength(body),
      "Cache-Control": "no-store"
    });
    res.end(body);
  }
  parseCookieToken(req, appId) {
    const cookieHeader = typeof req.headers.cookie === "string" ? req.headers.cookie : "";
    if (!cookieHeader) return "";
    const expectedName = `dsh_app_tok_${appId.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    for (const part of cookieHeader.split(";")) {
      const idx = part.indexOf("=");
      if (idx <= 0) continue;
      const k = part.slice(0, idx).trim();
      if (k === expectedName) {
        try {
          return decodeURIComponent(part.slice(idx + 1).trim());
        } catch {
          return part.slice(idx + 1).trim();
        }
      }
    }
    return "";
  }
  authenticateAppAssetRequest(req, url, appId) {
    const authHeader = typeof req.headers.authorization === "string" ? req.headers.authorization.trim() : "";
    if (authHeader.toLowerCase().startsWith("bearer ")) {
      const tok = authHeader.slice(7).trim();
      if (this.registry.verifyToken(appId, tok)) return { token: tok, fromQuery: false };
    }
    const queryTok = (url.searchParams.get("token") ?? "").trim();
    if (queryTok && this.registry.verifyToken(appId, queryTok)) {
      return { token: queryTok, fromQuery: true };
    }
    const cookieTok = this.parseCookieToken(req, appId);
    if (cookieTok && this.registry.verifyToken(appId, cookieTok)) {
      return { token: cookieTok, fromQuery: false };
    }
    const referer = typeof req.headers.referer === "string" ? req.headers.referer : "";
    if (referer) {
      try {
        const refUrl = new URL(referer);
        const refTok = (refUrl.searchParams.get("token") ?? "").trim();
        if (refTok && this.registry.verifyToken(appId, refTok)) {
          return { token: refTok, fromQuery: false };
        }
      } catch {
      }
    }
    return null;
  }
  async readJsonBody(req, maxBytes = MAX_HTTP_BODY_BYTES) {
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      total += buf.length;
      if (total > maxBytes) {
        throw new Error("Request body too large");
      }
      chunks.push(buf);
    }
    if (total === 0) return {};
    const text = Buffer.concat(chunks).toString("utf8").trim();
    if (!text) return {};
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("JSON body must be an object");
    }
    return parsed;
  }
  async checkCapability(res, appId, capability, action, summary, details) {
    const verdict = await this.permissions.authorize({
      appId,
      capability,
      action,
      summary,
      details
    });
    if (!verdict.allowed) {
      this.sendJson(res, verdict.status, { ok: false, error: verdict.error });
      return false;
    }
    return true;
  }
  openOrFocusBuildPanel(appId, sessionId, appName) {
    if (process.platform !== "darwin" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1" || !this.boundPort) {
      return false;
    }
    const existing = this.buildPanels.get(appId);
    if (existing && !existing.proc.killed && existing.proc.exitCode === null) {
      if (existing.sessionId === sessionId) {
        try {
          existing.proc.kill("SIGUSR2");
          return true;
        } catch {
        }
      } else {
        try {
          existing.proc.kill("SIGTERM");
        } catch {
        }
        this.buildPanels.delete(appId);
      }
    }
    const shellBin = join5(this.registry.pluginRoot, "native", "bin", "dsh-app-shell");
    if (!existsSync5(shellBin)) return false;
    const token = this.registry.getOrCreateToken(appId);
    const panelUrl = `http://${this.host}:${this.boundPort}/v1/ui/build-panel?appId=${encodeURIComponent(appId)}&sessionId=${encodeURIComponent(sessionId)}&token=${encodeURIComponent(token)}`;
    const payload = {
      url: panelUrl,
      appId,
      appName: appName || this.registry.readManifest(appId)?.name || appId,
      sessionId,
      token,
      width: 420,
      height: 560,
      alwaysOnTop: true
    };
    const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
    try {
      const child = spawn(shellBin, ["--build-panel", "--build-panel-payload", encoded], {
        stdio: "ignore",
        detached: false
      });
      child.once("exit", () => {
        const cur = this.buildPanels.get(appId);
        if (cur?.proc === child) {
          this.buildPanels.delete(appId);
          this.handoffPendingPanelQuestion(sessionId);
        }
      });
      this.buildPanels.set(appId, { sessionId, proc: child });
      this.pendingBuildPanelSessions.delete(sessionId);
      return true;
    } catch {
      return false;
    }
  }
  renderBuildPanelHtml(appId, sessionId, token) {
    const manifest = this.registry.readManifest(appId);
    const appName = manifest?.name || appId;
    const configJson = JSON.stringify({
      appId,
      appName,
      sessionId,
      token,
      httpUrl: `http://${this.host}:${this.boundPort}`
    }).replace(/</g, "\\u003c");
    const scriptSrc = `/v1/ui/build-panel.js?appId=${encodeURIComponent(appId)}&token=${encodeURIComponent(token)}`;
    return [
      "<!doctype html>",
      '<html lang="zh-CN">',
      "<head>",
      '  <meta charset="utf-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
      `  <title>${appName.replace(/[<>&"]/g, "")} \xB7 \u6784\u5EFA\u8FDB\u5EA6</title>`,
      "  <style>",
      "    html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: transparent; }",
      "  </style>",
      "</head>",
      "<body>",
      '  <div id="root"></div>',
      `  <script>window.__DSH_BUILD_PANEL_CONFIG__ = ${configJson};</script>`,
      `  <script src="${scriptSrc}"></script>`,
      "</body>",
      "</html>"
    ].join("\n");
  }
  async verifySessionBelongsToApp(appId, sessionId) {
    const tag = this.registry.getSessionTag(sessionId);
    if (tag && tag.appId === appId) return true;
    const sessions = await this.registry.listSessionsForApp(appId, this.ctx);
    return sessions.runtime.some((s) => s.id === sessionId) || sessions.build.some((s) => s.id === sessionId);
  }
  /* ---------------- HTTP Router ---------------- */
  async handleHttp(req, res) {
    const method = (req.method ?? "GET").toUpperCase();
    const url = new URL(req.url ?? "/", `http://${this.host}:${this.boundPort || 1}`);
    const pathname = url.pathname;
    if (method === "OPTIONS") {
      this.setCorsHeaders(res);
      res.writeHead(204);
      res.end();
      return;
    }
    const reqAbort = new AbortController();
    const onClose = () => {
      if (!res.writableEnded) reqAbort.abort();
    };
    res.once("close", onClose);
    const signal = reqAbort.signal;
    try {
      if (method === "GET" && pathname === "/v1/health") {
        this.sendJson(res, 200, {
          ok: true,
          version: 1,
          pid: process.pid,
          startedAt: this.startedAt,
          services: {
            agent: Boolean(getHostService(this.ctx, "sessionController")),
            stt: Boolean(getHostService(this.ctx, "speechController")),
            tts: Boolean(getHostService(this.ctx, "textToSpeech")),
            schedule: Boolean(getHostService(this.ctx, "schedule")),
            cua: Boolean(
              getHostService(this.ctx, "cuaAccess") || getHostService(this.ctx, "computerUse")?.providerName
            ),
            skills: Boolean(
              getHostService(this.ctx, "skill") || getHostService(this.ctx, "skills")
            ),
            mcp: Boolean(getHostService(this.ctx, "mcpManager"))
          }
        });
        return;
      }
      if (method === "GET" && pathname.startsWith("/sdk/")) {
        const relFile = pathname.slice("/sdk/".length);
        if (relFile.startsWith("genui-assets/")) {
          const assetFile = relFile.slice("genui-assets/".length);
          const resolvedAsset = resolveGenuiAssetFile(this.registry.pluginRoot, assetFile);
          if (!resolvedAsset) {
            this.sendJson(res, 404, { ok: false, error: "GenUI asset not found." });
            return;
          }
          const data2 = readFileSync5(resolvedAsset);
          this.setCorsHeaders(res);
          res.writeHead(200, {
            "Content-Type": "application/javascript; charset=utf-8",
            "Content-Length": data2.byteLength,
            "Cache-Control": "public, max-age=31536000, immutable"
          });
          res.end(data2);
          return;
        }
        if (!PUBLIC_SDK_FILES.has(relFile)) {
          this.sendJson(res, 404, { ok: false, error: "SDK asset not found." });
          return;
        }
        const resolvedSdk = resolveJailedFile(join5(this.registry.pluginRoot, "sdk"), relFile);
        if (!resolvedSdk) {
          this.sendJson(res, 404, { ok: false, error: "SDK asset not found." });
          return;
        }
        const data = readFileSync5(resolvedSdk);
        this.setCorsHeaders(res);
        res.writeHead(200, {
          "Content-Type": getMimeType(resolvedSdk),
          "Content-Length": data.byteLength,
          "Cache-Control": "no-store"
        });
        res.end(data);
        return;
      }
      const embeddedAppTokenMatch = /^\/v1\/apps\/([^/]+)\/t\/([^/]+)\/(ui|sdk)(?:\/(.*))?$/.exec(pathname);
      const embeddedAppMatch = embeddedAppTokenMatch ? null : /^\/v1\/apps\/([^/]+)\/(ui|sdk)(?:\/(.*))?$/.exec(pathname);
      if (method === "GET" && (embeddedAppTokenMatch || embeddedAppMatch)) {
        const targetAppId = decodeURIComponent(
          embeddedAppTokenMatch ? embeddedAppTokenMatch[1] : embeddedAppMatch[1]
        );
        const pathToken = embeddedAppTokenMatch ? decodeURIComponent(embeddedAppTokenMatch[2]) : "";
        const bucket = embeddedAppTokenMatch ? embeddedAppTokenMatch[3] : embeddedAppMatch[2];
        const relAsset = (embeddedAppTokenMatch ? embeddedAppTokenMatch[4] : embeddedAppMatch[3]) ?? "";
        let assetAuth = null;
        if (embeddedAppTokenMatch) {
          if (pathToken && this.registry.verifyToken(targetAppId, pathToken)) {
            assetAuth = { token: pathToken, fromQuery: false };
          }
        } else {
          assetAuth = this.authenticateAppAssetRequest(req, url, targetAppId);
        }
        if (!assetAuth) {
          this.sendJson(res, 401, {
            ok: false,
            error: "Unauthorized: valid app token is required to load embedded app assets."
          });
          return;
        }
        if (bucket === "sdk") {
          if (relAsset.startsWith("genui-assets/")) {
            const assetFile = relAsset.slice("genui-assets/".length);
            const resolvedAsset = resolveGenuiAssetFile(this.registry.pluginRoot, assetFile);
            if (!resolvedAsset) {
              this.sendJson(res, 404, { ok: false, error: "GenUI asset not found." });
              return;
            }
            const data2 = readFileSync5(resolvedAsset);
            this.setCorsHeaders(res);
            res.writeHead(200, {
              "Content-Type": "application/javascript; charset=utf-8",
              "Content-Length": data2.byteLength,
              "Cache-Control": "public, max-age=31536000, immutable"
            });
            res.end(data2);
            return;
          }
          const resolvedSdk = resolveJailedFile(join5(this.registry.pluginRoot, "sdk"), relAsset);
          if (!resolvedSdk) {
            this.sendJson(res, 404, { ok: false, error: "SDK asset not found." });
            return;
          }
          const data = readFileSync5(resolvedSdk);
          this.setCorsHeaders(res);
          res.writeHead(200, {
            "Content-Type": getMimeType(resolvedSdk),
            "Content-Length": data.byteLength,
            "Cache-Control": "no-store"
          });
          res.end(data);
          return;
        }
        const manifest = this.registry.readManifest(targetAppId);
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${targetAppId}" not found.` });
          return;
        }
        const appDir = this.registry.getAppDir(targetAppId);
        const uiRoot = join5(appDir, "ui");
        const defaultEntry = (manifest.runtime?.entry ?? "ui/index.html").replace(/^\/+/, "").replace(/^ui\/+/, "") || "index.html";
        const targetRel = relAsset || defaultEntry;
        const resolvedUi = resolveJailedFile(uiRoot, targetRel);
        if (!resolvedUi) {
          this.sendJson(res, 404, { ok: false, error: `UI asset not found: ${targetRel}` });
          return;
        }
        const mime = getMimeType(resolvedUi);
        const headers = {
          "Content-Type": mime,
          "Cache-Control": "no-store"
        };
        if (assetAuth.fromQuery) {
          const cookieName = `dsh_app_tok_${targetAppId.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
          headers["Set-Cookie"] = `${cookieName}=${encodeURIComponent(assetAuth.token)}; Path=/v1/apps/${encodeURIComponent(targetAppId)}/; HttpOnly; SameSite=Lax`;
        }
        let payloadBuf;
        if (mime.startsWith("text/html")) {
          const rawHtml = readFileSync5(resolvedUi, "utf8");
          const injected = injectEmbedBootstrapScript(rawHtml, {
            appId: targetAppId,
            token: assetAuth.token,
            httpUrl: `http://${this.host}:${this.boundPort}`,
            wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
            appDir,
            embedded: true
          });
          payloadBuf = Buffer.from(injected, "utf8");
        } else {
          payloadBuf = readFileSync5(resolvedUi);
        }
        this.setCorsHeaders(res);
        headers["Content-Length"] = payloadBuf.byteLength;
        res.writeHead(200, headers);
        res.end(payloadBuf);
        return;
      }
      if (method === "POST" && pathname === "/v1/internal/helper/event") {
        const helperTok = typeof req.headers["x-dsh-helper-token"] === "string" ? req.headers["x-dsh-helper-token"].trim() : "";
        if (!this.helperManager || !this.helperManager.verifyHelperToken(helperTok)) {
          this.sendJson(res, 401, { ok: false, error: "Unauthorized helper event token." });
          return;
        }
        const body = await this.readJsonBody(req);
        const evType = typeof body.type === "string" ? body.type.trim() : "";
        const targetAppId = typeof body.appId === "string" ? body.appId.trim() : "";
        let handledAction;
        if (evType === "hotkey:triggered" && targetAppId) {
          const action = typeof body.action === "string" ? body.action.trim() : "custom";
          handledAction = action;
          if (action === "toggle-floating") {
            try {
              await this.toggleAppFloating(targetAppId);
            } catch {
            }
          } else if (action === "focus-app") {
            const manifest = this.registry.readManifest(targetAppId);
            if (manifest) {
              const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir);
              if (manifest.displayMode === "app" && existsSync5(bundlePath)) {
                try {
                  launchBundle(bundlePath);
                } catch {
                }
              } else {
                this.registry.writePendingNav({ view: "detail", appId: targetAppId });
              }
            }
          }
          this.broadcastToApp(targetAppId, {
            type: "hotkey:triggered",
            bindingId: body.bindingId,
            id: body.bindingId,
            appId: targetAppId,
            action,
            shortcut: body.shortcut,
            phase: body.phase ?? "down"
          });
        } else if (evType === "floating:closed" && targetAppId) {
          this.broadcastToApp(targetAppId, {
            type: "floating:closed",
            appId: targetAppId
          });
        }
        this.sendJson(res, 200, { ok: true, type: evType, handledAction });
        return;
      }
      const auth = this.authenticateRequest(req, url);
      if (!auth) {
        this.sendJson(res, 401, {
          ok: false,
          error: "Unauthorized: valid Authorization Bearer token and X-DSH-App-Id are required."
        });
        return;
      }
      const { appId } = auth;
      if (method === "GET" && pathname === "/v1/app/me") {
        const manifest = this.registry.readManifest(appId);
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${appId}" not found` });
          return;
        }
        this.sendJson(res, 200, {
          ok: true,
          app: {
            id: manifest.id,
            name: manifest.name,
            description: manifest.description,
            version: manifest.version,
            appDir: this.registry.getAppDir(appId),
            runtime: manifest.runtime,
            capabilities: manifest.capabilities,
            permissions: manifest.permissions
          }
        });
        return;
      }
      if (method === "POST" && pathname === "/v1/app-center/navigate") {
        const body = await this.readJsonBody(req);
        const rawView = typeof body.view === "string" ? body.view.trim() : "list";
        const view = rawView === "troubleshoot" || rawView === "create" || rawView === "detail" ? rawView : "list";
        const navSessionId = typeof body.sessionId === "string" && body.sessionId.trim() ? body.sessionId.trim() : void 0;
        const nav = this.registry.writePendingNav({
          view,
          appId: typeof body.appId === "string" && body.appId.trim() ? body.appId.trim() : appId,
          sessionId: navSessionId,
          error: typeof body.error === "string" && body.error.trim() ? body.error.trim() : void 0
        });
        if (navSessionId) {
          this.handoffPendingPanelQuestion(navSessionId);
        }
        this.sendJson(res, 200, { ok: true, nav });
        return;
      }
      if (method === "GET" && pathname === "/v1/ui/build-panel") {
        const sessionId = (url.searchParams.get("sessionId") ?? "").trim();
        const token = (url.searchParams.get("token") ?? "").trim();
        if (!sessionId) {
          this.sendJson(res, 400, { ok: false, error: "sessionId is required" });
          return;
        }
        const html = this.renderBuildPanelHtml(appId, sessionId, token);
        this.setCorsHeaders(res);
        res.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": Buffer.byteLength(html),
          "Cache-Control": "no-store"
        });
        res.end(html);
        return;
      }
      if (method === "GET" && pathname === "/v1/ui/build-panel.js") {
        const bundlePath = join5(this.registry.pluginRoot, "build-panel.js");
        if (!existsSync5(bundlePath)) {
          this.sendJson(res, 404, { ok: false, error: "build-panel.js bundle not found. Run npm run build." });
          return;
        }
        const js = readFileSync5(bundlePath, "utf8");
        this.setCorsHeaders(res);
        res.writeHead(200, {
          "Content-Type": "application/javascript; charset=utf-8",
          "Content-Length": Buffer.byteLength(js),
          "Cache-Control": "no-store"
        });
        res.end(js);
        return;
      }
      if (method === "POST" && pathname === "/v1/app/build-panel/open") {
        const body = await this.readJsonBody(req);
        const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
        if (!sessionId) {
          this.sendJson(res, 400, { ok: false, error: "sessionId is required" });
          return;
        }
        const opened = this.openOrFocusBuildPanel(appId, sessionId);
        this.sendJson(res, 200, { ok: true, opened });
        return;
      }
      if (method === "POST" && pathname === "/v1/app/iterate") {
        const manifest = this.registry.readManifest(appId);
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${appId}" not found` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const instruction = typeof body.instruction === "string" ? body.instruction.trim() : "";
        if (!instruction) {
          this.sendJson(res, 400, { ok: false, error: "instruction is required." });
          return;
        }
        const skipSelfVerify = body.skipSelfVerify === true;
        const selectedModel = parseModelSelection(body.model);
        const appDir = this.registry.getAppDir(appId);
        const mode = manifest.mode ?? this.registry.getMode() ?? "ordinary";
        const desiredPreset = presetIdForMode(mode);
        const presetsSvc = getHostService(
          this.ctx,
          "agentPresets"
        );
        const presetId = presetsSvc && (typeof presetsSvc.has === "function" && !presetsSvc.has(desiredPreset) || typeof presetsSvc.get === "function" && !presetsSvc.get(desiredPreset)) ? "ptc" : desiredPreset;
        const created = await controller.create({ cwd: appDir, agentPreset: presetId });
        const sessionId = created.sessionId ?? created.id;
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: "Failed to create iteration session." });
          return;
        }
        if (selectedModel && typeof controller.selectModel === "function") {
          try {
            await controller.selectModel({
              sessionId,
              provider: selectedModel.provider,
              model: selectedModel.model,
              ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
            });
          } catch {
          }
        }
        const iterTitle = instruction.split(/\r?\n/)[0].slice(0, 36);
        this.registry.tagSession(sessionId, appId, "build", presetId, {
          title: iterTitle,
          initialPrompt: instruction
        });
        if (typeof controller.rename === "function") {
          void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {
          });
        }
        let safeImagePath;
        if (typeof body.annotationImagePath === "string" && body.annotationImagePath.trim()) {
          const absAppDir = resolve5(appDir);
          const candidate = resolve5(body.annotationImagePath.trim());
          if ((candidate === absAppDir || candidate.startsWith(absAppDir + "/")) && existsSync5(candidate)) {
            safeImagePath = candidate;
          }
        }
        const region = body.region && typeof body.region === "object" && !Array.isArray(body.region) ? body.region : void 0;
        const domHint = typeof body.domHint === "string" ? body.domHint.trim().slice(0, 180) : void 0;
        const promptText = buildIterateInitialPrompt({
          manifest,
          appDir,
          pluginRoot: this.registry.pluginRoot,
          instruction,
          skipSelfVerify,
          feedback: {
            annotationImagePath: safeImagePath,
            region: region ? {
              x: typeof region.x === "number" ? region.x : void 0,
              y: typeof region.y === "number" ? region.y : void 0,
              w: typeof region.w === "number" ? region.w : void 0,
              h: typeof region.h === "number" ? region.h : void 0,
              viewportWidth: typeof region.viewportWidth === "number" ? region.viewportWidth : void 0,
              viewportHeight: typeof region.viewportHeight === "number" ? region.viewportHeight : void 0
            } : void 0,
            domHint,
            hasAnnotations: body.hasAnnotations === true || Boolean(safeImagePath)
          }
        });
        const textOnlyContent = [
          { type: "text", text: promptText }
        ];
        const content = [
          ...textOnlyContent
        ];
        if (safeImagePath) {
          try {
            const imgData = readFileSync5(safeImagePath);
            if (imgData.length > 0 && imgData.length <= 6 * 1024 * 1024) {
              content.push({
                type: "image",
                mediaType: "image/png",
                data: imgData.toString("base64"),
                name: "quick-edit-annotation.png"
              });
            }
          } catch {
          }
        }
        const wantsBuildPanel = body.openBuildPanel !== false;
        if (wantsBuildPanel) {
          this.pendingBuildPanelSessions.set(sessionId, appId);
        }
        const promptSignal = new AbortController().signal;
        let imageFallbackUsed = false;
        try {
          await controller.prompt(
            {
              sessionId,
              requestId: randomUUID(),
              content,
              mode: "queue"
            },
            promptSignal
          );
        } catch (primaryErr) {
          if (content.length > 1) {
            imageFallbackUsed = true;
            try {
              await controller.prompt(
                {
                  sessionId,
                  requestId: randomUUID(),
                  content: textOnlyContent,
                  mode: "queue"
                },
                promptSignal
              );
            } catch (fallbackErr) {
              this.pendingBuildPanelSessions.delete(sessionId);
              const msg = fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr);
              this.sendJson(res, 500, { ok: false, error: msg });
              return;
            }
          } else {
            this.pendingBuildPanelSessions.delete(sessionId);
            const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
            this.sendJson(res, 500, { ok: false, error: msg });
            return;
          }
        }
        const buildPanelOpened = wantsBuildPanel ? this.openOrFocusBuildPanel(appId, sessionId, manifest.name) : false;
        if (!buildPanelOpened) {
          this.pendingBuildPanelSessions.delete(sessionId);
        }
        this.sendJson(res, 200, { ok: true, sessionId, presetId, buildPanelOpened, imageFallbackUsed });
        return;
      }
      if (method === "POST" && pathname === "/v1/app/iterate/stt") {
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: "DSH speechController (STT) is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const audioBase64 = typeof body.audioBase64 === "string" ? body.audioBase64 : typeof body.wavBase64 === "string" ? body.wavBase64 : "";
        if (!audioBase64) {
          this.sendJson(res, 400, { ok: false, error: "audioBase64 is required." });
          return;
        }
        const result = await speech.transcribe(
          {
            audioBase64,
            language: typeof body.language === "string" ? body.language : void 0,
            provider: typeof body.provider === "string" ? body.provider : void 0
          },
          signal
        );
        this.sendJson(res, 200, { ok: true, ...result });
        return;
      }
      const iterVisualMatch = /^\/v1\/app\/iterate\/([^/]+)\/visual$/.exec(pathname);
      if (method === "GET" && iterVisualMatch) {
        const sessionId = decodeURIComponent(iterVisualMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const visualPath = (url.searchParams.get("path") ?? "").trim();
        if (!visualPath) {
          this.sendJson(res, 400, { ok: false, error: "path query parameter is required." });
          return;
        }
        try {
          const appDir = this.registry.getAppDir(appId);
          const loaded = readVisualHtmlFile({
            visualPath,
            sessionCwd: appDir,
            appDir,
            dataDir: this.registry.dataDir
          });
          this.sendJson(res, 200, { ok: true, html: loaded.html, resolvedPath: loaded.resolvedPath });
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
        }
        return;
      }
      const iterAnswerMatch = /^\/v1\/app\/iterate\/([^/]+)\/answer-question$/.exec(pathname);
      if (method === "POST" && iterAnswerMatch) {
        const sessionId = decodeURIComponent(iterAnswerMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const body = await this.readJsonBody(req);
        const liveEntry = this.pendingPanelQuestions.get(sessionId);
        if (liveEntry) {
          this.rememberedPanelQuestions.delete(sessionId);
          if (body.cancel === true) {
            liveEntry.cancel();
            this.sendJson(res, 200, { ok: true, cancelled: true });
            return;
          }
          const answers2 = Array.isArray(body.answers) ? body.answers : [];
          liveEntry.answer({ answers: answers2 });
          this.sendJson(res, 200, { ok: true, answered: true, channel: "waterfall" });
          return;
        }
        const callId = typeof body.callId === "string" ? body.callId.trim() : "";
        const answers = Array.isArray(body.answers) ? body.answers : [];
        const userQuestionsSvc = getHostService(this.ctx, "userQuestions");
        const agentsSvc = getHostService(this.ctx, "agents");
        const agent = agentsSvc?.get?.(sessionId);
        if (userQuestionsSvc?.answer && agent && callId) {
          try {
            const accepted = userQuestionsSvc.answer(agent, callId, { answers });
            if (accepted) {
              this.rememberedPanelQuestions.delete(sessionId);
              this.sendJson(res, 200, { ok: true, answered: true, channel: "rpc" });
              return;
            }
          } catch (err) {
            this.sendJson(res, 400, {
              ok: false,
              error: err instanceof Error ? err.message : String(err)
            });
            return;
          }
        }
        this.sendJson(res, 404, { ok: false, error: "No pending question found for this session." });
        return;
      }
      const iterStatusMatch = /^\/v1\/app\/iterate\/([^/]+)\/status$/.exec(pathname);
      if (method === "GET" && iterStatusMatch) {
        const sessionId = decodeURIComponent(iterStatusMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        let running = false;
        let lastError;
        let pendingInput = [];
        let currentStep = "";
        let timeline = null;
        let lastAssistantText = "";
        let messages = [];
        let projectedPendingQuestion = null;
        if (controller) {
          try {
            const st = await controller.state({ sessionId }, signal);
            running = Boolean(st?.running ?? st?.busy ?? st?.active);
            if (typeof st?.lastError === "string") lastError = st.lastError;
            else if (typeof st?.error === "string") lastError = st.error;
            if (Array.isArray(st?.pendingInput)) {
              pendingInput = st.pendingInput.filter(
                (item) => item === "approval" || item === "question" || item === "other"
              );
            }
          } catch {
          }
          if (controller.projections) {
            try {
              const proj = await controller.projections({ sessionId }, signal);
              const projValues = proj?.values ?? proj;
              const rawTl = proj?.timeline ?? projValues?.timeline;
              if (rawTl && Array.isArray(rawTl.trees)) {
                timeline = rawTl;
                for (const tree of rawTl.trees) {
                  const activeTask = tree.tasks?.find((t) => t.status === "active");
                  if (activeTask?.title) {
                    currentStep = activeTask.note ? `${activeTask.title} \xB7 ${activeTask.note}` : activeTask.title;
                    break;
                  }
                }
              }
              const uqProj = projValues?.userQuestions;
              const activeList = uqProj?.questions?.active ?? uqProj?.active;
              if (Array.isArray(activeList) && activeList.length > 0) {
                const latest = activeList[activeList.length - 1];
                if (latest && Array.isArray(latest.questions) && latest.questions.length > 0) {
                  projectedPendingQuestion = {
                    key: latest.callId || `proj-${sessionId}`,
                    callId: latest.callId,
                    questions: latest.questions
                  };
                }
              }
            } catch {
            }
          }
          const extracted = await readSessionMessages(controller, sessionId, signal, 60);
          messages = extracted.messages;
          lastAssistantText = extracted.lastAssistantText;
        }
        if (running && this.liveActivity) {
          messages = appendLiveStreamDraft(
            messages,
            this.liveActivity.getLiveStreamMessage(sessionId)
          );
        }
        const liveQuestion = this.pendingPanelQuestions.get(sessionId);
        const remembered = this.rememberedPanelQuestions.get(sessionId);
        const hydratedProjected = projectedPendingQuestion ? {
          ...projectedPendingQuestion,
          // Hydrate visualPath/visual stripped by userQuestions projection when available
          questions: remembered && (!projectedPendingQuestion.callId || !remembered.callId || remembered.callId === projectedPendingQuestion.callId) && remembered.questions.length === projectedPendingQuestion.questions.length ? remembered.questions : projectedPendingQuestion.questions
        } : null;
        const pendingQuestion = liveQuestion ? {
          key: liveQuestion.key,
          callId: liveQuestion.callId,
          questions: liveQuestion.questions,
          channel: "waterfall"
        } : hydratedProjected ? {
          ...hydratedProjected,
          channel: "rpc"
        } : pendingInput.includes("question") && remembered ? {
          ...remembered,
          channel: "rpc"
        } : null;
        if (pendingQuestion && !pendingInput.includes("question")) {
          pendingInput = [...pendingInput, "question"];
        }
        const live = this.liveActivity ? this.liveActivity.snapshot(sessionId, { running, activeSubagents: 0, pendingInput }) : void 0;
        const tag = this.registry.getSessionTag(sessionId);
        const manifest = this.registry.readManifest(appId);
        const bundleInstalled = manifest ? existsSync5(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)) : void 0;
        this.sendJson(res, 200, {
          ok: true,
          sessionId,
          appId,
          appName: manifest?.name ?? appId,
          title: tag?.title,
          initialPrompt: tag?.initialPrompt,
          bundleInstalled,
          running,
          timeline,
          pendingInput,
          pendingQuestion,
          speechAvailable: Boolean(getHostService(this.ctx, "speechController")),
          currentStep,
          lastAssistantText: lastAssistantText || void 0,
          messages,
          liveActivity: live,
          lastError
        });
        return;
      }
      const iterSteerMatch = /^\/v1\/app\/iterate\/([^/]+)\/steer$/.exec(pathname);
      if (method === "POST" && iterSteerMatch) {
        const sessionId = decodeURIComponent(iterSteerMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          this.sendJson(res, 400, { ok: false, error: "text is required." });
          return;
        }
        const steerMode = body.mode === "steer" ? "steer" : "queue";
        const promptSignal = new AbortController().signal;
        void Promise.resolve(
          controller.prompt(
            {
              sessionId,
              requestId: randomUUID(),
              content: [{ type: "text", text }],
              mode: steerMode
            },
            promptSignal
          )
        ).catch(() => {
        });
        this.sendJson(res, 200, { ok: true, sessionId });
        return;
      }
      const iterCancelMatch = /^\/v1\/app\/iterate\/([^/]+)\/cancel$/.exec(pathname);
      if (method === "POST" && iterCancelMatch) {
        const sessionId = decodeURIComponent(iterCancelMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (controller) {
          await Promise.resolve(controller.cancel({ sessionId })).catch(() => {
          });
        }
        this.sendJson(res, 200, { ok: true, sessionId });
        return;
      }
      if (pathname === "/v1/agent/sessions" && method === "POST") {
        if (!await this.checkCapability(res, appId, "agent", "agent.createSession", "Create agent session")) {
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const presetRaw = typeof body.preset === "string" ? body.preset.trim() : "ptc";
        const allowedPresets = /* @__PURE__ */ new Set(["ptc", "standard", "minimal"]);
        const preset = allowedPresets.has(presetRaw) ? presetRaw : "ptc";
        const appDir = this.registry.getAppDir(appId);
        const scopeKey = typeof body.scopeKey === "string" && body.scopeKey.trim() ? body.scopeKey.trim() : void 0;
        const hidden = body.hidden !== false;
        const pinned = typeof body.pinned === "boolean" ? body.pinned : void 0;
        const rawTitle = typeof body.title === "string" ? cleanSessionTitle(body.title) : "";
        const title = rawTitle || void 0;
        const created = await controller.create({
          cwd: appDir,
          agentPreset: preset,
          metadata: {
            dshAppCenter: true,
            appId,
            ...scopeKey ? { scopeKey } : {},
            hidden
          }
        });
        const sessionId = created.sessionId ?? created.id;
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: "Failed to obtain sessionId from DSH" });
          return;
        }
        if (typeof controller.selectModel === "function") {
          try {
            let targetModel = parseModelSelection(body.model);
            if (!targetModel) {
              const role = body.role === "auxiliary" ? "auxiliary" : "primary";
              const { state: appModelsState } = await resolveAppModelsState(this.ctx, this.registry);
              targetModel = appModelsState.effective[role] ?? void 0;
            }
            if (targetModel) {
              await controller.selectModel({
                sessionId,
                provider: targetModel.provider,
                model: targetModel.model,
                ...targetModel.reasoningEffort ? { reasoningEffort: targetModel.reasoningEffort } : {}
              });
            }
          } catch {
          }
        }
        this.registry.tagSession(sessionId, appId, "runtime", preset, {
          title,
          scopeKey,
          hidden,
          ...pinned !== void 0 ? { pinned } : {}
        });
        if (title && controller.rename) {
          try {
            await controller.rename({ sessionId, title });
          } catch {
          }
        }
        this.sendJson(res, 200, {
          ok: true,
          sessionId,
          cwd: appDir,
          preset,
          title,
          scopeKey,
          hidden,
          ...pinned !== void 0 ? { pinned } : {}
        });
        return;
      }
      if (pathname === "/v1/agent/sessions" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "agent.listSessions", "List agent sessions")) {
          return;
        }
        const scopeKeyFilter = (url.searchParams.get("scopeKey") ?? "").trim();
        const qFilter = (url.searchParams.get("q") ?? "").trim().toLowerCase();
        const limitParam = url.searchParams.get("limit");
        const offsetParam = url.searchParams.get("offset");
        const sessions = await this.registry.listSessionsForApp(appId, this.ctx);
        let filteredRuntime = scopeKeyFilter ? sessions.runtime.filter((s) => s.scopeKey === scopeKeyFilter) : sessions.runtime;
        if (qFilter) {
          filteredRuntime = filteredRuntime.filter((s) => {
            const haystack = [s.title, s.preview, s.scopeKey].filter((v) => typeof v === "string" && v.length > 0).join("\n").toLowerCase();
            return haystack.includes(qFilter);
          });
        }
        const total = filteredRuntime.length;
        const parsedOffset = offsetParam !== null && offsetParam !== "" ? Number(offsetParam) : 0;
        const offset = Number.isFinite(parsedOffset) && parsedOffset > 0 ? Math.floor(parsedOffset) : 0;
        const parsedLimit = limitParam !== null && limitParam !== "" ? Number(limitParam) : void 0;
        const limit = parsedLimit !== void 0 && Number.isFinite(parsedLimit) && parsedLimit >= 0 ? Math.floor(parsedLimit) : void 0;
        const pagedSessions = limit !== void 0 ? filteredRuntime.slice(offset, offset + limit) : offset > 0 ? filteredRuntime.slice(offset) : filteredRuntime;
        this.sendJson(res, 200, {
          ok: true,
          sessions: pagedSessions,
          total,
          all: sessions
        });
        return;
      }
      const agentSessionDirectMatch = /^\/v1\/agent\/sessions\/([^/]+)$/.exec(pathname);
      if (agentSessionDirectMatch && (method === "PATCH" || method === "DELETE")) {
        const sessionId = decodeURIComponent(agentSessionDirectMatch[1]);
        if (!await this.checkCapability(
          res,
          appId,
          "agent",
          method === "PATCH" ? "agent.updateSession" : "agent.deleteSession",
          method === "PATCH" ? "Update agent session" : "Delete agent session"
        )) {
          return;
        }
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (method === "PATCH") {
          const body = await this.readJsonBody(req);
          const patch = {};
          if (typeof body.title === "string") patch.title = cleanSessionTitle(body.title);
          if (typeof body.scopeKey === "string") patch.scopeKey = body.scopeKey.trim();
          if (typeof body.hidden === "boolean") patch.hidden = body.hidden;
          if (typeof body.preview === "string") patch.preview = cleanSessionPreview(body.preview);
          if (typeof body.pinned === "boolean") patch.pinned = body.pinned;
          if (typeof body.messageCount === "number" && Number.isFinite(body.messageCount) && body.messageCount >= 0) {
            patch.messageCount = Math.floor(body.messageCount);
          }
          const updated = this.registry.updateSessionTag(sessionId, patch);
          if (patch.title && typeof controller?.rename === "function") {
            try {
              await controller.rename({ sessionId, title: patch.title });
            } catch {
            }
          }
          this.sendJson(res, 200, { ok: true, sessionId, session: updated });
          return;
        }
        this.registry.deleteSessionTag(sessionId);
        if (controller) {
          try {
            if (typeof controller.delete === "function") {
              await controller.delete({ sessionId });
            } else if (typeof controller.archive === "function") {
              await controller.archive({ sessionId });
            }
          } catch {
          }
        }
        this.sendJson(res, 200, { ok: true, sessionId, deleted: true });
        return;
      }
      const agentSessionMatch = /^\/v1\/agent\/sessions\/([^/]+)\/(prompt|cancel|state|messages|wait)$/.exec(pathname);
      if (agentSessionMatch) {
        const sessionId = decodeURIComponent(agentSessionMatch[1]);
        const action = agentSessionMatch[2];
        if (!await this.checkCapability(res, appId, "agent", `agent.${action}`, `Agent ${action}`)) {
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController is not available." });
          return;
        }
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const readSessionPage = async (opts) => {
          const reqObj = {
            address: { kind: "session", sessionId },
            maxMessages: opts?.maxMessages,
            throughSeq: opts?.throughSeq,
            beforeSeq: opts?.beforeSeq
          };
          if (typeof controller.page === "function") {
            return await controller.page(reqObj, signal);
          }
          if (typeof controller.events === "function") {
            return await controller.events(reqObj, signal);
          }
          return { cursor: 0, records: [], hasMore: false };
        };
        if (action === "prompt" && method === "POST") {
          const body = await this.readJsonBody(req);
          let content = [];
          if (Array.isArray(body.content)) {
            content = [...body.content];
          } else if (typeof body.text === "string" && body.text.trim()) {
            content = [{ type: "text", text: body.text }];
          } else if (typeof body.content === "string" && body.content.trim()) {
            content = [{ type: "text", text: body.content }];
          }
          if (Array.isArray(body.attachments)) {
            for (const att of body.attachments) {
              if (att && typeof att === "object") {
                const rec = att;
                content.push(
                  typeof rec.type === "string" ? rec : { type: "file", ...rec }
                );
              }
            }
          }
          if (content.length === 0) {
            this.sendJson(res, 400, { ok: false, error: "Prompt requires non-empty text, content, or attachments." });
            return;
          }
          const requestId = typeof body.requestId === "string" && body.requestId.trim() ? body.requestId.trim() : randomUUID();
          const mode = body.mode === "steer" ? "steer" : "queue";
          const result = await controller.prompt(
            {
              sessionId,
              requestId,
              content,
              mode
            },
            signal
          );
          const previewText = cleanSessionPreview(extractTextFromContent(content), 120);
          const prevTag = this.registry.getSessionTag(sessionId);
          const nextMessageCount = (prevTag?.messageCount ?? 0) + 1;
          this.registry.updateSessionTag(sessionId, {
            ...previewText ? { preview: previewText } : {},
            messageCount: nextMessageCount
          });
          this.sendJson(res, 200, { ok: true, sessionId, requestId, result });
          return;
        }
        if (action === "cancel" && method === "POST") {
          await controller.cancel({ sessionId });
          this.sendJson(res, 200, { ok: true, sessionId, cancelled: true });
          return;
        }
        if (action === "state" && method === "GET") {
          const state = await controller.state({ sessionId }, signal);
          let projections;
          if (controller.projections) {
            try {
              projections = await controller.projections({ sessionId }, signal);
            } catch {
            }
          }
          let lastAssistantText = "";
          try {
            const page = await readSessionPage({ maxMessages: 20 });
            lastAssistantText = extractMessagesFromRecords(page.records).lastAssistantText;
          } catch {
          }
          this.sendJson(res, 200, { ok: true, sessionId, state, projections, lastAssistantText });
          return;
        }
        if (action === "messages" && method === "GET") {
          const maxMessagesParam = url.searchParams.get("maxMessages");
          const throughSeqParam = url.searchParams.get("throughSeq");
          const beforeSeqParam = url.searchParams.get("beforeSeq");
          const maxMessages = maxMessagesParam ? Number(maxMessagesParam) : 50;
          const throughSeq = throughSeqParam ? Number(throughSeqParam) : void 0;
          const beforeSeq = beforeSeqParam ? Number(beforeSeqParam) : void 0;
          const page = await readSessionPage({
            maxMessages: Number.isFinite(maxMessages) && maxMessages > 0 ? maxMessages : 50,
            throughSeq: Number.isFinite(throughSeq) ? throughSeq : void 0,
            beforeSeq: Number.isFinite(beforeSeq) ? beforeSeq : void 0
          });
          const records = Array.isArray(page.records) ? page.records : [];
          const { messages, lastAssistantText } = extractMessagesFromRecords(records);
          let timeline = null;
          if (typeof controller.projections === "function") {
            try {
              const proj = await controller.projections({ sessionId }, signal);
              const projValues = proj?.values ?? proj;
              const rawTl = proj?.timeline ?? projValues?.timeline;
              if (rawTl && Array.isArray(rawTl.trees)) {
                timeline = rawTl;
              }
            } catch {
            }
          }
          const tag = this.registry.getSessionTag(sessionId);
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            title: tag?.title ?? "",
            scopeKey: tag?.scopeKey,
            pinned: Boolean(tag?.pinned),
            ...typeof tag?.messageCount === "number" ? { messageCount: tag.messageCount } : {},
            messages,
            lastAssistantText,
            timeline,
            cursor: page.cursor ?? 0,
            hasMore: Boolean(page.hasMore),
            records
          });
          return;
        }
        if (action === "wait" && method === "POST") {
          const body = await this.readJsonBody(req);
          const timeoutMs = typeof body.timeoutMs === "number" && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0 ? body.timeoutMs : 12e4;
          const afterSeq = typeof body.afterSeq === "number" && Number.isFinite(body.afterSeq) ? body.afterSeq : void 0;
          const maxMessages = typeof body.maxMessages === "number" && Number.isFinite(body.maxMessages) && body.maxMessages > 0 ? body.maxMessages : 50;
          if (typeof controller.wait === "function") {
            const waited = await controller.wait(
              { sessionId, timeoutMs, afterSeq, maxMessages },
              signal
            );
            let records2 = Array.isArray(waited?.output?.records) ? waited.output.records : [];
            let { messages: messages2, lastAssistantText: lastAssistantText2 } = extractMessagesFromRecords(records2);
            if (!lastAssistantText2) {
              try {
                const page2 = await readSessionPage({ maxMessages });
                const fallbackRecords = Array.isArray(page2.records) ? page2.records : [];
                const fallback = extractMessagesFromRecords(fallbackRecords);
                if (fallback.lastAssistantText) {
                  lastAssistantText2 = fallback.lastAssistantText;
                  if (messages2.length === 0) {
                    messages2 = fallback.messages;
                    records2 = fallbackRecords;
                  }
                }
              } catch {
              }
            }
            this.sendJson(res, 200, {
              ok: true,
              sessionId,
              reason: waited?.reason ?? "idle",
              state: waited?.state ?? null,
              replyText: lastAssistantText2,
              messages: messages2,
              records: records2
            });
            return;
          }
          const deadline = Date.now() + timeoutMs;
          let latestState = {};
          let reason = "timeout";
          while (Date.now() < deadline && !signal.aborted) {
            latestState = await controller.state({ sessionId }, signal);
            const running = Boolean(latestState?.running ?? latestState?.busy ?? latestState?.active);
            if (!running) {
              reason = "idle";
              break;
            }
            await new Promise((r) => setTimeout(r, 200));
          }
          const page = await readSessionPage({ maxMessages });
          const records = Array.isArray(page.records) ? page.records : [];
          const { messages, lastAssistantText } = extractMessagesFromRecords(records);
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            reason,
            state: latestState,
            replyText: lastAssistantText,
            messages,
            records
          });
          return;
        }
      }
      if (pathname === "/v1/agent/model-catalog" && method === "GET") {
        const catalog = await resolveHostModelCatalog(this.ctx);
        this.sendJson(res, 200, { ok: true, catalog });
        return;
      }
      const selectModelMatch = /^\/v1\/agent\/sessions\/([^/]+)\/select-model$/.exec(pathname);
      if (method === "POST" && selectModelMatch) {
        const sessionId = decodeURIComponent(selectModelMatch[1]);
        if (!await this.verifySessionBelongsToApp(appId, sessionId)) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` });
          return;
        }
        const controller = getHostService(this.ctx, "sessionController");
        const body = await this.readJsonBody(req);
        const selected = parseModelSelection(body);
        if (!selected) {
          this.sendJson(res, 400, { ok: false, error: "provider and model are required." });
          return;
        }
        if (typeof controller?.selectModel !== "function") {
          this.sendJson(res, 503, { ok: false, error: "DSH sessionController.selectModel is not available." });
          return;
        }
        await controller.selectModel({
          sessionId,
          provider: selected.provider,
          model: selected.model,
          ...selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}
        });
        this.sendJson(res, 200, { ok: true, model: selected });
        return;
      }
      if (pathname === "/v1/agent/models" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "agent.listModels", "List available models")) {
          return;
        }
        const llm = getHostService(this.ctx, "llm");
        let models = [];
        if (llm?.listModels) {
          models = await llm.listModels();
        } else if (Array.isArray(llm?.models)) {
          models = llm.models;
        }
        this.sendJson(res, 200, { ok: true, models });
        return;
      }
      if (pathname === "/v1/llm/models" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "llm.models", "Read configured app models")) {
          return;
        }
        const { state: appModelsState, catalog } = await resolveAppModelsState(this.ctx, this.registry);
        this.sendJson(res, 200, {
          ok: true,
          configured: appModelsState.configured,
          effective: appModelsState.effective,
          catalog,
          llmQueue: this.llmQueue.getStats()
        });
        return;
      }
      if ((pathname === "/v1/llm/complete" || pathname === "/v1/llm/stream") && method === "POST") {
        const isStream = pathname === "/v1/llm/stream";
        if (!await this.checkCapability(
          res,
          appId,
          "agent",
          isStream ? "llm.stream" : "llm.complete",
          isStream ? "Direct LLM streaming completion" : "Direct LLM completion"
        )) {
          return;
        }
        const llm = getHostService(this.ctx, "llm");
        if (typeof llm?.stream !== "function") {
          this.sendJson(res, 503, { ok: false, error: "DSH direct llm.stream service is not available." });
          return;
        }
        const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES);
        const role = body.role === "auxiliary" ? "auxiliary" : "primary";
        const allowImageFallback = body.allowImageFallback === true;
        let resolvedModel = parseModelSelection(body.model);
        if (!resolvedModel) {
          const { state: appModelsState } = await resolveAppModelsState(this.ctx, this.registry);
          resolvedModel = appModelsState.effective[role] ?? void 0;
        }
        if (!resolvedModel) {
          this.sendJson(res, 503, {
            ok: false,
            error: "No LLM model is configured or available in DSH."
          });
          return;
        }
        const structuredSpec = resolveStructuredJsonSpec(body);
        let genOpts;
        try {
          genOpts = buildDirectLlmOptions(body, resolvedModel, signal, structuredSpec);
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
          return;
        }
        let releaseSlot;
        try {
          releaseSlot = await this.llmQueue.acquire(signal);
        } catch (err) {
          if (!res.writableEnded) {
            this.sendJson(res, 499, {
              ok: false,
              code: "ABORTED",
              error: err instanceof Error ? err.message : "Request aborted while queued"
            });
          }
          return;
        }
        try {
          genOpts = await materializeLlmImageParts(this.ctx, genOpts);
          if (!isStream) {
            const runSingleAttempt = async (opts) => {
              let text2 = "";
              let reasoning2 = "";
              let finishReason2 = "stop";
              let usage2;
              try {
                for await (const chunk of llm.stream(opts)) {
                  if (!chunk || typeof chunk !== "object") continue;
                  if (chunk.type === "text-delta" && typeof chunk.text === "string") {
                    text2 += chunk.text;
                  } else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") {
                    reasoning2 += chunk.text;
                  } else if (chunk.type === "usage" && chunk.usage) {
                    usage2 = chunk.usage;
                  } else if (chunk.type === "finish" && chunk.reason) {
                    finishReason2 = chunk.reason.kind || "stop";
                    if (finishReason2 === "error" || finishReason2 === "aborted") {
                      return {
                        ok: false,
                        aborted: finishReason2 === "aborted" || signal.aborted,
                        code: chunk.reason.failure?.code || (finishReason2 === "aborted" ? "ABORTED" : "LLM_ERROR"),
                        message: chunk.reason.failure?.message || `LLM finished with ${finishReason2}`,
                        status: chunk.reason.failure?.status
                      };
                    }
                  }
                }
              } catch (err) {
                const rec = err;
                return {
                  ok: false,
                  aborted: signal.aborted || rec?.code === "ABORTED",
                  code: typeof rec?.code === "string" ? rec.code : "LLM_ERROR",
                  message: err instanceof Error ? err.message : String(err),
                  status: typeof rec?.status === "number" ? rec.status : void 0
                };
              }
              return { ok: true, text: text2, reasoning: reasoning2, finishReason: finishReason2, usage: usage2 };
            };
            let imageFallbackUsed2 = false;
            let currentOpts = {
              ...genOpts,
              messages: [...genOpts.messages]
            };
            const runAttemptWithImageFallback = async () => {
              let attempt = await runSingleAttempt(currentOpts);
              if (!attempt.ok && !attempt.aborted && messagesHaveImages(currentOpts.messages) && isImageUnsupportedError(attempt.message, attempt.code, attempt.status)) {
                if (!allowImageFallback) {
                  return {
                    ...attempt,
                    code: "IMAGE_UNSUPPORTED"
                  };
                }
                imageFallbackUsed2 = true;
                currentOpts = stripImagesFromLlmOptions(currentOpts);
                attempt = await runSingleAttempt(currentOpts);
              }
              return attempt;
            };
            if (!structuredSpec.requested) {
              const attempt = await runAttemptWithImageFallback();
              if (!attempt.ok) {
                const status = attempt.aborted ? 499 : attempt.code === "IMAGE_UNSUPPORTED" ? 400 : 502;
                this.sendJson(res, status, {
                  ok: false,
                  code: attempt.code,
                  error: attempt.message
                });
                return;
              }
              this.sendJson(res, 200, {
                ok: true,
                text: attempt.text,
                ...imageFallbackUsed2 ? { imageFallbackUsed: true } : {},
                ...attempt.reasoning ? { reasoning: attempt.reasoning } : {},
                finishReason: attempt.finishReason,
                ...attempt.usage ? { usage: attempt.usage } : {},
                model: resolvedModel
              });
              return;
            }
            let jsonMode = currentOpts.responseFormat ? "native" : "prompt-fallback";
            let jsonRetries = 0;
            let lastText = "";
            let lastParseError = "Invalid JSON";
            while (true) {
              if (signal.aborted) {
                this.sendJson(res, 499, { ok: false, code: "ABORTED", error: "Request aborted." });
                return;
              }
              let attempt = await runAttemptWithImageFallback();
              if (!attempt.ok && !attempt.aborted && attempt.code !== "IMAGE_UNSUPPORTED" && jsonMode === "native" && currentOpts.responseFormat && shouldSilentFallbackFromNativeJson(attempt.message, attempt.code, attempt.status)) {
                jsonMode = "prompt-fallback";
                const { responseFormat: _stripped, ...restOpts } = currentOpts;
                currentOpts = {
                  ...restOpts,
                  system: appendStrongJsonSystemPrompt(restOpts.system, structuredSpec.jsonSchema)
                };
                attempt = await runAttemptWithImageFallback();
              }
              if (!attempt.ok) {
                const status = attempt.aborted ? 499 : attempt.code === "IMAGE_UNSUPPORTED" ? 400 : 502;
                this.sendJson(res, status, {
                  ok: false,
                  code: attempt.code,
                  error: attempt.message
                });
                return;
              }
              lastText = attempt.text;
              const parsed = parseStrictJsonOutput(attempt.text);
              if (parsed.ok) {
                this.sendJson(res, 200, {
                  ok: true,
                  text: parsed.normalizedText,
                  parsedJson: parsed.value,
                  jsonMode,
                  jsonRetries,
                  ...imageFallbackUsed2 ? { imageFallbackUsed: true } : {},
                  ...attempt.reasoning ? { reasoning: attempt.reasoning } : {},
                  finishReason: attempt.finishReason,
                  ...attempt.usage ? { usage: attempt.usage } : {},
                  model: resolvedModel
                });
                return;
              }
              lastParseError = parsed.error;
              if (jsonRetries >= structuredSpec.maxRetries) {
                this.sendJson(res, 502, {
                  ok: false,
                  code: "LLM_INVALID_JSON",
                  error: `Model output could not be parsed as valid JSON after ${jsonRetries} retries (${lastParseError}).`,
                  jsonRetries,
                  ...imageFallbackUsed2 ? { imageFallbackUsed: true } : {},
                  lastText
                });
                return;
              }
              jsonRetries += 1;
              currentOpts = {
                ...currentOpts,
                system: appendStrongJsonSystemPrompt(currentOpts.system, structuredSpec.jsonSchema),
                messages: [
                  ...currentOpts.messages,
                  {
                    role: "assistant",
                    id: randomUUID(),
                    content: [{ type: "text", text: attempt.text || "(empty response)" }],
                    source: {
                      kind: "model",
                      provider: resolvedModel.provider,
                      model: resolvedModel.model
                    }
                  },
                  {
                    role: "user",
                    content: [
                      {
                        type: "text",
                        text: `Your previous output could not be parsed as valid JSON (JSON.parse error: ${lastParseError}). Please output ONLY valid JSON with no markdown fences, no commentary, and no extra text. \u4EC5\u8F93\u51FA\u5408\u6CD5 JSON\uFF0C\u7981\u6B62 Markdown \u4EE3\u7801\u5757\u6216\u4EFB\u4F55\u89E3\u91CA\u6587\u5B57\u3002`
                      }
                    ]
                  }
                ]
              };
            }
          }
          this.setCorsHeaders(res);
          res.writeHead(200, {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive"
          });
          const sendSse = (payload) => {
            if (!res.writableEnded) {
              res.write(`data: ${JSON.stringify(payload)}

`);
            }
          };
          let text = "";
          let reasoning = "";
          let finishReason = "stop";
          let usage;
          let streamOpts = genOpts;
          let imageFallbackUsed = false;
          const runStreamPass = async () => {
            let emittedAny = false;
            try {
              for await (const chunk of llm.stream(streamOpts)) {
                if (signal.aborted || res.writableEnded) break;
                if (!chunk || typeof chunk !== "object") continue;
                if (chunk.type === "text-delta" && typeof chunk.text === "string") {
                  emittedAny = true;
                  text += chunk.text;
                  sendSse({ type: "text-delta", text: chunk.text });
                } else if (chunk.type === "reasoning-delta" && typeof chunk.text === "string") {
                  emittedAny = true;
                  reasoning += chunk.text;
                  sendSse({ type: "reasoning-delta", text: chunk.text });
                } else if (chunk.type === "usage" && chunk.usage) {
                  usage = chunk.usage;
                  sendSse({ type: "usage", usage });
                } else if (chunk.type === "finish" && chunk.reason) {
                  finishReason = chunk.reason.kind || "stop";
                  if (finishReason === "error" || finishReason === "aborted") {
                    return {
                      ok: false,
                      code: chunk.reason.failure?.code || "LLM_ERROR",
                      message: chunk.reason.failure?.message || `LLM finished with ${finishReason}`,
                      status: chunk.reason.failure?.status,
                      emittedAny
                    };
                  }
                }
              }
              return { ok: true };
            } catch (err) {
              const rec = err;
              return {
                ok: false,
                code: typeof rec?.code === "string" ? rec.code : "LLM_STREAM_ERROR",
                message: err instanceof Error ? err.message : String(err),
                status: typeof rec?.status === "number" ? rec.status : void 0,
                emittedAny
              };
            }
          };
          try {
            let pass = await runStreamPass();
            if (!pass.ok && !pass.emittedAny && !signal.aborted && messagesHaveImages(streamOpts.messages) && isImageUnsupportedError(pass.message, pass.code, pass.status)) {
              if (!allowImageFallback) {
                sendSse({
                  type: "error",
                  code: "IMAGE_UNSUPPORTED",
                  error: pass.message
                });
                res.end();
                return;
              }
              imageFallbackUsed = true;
              streamOpts = stripImagesFromLlmOptions(streamOpts);
              pass = await runStreamPass();
            }
            if (!pass.ok) {
              sendSse({
                type: "error",
                code: pass.code,
                error: pass.message
              });
              res.end();
              return;
            }
            sendSse({
              type: "done",
              text,
              ...imageFallbackUsed ? { imageFallbackUsed: true } : {},
              ...reasoning ? { reasoning } : {},
              finishReason,
              ...usage ? { usage } : {},
              model: resolvedModel
            });
          } finally {
            if (!res.writableEnded) res.end();
          }
          return;
        } finally {
          releaseSlot();
        }
      }
      if (pathname === "/v1/stt/catalog" && method === "GET") {
        if (!await this.checkCapability(res, appId, "stt", "stt.catalog", "Read STT catalog")) {
          return;
        }
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: "DSH speechController (STT) is not available." });
          return;
        }
        const catalog = await speech.catalog();
        this.sendJson(res, 200, { ok: true, catalog });
        return;
      }
      if (pathname === "/v1/stt/transcribe" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.transcribe", "Transcribe audio")) {
          return;
        }
        const speech = getHostService(this.ctx, "speechController");
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: "DSH speechController (STT) is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const audioBase64 = typeof body.audioBase64 === "string" ? body.audioBase64 : typeof body.wavBase64 === "string" ? body.wavBase64 : "";
        if (!audioBase64) {
          this.sendJson(res, 400, { ok: false, error: "audioBase64 (or wavBase64) is required." });
          return;
        }
        const result = await speech.transcribe(
          {
            audioBase64,
            language: typeof body.language === "string" ? body.language : void 0,
            provider: typeof body.provider === "string" ? body.provider : void 0
          },
          signal
        );
        this.sendJson(res, 200, { ok: true, ...result });
        return;
      }
      if (pathname === "/v1/stt/record/start" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordStart", "Start Helper audio recording")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const started = await this.helperManager.micStart();
          this.sendJson(res, 200, started);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/record/level" && method === "GET") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordLevel", "Read Helper audio level")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const level = await this.helperManager.micLevel();
          this.sendJson(res, 200, level);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/record/stop" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordStop", "Stop Helper audio recording")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const stopped = await this.helperManager.micStop();
          const wantsTranscribe = body.transcribe === true;
          if (wantsTranscribe && stopped.wavBase64) {
            const speech = getHostService(this.ctx, "speechController");
            if (!speech) {
              this.sendJson(res, 503, {
                ok: false,
                error: "DSH speechController (STT) is not available.",
                wavBase64: stopped.wavBase64,
                durationMs: stopped.durationMs
              });
              return;
            }
            const tr = await speech.transcribe(
              {
                audioBase64: stopped.wavBase64,
                language: typeof body.language === "string" ? body.language : void 0,
                provider: typeof body.provider === "string" ? body.provider : void 0
              },
              signal
            );
            this.sendJson(res, 200, {
              ok: true,
              wavBase64: stopped.wavBase64,
              durationMs: stopped.durationMs,
              ...tr
            });
            return;
          }
          this.sendJson(res, 200, stopped);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/stt/record/cancel" && method === "POST") {
        if (!await this.checkCapability(res, appId, "stt", "stt.recordCancel", "Cancel Helper audio recording")) {
          return;
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const canceled = await this.helperManager.micCancel();
          this.sendJson(res, 200, canceled);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/open" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const result = await this.openAppFloating(appId, {
            url: typeof body.url === "string" ? body.url : void 0,
            entry: typeof body.entry === "string" ? body.entry : void 0,
            title: typeof body.title === "string" ? body.title : void 0,
            width: typeof body.width === "number" ? body.width : void 0,
            height: typeof body.height === "number" ? body.height : void 0,
            x: typeof body.x === "number" ? body.x : void 0,
            y: typeof body.y === "number" ? body.y : void 0,
            mode: body.mode === "capsule" || body.mode === "panel" ? body.mode : void 0,
            alwaysOnTop: typeof body.alwaysOnTop === "boolean" ? body.alwaysOnTop : void 0,
            resizable: typeof body.resizable === "boolean" ? body.resizable : void 0,
            movable: typeof body.movable === "boolean" ? body.movable : void 0
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/toggle" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        try {
          const result = await this.toggleAppFloating(appId, {
            url: typeof body.url === "string" ? body.url : void 0,
            entry: typeof body.entry === "string" ? body.entry : void 0,
            title: typeof body.title === "string" ? body.title : void 0,
            width: typeof body.width === "number" ? body.width : void 0,
            height: typeof body.height === "number" ? body.height : void 0,
            x: typeof body.x === "number" ? body.x : void 0,
            y: typeof body.y === "number" ? body.y : void 0,
            mode: body.mode === "capsule" || body.mode === "panel" ? body.mode : void 0,
            alwaysOnTop: typeof body.alwaysOnTop === "boolean" ? body.alwaysOnTop : void 0,
            resizable: typeof body.resizable === "boolean" ? body.resizable : void 0,
            movable: typeof body.movable === "boolean" ? body.movable : void 0
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/resize" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        const body = await this.readJsonBody(req);
        const width = Number(body.width);
        const height = Number(body.height);
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
          this.sendJson(res, 400, { ok: false, error: "Valid positive width and height are required." });
          return;
        }
        try {
          const result = await this.helperManager.floatingResize({
            appId,
            width,
            height,
            animate: typeof body.animate === "boolean" ? body.animate : true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/floating/close" && method === "POST") {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: "DSH App Center Helper is unavailable." });
          return;
        }
        try {
          const result = await this.closeAppFloating(appId);
          this.sendJson(res, 200, result);
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      if (pathname === "/v1/tts/synthesize" && method === "POST") {
        if (!await this.checkCapability(res, appId, "tts", "tts.synthesize", "Synthesize speech")) {
          return;
        }
        const tts = getHostService(this.ctx, "textToSpeech");
        if (!tts) {
          this.sendJson(res, 503, { ok: false, error: "DSH textToSpeech (TTS) is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const text = typeof body.text === "string" ? body.text.trim() : "";
        if (!text) {
          this.sendJson(res, 400, { ok: false, error: "text is required." });
          return;
        }
        const voice = typeof body.voice === "string" ? body.voice : void 0;
        const format = body.format === "pcm" ? "pcm" : "wav";
        const spec = tts.resolve({ text, voice });
        const raw = await tts.synthesize(spec, signal);
        const { pcm, sampleRate } = await collectTtsBytes(raw);
        const outputBytes = format === "pcm" ? pcm : wrapPcm16AsWav(pcm, sampleRate, 1);
        this.sendJson(res, 200, {
          ok: true,
          audioBase64: outputBytes.toString("base64"),
          mimeType: format === "pcm" ? "audio/pcm" : "audio/wav",
          sampleRate,
          format
        });
        return;
      }
      if (pathname === "/v1/cua/status" && method === "GET") {
        const manifest = this.registry.readManifest(appId);
        const computerUse = getHostService(this.ctx, "computerUse");
        const cuaAccess = getHostService(this.ctx, "cuaAccess");
        this.sendJson(res, 200, {
          ok: true,
          available: Boolean(cuaAccess || computerUse?.providerName),
          providerName: computerUse?.providerName ?? (cuaAccess ? "cuaAccess" : null),
          enabledInManifest: Boolean(manifest?.capabilities?.cua),
          policy: manifest?.permissions?.cuaPolicy ?? "ask"
        });
        return;
      }
      if (pathname === "/v1/cua/run" && method === "POST") {
        const body = await this.readJsonBody(req);
        const actionName = typeof body.action === "string" && body.action.trim() ? body.action.trim() : "cua_run_code";
        const codePreview = typeof body.code === "string" ? body.code.trim().slice(0, 140) : actionName;
        const summary = `Requesting macOS GUI automation (${actionName}): ${codePreview}`;
        if (!await this.checkCapability(res, appId, "cua", actionName, summary, body)) {
          return;
        }
        const cuaAccess = getHostService(this.ctx, "cuaAccess");
        const mcpManager = getHostService(this.ctx, "mcpManager");
        if (cuaAccess?.runCode && typeof body.code === "string") {
          const result = await cuaAccess.runCode(body.code, body);
          this.sendJson(res, 200, { ok: true, result });
          return;
        }
        if (cuaAccess?.run) {
          const result = await cuaAccess.run(body);
          this.sendJson(res, 200, { ok: true, result });
          return;
        }
        if (mcpManager?.callTool) {
          const result = await mcpManager.callTool("cua", actionName, body);
          this.sendJson(res, 200, { ok: true, result });
          return;
        }
        this.sendJson(res, 503, {
          ok: false,
          error: "DSH CUA provider is not enabled or available in this Desktop session."
        });
        return;
      }
      if (pathname === "/v1/schedule/list" && method === "GET") {
        if (!await this.checkCapability(res, appId, "schedule", "schedule.list", "List schedules")) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        const schedules = await schedule.list({});
        this.sendJson(res, 200, { ok: true, schedules });
        return;
      }
      if (pathname === "/v1/schedule/create" && method === "POST") {
        if (!await this.checkCapability(res, appId, "schedule", "schedule.create", "Create schedule")) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const result = await schedule.create(body, `app-center:${appId}`, signal);
        this.sendJson(res, 200, { ok: true, result });
        return;
      }
      if (pathname === "/v1/schedule/update" && method === "POST") {
        if (!await this.checkCapability(res, appId, "schedule", "schedule.update", "Update schedule")) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        const body = await this.readJsonBody(req);
        const id = typeof body.id === "string" ? body.id.trim() : "";
        if (!id) {
          this.sendJson(res, 400, { ok: false, error: "Schedule update requires id." });
          return;
        }
        let patch;
        if (body.patch && typeof body.patch === "object" && !Array.isArray(body.patch)) {
          patch = body.patch;
        } else {
          const { id: _id, action: _action, ...rest } = body;
          patch = rest;
        }
        if (Object.keys(patch).length === 0) {
          this.sendJson(res, 400, { ok: false, error: "Schedule update requires a non-empty patch." });
          return;
        }
        const result = await schedule.edit(
          { id, action: "update", patch },
          `app-center:${appId}`,
          signal
        );
        this.sendJson(res, 200, { ok: true, result });
        return;
      }
      const scheduleIdMatch = /^\/v1\/schedule\/([^/]+)$/.exec(pathname);
      if (scheduleIdMatch && (method === "DELETE" || method === "PATCH")) {
        const id = decodeURIComponent(scheduleIdMatch[1]);
        if (!await this.checkCapability(res, appId, "schedule", `schedule.${method.toLowerCase()}`, `Modify schedule ${id}`)) {
          return;
        }
        const schedule = getHostService(this.ctx, "schedule");
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: "DSH schedule service is not available." });
          return;
        }
        let result;
        if (method === "DELETE") {
          result = await schedule.edit(
            { id, action: "delete" },
            `app-center:${appId}`,
            signal
          );
        } else {
          const body = await this.readJsonBody(req);
          const patch = body.patch && typeof body.patch === "object" && !Array.isArray(body.patch) ? body.patch : (() => {
            const { id: _id, action: _action, ...rest } = body;
            return rest;
          })();
          if (Object.keys(patch).length === 0) {
            this.sendJson(res, 400, { ok: false, error: "Schedule patch requires at least one field." });
            return;
          }
          result = await schedule.edit(
            { id, action: "update", patch },
            `app-center:${appId}`,
            signal
          );
        }
        this.sendJson(res, 200, { ok: true, id, result });
        return;
      }
      if (pathname === "/v1/skills/list" && method === "GET") {
        if (!await this.checkCapability(res, appId, "skills", "skills.list", "List skills")) {
          return;
        }
        const skillSvc = getHostService(this.ctx, "skill") ?? getHostService(this.ctx, "skills");
        const skills = skillSvc?.list ? await skillSvc.list() : skillSvc?.snapshot ? await skillSvc.snapshot() : [];
        this.sendJson(res, 200, { ok: true, skills });
        return;
      }
      if (pathname === "/v1/mcp/list" && method === "GET") {
        if (!await this.checkCapability(res, appId, "mcp", "mcp.list", "List MCP servers")) {
          return;
        }
        const mcpManager = getHostService(this.ctx, "mcpManager");
        const servers = mcpManager?.list ? await mcpManager.list() : mcpManager?.listServers ? await mcpManager.listServers() : mcpManager?.servers ?? [];
        this.sendJson(res, 200, { ok: true, servers });
        return;
      }
      if (pathname === "/v1/system/pick-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const result = await systemPickFile({
          title: typeof body.title === "string" ? body.title : void 0,
          multiple: body.multiple === true,
          directories: body.directories === true,
          canChooseDirectories: body.canChooseDirectories === true,
          files: typeof body.files === "boolean" ? body.files : void 0,
          allowedExtensions: Array.isArray(body.allowedExtensions) ? body.allowedExtensions.map(String) : void 0,
          extensions: Array.isArray(body.extensions) ? body.extensions.map(String) : void 0,
          defaultDir: typeof body.defaultDir === "string" ? body.defaultDir : void 0
        });
        this.sendJson(res, 200, result);
        return;
      }
      if (pathname === "/v1/system/save-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const result = await systemSaveFile({
          title: typeof body.title === "string" ? body.title : void 0,
          defaultName: typeof body.defaultName === "string" ? body.defaultName : void 0,
          defaultDir: typeof body.defaultDir === "string" ? body.defaultDir : void 0
        });
        this.sendJson(res, 200, result);
        return;
      }
      if (pathname === "/v1/system/read-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemReadFile(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            encoding: body.encoding === "base64" ? "base64" : "utf8",
            maxBytes: typeof body.maxBytes === "number" ? body.maxBytes : void 0
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : msg.includes("not found") ? 404 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/write-file" && method === "POST") {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemWriteFile(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            content: typeof body.content === "string" ? body.content : "",
            encoding: body.encoding === "base64" ? "base64" : "utf8"
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/list-dir" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemListDir(appDir, {
            path: typeof body.path === "string" ? body.path : void 0,
            recursive: body.recursive === true,
            maxDepth: typeof body.maxDepth === "number" ? body.maxDepth : void 0,
            includeHidden: body.includeHidden === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/delete-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemDeleteFile(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            recursive: body.recursive === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") || msg.includes("Refusing") ? 403 : msg.includes("not found") ? 404 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/rename-file" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemRenameFile(appDir, {
            from: typeof body.from === "string" ? body.from : "",
            to: typeof body.to === "string" ? body.to : "",
            overwrite: body.overwrite === true
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") || msg.includes("Refusing") ? 403 : msg.includes("not found") ? 404 : msg.includes("already exists") ? 409 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/mkdir" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = systemMkdir(appDir, {
            path: typeof body.path === "string" ? body.path : "",
            recursive: body.recursive !== false
          });
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/reveal-in-finder" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = await systemRevealInFinder(
            appDir,
            typeof body.path === "string" ? body.path : ""
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : msg.includes("not found") ? 404 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/system/open-external" && method === "POST") {
        const body = await this.readJsonBody(req);
        const appDir = this.registry.getAppDir(appId);
        try {
          const result = await systemOpenExternal(
            appDir,
            typeof body.url === "string" ? body.url : typeof body.path === "string" ? body.path : ""
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Access denied") ? 403 : 400;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      if (pathname === "/v1/net/fetch" && method === "POST") {
        const body = await this.readJsonBody(req);
        const targetUrl = typeof body.url === "string" ? body.url.trim() : "";
        if (!targetUrl) {
          this.sendJson(res, 400, { ok: false, error: "url is required." });
          return;
        }
        try {
          const result = await netFetchProxy(
            {
              url: targetUrl,
              method: typeof body.method === "string" ? body.method : "GET",
              headers: body.headers && typeof body.headers === "object" && !Array.isArray(body.headers) ? body.headers : void 0,
              body: typeof body.body === "string" ? body.body : void 0,
              responseType: body.responseType === "base64" ? "base64" : "text",
              timeoutMs: typeof body.timeoutMs === "number" ? body.timeoutMs : void 0
            },
            signal
          );
          this.sendJson(res, 200, result);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          const status = msg.includes("Blocked") || msg.includes("Unsupported protocol") ? 403 : 502;
          this.sendJson(res, status, { ok: false, error: msg });
        }
        return;
      }
      this.sendJson(res, 404, { ok: false, error: `Route not found: ${method} ${pathname}` });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.sendJson(res, 500, { ok: false, error: message });
    } finally {
      res.removeListener("close", onClose);
    }
  }
  /* ---------------- WebSocket Upgrade & Streaming ---------------- */
  handleUpgrade(req, socket) {
    const url = new URL(req.url ?? "/", `http://${this.host}:${this.boundPort || 1}`);
    if (url.pathname !== "/ws") {
      socket.write("HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const auth = this.authenticateRequest(req, url);
    if (!auth) {
      socket.write("HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const wsKey = req.headers["sec-websocket-key"];
    if (typeof wsKey !== "string" || !wsKey) {
      socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const accept = createHash2("sha1").update(wsKey + WS_MAGIC_GUID).digest("base64");
    socket.write(
      [
        "HTTP/1.1 101 Switching Protocols",
        "Upgrade: websocket",
        "Connection: Upgrade",
        `Sec-WebSocket-Accept: ${accept}`,
        "",
        ""
      ].join("\r\n")
    );
    const client = new WsClient(
      socket,
      auth.appId,
      (c, text) => {
        void this.handleWsMessage(c, text);
      },
      (c) => {
        this.wsClients.delete(c);
      }
    );
    this.wsClients.add(client);
    client.sendJson({ type: "ready", appId: auth.appId });
    const initialSessionId = (url.searchParams.get("sessionId") ?? "").trim();
    if (initialSessionId) {
      void this.handleWsMessage(
        client,
        JSON.stringify({ type: "subscribe", sessionId: initialSessionId })
      );
    }
  }
  async handleWsMessage(client, rawText) {
    let msg;
    try {
      msg = JSON.parse(rawText);
    } catch {
      client.sendJson({ type: "error", error: "Invalid JSON frame" });
      return;
    }
    if (msg.type === "ping") {
      client.sendJson({ type: "pong", ts: Date.now() });
      return;
    }
    if (msg.type === "unsubscribe" && typeof msg.sessionId === "string") {
      client.removeSubscription(msg.sessionId);
      client.sendJson({ type: "unsubscribed", sessionId: msg.sessionId });
      return;
    }
    if (msg.type === "subscribe" && typeof msg.sessionId === "string") {
      const sessionId = msg.sessionId;
      if (client.hasSubscription(sessionId)) {
        client.sendJson({ type: "subscribed", sessionId });
        return;
      }
      const verdict = await this.permissions.authorize({
        appId: client.appId,
        capability: "agent",
        action: "agent.subscribe",
        summary: `Subscribe to session ${sessionId}`
      });
      if (!verdict.allowed) {
        client.sendJson({ type: "error", sessionId, error: verdict.error });
        return;
      }
      if (!await this.verifySessionBelongsToApp(client.appId, sessionId)) {
        client.sendJson({
          type: "error",
          sessionId,
          error: `Session "${sessionId}" does not belong to app "${client.appId}".`
        });
        return;
      }
      const controller = getHostService(this.ctx, "sessionController");
      if (!controller) {
        client.sendJson({ type: "error", sessionId, error: "sessionController unavailable" });
        return;
      }
      const ac = new AbortController();
      let timer = null;
      client.setSubscription(sessionId, () => {
        ac.abort();
        if (timer) clearInterval(timer);
      });
      client.sendJson({ type: "subscribed", sessionId });
      let lastSerialized = "";
      const pushState = async () => {
        if (ac.signal.aborted) return;
        try {
          const state = await controller.state({ sessionId }, ac.signal);
          const serialized = JSON.stringify(state);
          if (serialized !== lastSerialized) {
            lastSerialized = serialized;
            client.sendJson({ type: "state", sessionId, state });
          }
        } catch {
        }
      };
      const startPollingFallback = () => {
        if (ac.signal.aborted || timer !== null) return;
        timer = setInterval(() => {
          void pushState();
        }, this.wsPollIntervalMs);
        if (typeof timer.unref === "function") timer.unref();
      };
      let livePendingContextInjections = [];
      let liveTurnStartTsMs;
      let liveHasExplicitTurnStart = false;
      let liveStepStartTsMs;
      let liveInjectionCounter = 0;
      const emitSessionEvent = (ev) => {
        const unwrapped = unwrapSessionEvent(ev);
        if (!unwrapped) {
          client.sendJson({ type: "event", sessionId, event: ev });
          return;
        }
        const evType = typeof unwrapped.type === "string" ? unwrapped.type : "";
        const data = unwrapped.data && typeof unwrapped.data === "object" ? unwrapped.data : unwrapped;
        const evTsMs = parseEventTimestampMs(unwrapped, data);
        let turnDurationMs;
        if (evType === "turn/end" || evType === "turn/ended" || evType === "turn/completed" || evType === "turn.end" || evType === "turn.completed" || evType === "turn/finished") {
          turnDurationMs = parseNonNegativeDurationMs(
            data.turnDurationMs,
            data.durationMs,
            data.duration_ms,
            data.elapsedMs,
            unwrapped.turnDurationMs,
            unwrapped.durationMs,
            unwrapped.duration_ms,
            unwrapped.elapsedMs
          ) ?? (liveTurnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= liveTurnStartTsMs ? Math.round(evTsMs - liveTurnStartTsMs) : void 0);
          liveHasExplicitTurnStart = false;
          liveStepStartTsMs = void 0;
        }
        client.sendJson({
          type: "event",
          sessionId,
          event: ev,
          ...turnDurationMs !== void 0 ? { turnDurationMs } : {}
        });
        const seqTag = typeof unwrapped.seq === "number" ? String(unwrapped.seq) : String(++liveInjectionCounter);
        const injections = extractContextInjectionsFromEvent(unwrapped, `ctx-${seqTag}`);
        if (injections.length > 0) {
          livePendingContextInjections.push(...injections);
        }
        if (evType === "turn/start" || evType === "turn/started" || evType === "turn.start" || evType === "turn.started") {
          if (evTsMs !== void 0) {
            liveTurnStartTsMs = evTsMs;
            liveHasExplicitTurnStart = true;
            liveStepStartTsMs = void 0;
          }
          return;
        }
        if (evType === "step/start" || evType === "step/started" || evType === "step.start" || evType === "step.started") {
          if (evTsMs !== void 0) {
            liveStepStartTsMs = evTsMs;
          }
          return;
        }
        if (evType === "step/end" || evType === "step/ended" || evType === "step/completed" || evType === "step.end") {
          liveStepStartTsMs = void 0;
          return;
        }
        if (evType === "user/message") {
          const toolResults = extractToolResultsFromEvent(unwrapped);
          if (toolResults.length === 0 && evTsMs !== void 0 && !liveHasExplicitTurnStart) {
            liveTurnStartTsMs = evTsMs;
          }
          return;
        }
        if (evType === "assistant/message") {
          const extracted = extractMessageFromEvent(unwrapped);
          if (extracted) {
            const contextInjections = livePendingContextInjections.length > 0 ? livePendingContextInjections : void 0;
            livePendingContextInjections = [];
            const reasoningDurationMs = extracted.reasoning ? parseNonNegativeDurationMs(
              data.reasoningDurationMs,
              unwrapped.reasoningDurationMs
            ) ?? (liveStepStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= liveStepStartTsMs ? Math.round(evTsMs - liveStepStartTsMs) : void 0) : void 0;
            liveStepStartTsMs = void 0;
            const durationMs = liveTurnStartTsMs !== void 0 && evTsMs !== void 0 && evTsMs >= liveTurnStartTsMs ? Math.round(evTsMs - liveTurnStartTsMs) : void 0;
            client.sendJson({
              type: "message",
              sessionId,
              role: "assistant",
              text: extracted.text,
              ...extracted.reasoning ? { reasoning: extracted.reasoning } : {},
              ...reasoningDurationMs !== void 0 ? { reasoningDurationMs } : {},
              ...extracted.tools ? { tools: extracted.tools } : {},
              ...contextInjections ? { contextInjections } : {},
              ...durationMs !== void 0 ? { durationMs } : {},
              event: unwrapped
            });
          }
        }
      };
      await pushState();
      if (typeof controller.follow === "function") {
        void (async () => {
          try {
            for await (const frame of controller.follow(
              {
                address: { kind: "session", sessionId },
                assistantStream: true
              },
              ac.signal
            )) {
              if (ac.signal.aborted) break;
              if (!frame || typeof frame !== "object") continue;
              const fType = frame.type;
              if (fType === "snapshot") {
                const records = Array.isArray(frame.records) ? frame.records : [];
                const { messages, lastAssistantText } = extractMessagesFromRecords(records);
                client.sendJson({
                  type: "snapshot",
                  sessionId,
                  cursor: frame.cursor ?? 0,
                  records,
                  projections: frame.projections,
                  state: frame.state,
                  messages,
                  lastAssistantText
                });
              } else if (fType === "assistant-stream") {
                const inner = frame.frame && typeof frame.frame === "object" ? frame.frame : frame;
                const chunk = inner.chunk ?? frame.chunk;
                const { text, reasoning, kind } = classifyStreamChunk(chunk);
                client.sendJson({
                  type: "delta",
                  sessionId,
                  frame: inner,
                  chunk,
                  text,
                  ...reasoning ? { reasoning } : {},
                  ...kind ? { kind } : {}
                });
              } else if (fType === "event") {
                emitSessionEvent(frame.event ?? frame);
              } else {
                client.sendJson({ type: "event", sessionId, event: frame });
              }
            }
          } catch {
          } finally {
            if (!ac.signal.aborted) {
              startPollingFallback();
            }
          }
        })();
      } else {
        let attachedStream = false;
        if (typeof controller.observeEvent === "function") {
          attachedStream = true;
          void (async () => {
            try {
              for await (const item of controller.observeEvent(
                { address: { kind: "session", sessionId } },
                ac.signal
              )) {
                if (ac.signal.aborted) break;
                if (item && typeof item === "object" && item.type === "ready") continue;
                if (item && typeof item === "object" && item.type === "event" && "event" in item) {
                  emitSessionEvent(item.event);
                } else {
                  emitSessionEvent(item);
                }
              }
            } catch {
            } finally {
              if (!ac.signal.aborted) {
                startPollingFallback();
              }
            }
          })();
        }
        if (typeof controller.observeState === "function") {
          attachedStream = true;
          void (async () => {
            try {
              for await (const state of controller.observeState({ sessionId }, ac.signal)) {
                if (ac.signal.aborted) break;
                const serialized = JSON.stringify(state);
                if (serialized !== lastSerialized) {
                  lastSerialized = serialized;
                  client.sendJson({ type: "state", sessionId, state });
                }
              }
            } catch {
            } finally {
              if (!ac.signal.aborted) {
                startPollingFallback();
              }
            }
          })();
        }
        if (!attachedStream) {
          startPollingFallback();
        }
      }
    }
  }
};

// src/host/helper-manager.ts
import { spawn as spawn2, spawnSync as spawnSync3 } from "node:child_process";
import { createHash as createHash3, randomBytes as randomBytes2, timingSafeEqual as timingSafeEqual2 } from "node:crypto";
import {
  chmodSync as chmodSync4,
  copyFileSync as copyFileSync2,
  existsSync as existsSync6,
  mkdirSync as mkdirSync5,
  readFileSync as readFileSync6,
  rmSync as rmSync4,
  writeFileSync as writeFileSync5
} from "node:fs";
import { dirname as dirname4, join as join6, resolve as resolve6 } from "node:path";
var HELPER_BUNDLE_ID = "com.deepseek.dsh.app-center.helper";
var HELPER_APP_NAME = "DSH App Center Helper.app";
var HELPER_EXECUTABLE_NAME = "dsh-app-helper";
function buildHelperInfoPlist() {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    "<dict>",
    "  <key>CFBundleDevelopmentRegion</key>",
    "  <string>zh_CN</string>",
    "  <key>CFBundleDisplayName</key>",
    "  <string>DSH App Center Helper</string>",
    "  <key>CFBundleExecutable</key>",
    `  <string>${HELPER_EXECUTABLE_NAME}</string>`,
    "  <key>CFBundleIdentifier</key>",
    `  <string>${HELPER_BUNDLE_ID}</string>`,
    "  <key>CFBundleInfoDictionaryVersion</key>",
    "  <string>6.0</string>",
    "  <key>CFBundleName</key>",
    "  <string>DSH App Center Helper</string>",
    "  <key>CFBundlePackageType</key>",
    "  <string>APPL</string>",
    "  <key>CFBundleShortVersionString</key>",
    "  <string>1.0.0</string>",
    "  <key>CFBundleVersion</key>",
    "  <string>1</string>",
    "  <key>LSMinimumSystemVersion</key>",
    "  <string>13.0</string>",
    "  <key>LSUIElement</key>",
    "  <true/>",
    "  <key>NSHighResolutionCapable</key>",
    "  <true/>",
    "  <key>NSMicrophoneUsageDescription</key>",
    "  <string>DeepSeek Harness APP \u4E2D\u5FC3\u901A\u8FC7\u5E38\u9A7B\u52A9\u624B\u7EDF\u4E00\u91C7\u96C6\u8BED\u97F3\u8F93\u5165\uFF0C\u6388\u6743\u4E00\u6B21\u5373\u53EF\u4F9B\u6240\u6709 APP \u4F7F\u7528\u3002</string>",
    "</dict>",
    "</plist>",
    ""
  ].join("\n");
}
function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 1) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
var HelperManager = class {
  dataDir;
  pluginRoot;
  helperDir;
  bundlePath;
  runtimeFilePath;
  tokenFilePath;
  helperBinaryPath;
  skipCodesign;
  disabled;
  fetchImpl;
  mockControlBaseUrl;
  mockToken;
  bridgeUrl = "";
  child = null;
  lastConflicts = [];
  ensureInFlight = null;
  constructor(options) {
    this.dataDir = resolve6(options.dataDir);
    this.pluginRoot = resolve6(options.pluginRoot);
    this.helperDir = join6(this.dataDir, "helper");
    this.bundlePath = join6(this.helperDir, HELPER_APP_NAME);
    this.runtimeFilePath = join6(this.dataDir, "helper-runtime.json");
    this.tokenFilePath = join6(this.dataDir, "helper-token");
    this.helperBinaryPath = resolve6(
      options.helperBinaryPath ?? join6(this.pluginRoot, "native", "bin", HELPER_EXECUTABLE_NAME)
    );
    this.skipCodesign = options.skipCodesign === true;
    this.disabled = options.disabled ?? ((process.env.DSH_APP_CENTER_DISABLE_HELPER === "1" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1") && process.env.DSH_APP_CENTER_ENABLE_HELPER !== "1" && !options.mockControlBaseUrl);
    this.fetchImpl = options.fetchImpl ?? globalThis.fetch.bind(globalThis);
    this.mockControlBaseUrl = options.mockControlBaseUrl?.replace(/\/+$/, "");
    this.mockToken = options.mockToken;
  }
  setBridgeUrl(url) {
    this.bridgeUrl = url.replace(/\/+$/, "");
  }
  getHelperToken() {
    if (this.mockToken) return this.mockToken;
    if (existsSync6(this.tokenFilePath)) {
      try {
        const existing = readFileSync6(this.tokenFilePath, "utf8").trim();
        if (existing.length >= 24) return existing;
      } catch {
      }
    }
    const token = randomBytes2(32).toString("base64url");
    mkdirSync5(dirname4(this.tokenFilePath), { recursive: true });
    writeFileSync5(this.tokenFilePath, token + "\n", { encoding: "utf8", mode: 384 });
    try {
      chmodSync4(this.tokenFilePath, 384);
    } catch {
    }
    return token;
  }
  verifyHelperToken(candidate) {
    if (typeof candidate !== "string" || !candidate) return false;
    const expected = this.getHelperToken();
    const a = Buffer.from(expected, "utf8");
    const b = Buffer.from(candidate, "utf8");
    if (a.length !== b.length) return false;
    return timingSafeEqual2(a, b);
  }
  getLastHotkeyConflicts() {
    return [...this.lastConflicts];
  }
  getExpectedBinarySha() {
    const shaFile = `${this.helperBinaryPath}.sha256`;
    if (existsSync6(shaFile)) {
      try {
        const recorded = readFileSync6(shaFile, "utf8").trim();
        if (recorded) return recorded;
      } catch {
      }
    }
    if (!existsSync6(this.helperBinaryPath)) return null;
    try {
      return createHash3("sha256").update(readFileSync6(this.helperBinaryPath)).digest("hex");
    } catch {
      return null;
    }
  }
  getInstalledBinarySha() {
    const shaPath = join6(this.bundlePath, "Contents", "Resources", "binary.sha256");
    if (!existsSync6(shaPath)) return null;
    try {
      return readFileSync6(shaPath, "utf8").trim() || null;
    } catch {
      return null;
    }
  }
  isInstalled() {
    if (this.mockControlBaseUrl) return true;
    return existsSync6(
      join6(this.bundlePath, "Contents", "MacOS", HELPER_EXECUTABLE_NAME)
    );
  }
  /**
   * Installs or updates `DSH App Center Helper.app` ONLY when missing or when
   * `dsh-app-helper` SHA-256 changes. Never re-signs an up-to-date Helper bundle.
   */
  ensureInstalled(options) {
    if (this.mockControlBaseUrl) {
      return { installed: true, updated: false, binarySha: "mock-sha" };
    }
    if (process.platform !== "darwin") {
      return { installed: false, updated: false, error: "Helper App is macOS-only." };
    }
    if (!existsSync6(this.helperBinaryPath)) {
      return {
        installed: false,
        updated: false,
        error: `Helper binary not found at ${this.helperBinaryPath}. Run ./native/build.sh first.`
      };
    }
    const expectedSha = this.getExpectedBinarySha() ?? "";
    const installedSha = this.getInstalledBinarySha();
    const execPath = join6(this.bundlePath, "Contents", "MacOS", HELPER_EXECUTABLE_NAME);
    if (!options?.force && existsSync6(execPath) && installedSha && installedSha === expectedSha) {
      return { installed: true, updated: false, binarySha: installedSha };
    }
    this.stopLocalProcess();
    mkdirSync5(this.helperDir, { recursive: true });
    if (existsSync6(this.bundlePath)) {
      rmSync4(this.bundlePath, { recursive: true, force: true });
    }
    const contentsDir = join6(this.bundlePath, "Contents");
    const macosDir = join6(contentsDir, "MacOS");
    const resourcesDir = join6(contentsDir, "Resources");
    mkdirSync5(macosDir, { recursive: true });
    mkdirSync5(resourcesDir, { recursive: true });
    copyFileSync2(this.helperBinaryPath, execPath);
    chmodSync4(execPath, 493);
    writeFileSync5(join6(contentsDir, "Info.plist"), buildHelperInfoPlist(), "utf8");
    writeFileSync5(join6(resourcesDir, "binary.sha256"), expectedSha + "\n", "utf8");
    if (!this.skipCodesign && process.platform === "darwin") {
      const sign = spawnSync3(
        "/usr/bin/codesign",
        ["--force", "--deep", "--sign", "-", this.bundlePath],
        { encoding: "utf8", timeout: 3e4 }
      );
      if (sign.status !== 0) {
        return {
          installed: false,
          updated: false,
          error: `codesign failed for Helper App: ${(sign.stderr || sign.stdout || "unknown").trim()}`
        };
      }
    }
    return { installed: true, updated: true, binarySha: expectedSha };
  }
  readRuntimeFile() {
    if (!existsSync6(this.runtimeFilePath)) return null;
    try {
      const raw = JSON.parse(readFileSync6(this.runtimeFilePath, "utf8"));
      if (typeof raw.pid === "number" && typeof raw.port === "number" && raw.port > 0 && typeof raw.token === "string" && raw.token.length > 0) {
        return raw;
      }
      return null;
    } catch {
      return null;
    }
  }
  async probeHealth(baseUrl, token) {
    try {
      const ac = new AbortController();
      const timer = setTimeout(() => ac.abort(), 1500);
      try {
        const res = await this.fetchImpl(`${baseUrl}/helper/health`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
          signal: ac.signal
        });
        if (!res.ok) return null;
        return await res.json();
      } finally {
        clearTimeout(timer);
      }
    } catch {
      return null;
    }
  }
  stopLocalProcess() {
    if (this.child && !this.child.killed && this.child.exitCode === null) {
      try {
        this.child.kill("SIGTERM");
      } catch {
      }
      this.child = null;
    }
    const existing = this.readRuntimeFile();
    if (existing && isPidAlive(existing.pid)) {
      try {
        process.kill(existing.pid, "SIGTERM");
      } catch {
      }
    }
    if (existsSync6(this.runtimeFilePath)) {
      try {
        rmSync4(this.runtimeFilePath, { force: true });
      } catch {
      }
    }
  }
  async ensureRunning(options) {
    if (this.mockControlBaseUrl) {
      return {
        pid: process.pid,
        port: Number(new URL(this.mockControlBaseUrl).port || 80),
        token: this.getHelperToken(),
        binarySha: "mock-sha"
      };
    }
    if (this.disabled || process.platform !== "darwin") {
      return null;
    }
    if (this.ensureInFlight && !options?.relaunch) {
      return this.ensureInFlight;
    }
    const work = async () => {
      const inst = this.ensureInstalled();
      if (!inst.installed) return null;
      if (options?.relaunch) {
        this.stopLocalProcess();
      } else {
        const existing = this.readRuntimeFile();
        if (existing && isPidAlive(existing.pid) && (!inst.binarySha || !existing.binarySha || existing.binarySha === inst.binarySha)) {
          const health = await this.probeHealth(`http://127.0.0.1:${existing.port}`, existing.token);
          if (health && health.ok) {
            return existing;
          }
        }
      }
      this.stopLocalProcess();
      const execPath = join6(this.bundlePath, "Contents", "MacOS", HELPER_EXECUTABLE_NAME);
      const helperToken = this.getHelperToken();
      mkdirSync5(dirname4(this.runtimeFilePath), { recursive: true });
      const args = [
        "--control-port",
        "0",
        "--bridge-url",
        this.bridgeUrl || "http://127.0.0.1:0",
        "--helper-token",
        helperToken,
        "--runtime-file",
        this.runtimeFilePath,
        ...inst.binarySha ? ["--binary-sha", inst.binarySha] : []
      ];
      const child = spawn2(execPath, args, {
        stdio: ["ignore", "pipe", "ignore"],
        detached: false
      });
      this.child = child;
      child.once("exit", () => {
        if (this.child === child) this.child = null;
      });
      let stdoutBuf = "";
      let stdoutReady = null;
      child.stdout?.on("data", (chunk) => {
        stdoutBuf += typeof chunk === "string" ? chunk : chunk.toString("utf8");
        for (const line of stdoutBuf.split(/\r?\n/)) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) continue;
          try {
            const parsed = JSON.parse(trimmed);
            if (typeof parsed.port === "number" && parsed.port > 0) {
              stdoutReady = {
                pid: typeof parsed.pid === "number" ? parsed.pid : child.pid ?? 0,
                port: parsed.port,
                token: typeof parsed.token === "string" && parsed.token ? parsed.token : helperToken,
                binarySha: parsed.binarySha ?? inst.binarySha,
                capabilities: parsed.capabilities
              };
            }
          } catch {
          }
        }
      });
      const deadline = Date.now() + 6e3;
      while (Date.now() < deadline) {
        if (child.exitCode !== null) break;
        const candidate = stdoutReady ?? this.readRuntimeFile();
        if (candidate && candidate.port > 0) {
          const health = await this.probeHealth(
            `http://127.0.0.1:${candidate.port}`,
            candidate.token || helperToken
          );
          if (health && health.ok) {
            return { ...candidate, token: candidate.token || helperToken };
          }
        }
        await new Promise((r) => setTimeout(r, 80));
      }
      return null;
    };
    this.ensureInFlight = work().finally(() => {
      this.ensureInFlight = null;
    });
    return this.ensureInFlight;
  }
  async requestHelper(method, path, body) {
    let baseUrl = this.mockControlBaseUrl;
    let token = this.getHelperToken();
    if (!baseUrl) {
      const rt = await this.ensureRunning();
      if (!rt) {
        throw new Error(
          this.disabled ? "DSH App Center Helper is disabled in this environment." : "DSH App Center Helper is unavailable. Ensure native/bin/dsh-app-helper is built."
        );
      }
      baseUrl = `http://127.0.0.1:${rt.port}`;
      token = rt.token || token;
    }
    const headers = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    };
    let serialized;
    if (body !== void 0) {
      headers["Content-Type"] = "application/json";
      serialized = JSON.stringify(body);
    }
    const res = await this.fetchImpl(`${baseUrl}${path}`, {
      method,
      headers,
      body: serialized
    });
    const text = await res.text();
    let parsed = {};
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = { raw: text };
      }
    }
    if (!res.ok) {
      const errMsg = typeof parsed.error === "string" ? parsed.error : `Helper HTTP ${res.status} on ${method} ${path}`;
      throw new Error(errMsg);
    }
    return parsed;
  }
  async getStatus(options) {
    if (this.mockControlBaseUrl) {
      try {
        const h = await this.requestHelper("GET", "/helper/health");
        return {
          installed: true,
          running: Boolean(h.ok),
          pid: typeof h.pid === "number" ? h.pid : process.pid,
          port: Number(new URL(this.mockControlBaseUrl).port || 80),
          bundlePath: this.bundlePath,
          binarySha: "mock-sha",
          micPermission: h.micPermission ?? "unknown",
          accessibilityTrusted: Boolean(h.accessibilityTrusted),
          hotkeys: Array.isArray(h.hotkeys) ? h.hotkeys.map(
            (item) => item && typeof item === "object" && "id" in item ? String(item.id ?? "") : String(item)
          ) : [],
          floatingPanels: Array.isArray(h.floatingPanels) ? h.floatingPanels.map(
            (item) => item && typeof item === "object" && "appId" in item ? String(item.appId ?? "") : String(item)
          ) : [],
          hotkeyConflicts: this.getLastHotkeyConflicts()
        };
      } catch (err) {
        return {
          installed: true,
          running: false,
          bundlePath: this.bundlePath,
          hotkeyConflicts: this.getLastHotkeyConflicts(),
          error: err instanceof Error ? err.message : String(err)
        };
      }
    }
    if (options?.ensure) {
      const inst = this.ensureInstalled();
      if (!inst.installed) {
        return {
          installed: false,
          running: false,
          bundlePath: this.bundlePath,
          hotkeyConflicts: this.getLastHotkeyConflicts(),
          error: inst.error
        };
      }
      await this.ensureRunning({ relaunch: options.relaunch });
    }
    const installed = this.isInstalled();
    const installedSha = this.getInstalledBinarySha() ?? void 0;
    const rt = this.readRuntimeFile();
    if (!rt || !isPidAlive(rt.pid)) {
      return {
        installed,
        running: false,
        bundlePath: this.bundlePath,
        binarySha: installedSha,
        hotkeyConflicts: this.getLastHotkeyConflicts()
      };
    }
    const health = await this.probeHealth(`http://127.0.0.1:${rt.port}`, rt.token);
    if (!health || !health.ok) {
      return {
        installed,
        running: false,
        pid: rt.pid,
        port: rt.port,
        bundlePath: this.bundlePath,
        binarySha: installedSha,
        hotkeyConflicts: this.getLastHotkeyConflicts()
      };
    }
    return {
      installed,
      running: true,
      pid: typeof health.pid === "number" ? health.pid : rt.pid,
      port: rt.port,
      bundlePath: this.bundlePath,
      binarySha: installedSha ?? rt.binarySha,
      micPermission: health.micPermission === "authorized" || health.micPermission === "denied" || health.micPermission === "notDetermined" ? health.micPermission : "unknown",
      accessibilityTrusted: Boolean(health.accessibilityTrusted),
      hotkeys: Array.isArray(health.hotkeys) ? health.hotkeys.map(
        (item) => item && typeof item === "object" && "id" in item ? String(item.id ?? "") : String(item)
      ) : [],
      floatingPanels: Array.isArray(health.floatingPanels) ? health.floatingPanels.map(
        (item) => item && typeof item === "object" && "appId" in item ? String(item.appId ?? "") : String(item)
      ) : [],
      hotkeyConflicts: this.getLastHotkeyConflicts()
    };
  }
  async micStart() {
    return await this.requestHelper("POST", "/helper/mic/start", {});
  }
  async micLevel() {
    return await this.requestHelper("GET", "/helper/mic/level");
  }
  async micStop() {
    return await this.requestHelper("POST", "/helper/mic/stop", {});
  }
  async micCancel() {
    return await this.requestHelper("POST", "/helper/mic/cancel", {});
  }
  async syncHotkeys(bindings) {
    if (this.disabled && !this.mockControlBaseUrl) {
      this.lastConflicts = [];
      return { ok: true, registered: [], conflicts: [] };
    }
    try {
      const res = await this.requestHelper("POST", "/helper/hotkeys/sync", { bindings });
      const conflicts = Array.isArray(res.conflicts) ? res.conflicts : [];
      this.lastConflicts = conflicts;
      return {
        ok: Boolean(res.ok ?? true),
        registered: Array.isArray(res.registered) ? res.registered : [],
        conflicts
      };
    } catch {
      return { ok: false, registered: [], conflicts: this.getLastHotkeyConflicts() };
    }
  }
  async floatingOpen(opts) {
    return await this.requestHelper("POST", "/helper/floating/open", { ...opts });
  }
  async floatingToggle(opts) {
    return await this.requestHelper("POST", "/helper/floating/toggle", { ...opts });
  }
  async floatingResize(opts) {
    return await this.requestHelper("POST", "/helper/floating/resize", { ...opts });
  }
  async floatingClose(appId) {
    return await this.requestHelper("POST", "/helper/floating/close", { appId });
  }
  dispose() {
    if (this.child && !this.child.killed && this.child.exitCode === null) {
      try {
        this.child.kill("SIGTERM");
      } catch {
      }
      this.child = null;
    }
  }
};

// src/host/installer.ts
import { execFile as execFile2, spawnSync as spawnSync4 } from "node:child_process";
import { randomUUID as randomUUID2 } from "node:crypto";
import {
  cpSync as cpSync3,
  existsSync as existsSync8,
  lstatSync,
  mkdirSync as mkdirSync7,
  mkdtempSync as mkdtempSync2,
  readdirSync as readdirSync5,
  readFileSync as readFileSync8,
  realpathSync as realpathSync4,
  rmSync as rmSync6,
  statSync as statSync6,
  utimesSync as utimesSync2,
  writeFileSync as writeFileSync6
} from "node:fs";
import { tmpdir as tmpdir2 } from "node:os";
import { basename as basename4, extname as extname4, isAbsolute as isAbsolute4, join as join8, normalize, relative as relative4, resolve as resolve8, sep as sep4 } from "node:path";
import { promisify as promisify2 } from "node:util";

// src/host/builtins.ts
import {
  cpSync as cpSync2,
  existsSync as existsSync7,
  mkdirSync as mkdirSync6,
  readdirSync as readdirSync4,
  readFileSync as readFileSync7,
  rmSync as rmSync5,
  statSync as statSync5,
  utimesSync
} from "node:fs";
import { join as join7, resolve as resolve7, sep as sep3 } from "node:path";
var MAX_INLINE_ICON_BYTES2 = 128 * 1024;
var MAX_INLINE_RASTER_BYTES = 512 * 1024;
function compareSemver(a, b) {
  const parse = (v) => {
    const clean = String(v || "0.0.0").trim().replace(/^v/i, "");
    const [core, pre = ""] = clean.split("-", 2);
    const parts = core.split(".").map((n) => {
      const num = Number.parseInt(n, 10);
      return Number.isFinite(num) && num >= 0 ? num : 0;
    });
    return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, pre];
  };
  const pa = parse(a);
  const pb = parse(b);
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  if (pa[3] === pb[3]) return 0;
  if (!pa[3]) return 1;
  if (!pb[3]) return -1;
  return pa[3] > pb[3] ? 1 : -1;
}
function readBuiltinIconPreview(dir, iconFile) {
  const absDir = resolve7(dir);
  const readSvg = (rel) => {
    if (!rel.toLowerCase().endsWith(".svg")) return void 0;
    const p = resolve7(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep3)) return void 0;
    if (!existsSync7(p)) return void 0;
    try {
      const st = statSync5(p);
      if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES2) return void 0;
      const content = readFileSync7(p, "utf8");
      if (!content.includes("<svg") || /<script\b/i.test(content)) return void 0;
      return content;
    } catch {
      return void 0;
    }
  };
  const readRaster = (rel) => {
    const lower = rel.toLowerCase();
    const mime = lower.endsWith(".png") ? "image/png" : lower.endsWith(".jpg") || lower.endsWith(".jpeg") ? "image/jpeg" : lower.endsWith(".webp") ? "image/webp" : null;
    if (!mime) return void 0;
    const p = resolve7(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep3)) return void 0;
    if (!existsSync7(p)) return void 0;
    try {
      const st = statSync5(p);
      if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_BYTES) return void 0;
      return `data:${mime};base64,${readFileSync7(p).toString("base64")}`;
    } catch {
      return void 0;
    }
  };
  if (iconFile) {
    const svg = readSvg(iconFile);
    if (svg) return { iconSvg: svg };
    const raster = readRaster(iconFile);
    if (raster) return { iconDataUrl: raster };
  }
  const fbSvg = readSvg("icon.svg");
  if (fbSvg) return { iconSvg: fbSvg };
  const fbPng = readRaster("icon.png");
  if (fbPng) return { iconDataUrl: fbPng };
  return {};
}
function getBuiltinAppsRoot(pluginRoot) {
  return join7(resolve7(pluginRoot), "builtin-apps");
}
function readBuiltinAppManifest(pluginRoot, builtinId) {
  if (!isValidAppId(builtinId)) return null;
  const dir = join7(getBuiltinAppsRoot(pluginRoot), builtinId);
  const manifestPath = join7(dir, "app.json");
  if (!existsSync7(manifestPath)) return null;
  try {
    const raw = JSON.parse(readFileSync7(manifestPath, "utf8"));
    if (!raw || typeof raw !== "object") return null;
    const id = typeof raw.id === "string" && isValidAppId(raw.id) ? raw.id : builtinId;
    const manifest = {
      schemaVersion: 2,
      id,
      name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : id,
      description: typeof raw.description === "string" ? raw.description : "",
      version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "1.0.0",
      icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
      displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" ? raw.displayMode : void 0,
      hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
      category: typeof raw.category === "string" ? raw.category : void 0,
      highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
      runtime: raw.runtime ?? {
        type: "native-shell",
        entry: "ui/index.html",
        window: { width: 1120, height: 740, showOnLaunch: true }
      },
      capabilities: normalizeCapabilities(raw.capabilities),
      permissions: {
        cuaPolicy: raw.permissions?.cuaPolicy ?? "ask"
      }
    };
    return { dir, manifest };
  } catch {
    return null;
  }
}
function listBuiltinApps(registry) {
  const builtinsRoot = getBuiltinAppsRoot(registry.pluginRoot);
  if (!existsSync7(builtinsRoot)) return [];
  const installedIds = registry.listAppIds();
  const installedByBuiltinId = /* @__PURE__ */ new Map();
  for (const appId of installedIds) {
    const m = registry.readManifest(appId);
    if (!m) continue;
    if (m.source?.kind === "builtin" && m.source.builtinId) {
      installedByBuiltinId.set(m.source.builtinId, m);
    } else if (!installedByBuiltinId.has(m.id)) {
      installedByBuiltinId.set(m.id, m);
    }
  }
  const items = [];
  for (const entry of readdirSync4(builtinsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || !isValidAppId(entry.name)) continue;
    const loaded = readBuiltinAppManifest(registry.pluginRoot, entry.name);
    if (!loaded) continue;
    const { dir, manifest } = loaded;
    const installedManifest = installedByBuiltinId.get(entry.name) ?? installedByBuiltinId.get(manifest.id);
    const hasMainView = deriveHasMainView(manifest);
    const suggestedDisplayMode = resolveDisplayMode(manifest, false);
    const { iconSvg, iconDataUrl } = readBuiltinIconPreview(dir, manifest.icon);
    const installedVersion = installedManifest?.version;
    const hasUpdate = Boolean(
      installedManifest && compareSemver(manifest.version, installedVersion ?? "0.0.0") > 0
    );
    items.push({
      id: entry.name,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      category: manifest.category,
      highlights: manifest.highlights,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      capabilities: normalizeCapabilities(manifest.capabilities),
      hasMainView,
      suggestedDisplayMode,
      installed: Boolean(installedManifest),
      installedAppId: installedManifest?.id,
      installedVersion,
      hasUpdate
    });
  }
  return items.sort((a, b) => a.id.localeCompare(b.id));
}
function installBuiltinApp(registry, builtinId, options) {
  const loaded = readBuiltinAppManifest(registry.pluginRoot, builtinId);
  if (!loaded) {
    throw new Error(`Built-in app "${builtinId}" not found.`);
  }
  const { dir: srcDir, manifest: srcManifest } = loaded;
  const appId = options?.targetAppId && isValidAppId(options.targetAppId) ? options.targetAppId : srcManifest.id;
  const appDir = registry.getAppDir(appId);
  const existing = registry.readManifest(appId);
  if (existing && !options?.overwrite) {
    throw new Error(`App "${appId}" is already installed. Pass overwrite: true to reinstall or update.`);
  }
  registry.ensureDataDirs();
  mkdirSync6(appDir, { recursive: true });
  const preserveDirs = /* @__PURE__ */ new Set(["vault", "library", "data", ".dsh-feedback"]);
  for (const entry of readdirSync4(srcDir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    if (existing && preserveDirs.has(entry.name) && existsSync7(join7(appDir, entry.name))) {
      continue;
    }
    const from = join7(srcDir, entry.name);
    const to = join7(appDir, entry.name);
    if (entry.isDirectory()) {
      rmSync5(to, { recursive: true, force: true });
      cpSync2(from, to, {
        recursive: true,
        force: true,
        preserveTimestamps: true,
        filter: (src) => !src.includes(`${sep3}node_modules${sep3}`) && !src.endsWith(`${sep3}node_modules`)
      });
    } else {
      cpSync2(from, to, { force: true, preserveTimestamps: true });
    }
  }
  syncSdkFiles(registry.pluginRoot, [join7(appDir, "sdk")]);
  const distDir = join7(appDir, "ui", "dist");
  const prebuiltJsFiles = existsSync7(distDir) ? readdirSync4(distDir).filter((f) => f.endsWith(".js")) : [];
  if (prebuiltJsFiles.length > 0) {
    const nowDate = /* @__PURE__ */ new Date();
    for (const f of prebuiltJsFiles) {
      try {
        utimesSync(join7(distDir, f), nowDate, nowDate);
      } catch {
      }
    }
  } else {
    runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  }
  const hasMainView = deriveHasMainView(srcManifest);
  const requestedMode = options?.displayMode;
  let displayMode;
  if (!hasMainView) {
    displayMode = "app";
  } else if (requestedMode === "sidebar" || requestedMode === "app" || requestedMode === "both") {
    displayMode = requestedMode;
  } else if (options?.preserveDisplayMode && existing?.displayMode) {
    displayMode = existing.displayMode;
  } else {
    displayMode = resolveDisplayMode(srcManifest, false);
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const finalManifest = {
    ...srcManifest,
    id: appId,
    name: existing?.name && options?.preserveDisplayMode ? existing.name : srcManifest.name,
    displayMode,
    hasMainView,
    source: {
      kind: "builtin",
      builtinId,
      version: srcManifest.version,
      installedAt: existing?.source?.installedAt ?? existing?.createdAt ?? now,
      updatedAt: now
    },
    permissions: {
      cuaPolicy: existing?.permissions?.cuaPolicy ?? srcManifest.permissions?.cuaPolicy ?? "ask"
    },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now
  };
  const saved = registry.writeManifest(appId, finalManifest);
  registry.registerDefaultHotkeysForApp(saved);
  const token = registry.getOrCreateToken(appId);
  const bundlePath = getBundlePath(saved.name, saved.id, registry.applicationsDir);
  if (displayMode === "app" || displayMode === "both") {
    if (existsSync7(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath);
      } catch {
      }
    }
    packageApp(appDir, saved, token, {
      applicationsDir: registry.applicationsDir,
      dataDir: registry.dataDir,
      pluginRoot: registry.pluginRoot,
      shellBinaryPath: options?.shellBinaryPath,
      skipCodesign: options?.skipCodesign
    });
  } else if (existsSync7(bundlePath)) {
    try {
      quitRunningApp(saved.id, bundlePath);
    } catch {
    }
    uninstallBundle(bundlePath, registry.applicationsDir);
  }
  return { appId, appDir, manifest: saved };
}

// src/host/installer.ts
var execFileAsync2 = promisify2(execFile2);
var STAGING_TTL_MS = 30 * 6e4;
var MAX_INLINE_ICON_BYTES3 = 128 * 1024;
var MAX_INLINE_RASTER_BYTES2 = 512 * 1024;
function parseGitHubLocation(location, explicitRef, explicitSubpath) {
  const raw = String(location || "").trim();
  if (!raw) throw new Error("GitHub location is required (e.g. owner/repo or https://github.com/owner/repo).");
  let owner = "";
  let repo = "";
  let ref = explicitRef?.trim() || void 0;
  let subpath = explicitSubpath?.trim().replace(/^\/+|\/+$/g, "") || void 0;
  if (/^https?:\/\//i.test(raw)) {
    const u = new URL(raw);
    if (u.hostname.toLowerCase() !== "github.com" && u.hostname.toLowerCase() !== "www.github.com") {
      throw new Error(`Unsupported GitHub host: ${u.hostname}`);
    }
    const segments = u.pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
    if (segments.length < 2) {
      throw new Error(`Invalid GitHub URL: "${raw}"`);
    }
    owner = segments[0];
    repo = segments[1].replace(/\.git$/i, "");
    if (segments[2] === "tree" && segments.length >= 4) {
      ref = ref || segments[3];
      if (segments.length > 4) {
        subpath = subpath || segments.slice(4).join("/");
      }
    } else if (segments.length > 2 && segments[2] !== "blob") {
      subpath = subpath || segments.slice(2).join("/");
    }
  } else {
    const cleaned = raw.replace(/^github:/i, "").replace(/^\/+|\/+$/g, "");
    const parts = cleaned.split("/").filter(Boolean);
    if (parts.length < 2) {
      throw new Error(`Invalid GitHub shorthand: "${raw}". Expected owner/repo.`);
    }
    owner = parts[0];
    let repoPart = parts[1];
    const atIdx = repoPart.indexOf("@");
    if (atIdx > 0) {
      ref = ref || repoPart.slice(atIdx + 1);
      repoPart = repoPart.slice(0, atIdx);
    }
    repo = repoPart.replace(/\.git$/i, "");
    if (parts.length > 2) {
      let rest = parts.slice(2).join("/");
      const restAt = rest.indexOf("@");
      if (!ref && restAt > 0) {
        ref = rest.slice(restAt + 1);
        rest = rest.slice(0, restAt);
      }
      subpath = subpath || rest.replace(/^\/+|\/+$/g, "");
    }
  }
  if (!/^[a-zA-Z0-9._-]+$/.test(owner) || !/^[a-zA-Z0-9._-]+$/.test(repo)) {
    throw new Error(`Invalid GitHub owner/repo: "${owner}/${repo}"`);
  }
  if (subpath && (subpath.includes("..") || isAbsolute4(subpath))) {
    throw new Error(`Invalid subpath: "${subpath}"`);
  }
  if (ref && !/^[a-zA-Z0-9._/-]+$/.test(ref)) {
    throw new Error(`Invalid Git ref: "${ref}"`);
  }
  return {
    owner,
    repo,
    ref,
    subpath: subpath || void 0,
    repoUrl: `https://github.com/${owner}/${repo}.git`,
    canonicalLocation: `${owner}/${repo}`
  };
}
function parseNpmSpec(location, explicitRef) {
  const raw = String(location || "").trim().replace(/^npm:/i, "");
  if (!raw) throw new Error("npm package name is required (e.g. @scope/pkg or my-dsh-app@1.0.0).");
  let packageName = raw;
  let version = explicitRef?.trim() || void 0;
  if (raw.startsWith("@")) {
    const slash = raw.indexOf("/");
    if (slash < 2) throw new Error(`Invalid scoped npm package: "${raw}"`);
    const atAfterSlash = raw.indexOf("@", slash + 1);
    if (atAfterSlash > slash + 1) {
      packageName = raw.slice(0, atAfterSlash);
      version = version || raw.slice(atAfterSlash + 1);
    }
  } else {
    const atIdx = raw.indexOf("@");
    if (atIdx > 0) {
      packageName = raw.slice(0, atIdx);
      version = version || raw.slice(atIdx + 1);
    }
  }
  if (!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i.test(packageName)) {
    throw new Error(`Invalid npm package name: "${packageName}"`);
  }
  if (version && !/^[a-zA-Z0-9._^~>=<+-]+$/.test(version)) {
    throw new Error(`Invalid npm version/tag: "${version}"`);
  }
  return {
    packageName,
    version,
    spec: version ? `${packageName}@${version}` : packageName
  };
}
function validateArchiveEntries(entries, destDir) {
  const absDest = resolve8(destDir);
  for (const rawEntry of entries) {
    const entry = rawEntry.replace(/\r$/, "").trim();
    if (!entry) continue;
    if (entry.startsWith("/") || entry.startsWith("\\") || /^[a-zA-Z]:/.test(entry)) {
      throw new Error(`Archive contains unsafe absolute path: "${entry}"`);
    }
    const normalized = normalize(entry);
    if (normalized === ".." || normalized.startsWith(".." + sep4) || normalized.split(/[\\/]/).includes("..")) {
      throw new Error(`Archive contains unsafe path traversal entry: "${entry}"`);
    }
    const target = resolve8(absDest, normalized);
    if (target !== absDest && !target.startsWith(absDest + sep4)) {
      throw new Error(`Archive entry escapes staging directory: "${entry}"`);
    }
  }
}
function assertExtractedTreeContained(rootDir) {
  const realRoot = realpathSync4(rootDir);
  const walk = (dir) => {
    for (const entry of readdirSync5(dir, { withFileTypes: true })) {
      const full = join8(dir, entry.name);
      const lst = lstatSync(full);
      if (lst.isSymbolicLink()) {
        const realTarget = realpathSync4(full);
        if (realTarget !== realRoot && !realTarget.startsWith(realRoot + sep4)) {
          throw new Error(`Extracted symlink escapes staging directory: "${relative4(rootDir, full)}"`);
        }
        continue;
      }
      if (lst.isDirectory()) {
        walk(full);
      }
    }
  };
  walk(rootDir);
}
function extractArchiveSafely(archivePath, destDir) {
  const absArchive = resolve8(archivePath);
  if (!existsSync8(absArchive)) {
    throw new Error(`Archive file not found: ${absArchive}`);
  }
  const lower = absArchive.toLowerCase();
  mkdirSync7(destDir, { recursive: true });
  if (lower.endsWith(".zip")) {
    const listRes = spawnSync4("/usr/bin/unzip", ["-Z1", absArchive], {
      encoding: "utf8",
      timeout: 2e4
    });
    if (listRes.status !== 0) {
      throw new Error(`Failed to inspect zip archive: ${(listRes.stderr || listRes.stdout || "").trim()}`);
    }
    const entries = (listRes.stdout || "").split("\n").filter(Boolean);
    validateArchiveEntries(entries, destDir);
    const extractRes = spawnSync4("/usr/bin/unzip", ["-q", "-o", absArchive, "-d", destDir], {
      encoding: "utf8",
      timeout: 6e4
    });
    if (extractRes.status !== 0) {
      throw new Error(`Failed to extract zip archive: ${(extractRes.stderr || extractRes.stdout || "").trim()}`);
    }
  } else if (lower.endsWith(".tar.gz") || lower.endsWith(".tgz") || lower.endsWith(".tar")) {
    const flag = lower.endsWith(".tar") ? "-tf" : "-tzf";
    const listRes = spawnSync4("/usr/bin/tar", [flag, absArchive], {
      encoding: "utf8",
      timeout: 2e4
    });
    if (listRes.status !== 0) {
      throw new Error(`Failed to inspect tar archive: ${(listRes.stderr || listRes.stdout || "").trim()}`);
    }
    const entries = (listRes.stdout || "").split("\n").filter(Boolean);
    validateArchiveEntries(entries, destDir);
    const xFlag = lower.endsWith(".tar") ? "-xf" : "-xzf";
    const extractRes = spawnSync4("/usr/bin/tar", [xFlag, absArchive, "-C", destDir], {
      encoding: "utf8",
      timeout: 6e4
    });
    if (extractRes.status !== 0) {
      throw new Error(`Failed to extract tar archive: ${(extractRes.stderr || extractRes.stdout || "").trim()}`);
    }
  } else {
    throw new Error(`Unsupported archive format "${extname4(absArchive)}". Expected .zip, .tar.gz, or .tgz.`);
  }
  assertExtractedTreeContained(destDir);
}
function slugifyCandidateId(input) {
  const ascii = String(input || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  if (ascii.length >= 2 && isValidAppId(ascii)) return ascii;
  return `app-${Date.now().toString(36)}`;
}
function readCandidateIcon(dir, iconRel) {
  const absDir = resolve8(dir);
  const trySvg = (rel) => {
    if (!rel.toLowerCase().endsWith(".svg")) return void 0;
    const p = resolve8(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep4)) return void 0;
    if (!existsSync8(p)) return void 0;
    try {
      const st = statSync6(p);
      if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES3) return void 0;
      const content = readFileSync8(p, "utf8");
      if (!content.includes("<svg") || /<script\b/i.test(content)) return void 0;
      return content;
    } catch {
      return void 0;
    }
  };
  const tryRaster = (rel) => {
    const lower = rel.toLowerCase();
    const mime = lower.endsWith(".png") ? "image/png" : lower.endsWith(".jpg") || lower.endsWith(".jpeg") ? "image/jpeg" : lower.endsWith(".webp") ? "image/webp" : null;
    if (!mime) return void 0;
    const p = resolve8(absDir, rel);
    if (p !== absDir && !p.startsWith(absDir + sep4)) return void 0;
    if (!existsSync8(p)) return void 0;
    try {
      const st = statSync6(p);
      if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_BYTES2) return void 0;
      return `data:${mime};base64,${readFileSync8(p).toString("base64")}`;
    } catch {
      return void 0;
    }
  };
  if (iconRel) {
    const svg = trySvg(iconRel);
    if (svg) return { iconSvg: svg };
    const raster = tryRaster(iconRel);
    if (raster) return { iconDataUrl: raster };
  }
  const fbSvg = trySvg("icon.svg");
  if (fbSvg) return { iconSvg: fbSvg };
  const fbPng = tryRaster("icon.png");
  if (fbPng) return { iconDataUrl: fbPng };
  return {};
}
function parseCandidateManifest(dir, sourceBase, index, registry, subpath) {
  const manifestPath = join8(dir, "app.json");
  if (!existsSync8(manifestPath)) return null;
  try {
    const raw = JSON.parse(readFileSync8(manifestPath, "utf8"));
    if (!raw || typeof raw !== "object") return null;
    const id = typeof raw.id === "string" && isValidAppId(raw.id.trim()) ? raw.id.trim() : slugifyCandidateId(raw.name || basename4(dir));
    const manifest = {
      schemaVersion: 2,
      id,
      name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : id,
      description: typeof raw.description === "string" ? raw.description : "",
      version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "0.1.0",
      icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
      displayMode: raw.displayMode === "sidebar" || raw.displayMode === "app" || raw.displayMode === "both" ? raw.displayMode : void 0,
      hasMainView: typeof raw.hasMainView === "boolean" ? raw.hasMainView : void 0,
      category: typeof raw.category === "string" ? raw.category : void 0,
      highlights: Array.isArray(raw.highlights) ? raw.highlights.filter((x) => typeof x === "string") : void 0,
      runtime: raw.runtime ?? {
        type: "native-shell",
        entry: "ui/index.html",
        window: { width: 980, height: 680, showOnLaunch: true }
      },
      capabilities: normalizeCapabilities(raw.capabilities),
      permissions: {
        cuaPolicy: raw.permissions?.cuaPolicy ?? "ask"
      }
    };
    const hasMainView = deriveHasMainView(manifest);
    const suggestedDisplayMode = resolveDisplayMode(manifest, false);
    const { iconSvg, iconDataUrl } = readCandidateIcon(dir, manifest.icon);
    const source = {
      ...sourceBase,
      subpath: subpath || sourceBase.subpath,
      version: manifest.version
    };
    const alreadyInstalled = Boolean(registry.readManifest(manifest.id));
    return {
      dir,
      subpath,
      manifest,
      preview: {
        index,
        id: manifest.id,
        name: manifest.name,
        description: manifest.description,
        version: manifest.version,
        icon: manifest.icon,
        iconSvg,
        iconDataUrl,
        capabilities: normalizeCapabilities(manifest.capabilities),
        hasMainView,
        suggestedDisplayMode,
        source,
        subpath,
        alreadyInstalled
      }
    };
  } catch {
    return null;
  }
}
function discoverCandidates(rootDir, sourceBase, registry, requestedSubpath) {
  const absRoot = resolve8(rootDir);
  let scanRoot = absRoot;
  if (requestedSubpath) {
    const cleanSub = requestedSubpath.replace(/^\/+|\/+$/g, "");
    const candidate = resolve8(absRoot, cleanSub);
    if (candidate !== absRoot && !candidate.startsWith(absRoot + sep4)) {
      throw new Error(`Invalid subpath "${requestedSubpath}"`);
    }
    if (!existsSync8(candidate) || !statSync6(candidate).isDirectory()) {
      throw new Error(`Subpath "${requestedSubpath}" not found inside source.`);
    }
    scanRoot = candidate;
  }
  const direct = parseCandidateManifest(scanRoot, sourceBase, 0, registry, requestedSubpath);
  if (direct) return [direct];
  const childDirs = readdirSync5(scanRoot, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules" && d.name !== "__MACOSX").map((d) => d.name).sort();
  const found = [];
  for (const child of childDirs) {
    const childPath = join8(scanRoot, child);
    const sub = requestedSubpath ? `${requestedSubpath}/${child}` : child;
    const parsed = parseCandidateManifest(childPath, sourceBase, found.length, registry, sub);
    if (parsed) {
      found.push(parsed);
    }
  }
  if (found.length > 0) return found;
  if (childDirs.length === 1) {
    const wrapperDir = join8(scanRoot, childDirs[0]);
    const grandChildren = readdirSync5(wrapperDir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules" && d.name !== "__MACOSX").map((d) => d.name).sort();
    for (const gc of grandChildren) {
      const gcPath = join8(wrapperDir, gc);
      const parsed = parseCandidateManifest(gcPath, sourceBase, found.length, registry, gc);
      if (parsed) found.push(parsed);
    }
  }
  return found;
}
var AppInstaller = class {
  registry;
  stagings = /* @__PURE__ */ new Map();
  constructor(registry) {
    this.registry = registry;
  }
  cleanupExpired() {
    const now = Date.now();
    for (const [id, rec] of this.stagings.entries()) {
      if (now - rec.createdAt > STAGING_TTL_MS) {
        this.cancelStaging(id);
      }
    }
  }
  dispose() {
    for (const id of [...this.stagings.keys()]) {
      this.cancelStaging(id);
    }
  }
  cancelStaging(stagingId) {
    const rec = this.stagings.get(stagingId);
    if (!rec) return false;
    this.stagings.delete(stagingId);
    if (rec.ownsTempDir && existsSync8(rec.tempDir)) {
      try {
        rmSync6(rec.tempDir, { recursive: true, force: true });
      } catch {
      }
    }
    return true;
  }
  async inspectInstallSource(params) {
    this.cleanupExpired();
    const sourceType = params.sourceType;
    const location = String(params.location || "").trim();
    if (!location) {
      throw new Error("Install source location is required.");
    }
    const stagingId = randomUUID2();
    let tempDir = "";
    let ownsTempDir = true;
    let scanDir = "";
    let sourceBase;
    let effectiveSubpath = params.subpath?.trim() || void 0;
    try {
      if (sourceType === "local") {
        const abs = resolve8(location);
        if (!existsSync8(abs) || !statSync6(abs).isDirectory()) {
          throw new Error(`Local directory not found: ${abs}`);
        }
        tempDir = abs;
        ownsTempDir = false;
        scanDir = abs;
        sourceBase = {
          kind: "local",
          location: abs,
          subpath: effectiveSubpath
        };
      } else if (sourceType === "archive") {
        const absArchive = resolve8(location);
        tempDir = mkdtempSync2(join8(tmpdir2(), "dsh-install-archive-"));
        extractArchiveSafely(absArchive, tempDir);
        scanDir = tempDir;
        sourceBase = {
          kind: "archive",
          location: absArchive,
          subpath: effectiveSubpath
        };
      } else if (sourceType === "github") {
        const parsed = parseGitHubLocation(location, params.ref, params.subpath);
        effectiveSubpath = parsed.subpath;
        tempDir = mkdtempSync2(join8(tmpdir2(), "dsh-install-gh-"));
        await this.fetchGitHubToDir(parsed, tempDir);
        scanDir = tempDir;
        sourceBase = {
          kind: "github",
          location: parsed.canonicalLocation,
          ref: parsed.ref,
          subpath: parsed.subpath
        };
      } else if (sourceType === "npm") {
        const parsed = parseNpmSpec(location, params.ref);
        tempDir = mkdtempSync2(join8(tmpdir2(), "dsh-install-npm-"));
        await this.fetchNpmToDir(parsed, tempDir);
        scanDir = tempDir;
        sourceBase = {
          kind: "npm",
          location: parsed.packageName,
          ref: parsed.version,
          subpath: effectiveSubpath
        };
      } else {
        throw new Error(`Unsupported install sourceType: "${String(sourceType)}"`);
      }
      const candidates = discoverCandidates(scanDir, sourceBase, this.registry, effectiveSubpath);
      if (candidates.length === 0) {
        throw new Error("No valid DSH App manifest (app.json) found in the specified source.");
      }
      this.stagings.set(stagingId, {
        stagingId,
        tempDir,
        ownsTempDir,
        createdAt: Date.now(),
        candidates
      });
      return {
        stagingId,
        candidates: candidates.map((c) => c.preview)
      };
    } catch (err) {
      if (ownsTempDir && tempDir && existsSync8(tempDir)) {
        try {
          rmSync6(tempDir, { recursive: true, force: true });
        } catch {
        }
      }
      throw err;
    }
  }
  async fetchGitHubToDir(parsed, destDir) {
    const repoDir = join8(destDir, "repo");
    const gitArgs = ["clone", "--depth", "1"];
    if (parsed.ref) {
      gitArgs.push("--branch", parsed.ref);
    }
    gitArgs.push(parsed.repoUrl, repoDir);
    const cloned = spawnSync4("git", gitArgs, {
      encoding: "utf8",
      timeout: 6e4,
      env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }
    });
    if (cloned.status === 0 && existsSync8(repoDir)) {
      return;
    }
    const refPart = parsed.ref || "HEAD";
    const tarballUrl = `https://codeload.github.com/${parsed.owner}/${parsed.repo}/tar.gz/${encodeURIComponent(refPart)}`;
    const resp = await fetch(tarballUrl, { redirect: "follow" });
    if (!resp.ok) {
      const gitErr = (cloned.stderr || cloned.stdout || "").trim();
      throw new Error(`Failed to fetch GitHub repo ${parsed.canonicalLocation}: HTTP ${resp.status}${gitErr ? ` (${gitErr})` : ""}`);
    }
    const tgzPath = join8(destDir, "source.tar.gz");
    const ab = await resp.arrayBuffer();
    writeFileSync6(tgzPath, Buffer.from(ab));
    extractArchiveSafely(tgzPath, repoDir);
    rmSync6(tgzPath, { force: true });
  }
  async fetchNpmToDir(parsed, destDir) {
    const packDir = join8(destDir, "pack");
    const extractDir = join8(destDir, "extract");
    mkdirSync7(packDir, { recursive: true });
    mkdirSync7(extractDir, { recursive: true });
    const packed = spawnSync4("npm", ["pack", parsed.spec, "--pack-destination", packDir, "--silent"], {
      encoding: "utf8",
      timeout: 6e4
    });
    if (packed.status === 0) {
      const tgzName = readdirSync5(packDir).find((f) => f.endsWith(".tgz"));
      if (tgzName) {
        extractArchiveSafely(join8(packDir, tgzName), extractDir);
        rmSync6(packDir, { recursive: true, force: true });
        return;
      }
    }
    const encodedPkg = parsed.packageName.replace("/", "%2f");
    const metaResp = await fetch(`https://registry.npmjs.org/${encodedPkg}`);
    if (!metaResp.ok) {
      throw new Error(`npm package "${parsed.spec}" not found (HTTP ${metaResp.status}).`);
    }
    const meta = await metaResp.json();
    const resolvedVer = (parsed.version && meta.versions?.[parsed.version] ? parsed.version : void 0) ?? (parsed.version ? meta["dist-tags"]?.[parsed.version] : void 0) ?? meta["dist-tags"]?.latest;
    const tarballUrl = resolvedVer ? meta.versions?.[resolvedVer]?.dist?.tarball : void 0;
    if (!tarballUrl) {
      throw new Error(`Could not resolve npm tarball for "${parsed.spec}".`);
    }
    const tarResp = await fetch(tarballUrl);
    if (!tarResp.ok) {
      throw new Error(`Failed to download npm tarball (HTTP ${tarResp.status}).`);
    }
    const tgzPath = join8(packDir, "pkg.tgz");
    writeFileSync6(tgzPath, Buffer.from(await tarResp.arrayBuffer()));
    extractArchiveSafely(tgzPath, extractDir);
    rmSync6(packDir, { recursive: true, force: true });
  }
  confirmInstallApp(params, options) {
    const rec = this.stagings.get(params.stagingId);
    if (!rec) {
      throw new Error(`Install staging "${params.stagingId}" not found or expired.`);
    }
    const idx = typeof params.candidateIndex === "number" ? params.candidateIndex : 0;
    const candidate = rec.candidates[idx];
    if (!candidate) {
      throw new Error(`Candidate index ${idx} not found in staging "${params.stagingId}".`);
    }
    const desiredId = params.appId?.trim() || candidate.manifest.id;
    if (!isValidAppId(desiredId)) {
      throw new Error(`Invalid appId: "${desiredId}"`);
    }
    const existing = this.registry.readManifest(desiredId);
    if (existing && !params.overwrite) {
      throw new Error(`App "${desiredId}" is already installed. Set overwrite: true to replace it.`);
    }
    const appDir = this.registry.getAppDir(desiredId);
    this.registry.ensureDataDirs();
    if (existsSync8(appDir) && params.overwrite) {
      const preserveDirs = /* @__PURE__ */ new Set(["vault", "library", "data", ".dsh-feedback"]);
      for (const entry of readdirSync5(appDir, { withFileTypes: true })) {
        if (preserveDirs.has(entry.name)) continue;
        rmSync6(join8(appDir, entry.name), { recursive: true, force: true });
      }
    } else {
      mkdirSync7(appDir, { recursive: true });
    }
    cpSync3(candidate.dir, appDir, {
      recursive: true,
      force: true,
      preserveTimestamps: true,
      filter: (src) => {
        const rel = relative4(candidate.dir, src);
        if (!rel) return true;
        const first = rel.split(sep4)[0];
        return first !== ".git" && first !== "node_modules";
      }
    });
    syncSdkFiles(this.registry.pluginRoot, [join8(appDir, "sdk")]);
    const distDir = join8(appDir, "ui", "dist");
    const prebuiltJsFiles = existsSync8(distDir) ? readdirSync5(distDir).filter((f) => f.endsWith(".js")) : [];
    const hasPrebuiltDist = prebuiltJsFiles.length > 0;
    if (hasPrebuiltDist) {
      const nowDate = /* @__PURE__ */ new Date();
      for (const f of prebuiltJsFiles) {
        try {
          utimesSync2(join8(distDir, f), nowDate, nowDate);
        } catch {
        }
      }
    }
    const pkgJsonPath = join8(appDir, "package.json");
    if (existsSync8(pkgJsonPath)) {
      try {
        const pkg = JSON.parse(readFileSync8(pkgJsonPath, "utf8"));
        const hasRuntimeDeps = pkg.dependencies && Object.keys(pkg.dependencies).length > 0;
        const needsDevDepsForBuild = !hasPrebuiltDist && existsSync8(join8(appDir, "scripts", "build.mjs")) && pkg.devDependencies && Object.keys(pkg.devDependencies).length > 0;
        if ((hasRuntimeDeps || needsDevDepsForBuild) && !existsSync8(join8(appDir, "node_modules"))) {
          spawnSync4("npm", ["install", "--no-audit", "--no-fund"], {
            cwd: appDir,
            encoding: "utf8",
            timeout: 12e4
          });
        }
      } catch {
      }
    }
    if (!hasPrebuiltDist) {
      runAppBuildIfPresent(appDir, { pluginRoot: this.registry.pluginRoot });
    }
    const hasMainView = deriveHasMainView(candidate.manifest);
    const displayMode = hasMainView ? params.displayMode : "app";
    const finalName = params.name?.trim() ? params.name.trim().slice(0, 64) : candidate.manifest.name;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const manifest = {
      ...candidate.manifest,
      id: desiredId,
      name: finalName,
      displayMode,
      hasMainView,
      source: {
        ...candidate.preview.source,
        version: candidate.manifest.version,
        installedAt: existing?.source?.installedAt ?? now,
        updatedAt: now
      },
      permissions: {
        cuaPolicy: existing?.permissions?.cuaPolicy ?? candidate.manifest.permissions?.cuaPolicy ?? "ask"
      },
      createdAt: existing?.createdAt ?? now,
      updatedAt: now
    };
    const saved = this.registry.writeManifest(desiredId, manifest);
    this.registry.registerDefaultHotkeysForApp(saved);
    const token = this.registry.getOrCreateToken(desiredId);
    const bundlePath = getBundlePath(saved.name, saved.id, this.registry.applicationsDir);
    if (displayMode === "app" || displayMode === "both") {
      if (existsSync8(bundlePath)) {
        try {
          quitRunningApp(saved.id, bundlePath);
        } catch {
        }
      }
      packageApp(appDir, saved, token, {
        applicationsDir: this.registry.applicationsDir,
        dataDir: this.registry.dataDir,
        pluginRoot: this.registry.pluginRoot,
        shellBinaryPath: options?.shellBinaryPath,
        skipCodesign: options?.skipCodesign
      });
    } else if (existsSync8(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath);
      } catch {
      }
      uninstallBundle(bundlePath, this.registry.applicationsDir);
    }
    this.cancelStaging(params.stagingId);
    return { appId: desiredId, appDir, manifest: saved };
  }
  async checkAppUpdate(appId) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const currentVersion = manifest.version || "0.1.0";
    const source = manifest.source;
    if (!source || source.kind === "created" || source.kind === "archive") {
      return {
        hasUpdate: false,
        currentVersion,
        reason: "This app does not have an upstream update source."
      };
    }
    if (source.kind === "builtin") {
      const builtinId = source.builtinId || manifest.id;
      const builtin = readBuiltinAppManifest(this.registry.pluginRoot, builtinId);
      if (!builtin) {
        return { hasUpdate: false, currentVersion, reason: "Built-in app template not found." };
      }
      const latestVersion = builtin.manifest.version;
      return {
        hasUpdate: compareSemver(latestVersion, currentVersion) > 0,
        currentVersion,
        latestVersion
      };
    }
    if (source.kind === "local") {
      if (!source.location || !existsSync8(source.location)) {
        return { hasUpdate: false, currentVersion, reason: "Local source directory no longer exists." };
      }
      const sourceDir = source.subpath ? join8(source.location, source.subpath) : source.location;
      const manifestPath = join8(sourceDir, "app.json");
      if (!existsSync8(manifestPath)) {
        return { hasUpdate: false, currentVersion, reason: "Source app.json not found." };
      }
      const raw = JSON.parse(readFileSync8(manifestPath, "utf8"));
      const latestVersion = raw.version || currentVersion;
      return {
        hasUpdate: compareSemver(latestVersion, currentVersion) > 0,
        currentVersion,
        latestVersion
      };
    }
    if (source.kind === "npm" && source.location) {
      const encoded = source.location.replace("/", "%2f");
      const resp = await fetch(`https://registry.npmjs.org/${encoded}/latest`);
      if (!resp.ok) {
        return { hasUpdate: false, currentVersion, reason: `npm registry returned HTTP ${resp.status}` };
      }
      const data = await resp.json();
      const latestVersion = data.version;
      return {
        hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0),
        currentVersion,
        latestVersion
      };
    }
    if (source.kind === "github" && source.location) {
      const parsed = parseGitHubLocation(source.location, source.ref, source.subpath);
      const branch = parsed.ref || "HEAD";
      const manifestRel = parsed.subpath ? `${parsed.subpath}/app.json` : "app.json";
      const rawUrl = `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${encodeURIComponent(branch)}/${manifestRel}`;
      const resp = await fetch(rawUrl);
      if (!resp.ok) {
        return { hasUpdate: false, currentVersion, reason: `Could not read remote app.json (HTTP ${resp.status})` };
      }
      const data = await resp.json();
      const latestVersion = data.version;
      return {
        hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0),
        currentVersion,
        latestVersion
      };
    }
    return { hasUpdate: false, currentVersion };
  }
  async updateInstalledApp(appId, options) {
    const manifest = this.registry.readManifest(appId);
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`);
    }
    const source = manifest.source;
    if (!source) {
      throw new Error(`App "${appId}" has no recorded install source to update from.`);
    }
    if (source.kind === "builtin") {
      return installBuiltinApp(this.registry, source.builtinId || manifest.id, {
        targetAppId: appId,
        overwrite: true,
        preserveDisplayMode: true,
        shellBinaryPath: options?.shellBinaryPath,
        skipCodesign: options?.skipCodesign
      });
    }
    if (source.kind === "github" || source.kind === "npm" || source.kind === "local") {
      if (!source.location) {
        throw new Error(`App "${appId}" is missing source.location.`);
      }
      const preview = await this.inspectInstallSource({
        sourceType: source.kind,
        location: source.location,
        ref: source.ref,
        subpath: source.subpath
      });
      const matchIdx = preview.candidates.findIndex((c) => c.id === appId);
      const candidateIndex = matchIdx >= 0 ? matchIdx : 0;
      const currentDisplayMode = resolveDisplayMode(
        manifest,
        existsSync8(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir))
      );
      return this.confirmInstallApp(
        {
          stagingId: preview.stagingId,
          candidateIndex,
          appId,
          name: manifest.name,
          displayMode: currentDisplayMode,
          overwrite: true
        },
        options
      );
    }
    throw new Error(`Cannot auto-update app with source kind "${source.kind}".`);
  }
};
async function pickLocalInstallPathMacOS(kind) {
  if (process.platform !== "darwin") return null;
  const script = kind === "directory" ? 'try\nset p to choose folder with prompt "\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730 APP \u76EE\u5F55"\nreturn POSIX path of p\non error number -128\nreturn ""\nend try' : 'try\nset p to choose file with prompt "\u9009\u62E9 APP \u538B\u7F29\u5305 (.zip / .tar.gz / .tgz)" of type {"zip", "gz", "tgz", "tar", "public.zip-archive", "org.gnu.gnu-zip-archive"}\nreturn POSIX path of p\non error number -128\nreturn ""\nend try';
  const { stdout } = await execFileAsync2("/usr/bin/osascript", ["-e", script], {
    encoding: "utf8",
    timeout: 12e4
  });
  const trimmed = stdout.trim().replace(/\/+$/, "");
  return trimmed || null;
}

// src/host/permissions.ts
import { randomUUID as randomUUID3 } from "node:crypto";
var PermissionManager = class {
  pending = /* @__PURE__ */ new Map();
  approvalTimeoutMs;
  registry;
  externalPrompter;
  constructor(registry, options) {
    this.registry = registry;
    this.approvalTimeoutMs = options?.approvalTimeoutMs ?? 6e4;
    this.externalPrompter = options?.externalPrompter;
  }
  listPendingApprovals() {
    return Array.from(this.pending.values()).map((entry) => entry.request);
  }
  async authorize(params) {
    const manifest = this.registry.readManifest(params.appId);
    if (!manifest) {
      return {
        allowed: false,
        status: 404,
        error: `Unknown app "${params.appId}"`
      };
    }
    const caps = normalizeCapabilities(manifest.capabilities);
    if (!caps[params.capability]) {
      return {
        allowed: false,
        status: 403,
        error: `Capability "${params.capability}" is disabled in app.json for "${manifest.name}" (${manifest.id}). Enable it in App Center \u2192 App Detail \u2192 Capabilities.`
      };
    }
    if (!HIGH_RISK_CAPABILITIES.includes(params.capability)) {
      return { allowed: true, status: 200 };
    }
    const policy = manifest.permissions?.cuaPolicy ?? "ask";
    if (policy === "allow_always") {
      return { allowed: true, status: 200 };
    }
    if (policy === "deny") {
      return {
        allowed: false,
        status: 403,
        error: `High-risk capability "${params.capability}" is denied by policy for "${manifest.name}".`
      };
    }
    const defaultPolicy = this.registry.getDefaultCuaPolicy?.() ?? "ask";
    if (defaultPolicy === "deny") {
      return {
        allowed: false,
        status: 403,
        error: `High-risk capability "${params.capability}" is denied by App Center default policy. Change it in App Center \u2192 Settings.`
      };
    }
    const approvalId = randomUUID3();
    const now = Date.now();
    const request = {
      approvalId,
      appId: manifest.id,
      appName: manifest.name,
      capability: params.capability,
      action: params.action,
      summary: params.summary,
      details: params.details,
      createdAt: now,
      expiresAt: now + this.approvalTimeoutMs
    };
    const decision = await new Promise((resolve10) => {
      const entry = {
        request,
        timer: setTimeout(() => {
          const cur = this.pending.get(approvalId);
          this.pending.delete(approvalId);
          try {
            cur?.cancelExternalPrompt?.();
          } catch {
          }
          resolve10("timeout");
        }, this.approvalTimeoutMs),
        resolve: resolve10
      };
      if (typeof entry.timer.unref === "function") entry.timer.unref();
      this.pending.set(approvalId, entry);
      if (this.externalPrompter) {
        try {
          const cancelFn = this.externalPrompter(request, (chosen) => {
            this.resolveApproval(approvalId, chosen);
          });
          if (typeof cancelFn === "function") {
            entry.cancelExternalPrompt = cancelFn;
          }
        } catch {
        }
      }
    });
    if (decision === "allow_once") {
      return { allowed: true, status: 200 };
    }
    if (decision === "allow_always") {
      try {
        this.registry.setCuaPolicy(manifest.id, "allow_always");
      } catch {
      }
      return { allowed: true, status: 200 };
    }
    if (decision === "timeout") {
      return {
        allowed: false,
        status: 408,
        error: `Approval timed out for high-risk capability "${params.capability}" on "${manifest.name}". Please approve in App Center and retry.`
      };
    }
    return {
      allowed: false,
      status: 403,
      error: `User denied high-risk capability "${params.capability}" request for "${manifest.name}".`
    };
  }
  resolveApproval(approvalId, decision) {
    const entry = this.pending.get(approvalId);
    if (!entry) return false;
    clearTimeout(entry.timer);
    this.pending.delete(approvalId);
    try {
      entry.cancelExternalPrompt?.();
    } catch {
    }
    entry.resolve(decision);
    return true;
  }
  dispose() {
    for (const [id, entry] of this.pending.entries()) {
      clearTimeout(entry.timer);
      this.pending.delete(id);
      try {
        entry.cancelExternalPrompt?.();
      } catch {
      }
      entry.resolve("deny");
    }
  }
};

// src/host/rpc.ts
import { execFile as execFile3 } from "node:child_process";
import { randomUUID as randomUUID4 } from "node:crypto";
import { existsSync as existsSync10, mkdirSync as mkdirSync8 } from "node:fs";
import { promisify as promisify3 } from "node:util";

// src/host/diagnostics.ts
import { accessSync, constants as fsConstants, existsSync as existsSync9, readFileSync as readFileSync9 } from "node:fs";
import { join as join9 } from "node:path";

// src/host/voice-setup.ts
var REMOTE_STT_PROVIDER_ID = "deepseek-asr";
var REMOTE_TTS_PROVIDER_ID = "deepseek-tts";
async function getVoiceStatus(ctx) {
  let sttAvailable = false;
  let sttProvider = null;
  let ttsAvailable = false;
  let ttsProvider = null;
  const speechController = getHostService(ctx, "speechController");
  const speechToText = getHostService(ctx, "speechToText");
  if (speechController || speechToText) {
    try {
      const snapshot = speechController?.catalog ? await speechController.catalog() : speechToText?.snapshot?.();
      if (snapshot && typeof snapshot === "object") {
        const providers = listProviderIds(snapshot);
        sttAvailable = providers.length > 0 || Boolean(speechController);
        const selection = snapshot.selection && typeof snapshot.selection === "object" ? snapshot.selection : void 0;
        if (typeof selection?.providerId === "string" && selection.providerId) {
          sttProvider = selection.providerId;
        } else if (typeof snapshot.defaultProvider === "string" && snapshot.defaultProvider) {
          sttProvider = snapshot.defaultProvider;
        } else if (providers.length > 0) {
          sttProvider = providers[0];
        }
      } else {
        sttAvailable = Boolean(speechController);
      }
    } catch {
      sttAvailable = false;
    }
  }
  const textToSpeech = getHostService(ctx, "textToSpeech");
  if (textToSpeech) {
    try {
      const snapshot = textToSpeech.snapshot?.();
      if (snapshot && typeof snapshot === "object") {
        const providers = listProviderIds(snapshot);
        ttsAvailable = providers.length > 0 || Boolean(textToSpeech);
        if (typeof snapshot.selected === "string" && snapshot.selected) {
          ttsProvider = snapshot.selected;
        } else if (typeof snapshot.defaultProvider === "string" && snapshot.defaultProvider) {
          ttsProvider = snapshot.defaultProvider;
        } else if (providers.length > 0) {
          ttsProvider = providers[0];
        }
      } else {
        ttsAvailable = true;
      }
    } catch {
      ttsAvailable = false;
    }
  }
  return {
    sttAvailable,
    sttProvider,
    sttIsRemote: sttProvider === REMOTE_STT_PROVIDER_ID,
    ttsAvailable,
    ttsProvider,
    ttsIsRemote: ttsProvider === REMOTE_TTS_PROVIDER_ID
  };
}
function listProviderIds(snapshot) {
  if (!snapshot || !Array.isArray(snapshot.providers)) return [];
  const ids = [];
  for (const item of snapshot.providers) {
    if (item && typeof item === "object") {
      const rec = item;
      if (typeof rec.id === "string" && rec.id) ids.push(rec.id);
    }
  }
  return ids;
}
async function ensureRemoteStt(ctx) {
  const speechController = getHostService(ctx, "speechController");
  const speechToText = getHostService(ctx, "speechToText");
  if (!speechController && !speechToText) {
    return { status: "missing" };
  }
  try {
    const snapshot = speechController?.catalog ? await speechController.catalog() : speechToText?.snapshot?.();
    if (!snapshot || typeof snapshot !== "object") {
      return { status: "provider-unavailable" };
    }
    const providers = listProviderIds(snapshot);
    if (!providers.includes(REMOTE_STT_PROVIDER_ID)) {
      return { status: "provider-unavailable" };
    }
    const selection = snapshot.selection && typeof snapshot.selection === "object" ? snapshot.selection : void 0;
    const explicitMode = selection?.mode === "explicit";
    const selectedProvider = typeof selection?.providerId === "string" ? selection.providerId : typeof snapshot.defaultProvider === "string" ? snapshot.defaultProvider : void 0;
    if (selectedProvider === REMOTE_STT_PROVIDER_ID && (selection === void 0 || explicitMode)) {
      return { status: "already-remote" };
    }
    if (typeof speechController?.configure === "function") {
      await speechController.configure({ providerId: REMOTE_STT_PROVIDER_ID });
      return { status: "configured" };
    }
    if (typeof speechToText?.configure === "function") {
      await speechToText.configure({ providerId: REMOTE_STT_PROVIDER_ID });
      return { status: "configured" };
    }
    return { status: "provider-unavailable" };
  } catch (err) {
    return {
      status: "error",
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
async function ensureRemoteTts(ctx) {
  const textToSpeech = getHostService(ctx, "textToSpeech");
  if (!textToSpeech) {
    return { status: "missing" };
  }
  try {
    const snapshot = textToSpeech.snapshot?.();
    if (!snapshot || typeof snapshot !== "object") {
      return { status: "provider-unavailable" };
    }
    const providers = listProviderIds(snapshot);
    if (!providers.includes(REMOTE_TTS_PROVIDER_ID)) {
      return { status: "provider-unavailable" };
    }
    const selected = typeof snapshot.selected === "string" ? snapshot.selected : typeof snapshot.defaultProvider === "string" ? snapshot.defaultProvider : void 0;
    if (selected === REMOTE_TTS_PROVIDER_ID) {
      return { status: "already-remote" };
    }
    const settings = getHostService(ctx, "settings");
    const entryId = typeof textToSpeech.entryId === "string" && textToSpeech.entryId ? textToSpeech.entryId : "text-to-speech";
    if (typeof settings?.update === "function") {
      await settings.update(entryId, { defaultProvider: REMOTE_TTS_PROVIDER_ID });
      return { status: "configured" };
    }
    if (typeof textToSpeech.configure === "function") {
      await textToSpeech.configure({ defaultProvider: REMOTE_TTS_PROVIDER_ID });
      return { status: "configured" };
    }
    return { status: "provider-unavailable" };
  } catch (err) {
    return {
      status: "error",
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
async function ensureRemoteVoiceCapabilities(ctx) {
  const [sttRes, ttsRes] = await Promise.all([ensureRemoteStt(ctx), ensureRemoteTts(ctx)]);
  const voice = await getVoiceStatus(ctx);
  const errors = [];
  if (sttRes.error) errors.push(`STT: ${sttRes.error}`);
  if (ttsRes.error) errors.push(`TTS: ${ttsRes.error}`);
  return {
    stt: sttRes.status,
    tts: ttsRes.status,
    voice,
    errors
  };
}
function bindRemoteVoiceSetup(ctx) {
  if (typeof ctx.inject === "function") {
    ctx.inject(["speechController"], (sttCtx) => {
      void ensureRemoteStt(sttCtx).catch(() => {
      });
    });
    ctx.inject(["textToSpeech"], (ttsCtx) => {
      void ensureRemoteTts(ttsCtx).catch(() => {
      });
    });
  } else {
    void ensureRemoteVoiceCapabilities(ctx).catch(() => {
    });
  }
}

// src/host/diagnostics.ts
async function runDiagnostics(deps) {
  const { ctx, registry, bridge } = deps;
  const checks = [];
  const bridgeStatus = bridge.getStatus();
  const runtimeFile = join9(registry.dataDir, "runtime.json");
  let runtimeMatches = false;
  if (bridgeStatus?.running && existsSync9(runtimeFile)) {
    try {
      const parsed = JSON.parse(readFileSync9(runtimeFile, "utf8"));
      runtimeMatches = parsed.httpUrl === bridgeStatus.httpUrl;
    } catch {
      runtimeMatches = false;
    }
  }
  checks.push({
    id: "bridge",
    title: "\u5E95\u5EA7\u8FDE\u63A5\u5F15\u64CE",
    status: bridgeStatus?.running && runtimeMatches ? "ok" : "error",
    summary: bridgeStatus?.running && runtimeMatches ? "\u672C\u5730\u5E95\u5EA7\u8FD0\u884C\u6B63\u5E38\uFF0C\u72EC\u7ACB APP \u53EF\u81EA\u52A8\u76F4\u8FDE" : "\u5E95\u5EA7\u6865\u63A5\u672A\u5C31\u7EEA\u6216\u8FD0\u884C\u6001\u6587\u4EF6\u4E0D\u4E00\u81F4",
    detail: bridgeStatus?.httpUrl ? `${bridgeStatus.httpUrl} \xB7 ${runtimeFile}` : runtimeFile,
    fixable: true
  });
  const voice = await getVoiceStatus(ctx);
  checks.push({
    id: "voice-stt",
    title: "\u8BED\u97F3\u8F93\u5165 (STT)",
    status: voice.sttAvailable ? "ok" : "warn",
    summary: voice.sttAvailable ? `\u5DF2\u5C31\u7EEA\uFF08${voice.sttProvider || "deepseek-asr"}\uFF09` : "\u5C1A\u672A\u542F\u7528\u8FDC\u7A0B\u8BED\u97F3\u8BC6\u522B\u670D\u52A1",
    fixable: !voice.sttAvailable || !voice.sttIsRemote
  });
  checks.push({
    id: "voice-tts",
    title: "\u8BED\u97F3\u6717\u8BFB (TTS)",
    status: voice.ttsAvailable ? "ok" : "warn",
    summary: voice.ttsAvailable ? `\u5DF2\u5C31\u7EEA\uFF08${voice.ttsProvider || "deepseek-tts"}\uFF09` : "\u5C1A\u672A\u542F\u7528\u8FDC\u7A0B\u8BED\u97F3\u6717\u8BFB\u670D\u52A1",
    fixable: !voice.ttsAvailable || !voice.ttsIsRemote
  });
  const computerUse = getHostService(ctx, "computerUse");
  const cuaAccess = getHostService(ctx, "cuaAccess");
  const cuaAvailable = Boolean(cuaAccess || computerUse?.providerName);
  checks.push({
    id: "cua",
    title: "\u684C\u9762\u64CD\u4F5C\u80FD\u529B (CUA)",
    status: cuaAvailable ? "ok" : "warn",
    summary: cuaAvailable ? `\u5DF2\u5C31\u7EEA\uFF08${computerUse?.providerName ?? "cuaAccess"}\uFF09` : "\u5F53\u524D DSH \u4F1A\u8BDD\u672A\u5F00\u542F CUA \u63D0\u4F9B\u65B9\uFF08\u4EC5\u5F71\u54CD\u9700\u8981\u81EA\u52A8\u64CD\u4F5C\u684C\u9762\u7684\u5E94\u7528\uFF09",
    fixable: false
  });
  const shellBin = deps.shellBinaryPath ?? join9(registry.pluginRoot, "native", "bin", "dsh-app-shell");
  let shellOk = false;
  try {
    accessSync(shellBin, fsConstants.X_OK);
    shellOk = true;
  } catch {
    shellOk = false;
  }
  checks.push({
    id: "native-shell",
    title: "macOS \u539F\u751F\u5916\u58F3",
    status: shellOk ? "ok" : "error",
    summary: shellOk ? "\u539F\u751F\u5916\u58F3\u53EF\u6267\u884C\u6587\u4EF6\u5B8C\u597D" : "\u672A\u627E\u5230\u53EF\u6267\u884C\u7684\u539F\u751F\u5916\u58F3\u4E8C\u8FDB\u5236\uFF08\u8BF7\u8FD0\u884C native/build.sh\uFF09",
    detail: shellBin,
    fixable: false
  });
  const quickEditFiles = [
    join9(registry.pluginRoot, "build-panel.js"),
    join9(registry.pluginRoot, "sdk", "dsh-quick-edit.js"),
    join9(registry.pluginRoot, "sdk", "dsh-ui.js")
  ];
  const missingQuickEdit = quickEditFiles.filter((p) => !existsSync9(p));
  checks.push({
    id: "quick-edit-artifacts",
    title: "\u5708\u9009\u901F\u6539\u4E0E\u72EC\u7ACB\u6784\u5EFA\u6D6E\u7A97\u4EA7\u7269",
    status: missingQuickEdit.length === 0 ? "ok" : "error",
    summary: missingQuickEdit.length === 0 ? "build-panel.js \u4E0E Quick-Edit/UI SDK \u4EA7\u7269\u5B8C\u597D" : `\u7F3A\u5C11 ${missingQuickEdit.length} \u4E2A\u6784\u5EFA\u4EA7\u7269\uFF08\u8BF7\u8FD0\u884C npm run build\uFF09`,
    detail: missingQuickEdit.length > 0 ? missingQuickEdit.join(", ") : void 0,
    fixable: false
  });
  const appIds = registry.listAppIds();
  const missingBundles = [];
  for (const id of appIds) {
    const manifest = registry.readManifest(id);
    if (!manifest) continue;
    const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
    if (!existsSync9(bundlePath)) {
      missingBundles.push(manifest.name || id);
    }
  }
  checks.push({
    id: "apps-integrity",
    title: "\u72EC\u7ACB\u5E94\u7528\u4E0E\u51ED\u636E\u5B8C\u6574\u6027",
    status: missingBundles.length === 0 ? "ok" : "warn",
    summary: appIds.length === 0 ? "\u6682\u65E0\u5DF2\u521B\u5EFA\u7684\u72EC\u7ACB\u5E94\u7528" : missingBundles.length === 0 ? `\u5168\u90E8 ${appIds.length} \u4E2A\u5E94\u7528\u5305\u4E0E\u51ED\u636E\u5B8C\u6574` : `${missingBundles.length} \u4E2A\u5E94\u7528\u5C1A\u672A\u5B89\u88C5\u5230 ~/Applications\uFF08${missingBundles.slice(0, 3).join("\u3001")}\uFF09`,
    fixable: missingBundles.length > 0 && shellOk
  });
  const hasError = checks.some((c) => c.status === "error");
  const hasWarn = checks.some((c) => c.status === "warn");
  return {
    checkedAt: (/* @__PURE__ */ new Date()).toISOString(),
    overall: hasError ? "error" : hasWarn ? "warn" : "ok",
    checks,
    bridgeUrl: bridgeStatus?.httpUrl
  };
}
async function autoFixDiagnostics(deps, checkIds) {
  const { ctx, registry, bridge } = deps;
  const wanted = checkIds && checkIds.length > 0 ? new Set(checkIds) : null;
  const shouldFix = (id) => !wanted || wanted.has(id);
  const fixed = [];
  if (shouldFix("bridge")) {
    try {
      const status = bridge.getStatus();
      const runtimeFile = join9(registry.dataDir, "runtime.json");
      const needsRestart = !status?.running || !existsSync9(runtimeFile);
      if (needsRestart) {
        await bridge.stop();
        await bridge.start();
        fixed.push("bridge");
      }
    } catch {
    }
  }
  if (shouldFix("voice-stt") || shouldFix("voice-tts")) {
    try {
      await ensureRemoteVoiceCapabilities(ctx);
      fixed.push("voice");
    } catch {
    }
  }
  if (shouldFix("apps-integrity")) {
    const appIds = registry.listAppIds();
    let repairedAny = false;
    for (const id of appIds) {
      const manifest = registry.readManifest(id);
      if (!manifest) continue;
      const token = registry.getOrCreateToken(id);
      const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
      if (!existsSync9(bundlePath)) {
        try {
          packageApp(registry.getAppDir(id), manifest, token, {
            applicationsDir: registry.applicationsDir,
            pluginRoot: registry.pluginRoot,
            shellBinaryPath: deps.shellBinaryPath
          });
          repairedAny = true;
        } catch {
        }
      }
    }
    if (repairedAny) fixed.push("apps-integrity");
  }
  const report = await runDiagnostics(deps);
  return { fixed, report };
}

// src/host/rpc.ts
var execFileAsync3 = promisify3(execFile3);
function asObj(payload) {
  return payload && typeof payload === "object" ? payload : {};
}
function rpcOk(value) {
  return { ok: true, value };
}
function rpcErr(code, message, details = {}) {
  return { ok: false, error: { code, message, details } };
}
function extractTimelineProjection(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw;
  const direct = obj.timeline ?? obj.values?.timeline;
  if (direct && typeof direct === "object" && Array.isArray(direct.trees)) {
    return direct;
  }
  if (Array.isArray(obj.trees)) {
    return obj;
  }
  return null;
}
function resolveCreationPresetId(ctx, mode) {
  const desired = presetIdForMode(mode);
  const presets = getHostService(
    ctx,
    "agentPresets"
  );
  if (presets) {
    if (typeof presets.has === "function" && !presets.has(desired)) {
      return "ptc";
    }
    if (typeof presets.get === "function" && !presets.get(desired)) {
      return "ptc";
    }
  }
  return desired;
}
function createAppCenterRpcDispatcher(deps) {
  const { ctx, registry, permissions, bridge, helperManager } = deps;
  const installer = deps.installer ?? new AppInstaller(registry);
  const getBridgeHttpUrl = () => bridge.getStatus()?.httpUrl;
  const syncHotkeysToHelper = async (hotkeys, localConflicts = []) => {
    if (!helperManager) return localConflicts;
    const synced = await helperManager.syncHotkeys(hotkeys);
    return [...localConflicts, ...synced.conflicts];
  };
  return async function handleAppCenterRpc(method, payload, signal, peer) {
    if (peer?.principal?.kind !== "owner") {
      return rpcErr("app-center/forbidden", "Forbidden: owner principal required.");
    }
    const effectiveSignal = signal ?? new AbortController().signal;
    const body = asObj(payload);
    const bridgeHttpUrl = getBridgeHttpUrl();
    try {
      switch (method) {
        case "getState": {
          const hostSessions = await registry.discoverAllHostSessions(ctx, effectiveSignal);
          const [apps, activeBuilds, voice, appModelsRes, helperStatus] = await Promise.all([
            registry.listAppSummaries(ctx, bridgeHttpUrl),
            registry.listActiveBuilds(ctx, hostSessions, deps.liveActivity),
            getVoiceStatus(ctx),
            resolveAppModelsState(ctx, registry),
            helperManager ? helperManager.getStatus() : Promise.resolve(void 0)
          ]);
          return rpcOk({
            mode: registry.getMode(),
            onboardingCompletedVersion: registry.getOnboardingCompletedVersion(),
            currentOnboardingVersion: CURRENT_ONBOARDING_VERSION,
            pluginScopes: registry.getPluginScopes(),
            appModels: appModelsRes.state,
            llmMaxConcurrency: registry.getLlmMaxConcurrency(),
            llmQueue: bridge.getLlmQueueStats(),
            builtinApps: listBuiltinApps(registry),
            hotkeys: registry.listHotkeys(),
            ...helperStatus ? { helper: helperStatus } : {},
            bridge: bridge.getStatus(),
            apps,
            activeBuilds,
            pendingApprovals: permissions.listPendingApprovals(),
            pendingNav: registry.peekPendingNav(),
            speechAvailable: voice.sttAvailable,
            voice,
            paths: {
              appsDir: registry.appsDir,
              applicationsDir: registry.applicationsDir
            },
            defaultCuaPolicy: registry.getDefaultCuaPolicy()
          });
        }
        case "setMode": {
          const mode = body.mode;
          if (mode !== "ordinary" && mode !== "professional") {
            return rpcErr(
              "app-center/bad-request",
              'Invalid mode: expected "ordinary" or "professional".'
            );
          }
          const saved = registry.setMode(mode);
          return rpcOk({ mode: saved });
        }
        case "completeOnboarding": {
          const mode = body.mode;
          if (mode !== "ordinary" && mode !== "professional") {
            return rpcErr(
              "app-center/bad-request",
              'Invalid mode: expected "ordinary" or "professional".'
            );
          }
          const version = typeof body.version === "number" && Number.isFinite(body.version) && body.version >= 1 ? Math.floor(body.version) : CURRENT_ONBOARDING_VERSION;
          const scopes = normalizePluginScopes(
            body.pluginScopes && typeof body.pluginScopes === "object" ? body.pluginScopes : registry.getPluginScopes()
          );
          const saved = registry.completeOnboarding({ version, mode, pluginScopes: scopes });
          deps.onPluginScopesChanged?.(saved.pluginScopes);
          return rpcOk(saved);
        }
        case "setPluginScopes": {
          const patch = body.pluginScopes && typeof body.pluginScopes === "object" ? body.pluginScopes : {};
          const scopes = registry.setPluginScopes(patch);
          deps.onPluginScopesChanged?.(scopes);
          return rpcOk({ pluginScopes: scopes });
        }
        case "listApps": {
          const apps = await registry.listAppSummaries(ctx, bridgeHttpUrl);
          return rpcOk({ apps });
        }
        case "getApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const detail = await registry.getAppDetail(appId, ctx, bridgeHttpUrl);
          if (!detail) {
            return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
          }
          return rpcOk(detail);
        }
        case "startCreate": {
          const idea = typeof body.idea === "string" ? body.idea.trim() : "";
          if (!idea) {
            return rpcErr(
              "app-center/bad-request",
              "Please provide an idea describing the app you want to create."
            );
          }
          const controller = getHostService(ctx, "sessionController");
          if (!controller) {
            return rpcErr("app-center/unavailable", "DSH sessionController is unavailable.");
          }
          const mode = body.mode === "ordinary" || body.mode === "professional" ? body.mode : registry.getMode() ?? "ordinary";
          const name2 = typeof body.name === "string" ? body.name.trim() : void 0;
          const skipSelfVerify = body.skipSelfVerify === true;
          const selectedModel = parseModelSelection(body.model);
          const draft = registry.createDraftApp({ idea, name: name2, mode });
          const presetId = resolveCreationPresetId(ctx, mode);
          const created = await controller.create({
            cwd: draft.appDir,
            agentPreset: presetId
          });
          const sessionId = created.sessionId ?? created.id;
          if (!sessionId) {
            return rpcErr("app-center/internal", "DSH failed to create a creation session.");
          }
          if (selectedModel && typeof controller.selectModel === "function") {
            try {
              await controller.selectModel({
                sessionId,
                provider: selectedModel.provider,
                model: selectedModel.model,
                ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
              });
            } catch {
            }
          }
          const sessionTitle = `\u65B0\u5EFA ${draft.manifest.name}`;
          registry.tagSession(sessionId, draft.appId, "build", presetId, {
            title: sessionTitle,
            initialPrompt: idea
          });
          if (typeof controller.rename === "function") {
            void Promise.resolve(controller.rename({ sessionId, title: sessionTitle })).catch(() => {
            });
          }
          const initialText = buildCreateInitialPrompt({
            idea,
            mode,
            appId: draft.appId,
            appDir: draft.appDir,
            pluginRoot: registry.pluginRoot,
            skipSelfVerify
          });
          const promptSignal = new AbortController().signal;
          void Promise.resolve(
            controller.prompt(
              {
                sessionId,
                requestId: randomUUID4(),
                content: [{ type: "text", text: initialText }],
                mode: "queue"
              },
              promptSignal
            )
          ).catch(() => {
          });
          return rpcOk({
            appId: draft.appId,
            appDir: draft.appDir,
            sessionId,
            presetId
          });
        }
        case "startIterate": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const manifest = registry.readManifest(appId);
          if (!manifest) {
            return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
          }
          const controller = getHostService(ctx, "sessionController");
          if (!controller) {
            return rpcErr("app-center/unavailable", "DSH sessionController is unavailable.");
          }
          const mode = manifest.mode ?? registry.getMode() ?? "ordinary";
          const presetId = resolveCreationPresetId(ctx, mode);
          const appDir = registry.getAppDir(appId);
          const created = await controller.create({
            cwd: appDir,
            agentPreset: presetId
          });
          const sessionId = created.sessionId ?? created.id;
          if (!sessionId) {
            return rpcErr("app-center/internal", "DSH failed to create an iteration session.");
          }
          const instruction = typeof body.instruction === "string" ? body.instruction.trim() : void 0;
          const skipSelfVerify = body.skipSelfVerify === true;
          const selectedModel = parseModelSelection(body.model);
          if (selectedModel && typeof controller.selectModel === "function") {
            try {
              await controller.selectModel({
                sessionId,
                provider: selectedModel.provider,
                model: selectedModel.model,
                ...selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}
              });
            } catch {
            }
          }
          const iterTitle = instruction ? instruction.split(/\r?\n/)[0].slice(0, 36) : `\u8FED\u4EE3 ${manifest.name}`;
          registry.tagSession(sessionId, appId, "build", presetId, {
            title: iterTitle,
            initialPrompt: instruction
          });
          if (typeof controller.rename === "function") {
            void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {
            });
          }
          const promptText = buildIterateInitialPrompt({
            manifest,
            appDir,
            pluginRoot: registry.pluginRoot,
            instruction,
            skipSelfVerify
          });
          const promptSignal = new AbortController().signal;
          void Promise.resolve(
            controller.prompt(
              {
                sessionId,
                requestId: randomUUID4(),
                content: [{ type: "text", text: promptText }],
                mode: "queue"
              },
              promptSignal
            )
          ).catch(() => {
          });
          return rpcOk({ sessionId, presetId });
        }
        case "repackApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const relaunch = body.relaunch === true;
          const manifest = registry.readManifest(appId);
          if (!manifest) {
            return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
          }
          const appDir = registry.getAppDir(appId);
          const token = registry.getOrCreateToken(appId);
          const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
          if (relaunch) {
            const quitFn = deps.quitRunningApp ?? quitRunningApp;
            try {
              quitFn(manifest.id, existingBundlePath);
            } catch {
            }
          }
          const packed = packageApp(appDir, manifest, token, {
            applicationsDir: registry.applicationsDir,
            dataDir: registry.dataDir,
            pluginRoot: registry.pluginRoot,
            shellBinaryPath: deps.shellBinaryPath,
            skipCodesign: deps.skipCodesign
          });
          let relaunched = false;
          if (relaunch) {
            const launchFn = deps.launchBundle ?? launchBundle;
            launchFn(packed.bundlePath);
            relaunched = true;
          }
          return rpcOk({
            bundlePath: packed.bundlePath,
            signed: packed.signed,
            ...relaunch ? { relaunched } : {}
          });
        }
        case "launchApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const manifest = registry.readManifest(appId);
          if (!manifest) {
            return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
          }
          let bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
          const bundleInstalled = existsSync10(bundlePath);
          const displayMode = resolveDisplayMode(manifest, bundleInstalled);
          if (displayMode === "sidebar" && !bundleInstalled) {
            return rpcOk({
              bundlePath,
              launched: false,
              mode: "sidebar"
            });
          }
          if (!bundleInstalled) {
            const appDir = registry.getAppDir(appId);
            const token = registry.getOrCreateToken(appId);
            const packed = packageApp(appDir, manifest, token, {
              applicationsDir: registry.applicationsDir,
              dataDir: registry.dataDir,
              pluginRoot: registry.pluginRoot,
              shellBinaryPath: deps.shellBinaryPath,
              skipCodesign: deps.skipCodesign
            });
            bundlePath = packed.bundlePath;
          }
          const result = (deps.launchBundle ?? launchBundle)(bundlePath);
          return rpcOk({ ...result, mode: displayMode });
        }
        case "quitApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const manifest = registry.readManifest(appId);
          if (!manifest) {
            return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
          }
          const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
          const quitFn = deps.quitRunningApp ?? quitRunningApp;
          const res = quitFn(manifest.id, bundlePath);
          return rpcOk({
            quitAttempted: Boolean(res?.quitAttempted ?? true),
            signaledPids: Array.isArray(res?.signaledPids) ? res.signaledPids : []
          });
        }
        case "deleteApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const removeFiles = body.removeFiles === true;
          const manifest = registry.readManifest(appId);
          if (!manifest) {
            return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
          }
          const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
          if (existsSync10(bundlePath)) {
            uninstallBundle(bundlePath, registry.applicationsDir);
          }
          registry.deleteAppRecord(appId, { removeFiles });
          await syncHotkeysToHelper(registry.listHotkeys());
          return rpcOk({ deleted: true });
        }
        case "updateAppMeta": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          if (!appId) {
            return rpcErr("app-center/bad-request", "appId is required.");
          }
          const displayMode = body.displayMode === "sidebar" || body.displayMode === "app" || body.displayMode === "both" ? body.displayMode : void 0;
          registry.updateAppMeta(
            {
              appId,
              name: typeof body.name === "string" ? body.name : void 0,
              description: typeof body.description === "string" ? body.description : void 0,
              iconSvg: typeof body.iconSvg === "string" ? body.iconSvg : void 0,
              iconDataUrl: typeof body.iconDataUrl === "string" ? body.iconDataUrl : void 0,
              displayMode
            },
            {
              shellBinaryPath: deps.shellBinaryPath,
              skipCodesign: deps.skipCodesign,
              quitRunningApp: deps.quitRunningApp
            }
          );
          const detail = await registry.getAppDetail(appId, ctx, bridgeHttpUrl);
          if (!detail) {
            return rpcErr("app-center/not-found", `App not found after update: "${appId}"`, { appId });
          }
          return rpcOk({ app: detail.app });
        }
        case "updateCapabilities": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const capabilities = body.capabilities ?? {};
          const cuaPolicy = body.cuaPolicy === "ask" || body.cuaPolicy === "allow_always" || body.cuaPolicy === "deny" ? body.cuaPolicy : void 0;
          registry.updateCapabilities(appId, capabilities, cuaPolicy);
          const detail = await registry.getAppDetail(appId, ctx, bridgeHttpUrl);
          if (!detail) {
            return rpcErr("app-center/not-found", `App not found after update: "${appId}"`, { appId });
          }
          return rpcOk({ app: detail.app });
        }
        case "resolveApproval": {
          const approvalId = typeof body.approvalId === "string" ? body.approvalId.trim() : "";
          const decision = body.decision;
          if (decision !== "allow_once" && decision !== "allow_always" && decision !== "deny") {
            return rpcErr("app-center/bad-request", "Invalid approval decision.");
          }
          const resolved = permissions.resolveApproval(approvalId, decision);
          if (!resolved) {
            return rpcErr(
              "app-center/not-found",
              `Approval "${approvalId}" not found or already expired.`,
              { approvalId }
            );
          }
          return rpcOk({ ok: true });
        }
        case "readVisualFile": {
          const visualPath = typeof body.visualPath === "string" ? body.visualPath : "";
          let appId = typeof body.appId === "string" ? body.appId.trim() : void 0;
          const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : void 0;
          let sessionCwd;
          if (sessionId) {
            const tag = registry.getSessionTag(sessionId);
            if (tag && !appId) appId = tag.appId;
            const sessions = await registry.discoverAllHostSessions(ctx, effectiveSignal);
            const found = sessions.find((s) => (s.id ?? s.sessionId) === sessionId);
            sessionCwd = found?.cwd ?? found?.header?.cwd;
          }
          const appDir = appId ? registry.getAppDir(appId) : void 0;
          const result = readVisualHtmlFile({
            visualPath,
            sessionCwd,
            appDir,
            dataDir: registry.dataDir
          });
          return rpcOk(result);
        }
        case "getCreationPromptStatus": {
          const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
          if (!sessionId) {
            return rpcErr("app-center/bad-request", "sessionId is required.");
          }
          const controller = getHostService(ctx, "sessionController");
          let running = false;
          let lastError;
          let lastAssistantText;
          let messages = [];
          let timeline = null;
          let pendingInput = [];
          if (controller) {
            try {
              const st = await controller.state({ sessionId }, effectiveSignal);
              running = Boolean(st?.running ?? st?.busy ?? st?.active);
              if (typeof st?.lastError === "string") lastError = st.lastError;
              else if (typeof st?.error === "string") lastError = st.error;
              if (Array.isArray(st?.pendingInput)) {
                pendingInput = st.pendingInput.filter(
                  (item) => item === "approval" || item === "question" || item === "other"
                );
              }
            } catch {
            }
            if (controller.projections) {
              try {
                const proj = await controller.projections({ sessionId }, effectiveSignal);
                timeline = extractTimelineProjection(proj);
              } catch {
              }
            }
            const extracted = await readSessionMessages(controller, sessionId, effectiveSignal, 60);
            messages = extracted.messages;
            if (extracted.lastAssistantText) {
              lastAssistantText = extracted.lastAssistantText;
            }
          }
          if (running && deps.liveActivity) {
            messages = appendLiveStreamDraft(
              messages,
              deps.liveActivity.getLiveStreamMessage(sessionId)
            );
          }
          const activeSubagents = await registry.countActiveSubagents(
            sessionId,
            ctx,
            effectiveSignal
          );
          const liveActivity = deps.liveActivity ? deps.liveActivity.snapshot(sessionId, {
            running,
            activeSubagents,
            pendingInput
          }) : {
            phase: pendingInput.includes("approval") ? "approval" : pendingInput.includes("question") ? "question" : !running ? "idle" : activeSubagents > 0 ? "subagent" : "thinking",
            activeSubagents
          };
          const tag = registry.getSessionTag(sessionId);
          let bundleInstalled;
          let appName;
          if (tag?.appId) {
            const manifest = registry.readManifest(tag.appId);
            if (manifest) {
              appName = manifest.name;
              bundleInstalled = existsSync10(
                getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
              );
            }
          }
          return rpcOk({
            running,
            timeline,
            lastError,
            lastAssistantText,
            messages,
            appId: tag?.appId,
            appName,
            title: tag?.title,
            initialPrompt: tag?.initialPrompt,
            bundleInstalled,
            pendingInput,
            liveActivity
          });
        }
        case "syncVoiceRemote": {
          const result = await ensureRemoteVoiceCapabilities(ctx);
          return rpcOk({ voice: result.voice });
        }
        case "setDefaultCuaPolicy": {
          const policy = body.policy;
          if (policy !== "ask" && policy !== "deny") {
            return rpcErr(
              "app-center/bad-request",
              'Invalid policy: expected "ask" or "deny".'
            );
          }
          const saved = registry.setDefaultCuaPolicy(policy);
          return rpcOk({ defaultCuaPolicy: saved });
        }
        case "openPathInFinder": {
          const target = body.target;
          let resolvedPath = "";
          let reveal = false;
          if (target === "appsDir") {
            registry.ensureDataDirs();
            resolvedPath = registry.appsDir;
          } else if (target === "applicationsDir") {
            mkdirSync8(registry.applicationsDir, { recursive: true });
            resolvedPath = registry.applicationsDir;
          } else if (target === "appDir" || target === "bundle") {
            const appId = typeof body.appId === "string" ? body.appId.trim() : "";
            const manifest = registry.readManifest(appId);
            if (!manifest) {
              return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
            }
            if (target === "appDir") {
              resolvedPath = registry.getAppDir(appId);
              if (!existsSync10(resolvedPath)) {
                return rpcErr("app-center/not-found", `App directory not found: "${appId}"`, { appId });
              }
            } else {
              resolvedPath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
              if (!existsSync10(resolvedPath)) {
                return rpcErr(
                  "app-center/not-found",
                  `App bundle is not installed yet for "${manifest.name}".`,
                  { appId }
                );
              }
              reveal = true;
            }
          } else {
            return rpcErr(
              "app-center/bad-request",
              'Invalid target: expected "appsDir", "applicationsDir", "appDir", or "bundle".'
            );
          }
          if (deps.openInFinder) {
            await deps.openInFinder(resolvedPath, reveal);
          } else {
            const openArgs = reveal ? ["-R", resolvedPath] : [resolvedPath];
            await execFileAsync3("/usr/bin/open", openArgs);
          }
          return rpcOk({ opened: true, path: resolvedPath });
        }
        case "runDiagnostics": {
          const report = await runDiagnostics({
            ctx,
            registry,
            bridge,
            shellBinaryPath: deps.shellBinaryPath
          });
          return rpcOk(report);
        }
        case "autoFixDiagnostics": {
          const checkIds = Array.isArray(body.checkIds) ? body.checkIds.filter((x) => typeof x === "string") : void 0;
          const result = await autoFixDiagnostics(
            {
              ctx,
              registry,
              bridge,
              shellBinaryPath: deps.shellBinaryPath
            },
            checkIds
          );
          return rpcOk(result);
        }
        case "consumePendingNav": {
          const nav = registry.consumePendingNav();
          return rpcOk({ nav });
        }
        case "getModelCatalog": {
          const catalog = await resolveHostModelCatalog(ctx);
          return rpcOk(catalog);
        }
        case "selectSessionModel": {
          const sessionId = typeof body.sessionId === "string" ? body.sessionId.trim() : "";
          const selected = parseModelSelection(body);
          if (!sessionId || !selected) {
            return rpcErr("app-center/bad-request", "sessionId, provider, and model are required.");
          }
          const controller = getHostService(ctx, "sessionController");
          if (typeof controller?.selectModel !== "function") {
            return rpcErr("app-center/unavailable", "DSH sessionController.selectModel is unavailable.");
          }
          await controller.selectModel({
            sessionId,
            provider: selected.provider,
            model: selected.model,
            ...selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}
          });
          return rpcOk({ ok: true });
        }
        case "setAppModels": {
          const patch = {};
          if ("primary" in body) {
            patch.primary = body.primary === null ? null : parseModelSelection(body.primary) ?? null;
          }
          if ("auxiliary" in body) {
            patch.auxiliary = body.auxiliary === null ? null : parseModelSelection(body.auxiliary) ?? null;
          }
          registry.setAppModelsConfig(patch);
          const { state: appModels } = await resolveAppModelsState(ctx, registry);
          return rpcOk({ appModels });
        }
        case "setLlmMaxConcurrency": {
          const rawVal = Number(body.maxConcurrency);
          if (!Number.isFinite(rawVal)) {
            return rpcErr("app-center/bad-request", "maxConcurrency must be a finite number.");
          }
          const saved = registry.setLlmMaxConcurrency(rawVal);
          const llmQueue = bridge.setLlmMaxConcurrency(saved);
          return rpcOk({
            llmMaxConcurrency: saved,
            llmQueue
          });
        }
        case "inspectInstallSource": {
          const sourceType = body.sourceType;
          if (sourceType !== "github" && sourceType !== "npm" && sourceType !== "archive" && sourceType !== "local") {
            return rpcErr(
              "app-center/bad-request",
              'Invalid sourceType: expected "github", "npm", "archive", or "local".'
            );
          }
          const location = typeof body.location === "string" ? body.location.trim() : "";
          if (!location) {
            return rpcErr("app-center/bad-request", "location is required.");
          }
          const preview = await installer.inspectInstallSource({
            sourceType,
            location,
            ref: typeof body.ref === "string" ? body.ref : void 0,
            subpath: typeof body.subpath === "string" ? body.subpath : void 0
          });
          return rpcOk(preview);
        }
        case "confirmInstallApp": {
          const stagingId = typeof body.stagingId === "string" ? body.stagingId.trim() : "";
          if (!stagingId) {
            return rpcErr("app-center/bad-request", "stagingId is required.");
          }
          const displayMode = body.displayMode === "app" || body.displayMode === "both" ? body.displayMode : "sidebar";
          const installed = installer.confirmInstallApp(
            {
              stagingId,
              candidateIndex: typeof body.candidateIndex === "number" ? body.candidateIndex : void 0,
              appId: typeof body.appId === "string" ? body.appId : void 0,
              name: typeof body.name === "string" ? body.name : void 0,
              displayMode,
              overwrite: body.overwrite === true
            },
            {
              shellBinaryPath: deps.shellBinaryPath,
              skipCodesign: deps.skipCodesign
            }
          );
          const detail = await registry.getAppDetail(installed.appId, ctx, bridgeHttpUrl);
          if (!detail) {
            return rpcErr("app-center/internal", `Installed app "${installed.appId}" could not be loaded.`);
          }
          await syncHotkeysToHelper(registry.listHotkeys());
          return rpcOk({ app: detail.app });
        }
        case "cancelInstallStaging": {
          const stagingId = typeof body.stagingId === "string" ? body.stagingId.trim() : "";
          const canceled = stagingId ? installer.cancelStaging(stagingId) : false;
          return rpcOk({ canceled });
        }
        case "checkAppUpdate": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          if (!appId) {
            return rpcErr("app-center/bad-request", "appId is required.");
          }
          const res = await installer.checkAppUpdate(appId);
          return rpcOk(res);
        }
        case "updateInstalledApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          if (!appId) {
            return rpcErr("app-center/bad-request", "appId is required.");
          }
          const updated = await installer.updateInstalledApp(appId, {
            shellBinaryPath: deps.shellBinaryPath,
            skipCodesign: deps.skipCodesign
          });
          const detail = await registry.getAppDetail(updated.appId, ctx, bridgeHttpUrl);
          if (!detail) {
            return rpcErr("app-center/internal", `Updated app "${updated.appId}" could not be loaded.`);
          }
          return rpcOk({ app: detail.app });
        }
        case "listBuiltinApps": {
          return rpcOk({ builtins: listBuiltinApps(registry) });
        }
        case "installBuiltinApp": {
          const builtinId = typeof body.builtinId === "string" ? body.builtinId.trim() : "";
          if (!builtinId) {
            return rpcErr("app-center/bad-request", "builtinId is required.");
          }
          const displayMode = body.displayMode === "sidebar" || body.displayMode === "app" || body.displayMode === "both" ? body.displayMode : void 0;
          const installed = installBuiltinApp(registry, builtinId, {
            displayMode,
            overwrite: body.overwrite === true,
            shellBinaryPath: deps.shellBinaryPath,
            skipCodesign: deps.skipCodesign
          });
          const detail = await registry.getAppDetail(installed.appId, ctx, bridgeHttpUrl);
          if (!detail) {
            return rpcErr("app-center/internal", `Built-in app "${installed.appId}" could not be loaded.`);
          }
          await syncHotkeysToHelper(registry.listHotkeys());
          return rpcOk({ app: detail.app });
        }
        case "pickLocalInstallPath": {
          const kind = body.kind === "archive" ? "archive" : "directory";
          const pickFn = deps.pickLocalInstallPath ?? pickLocalInstallPathMacOS;
          const picked = await pickFn(kind);
          return rpcOk({ path: picked });
        }
        case "listHotkeys": {
          const hotkeys = registry.listHotkeys();
          const conflicts = helperManager?.getLastHotkeyConflicts() ?? [];
          return rpcOk({ hotkeys, conflicts });
        }
        case "setHotkey": {
          const rawBinding = body.binding;
          if (!rawBinding || typeof rawBinding !== "object") {
            return rpcErr("app-center/bad-request", "binding object is required.");
          }
          const saved = registry.setHotkey(rawBinding);
          const conflicts = await syncHotkeysToHelper(saved.hotkeys, saved.conflicts);
          return rpcOk({
            binding: saved.binding,
            hotkeys: saved.hotkeys,
            conflicts
          });
        }
        case "removeHotkey": {
          const id = typeof body.id === "string" ? body.id.trim() : "";
          if (!id) {
            return rpcErr("app-center/bad-request", "id is required.");
          }
          const res = registry.removeHotkey(id);
          const conflicts = await syncHotkeysToHelper(res.hotkeys);
          return rpcOk({
            removed: res.removed,
            hotkeys: res.hotkeys,
            conflicts
          });
        }
        case "getHelperStatus": {
          if (!helperManager) {
            return rpcErr("app-center/unavailable", "HelperManager is not available.");
          }
          const status = await helperManager.getStatus();
          return rpcOk(status);
        }
        case "ensureHelperInstalled": {
          if (!helperManager) {
            return rpcErr("app-center/unavailable", "HelperManager is not available.");
          }
          const status = await helperManager.getStatus({
            ensure: true,
            relaunch: body.relaunch === true
          });
          if (status.running) {
            await helperManager.syncHotkeys(registry.listHotkeys());
          }
          return rpcOk(status);
        }
        case "openAppFloating": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          if (!appId) {
            return rpcErr("app-center/bad-request", "appId is required.");
          }
          const result = await bridge.openAppFloating(appId, {
            mode: body.mode === "capsule" || body.mode === "panel" ? body.mode : void 0,
            width: typeof body.width === "number" ? body.width : void 0,
            height: typeof body.height === "number" ? body.height : void 0,
            x: typeof body.x === "number" ? body.x : void 0,
            y: typeof body.y === "number" ? body.y : void 0,
            entry: typeof body.entry === "string" ? body.entry : void 0
          });
          return rpcOk(result);
        }
        case "closeAppFloating": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          if (!appId) {
            return rpcErr("app-center/bad-request", "appId is required.");
          }
          const result = await bridge.closeAppFloating(appId);
          return rpcOk(result);
        }
        case "listHiddenSessionIds": {
          return rpcOk({
            sessionIds: registry.listHiddenSessionIds()
          });
        }
        default:
          return rpcErr("app-center/method-not-found", `Unknown RPC method: "${method}"`, { method });
      }
    } catch (err) {
      return rpcErr(
        "app-center/internal",
        err instanceof Error ? err.message : String(err)
      );
    }
  };
}
function registerAppCenterRpc(deps) {
  const dispatcher = createAppCenterRpcDispatcher(deps);
  let disposeHandle;
  const attach = (targetCtx) => {
    try {
      const connection = getHostService(
        targetCtx,
        "connection"
      );
      if (!connection?.rpc?.handle) return;
      const res = connection.rpc.handle(APP_CENTER_RPC_CHANNEL, dispatcher);
      if (typeof res === "function") {
        disposeHandle = res;
      }
    } catch (err) {
      console.error("[dsh-app-center] failed to register /app-center RPC channel:", err);
    }
  };
  if (typeof deps.ctx.inject === "function") {
    deps.ctx.inject(["connection", "webServer"], (scope) => {
      attach(scope);
    });
  } else {
    attach(deps.ctx);
  }
  return () => {
    try {
      disposeHandle?.();
    } catch {
    }
  };
}

// src/host/index.ts
function normalizeForPrefixCheck(p) {
  const abs = resolve9(p);
  try {
    return existsSync11(abs) ? realpathSync5(abs) : abs;
  } catch {
    return abs;
  }
}
function isAppCenterAgent(registry, agent) {
  if (!agent || typeof agent !== "object") return false;
  const rec = agent;
  const sessionObj = rec.session && typeof rec.session === "object" ? rec.session : void 0;
  const configObj = rec.config && typeof rec.config === "object" ? rec.config : void 0;
  const headerObj = sessionObj?.header && typeof sessionObj.header === "object" ? sessionObj.header : void 0;
  const presetCandidates = [
    rec.preset,
    rec.agentPreset,
    rec.presetId,
    sessionObj?.agentPreset,
    sessionObj?.preset,
    configObj?.agentPreset,
    configObj?.preset,
    headerObj?.agentPreset
  ];
  for (const p of presetCandidates) {
    if (p === PRESET_ORDINARY_ID || p === PRESET_PROFESSIONAL_ID) {
      return true;
    }
  }
  const sessionIdCandidates = [rec.id, rec.sessionId, sessionObj?.id];
  for (const sid of sessionIdCandidates) {
    if (typeof sid === "string" && sid && registry.getSessionTag(sid)) {
      return true;
    }
  }
  const appsDirReal = normalizeForPrefixCheck(registry.appsDir);
  const cwdCandidates = [rec.cwd, sessionObj?.cwd, headerObj?.cwd];
  for (const cwd of cwdCandidates) {
    if (typeof cwd === "string" && cwd.trim()) {
      const realCwd = normalizeForPrefixCheck(cwd);
      if (realCwd === appsDirReal || realCwd.startsWith(appsDirReal + sep5)) {
        return true;
      }
    }
  }
  return false;
}
function isAppCenterPtcContext(registry, ptcCtx) {
  if (!ptcCtx || typeof ptcCtx !== "object") return false;
  const sids = [
    ptcCtx.sessionId,
    ptcCtx.spec?.sessionId,
    ptcCtx.spec?.sandboxPolicy?.sessionId,
    ptcCtx.spec?.stateOwner?.sessionId,
    ptcCtx.spec?.stateOwner?.session?.id
  ];
  for (const sid of sids) {
    if (typeof sid === "string" && sid && registry.getSessionTag(sid)) {
      return true;
    }
  }
  const appsDirReal = normalizeForPrefixCheck(registry.appsDir);
  const paths = [ptcCtx.spec?.cwd, ptcCtx.spec?.sandboxPolicy?.workspaceRoot];
  for (const p of paths) {
    if (typeof p === "string" && p.trim()) {
      const realP = normalizeForPrefixCheck(p);
      if (realP === appsDirReal || realP.startsWith(appsDirReal + sep5)) {
        return true;
      }
    }
  }
  return false;
}
var name = "dsh-app-center";
function createNativeApprovalPrompter(pluginRoot) {
  const shellBin = join10(pluginRoot, "native", "bin", "dsh-app-shell");
  return (request, onDecision) => {
    if (process.platform !== "darwin" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1" || !existsSync11(shellBin)) {
      return void 0;
    }
    const payload = {
      approvalId: request.approvalId,
      appId: request.appId,
      appName: request.appName,
      capability: request.capability,
      action: request.action,
      summary: request.summary,
      timeoutMs: Math.max(5e3, request.expiresAt - Date.now())
    };
    const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
    const child = spawn3(shellBin, ["--approval-dialog", "--approval-payload", encoded], {
      stdio: ["ignore", "pipe", "ignore"]
    });
    let out = "";
    child.stdout?.on("data", (chunk) => {
      out += typeof chunk === "string" ? chunk : chunk.toString("utf8");
    });
    child.once("exit", () => {
      try {
        const parsed = JSON.parse(out.trim());
        if (parsed.decision === "allow_once" || parsed.decision === "allow_always" || parsed.decision === "deny") {
          onDecision(parsed.decision);
        }
      } catch {
      }
    });
    return () => {
      try {
        if (!child.killed) child.kill("SIGTERM");
      } catch {
      }
    };
  };
}
function apply(ctx) {
  if (process.platform !== "darwin") {
    return;
  }
  const registry = new AppRegistry();
  const installer = new AppInstaller(registry);
  const helperManager = new HelperManager({
    dataDir: registry.dataDir,
    pluginRoot: registry.pluginRoot
  });
  const liveActivity = new LiveActivityTracker();
  const disposeActivity = liveActivity.attach(ctx);
  const permissions = new PermissionManager(registry, {
    externalPrompter: createNativeApprovalPrompter(registry.pluginRoot)
  });
  const bridge = new CapabilityBridge(ctx, registry, permissions, {
    liveActivity,
    helperManager
  });
  let activeBetterAskSvc = null;
  let activeBetterPtcSvc = null;
  const applyBetterAskScope = (svc, scopes) => {
    if (!svc?.setSessionScopeFilter) return;
    if (scopes.betterAsk === "all") {
      svc.setSessionScopeFilter(null);
    } else {
      svc.setSessionScopeFilter((agent) => isAppCenterAgent(registry, agent));
    }
  };
  const applyBetterPtcScope = (svc, scopes) => {
    if (!svc?.setScopeFilter) return;
    if (scopes.betterPtc === "all") {
      svc.setScopeFilter(null);
    } else {
      svc.setScopeFilter((ptcCtx) => isAppCenterPtcContext(registry, ptcCtx));
    }
  };
  const applyAllPluginScopes = (scopes) => {
    applyBetterAskScope(activeBetterAskSvc, scopes);
    applyBetterPtcScope(activeBetterPtcSvc, scopes);
  };
  const disposeRpc = registerAppCenterRpc({
    ctx,
    registry,
    permissions,
    bridge,
    helperManager,
    installer,
    liveActivity,
    onPluginScopesChanged: (scopes) => {
      applyAllPluginScopes(scopes);
    }
  });
  const visualHookDisposers = [];
  const bindVisualPresetsAndScope = (targetCtx) => {
    const askSvc = getHostService(targetCtx, "betterAskUser");
    if (!askSvc) return;
    activeBetterAskSvc = askSvc;
    applyBetterAskScope(askSvc, registry.getPluginScopes());
    if (askSvc.requireVisualForPreset) {
      const d1 = askSvc.requireVisualForPreset(PRESET_ORDINARY_ID, {
        required: true,
        descriptionHint: "App Center ordinary creation mode: save lightweight interactive HTML prototype files under prototypes/*.html and attach visualPath on questions or options."
      });
      const d2 = askSvc.requireVisualForPreset(PRESET_PROFESSIONAL_ID, {
        required: true,
        descriptionHint: "App Center professional creation mode: save lightweight HTML prototype files under prototypes/*.html and attach visualPath when confirming UI/layout options."
      });
      if (typeof d1 === "function") visualHookDisposers.push(d1);
      if (typeof d2 === "function") visualHookDisposers.push(d2);
    }
  };
  const bindBetterPtcScope = (targetCtx) => {
    const ptcSvc = getHostService(targetCtx, "betterPtc");
    if (!ptcSvc) return;
    activeBetterPtcSvc = ptcSvc;
    applyBetterPtcScope(ptcSvc, registry.getPluginScopes());
  };
  if (typeof ctx.inject === "function") {
    ctx.inject(["betterAskUser"], (askCtx) => {
      bindVisualPresetsAndScope(askCtx);
      askCtx.on?.("dispose", () => {
        if (activeBetterAskSvc) {
          try {
            activeBetterAskSvc.setSessionScopeFilter?.(null);
          } catch {
          }
          activeBetterAskSvc = null;
        }
        for (const dispose of visualHookDisposers.splice(0)) {
          try {
            dispose();
          } catch {
          }
        }
      });
    });
    ctx.inject(["betterPtc"], (ptcCtx) => {
      bindBetterPtcScope(ptcCtx);
      ptcCtx.on?.("dispose", () => {
        if (activeBetterPtcSvc) {
          try {
            activeBetterPtcSvc.setScopeFilter?.(null);
          } catch {
          }
          activeBetterPtcSvc = null;
        }
      });
    });
  } else {
    bindVisualPresetsAndScope(ctx);
    bindBetterPtcScope(ctx);
  }
  bindRemoteVoiceSetup(ctx);
  void bridge.start().then(async (status) => {
    if (!status?.running) return;
    const { hotkeys } = registry.syncAllAppDefaultHotkeys();
    const rt = await helperManager.ensureRunning().catch(() => null);
    if (rt && hotkeys.length > 0) {
      await helperManager.syncHotkeys(hotkeys).catch(() => {
      });
    }
  }).catch((err) => {
    console.error("[dsh-app-center] failed to start capability bridge:", err);
  });
  ctx.on?.("dispose", () => {
    disposeRpc();
    disposeActivity();
    installer.dispose();
    helperManager.dispose();
    try {
      activeBetterAskSvc?.setSessionScopeFilter?.(null);
    } catch {
    }
    try {
      activeBetterPtcSvc?.setScopeFilter?.(null);
    } catch {
    }
    activeBetterAskSvc = null;
    activeBetterPtcSvc = null;
    for (const dispose of visualHookDisposers.splice(0)) {
      try {
        dispose();
      } catch {
      }
    }
    permissions.dispose();
    void bridge.stop();
  });
}
function packageAppById(appId, options) {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot
  });
  const manifest = registry.readManifest(appId);
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`);
  }
  const appDir = registry.getAppDir(appId);
  const buildRes = options?.skipBuild ? { ran: false } : runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  const appToken = registry.getOrCreateToken(appId);
  if (options?.relaunch) {
    const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
    quitRunningApp(manifest.id, existingBundlePath);
  }
  const packed = packageApp(appDir, manifest, appToken, {
    applicationsDir: registry.applicationsDir,
    dataDir: registry.dataDir,
    pluginRoot: registry.pluginRoot,
    shellBinaryPath: options?.shellBinaryPath
  });
  if (options?.relaunch) {
    launchBundle(packed.bundlePath);
    return { ...packed, relaunched: true, built: buildRes.ran };
  }
  return { ...packed, built: buildRes.ran };
}
function reloadAppUiById(appId, options) {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot
  });
  const manifest = registry.readManifest(appId);
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`);
  }
  const appDir = registry.getAppDir(appId);
  const buildRes = options?.skipBuild ? { ran: false } : runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot });
  syncSdkFiles(registry.pluginRoot, [join10(appDir, "sdk")]);
  const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
  const res = reloadRunningAppUi(manifest.id, bundlePath);
  return { appId: manifest.id, bundlePath, ...res, built: buildRes.ran };
}
export {
  AppInstaller,
  AppRegistry,
  AsyncConcurrencyQueue,
  CapabilityBridge,
  HELPER_BUNDLE_ID,
  HelperManager,
  LiveActivityTracker,
  PermissionManager,
  REMOTE_STT_PROVIDER_ID,
  REMOTE_TTS_PROVIDER_ID,
  SDK_SYNC_FILES,
  apply,
  assertSafePublicUrl,
  autoFixDiagnostics,
  bindRemoteVoiceSetup,
  buildHelperInfoPlist,
  buildInfoPlist,
  compareSemver,
  createAppCenterRpcDispatcher,
  ensureRemoteStt,
  ensureRemoteTts,
  ensureRemoteVoiceCapabilities,
  extractArchiveSafely,
  extractSanitizedToolDetail,
  findRunningAppPids,
  getBundleIdentifier,
  getBundlePath,
  getVoiceStatus,
  injectEmbedBootstrapScript,
  installBuiltinApp,
  isAppCenterAgent,
  isAppCenterPtcContext,
  isPrivateOrReservedIp,
  launchBundle,
  listBuiltinApps,
  name,
  netFetchProxy,
  normalizeSvgForIcon,
  packageApp,
  packageAppById,
  parseGitHubLocation,
  parseNpmSpec,
  parseStrictJsonOutput,
  pickLocalInstallPathMacOS,
  quitRunningApp,
  readBuiltinAppManifest,
  readVisualHtmlFile,
  registerAppCenterRpc,
  reloadAppUiById,
  reloadRunningAppUi,
  resolveAppModelsState,
  resolveDefaultAppModels,
  resolveJailedFile,
  runAppBuildIfPresent,
  runDiagnostics,
  syncSdkFiles,
  uninstallBundle,
  validateArchiveEntries
};
