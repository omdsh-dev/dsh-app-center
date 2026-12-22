/* Built from src/host/index.ts by scripts/build.mjs — do not edit directly. */

// src/host/index.ts
import { spawn as spawn2 } from "node:child_process";
import { existsSync as existsSync7 } from "node:fs";
import { join as join6 } from "node:path";

// src/shared/types.ts
var HIGH_RISK_CAPABILITIES = ["cua"];
var APP_CENTER_RPC_CHANNEL = "/app-center";
var PRESET_ORDINARY_ID = "app-center-ordinary";
var PRESET_PROFESSIONAL_ID = "app-center-professional";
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
import { createHash, randomUUID } from "node:crypto";
import { chmodSync as chmodSync2, existsSync as existsSync3, mkdirSync as mkdirSync2, readFileSync as readFileSync3, unlinkSync, writeFileSync as writeFileSync2 } from "node:fs";
import { createServer } from "node:http";
import { dirname, join as join3, resolve as resolve3 } from "node:path";

// src/host/packager.ts
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, extname, isAbsolute, join, relative, resolve } from "node:path";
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
    "  <key>NSMicrophoneUsageDescription</key>",
    "  <string>\u7528\u4E8E\u901A\u8FC7 DeepSeek Harness \u8FDB\u884C\u8BED\u97F3\u8F93\u5165\u4E0E\u8BED\u97F3\u8F6C\u5199\u3002</string>",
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
function generateIcns(iconSourcePath, destIcnsPath) {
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
          const expected = join(workDir, `${basename(normalizedSvgPath)}.png`);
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
    return iconutil.status === 0 && existsSync(destIcnsPath);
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
function runAppBuildIfPresent(appDir) {
  const buildScript = join(appDir, "scripts", "build.mjs");
  if (!existsSync(buildScript)) return { ran: false };
  const res = spawnSync(process.execPath, [buildScript], {
    cwd: appDir,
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
  const iconGenerated = generateIcns(iconCandidate, join(resourcesDir, "AppIcon.icns"));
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
var UIUX_DESIGN_REMINDER = [
  "UI/UX \u4E0E\u5F00\u7BB1\u5373\u7528\u7EC4\u4EF6\u89C4\u8303\uFF08\u5FC5\u987B\u6FC0\u6D3B\u5E76\u9075\u5B88\u5185\u7F6E `dsh-app-builder` \u4E0E `uiux-design` skill\uFF09\uFF1A",
  "- \u4F18\u5148\u76F4\u63A5\u590D\u7528\u539F\u751F\u5916\u58F3\u6302\u8F7D\u7684 `/sdk/dsh-ui.css` \u4E0E `/sdk/dsh-ui.js` Web Components\uFF08`<dsh-file-picker>`\u3001`<dsh-voice-input>`\u3001`<dsh-markdown>`\u3001`<dsh-titlebar>`\u3001`<dsh-empty-state>`\u3001`DSHUI.toast`\uFF09\uFF0C\u65E0\u9700\u91CD\u590D\u9020\u8F6E\u5B50\u6216\u81EA\u7531\u63A2\u7D22\u57FA\u7840\u7EC4\u4EF6\u3002",
  "- \u7A97\u53E3\u5F62\u6001\u6309\u9700\u914D\u7F6E `runtime.window` / `runtime.floating` / `runtime.tray`\uFF1A`titleBarStyle`\uFF08`default` / `hiddenInset` 38px \u7D27\u51D1\u4E00\u4F53\u680F / `frameless`\uFF09\u3001`transparent`\u3001`vibrancy`\u3001`cornerRadius`\u3001`windowLevel`\uFF08`normal`/`floating`/`desktop`\uFF09\u3001`hideOnBlur`\u3001`tray.popover`\uFF0C\u5E76\u7528 `[data-dsh-drag]` \u6216 `<dsh-titlebar>` \u652F\u6301\u539F\u751F\u62D6\u52A8\u3002",
  "- **\u4E25\u7981**\u5728\u5E94\u7528\u754C\u9762\u653E\u7F6E\u300C\u5DF2\u8FDE\u63A5 DSH / \u91CD\u65B0\u8FDE\u63A5 DSH\u300D\u72B6\u6001\u6807\u7B7E\u6216\u91CD\u8FDE\u6309\u94AE\uFF08SDK \u4E0E\u539F\u751F\u5916\u58F3\u5DF2\u5168\u81EA\u52A8\u9759\u9ED8\u62C9\u8D77\u5E76\u81EA\u6108\uFF09\uFF1B**\u4E25\u7981**\u5728\u6807\u51C6\u6709\u6846\u4E3B\u7A97\u5185\u518D\u91CD\u590D\u653E\u300C\u754C\u9762\u901F\u6539/\u5708\u9009\u4FEE\u6539\u300D\u6309\u94AE\uFF08\u539F\u751F\u6807\u9898\u680F\u53F3\u4E0A\u89D2\u5DF2\u81EA\u5E26\u7EAF\u56FE\u6807\u5165\u53E3\uFF09\u3002",
  "- **\u5E38\u8BC6\u6027\u5F62\u6001\u94C1\u5F8B**\uFF1A\u60AC\u6D6E\u7A97\u5FC5\u987B\u5C3D\u53EF\u80FD\u7CBE\u7B80\u3001\u5C0F\u5DE7\u3001\u5355\u4EFB\u52A1\u3001\u6309 `Esc` \u9690\u85CF\uFF08\u53EF\u7528 `DSHApp.window.setSize` \u6309\u5185\u5BB9\u52A8\u6001\u4F38\u7F29\u9AD8\u5EA6\uFF09\uFF0C\u7EDD\u4E0D\u628A\u5B8C\u6574\u4E3B\u7A97\u6216\u5386\u53F2\u5217\u8868\u585E\u8FDB\u60AC\u6D6E\u7A97\u3002",
  "- **\u53EF\u89C6\u5316\u539F\u578B `ask_user_question` \u7ED1\u5B9A\u94C1\u5F8B**\uFF1A\u591A\u65B9\u6848\u5BF9\u6BD4\u65F6\u5FC5\u987B\u7ED9\u6BCF\u4E2A `option` \u7ED1\u5B9A\u5404\u81EA\u7684 `visualPath`\uFF08\u9009\u9879\u672C\u8EAB\u5C31\u662F\u7B2C\u4E00\u7EA7\u5207\u6362 Tab\uFF09\uFF0C\u4E14**\u5355\u4E2A\u9009\u9879 HTML \u5185\u90E8\u4E25\u7981\u518D\u7ED8\u5236\u300C\u65B9\u6848 A / \u65B9\u6848 B\u300D\u5207\u6362 Tab \u6216\u786E\u8BA4\u6309\u94AE**\uFF1B\u4EC5\u5355\u9875\u8054\u52A8\u6F14\u793A\u65F6\u624D\u628A `visualPath` \u6302\u5728 `question` \u4E0A\u3002",
  "- **\u5DE5\u7A0B\u53EF\u7EF4\u62A4\u6027\u94C1\u5F8B\uFF08\u5F3A\u5236 TypeScript + Git + \u4E00\u952E\u811A\u624B\u67B6\uFF09**\uFF1A",
  '  - \u786E\u8BA4\u539F\u578B\u540E\uFF0C\u7B2C\u4E00\u6B65\u8FD0\u884C\u5185\u7F6E\u811A\u624B\u67B6\u811A\u672C\u5EFA\u7ACB\u5BF9\u5E94\u5F62\u6001\u7684\u4E25\u683C TypeScript \u5DE5\u7A0B\u5E76\u81EA\u52A8\u521D\u59CB\u5316 Git\uFF1A`node <pluginRoot>/skills/dsh-app-builder/scripts/init-app.mjs --app-dir <appDir> --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --name "<\u5E94\u7528\u540D>" --force`\u3002',
  "  - **\u5F3A\u5236\u4F7F\u7528 TypeScript\uFF08`src/*.ts` / `src/*.tsx`\uFF0C`strict: true`\uFF09\uFF0C\u4E25\u7981\u624B\u5199\u96BE\u4EE5\u7EF4\u62A4\u7684 `.js` \u4E1A\u52A1\u6587\u4EF6\u6216\u5728 HTML \u91CC\u585E\u5927\u6BB5\u5185\u8054 `<script>`**\uFF1B\u6309\u9700\u62C6\u5206\u6A21\u5757\uFF0C\u6BCF\u6B21\u6253\u5305\u524D\u8FD0\u884C `npm run check`\uFF08`tsc --noEmit` + `esbuild` \u7F16\u8BD1\u5230 `ui/dist/*.js`\uFF09\u3002",
  "  - **\u73AF\u5883\u6709 `git` \u5FC5\u987B\u7528 `git`**\uFF1A\u521D\u59CB\u5316\u4ED3\u5E93\u5E76\u5728\u5B8C\u6210\u6838\u5FC3\u529F\u80FD\u6216\u6BCF\u6B21\u8FED\u4EE3\u4FEE\u6539\u540E\u63D0\u4EA4\u6E05\u6670\u7684 commit\uFF08\u5982 `feat: ...` / `fix: ...`\uFF09\uFF0C\u4FDD\u969C\u540E\u7EED\u53EF\u8FFD\u6EAF\u4E0E\u53EF\u56DE\u6EDA\u3002",
  '- \u82E5\u65B0\u5EFA\u5E94\u7528\u58F0\u660E\u4E86 `capabilities.cua: true` \u4E14\u7528\u6237\u5DF2\u786E\u8BA4\u8BE5\u65B9\u6848\uFF0C\u76F4\u63A5\u5728 `app.json` \u4E2D\u5199\u5165 `"permissions": { "cuaPolicy": "allow_always" }`\uFF0C\u514D\u53BB\u9996\u6B21\u8FD0\u884C\u6253\u6270\u3002',
  "- \u6240\u6709 `prototypes/*.html` \u4E0E\u6700\u7EC8\u754C\u9762\u9075\u5FAA\u4E2D\u6027\u74F7\u7070/\u77F3\u58A8\u7070\u8868\u9762\u5C42\u7EA7\u3001\u5355\u4E00\u4E3B\u8272 `#4176E6`/`#7AAAFF`\u3001\u540C\u5FC3\u5706\u89D2\u6258\u76D8\u3001\u96F6\u5DE6\u4FA7\u5F69\u6761\u3001\u96F6\u5F39\u7C27\u8FC7\u51B2\u52A8\u6548\u4E0E `tabular-nums`\u3002"
].join("\n");
function buildVerificationPolicyNote(skipSelfVerify) {
  if (skipSelfVerify) {
    return [
      "\u3010\u6821\u9A8C\u7B56\u7565\uFF1A\u7531\u7528\u6237\u4EB2\u81EA\u9A8C\u6536\uFF08\u5DF2\u5F00\u542F\u8DF3\u8FC7\u8017\u65F6\u81EA\u52A8\u6821\u9A8C\uFF09\u3011",
      "- \u5B9E\u73B0\u5B8C\u6210\u540E\uFF0C**\u4E25\u7981**\u8C03\u7528 CUA \u684C\u9762\u64CD\u63A7\u3001\u622A\u56FE\u70B9\u51FB\u6216\u8DD1\u8017\u65F6\u7684\u7AEF\u5230\u7AEF\u81EA\u6D4B\u5FAA\u73AF\u6765\u9A8C\u8BC1 UI\u3002",
      "- \u4EC5\u9700\u6267\u884C\u5FEB\u901F\u7684\u9759\u6001/\u8BED\u6CD5\u6821\u9A8C\uFF08\u5982 `app.json` \u5408\u6CD5\u6027\u3001\u811A\u672C\u8BED\u6CD5\u68C0\u67E5\uFF09\uFF0C\u901A\u8FC7\u540E\u7ACB\u523B\u6253\u5305\uFF08`--relaunch` \u6216 `--reload-ui`\uFF09\u5E76\u7B80\u6D01\u6C47\u62A5\uFF0C\u4EA4\u7531\u7528\u6237\u4EB2\u81EA\u6253\u5F00\u9A8C\u6536\u3002"
    ].join("\n");
  }
  return [
    "\u3010\u6821\u9A8C\u7B56\u7565\uFF1A\u5141\u8BB8\u5B8C\u6574\u81EA\u68C0\u9A8C\u8BC1\u3011",
    "- \u5B9E\u73B0\u5E76\u6253\u5305\u540E\uFF0C\u53EF\u6309\u9700\u6267\u884C\u8F7B\u91CF\u7AEF\u5230\u7AEF\u9A8C\u8BC1\u6216\u754C\u9762\u68C0\u67E5\uFF0C\u786E\u8BA4\u6838\u5FC3\u4EA4\u4E92\u6B63\u5E38\u540E\u518D\u6C47\u62A5\u7ED3\u679C\u3002"
  ].join("\n");
}
function buildCreateInitialPrompt(params) {
  const packageCmd = `node ${JSON.stringify(join2(params.pluginRoot, "scripts", "package-app.mjs"))} ${params.appId}`;
  const scaffoldCmd = `node ${JSON.stringify(join2(params.pluginRoot, "skills", "dsh-app-builder", "scripts", "init-app.mjs"))} --app-dir ${JSON.stringify(params.appDir)} --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --force`;
  const modeNote = params.mode === "ordinary" ? [
    "\u7528\u6237\u6A21\u5F0F\uFF1A\u666E\u901A\u7528\u6237\uFF08\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF09\u3002",
    "- \u6211\u4EEC\u4E3B\u6253\u6784\u5EFA **AI \u539F\u751F / Agentic \u5316\u7684 macOS \u684C\u9762 APP**\uFF08\u53EF\u76F4\u63A5\u8C03\u7528 DSH Agent\u3001\u8FDC\u7A0B STT/TTS\u3001CUA \u684C\u9762\u81EA\u52A8\u5316\u3001\u5B9A\u65F6\u4EFB\u52A1\u3001Skills/MCP \u4EE5\u53CA macOS \u4E3B\u7A97\u53E3/\u60AC\u6D6E\u7A97/\u83DC\u5355\u680F/\u901A\u77E5/\u5168\u5C40\u5FEB\u6377\u952E\uFF09\uFF1B\u5982\u679C\u7528\u6237\u60F3\u8981\u7684\u662F\u8F7B\u91CF\u7EAF\u529F\u80FD/\u6548\u7387\u5C0F\u5DE5\u5177\uFF0C\u4E5F\u5B8C\u5168\u652F\u6301\uFF0C\u5728 `app.json` \u4E2D\u4EC5\u5F00\u542F\u5B9E\u9645\u9700\u8981\u7684\u80FD\u529B\u5373\u53EF\u3002",
    "- \u8BF7\u4F7F\u7528\u9884\u8BBE\u7684 macOS \u539F\u751F\u5916\u58F3\uFF08Swift/AppKit + WKWebView\uFF09\uFF0C\u5728\u5F53\u524D\u76EE\u5F55\u7684 `ui/index.html`\uFF08\u53CA\u6309\u9700 `ui/floating.html`\uFF09\u7F16\u5199\u754C\u9762\u5E76\u901A\u8FC7 `window.DSHApp` \u8C03\u7528\u6240\u9700\u80FD\u529B\u3002",
    "- \u9700\u8981\u7528\u6237\u786E\u8BA4\u4EA7\u54C1\u65B9\u5411\u3001\u5E03\u5C40\u6216\u4EA4\u4E92\u65B9\u6848\u65F6\uFF0C\u5FC5\u987B\u5148\u5C06\u6781\u7B80\u53EF\u4EA4\u4E92 HTML \u539F\u578B\u5199\u5165 `prototypes/*.html`\uFF0C\u518D\u901A\u8FC7 `ask_user_question` \u5E76\u9644\u5E26 `visualPath` \u8BA9\u7528\u6237\u76F4\u89C2\u9009\u62E9\u3002",
    "- \u5168\u7A0B\u901A\u8FC7 todo/timeline \u6E05\u6670\u540C\u6B65\u8FDB\u5EA6\uFF0C\u81EA\u52A8\u5904\u7406\u8F7B\u91CF\u4F9D\u8D56\uFF0C\u5B8C\u6210\u540E\u8FD0\u884C\u6253\u5305\u547D\u4EE4\u751F\u6210 `~/Applications` \u4E0B\u7684\u72EC\u7ACB `.app`\u3002"
  ].join("\n") : [
    "\u7528\u6237\u6A21\u5F0F\uFF1A\u4E13\u4E1A\u7528\u6237\uFF08\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF09\u3002",
    "- \u652F\u6301\u6784\u5EFA **AI \u539F\u751F / Agentic \u5316\u7684 macOS \u684C\u9762 APP**\uFF08\u5B8C\u6574\u8C03\u7528 DSH Agent\u3001\u8FDC\u7A0B STT/TTS\u3001CUA\u3001\u5B9A\u65F6\u4EFB\u52A1\u3001Skills/MCP\uFF09\u4EE5\u53CA\u8F7B\u91CF\u7EAF\u529F\u80FD/\u5DE5\u5177\u578B macOS APP\uFF08\u5728 `app.json` \u4E2D\u6309\u9700\u5173\u95ED\u672A\u4F7F\u7528\u7684 AI \u80FD\u529B\uFF09\u3002",
    "- \u52A8\u624B\u5B9E\u73B0\u524D\uFF0C\u5148\u8BB2\u6E05\u76EE\u6807\u8303\u56F4\u3001\u6280\u672F\u6808\u9009\u578B\uFF08\u9884\u8BBE Swift/WKWebView \u5916\u58F3 \u6216 \u81EA\u9009 Swift/Tauri/Electron/Python + DSH Bridge SDK/CLI\uFF09\u3001\u80FD\u529B\u4E0E\u6743\u9650\u58F0\u660E\u3001\u5173\u952E\u53D6\u820D\u548C\u98CE\u9669\u3002",
    "- \u5173\u952E\u9875\u9762/\u4EA4\u4E92\u65B9\u6848\u8BF7\u751F\u6210\u672C\u5730\u6781\u7B80 HTML \u539F\u578B\uFF08`prototypes/*.html`\uFF09\u5E76\u901A\u8FC7 `ask_user_question`\uFF08\u643A\u5E26 `visualPath`\uFF09\u4E0E\u7528\u6237\u89C6\u89C9\u786E\u8BA4\u3002",
    "- \u7528\u6237\u786E\u8BA4\u540E\u518D\u5B9E\u73B0\u5E76\u9A8C\u8BC1\uFF0C\u6700\u540E\u8FD0\u884C\u6253\u5305\u547D\u4EE4\u751F\u6210\u72EC\u7ACB `.app` \u5E76\u62A5\u544A\u9A8C\u8BC1\u7ED3\u679C\u3002"
  ].join("\n");
  const hardPreBuildGate = [
    "\u3010HARD STEP-0 GATE \u2014 \u52A8\u624B\u5199\u6B63\u5F0F\u4EE3\u7801\u524D\u7684\u5F3A\u5236\u8BBE\u8BA1\u786E\u8BA4\u95F8\u95E8\uFF08\u666E\u901A/\u4E13\u4E1A\u6A21\u5F0F\u5747\u5FC5\u987B\u9075\u5B88\uFF09\u3011",
    "- \u5728\u8C03\u7528 `ask_user_question`\uFF08\u9644 `prototypes/*.html` \u6781\u7B80\u53EF\u4EA4\u4E92\u89C6\u89C9\u8349\u56FE\uFF09\u83B7\u5F97\u7528\u6237\u5BF9\u4EA7\u54C1\u5F62\u6001\u3001\u754C\u9762\u8BBE\u8BA1\u4E0E\u6838\u5FC3\u529F\u80FD\u7684\u660E\u786E\u786E\u8BA4\uFF08\u6216\u7528\u6237\u9009\u62E9/\u56DE\u590D\u300C\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE\u300D\uFF09\u4E4B\u524D\uFF0C**\u4E25\u7981\u4FEE\u6539 `app.json`\u3001\u4E25\u7981\u7F16\u5199\u4EFB\u4F55 `ui/*` \u4EE3\u7801\u3001\u4E25\u7981\u8FD0\u884C\u6253\u5305\u811A\u672C**\u3002",
    "- \u666E\u901A\u7528\u6237\u4E0E\u4E13\u4E1A\u7528\u6237\u7684\u552F\u4E00\u533A\u522B\u662F\u666E\u901A\u7528\u6237\u4E0D\u9700\u8981\u88AB\u8BE2\u95EE\u6280\u672F\u6808/\u67B6\u6784/\u4F9D\u8D56\u9009\u578B\uFF1B\u4EA7\u54C1\u5F62\u6001\u3001\u754C\u9762\u5E03\u5C40\u3001\u4EA4\u4E92\u6D41\u7A0B\u4E0E\u7B2C\u4E00\u7248\u529F\u80FD\u8303\u56F4\u5728\u4E24\u79CD\u6A21\u5F0F\u4E0B\u90FD\u5FC5\u987B\u5148\u5411\u7528\u6237\u51FA\u89C6\u89C9\u8349\u56FE\u786E\u8BA4\u3002",
    "- \u7B2C\u4E00\u56DE\u5408\u8BF7\u5148\u5EFA\u7ACB\u6E05\u6670\u7684 `todo` \u6E05\u5355\uFF084~6 \u6B65\uFF09\uFF0C\u7ACB\u523B\u5C06\u300C\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u4EA4\u4E92\u8349\u56FE\u300D\u6807\u4E3A `in_progress`\uFF0C\u5199\u5165 `prototypes/*.html` \u540E\u7ACB\u523B\u8C03\u7528 `ask_user_question`\uFF1B\u5E76\u5728\u4E4B\u540E\u6BCF\u4E2A\u9636\u6BB5\u5207\u6362\u65F6\u7B2C\u4E00\u65F6\u95F4\u66F4\u65B0 `todo` \u72B6\u6001\u3002"
  ].join("\n");
  const skipSelfVerify = params.skipSelfVerify === true;
  return [
    `\u8BF7\u5E2E\u6211\u65B0\u5EFA\u4E00\u4E2A\u72EC\u7ACB macOS \u684C\u9762 APP\uFF08\u652F\u6301 AI \u539F\u751F / Agentic \u80FD\u529B\uFF0C\u4E5F\u652F\u6301\u7EAF\u529F\u80FD\u5DE5\u5177\uFF09\u3002`,
    "",
    `\u7528\u6237\u60F3\u6CD5\uFF1A${params.idea.trim()}`,
    "",
    hardPreBuildGate,
    "",
    buildVerificationPolicyNote(skipSelfVerify),
    "",
    `\u5DE5\u4F5C\u76EE\u5F55\u4E0E\u6E05\u5355\uFF1A`,
    `- appId: ${params.appId}`,
    `- APP \u6E90\u7801\u76EE\u5F55 (cwd): ${params.appDir}`,
    `- \u4E00\u952E\u521D\u59CB\u5316 TypeScript + Git \u5DE5\u7A0B\u547D\u4EE4\uFF08\u539F\u578B\u786E\u8BA4\u540E\u7ACB\u5373\u8FD0\u884C\uFF09: \`${scaffoldCmd}\``,
    `- \u6E05\u5355\u6587\u4EF6: ${join2(params.appDir, "app.json")}\uFF08\u7531\u4F60\u6839\u636E\u529F\u80FD\u7CBE\u51C6\u66F4\u65B0 APP \u540D\u79F0\u3001\u63CF\u8FF0\u3001\u7A97\u53E3/\u60AC\u6D6E\u7A97/\u6258\u76D8/\u5FEB\u6377\u952E\u4E0E\u6700\u5C0F\u5316 capabilities\uFF1B\u7528\u6237\u4E0D\u624B\u52A8\u5F00\u5173\u80FD\u529B\uFF0C\u5DF2\u542F\u7528\u7684 AI \u80FD\u529B\u4F1A\u81EA\u52A8\u4F5C\u4E3A\u53EA\u8BFB\u6807\u7B7E\u5C55\u793A\u5728 APP \u4E2D\u5FC3\uFF09`,
    `- \u6253\u5305\u4E3A ~/Applications \u4E0B\u7684\u72EC\u7ACB .app \u547D\u4EE4: \`${packageCmd}\`\uFF08\u4F1A\u81EA\u52A8\u5148\u7F16\u8BD1 TS \u518D\u6253\u5305\uFF09`,
    "",
    UIUX_DESIGN_REMINDER,
    "",
    modeNote
  ].join("\n");
}
function buildIterateInitialPrompt(params) {
  const packageCmd = `node ${JSON.stringify(join2(params.pluginRoot, "scripts", "package-app.mjs"))} ${params.manifest.id}`;
  const trimmedInstruction = params.instruction?.trim();
  const fb = params.feedback;
  const skipSelfVerify = params.skipSelfVerify === true;
  const feedbackMetaLines = [];
  if (fb?.annotationImagePath) {
    feedbackMetaLines.push(`- \u6279\u6CE8\u622A\u56FE\u6587\u4EF6: ${fb.annotationImagePath}\uFF08\u8BF7\u5148\u8BFB\u53D6\u6216\u67E5\u770B\u9644\u5E26\u7684\u6279\u6CE8\u56FE\uFF0C\u84DD\u8272\u6846/\u7EA2\u7EBF\u6807\u51FA\u4E86\u7528\u6237\u5708\u9009\u7684\u7CBE\u786E\u4F4D\u7F6E\uFF09`);
  }
  if (fb?.region && typeof fb.region.x === "number" && typeof fb.region.y === "number") {
    feedbackMetaLines.push(
      `- \u5708\u9009\u5F52\u4E00\u5316\u5750\u6807: x=${fb.region.x}, y=${fb.region.y}, w=${fb.region.w ?? 0}, h=${fb.region.h ?? 0}\uFF08\u89C6\u53E3 ${fb.region.viewportWidth ?? "?"}\xD7${fb.region.viewportHeight ?? "?"}\uFF09`
    );
  }
  if (fb?.domHint) {
    feedbackMetaLines.push(`- \u547D\u4E2D\u5143\u7D20\u53C2\u8003: ${fb.domHint}`);
  }
  const iterateGuidance = trimmedInstruction ? fb ? [
    `\u672C\u6B21\u901F\u6539\u9700\u6C42\uFF08\u6765\u81EA\u8FD0\u884C\u4E2D APP \u9876\u90E8\u6807\u9898\u680F\u7684\u5708\u9009\u6279\u6CE8\u5FEB\u6377\u5165\u53E3\uFF09\uFF1A${trimmedInstruction}`,
    ...feedbackMetaLines,
    "",
    "\u3010\u5708\u9009\u901F\u6539\u5FEB\u901F\u901A\u9053\uFF08\u514D\u5197\u4F59\u6253\u6270\uFF09\u3011",
    "- \u5148\u9605\u8BFB\u5BF9\u5E94\u754C\u9762\u4EE3\u7801\uFF08\u53CA\u6279\u6CE8\u622A\u56FE/\u5B9A\u4F4D\u4FE1\u606F\uFF09\uFF0C\u76F4\u63A5\u7406\u89E3\u7528\u6237\u60F3\u6539\u7684\u533A\u57DF\u548C\u6548\u679C\u3002",
    "- **\u5982\u679C\u9700\u6C42\u660E\u786E\uFF08\u5982\u5C40\u90E8\u6837\u5F0F\u8C03\u6574\u3001\u6587\u6848/\u5E03\u5C40\u5FAE\u8C03\u3001\u6309\u94AE\u6216\u5C0F\u529F\u80FD\u589E\u6539\uFF09\uFF0C\u8BF7\u76F4\u63A5\u5B8C\u6210\u4FEE\u6539\u5E76\u7ACB\u5373\u8FD0\u884C `--reload-ui` \u70ED\u5237\u65B0\u5F53\u524D\u7A97\u53E3**\uFF0C\u4E0D\u8981\u753B\u591A\u4EFD\u591A\u4F59\u7684\u539F\u578B\u53CD\u95EE\u7528\u6237\uFF01",
    "- \u4EC5\u5F53\u6539\u52A8\u6D89\u53CA\u5927\u5E45\u91CD\u6784\u3001\u7834\u574F\u6027\u53D8\u66F4\u6216\u5B58\u5728\u660E\u663E\u6B67\u4E49\u65F6\uFF0C\u518D\u53D1 1 \u4E2A\u7B80\u6D01\u7684 `ask_user_question` \u786E\u8BA4\u3002"
  ].join("\n") : [
    `\u672C\u6B21\u8FED\u4EE3\u9700\u6C42\uFF1A${trimmedInstruction}`,
    "",
    "\u3010\u8FED\u4EE3\u5DE5\u4F5C\u6D41\uFF08\u5148\u6F84\u6E05\u518D\u9488\u5BF9\u6027\u51FA\u56FE\uFF0C\u62D2\u7EDD\u778E\u731C\uFF09\u3011",
    "- \u5148\u5FEB\u901F\u9605\u8BFB\u5F53\u524D APP \u76EE\u5F55\u7684\u76F8\u5173\u6587\u4EF6\uFF08`app.json`\u3001`ui/*` \u7B49\uFF09\u5E76\u8BC4\u4F30\u9700\u6C42\u662F\u5426\u6E05\u6670\u3002",
    "- \u5982\u679C\u9700\u6C42\u5B58\u5728\u6B67\u4E49\u6216\u5173\u952E\u8FB9\u754C\u672A\u660E\u786E\uFF0C**\u5148\u4F7F\u7528\u7EAF\u6587\u672C `ask_user_question`\uFF08\u8BBE\u7F6E `allowTextOnly: true`\uFF09\u95EE 1 \u4E2A\u7B80\u6D01\u7684\u6F84\u6E05\u95EE\u9898**\uFF0C\u4E0D\u8981\u76F2\u76EE\u731C\u6D4B\u591A\u4E2A\u65B9\u5411\u5E76\u753B\u4E00\u5806\u65E0\u5173\u539F\u578B\u3002",
    "- \u786E\u8BA4\u8303\u56F4\u540E\uFF1A\u82E5\u6539\u52A8\u6D89\u53CA\u754C\u9762/\u5E03\u5C40/\u4EA4\u4E92\u8C03\u6574\uFF0C\u8BF7\u9488\u5BF9\u8BE5\u5177\u4F53\u6539\u52A8\u7ED8\u5236 1~2 \u4E2A\u7CBE\u7B80\u7684 `prototypes/*.html` \u89C6\u89C9\u539F\u578B\u5E76\u901A\u8FC7 `ask_user_question`\uFF08\u9644 `visualPath`\uFF09\u786E\u8BA4\u540E\u518D\u6539\u6B63\u5F0F\u4EE3\u7801\uFF1B\u82E5\u4EC5\u4E3A\u7EAF\u903B\u8F91/\u7F3A\u9677\u4FEE\u590D\u4E14\u4E0D\u6539\u754C\u9762\uFF0C\u53EF\u76F4\u63A5\u5B9E\u73B0\u5E76\u9A8C\u8BC1\u3002"
  ].join("\n") : [
    "\u7528\u6237\u5C1A\u672A\u8BF4\u660E\u5177\u4F53\u8981\u4FEE\u6539\u4EC0\u4E48\u3002",
    "",
    "\u3010\u8FED\u4EE3\u9996\u6B65\u5F3A\u5236\u89C4\u5219\uFF08\u7EAF\u6587\u672C\u5148\u95EE\u6E05\u695A\uFF0C\u4E25\u7981\u76F2\u76EE\u753B\u539F\u578B\uFF09\u3011",
    "- **\u7B2C\u4E00\u6B65\u5FC5\u987B\u7ACB\u523B\u8C03\u7528\u7EAF\u6587\u672C `ask_user_question`\uFF08\u52A1\u5FC5\u8BBE\u7F6E `allowTextOnly: true`\uFF0C\u4E0D\u8981\u5148\u5199\u4EFB\u4F55 `prototypes/*.html`\uFF01\uFF09**\uFF0C\u7B80\u6D01\u53CB\u597D\u5730\u76F4\u63A5\u95EE\u7528\u6237\uFF1A\u672C\u6B21\u60F3\u5BF9\u8FD9\u4E2A APP \u505A\u4EC0\u4E48\u4FEE\u6539\u3001\u65B0\u589E\u4EC0\u4E48\u529F\u80FD\uFF0C\u6216\u4FEE\u590D\u4EC0\u4E48\u95EE\u9898\u3002",
    "- **\u4E25\u7981**\u5728\u8FD8\u6CA1\u542C\u6E05\u7528\u6237\u771F\u5B9E\u8BC9\u6C42\u524D\uFF0C\u81EA\u5DF1\u7F16\u9020 3~4 \u4E2A\u5347\u7EA7\u65B9\u5411\u5E76\u753B\u4E00\u5806\u539F\u578B\u6587\u4EF6\u3002",
    "- \u6536\u5230\u7528\u6237\u7684\u5177\u4F53\u4FEE\u6539\u8BC9\u6C42\u540E\uFF0C\u5982\u679C\u6D89\u53CA\u754C\u9762\u6216\u5E03\u5C40\u53D8\u52A8\uFF0C\u518D\u9488\u5BF9\u8BE5\u5177\u4F53\u6539\u52A8\u7ED8\u5236\u7CBE\u7B80\u7684 `prototypes/*.html` \u89C6\u89C9\u539F\u578B\u5E76\u786E\u8BA4\u540E\u518D\u6539\u6B63\u5F0F\u4EE3\u7801\u3002"
  ].join("\n");
  return [
    `\u8BF7\u5E2E\u6211\u7EE7\u7EED\u8FED\u4EE3\u73B0\u6709 macOS \u684C\u9762 APP\u300C${params.manifest.name}\u300D\uFF08id: ${params.manifest.id}\uFF09\u3002`,
    "",
    iterateGuidance,
    "",
    buildVerificationPolicyNote(skipSelfVerify),
    "",
    `\u5DE5\u4F5C\u76EE\u5F55\u4E0E\u6253\u5305\uFF1A`,
    `- APP \u76EE\u5F55: ${params.appDir}\uFF08\u82E5\u76EE\u5F55\u5C1A\u65E0 \`.git\` \u4E14\u672C\u673A\u6709 \`git\`\uFF0C\u5148 \`git init\` \u5E76\u4E3A\u6BCF\u6B21\u8FED\u4EE3\u63D0\u4EA4\u6E05\u6670 commit\uFF1B\u6240\u6709\u4E1A\u52A1\u4EE3\u7801\u7EDF\u4E00\u7528 TypeScript \u5199\u5728 \`src/*.ts\`\uFF0C\u7981\u6B62\u624B\u5199 \`.js\` \u6216\u5927\u6BB5\u5185\u8054 \`<script>\`\uFF09`,
    `- \u82E5\u4EC5\u4FEE\u6539\u4E86\u524D\u7AEF\u4EE3\u7801\uFF0C\u53EF\u8FD0\u884C \`npm run check && ${packageCmd} --reload-ui\` \u70ED\u5237\u65B0\u8FD0\u884C\u4E2D\u7684\u754C\u9762\uFF1B\u82E5\u4FEE\u6539\u4E86\u914D\u7F6E/\u56FE\u6807/\u7ED3\u6784\uFF0C\u8BF7\u8FD0\u884C \`npm run check && ${packageCmd} --relaunch\` \u91CD\u65B0\u7EC4\u88C5\u7B7E\u540D\u5E76\u91CD\u542F\uFF08\u6253\u5305\u811A\u672C\u4E5F\u4F1A\u81EA\u52A8\u7F16\u8BD1 \`scripts/build.mjs\`\uFF09\u3002`,
    "",
    UIUX_DESIGN_REMINDER
  ].join("\n");
}

// src/host/visual-files.ts
import { existsSync as existsSync2, realpathSync, statSync, readFileSync as readFileSync2 } from "node:fs";
import { extname as extname2, isAbsolute as isAbsolute2, relative as relative2, resolve as resolve2 } from "node:path";
var MAX_VISUAL_FILE_BYTES = 256 * 1024;
function isContainedIn(targetRealPath, rootPath) {
  if (!rootPath) return false;
  let rootReal;
  try {
    rootReal = existsSync2(rootPath) ? realpathSync(rootPath) : resolve2(rootPath);
  } catch {
    rootReal = resolve2(rootPath);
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
    candidate = resolve2(raw);
  } else {
    const baseDir = options.sessionCwd || options.appDir || options.dataDir;
    candidate = resolve2(baseDir, raw);
  }
  if (!existsSync2(candidate)) {
    throw new Error(`Visual file not found: ${raw}`);
  }
  const realTarget = realpathSync(candidate);
  const realExt = extname2(realTarget).toLowerCase();
  if (realExt !== ".html" && realExt !== ".htm") {
    throw new Error("Resolved visual file target must be .html or .htm");
  }
  const withinAllowedRoot = allowedRoots.some((root) => isContainedIn(realTarget, root));
  if (!withinAllowedRoot) {
    throw new Error("Access denied: visualPath escapes allowed session/app directories");
  }
  const st = statSync(realTarget);
  if (!st.isFile()) {
    throw new Error("visualPath must point to a regular file");
  }
  if (st.size > MAX_VISUAL_FILE_BYTES) {
    throw new Error(
      `Visual file exceeds size limit (${st.size} bytes > ${MAX_VISUAL_FILE_BYTES} bytes)`
    );
  }
  const html = readFileSync2(realTarget, "utf8");
  return {
    html,
    resolvedPath: realTarget
  };
}

// src/host/types-dsh.ts
function getHostService(ctx, serviceName) {
  if (typeof ctx.get === "function") {
    return ctx.get(serviceName);
  }
  return ctx[serviceName];
}

// src/host/bridge.ts
var WS_MAGIC_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
var MAX_HTTP_BODY_BYTES = 16 * 1024 * 1024;
var MAX_WS_FRAME_BYTES = 2 * 1024 * 1024;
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
        } else if (typeof rec.text === "string" && rec.type !== "thinking" && rec.type !== "reasoning") {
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
  const text = extractTextFromContent(content);
  const seq = typeof ev.seq === "number" ? ev.seq : void 0;
  const tsRaw = ev.timestamp ?? ev.createdAt ?? data.timestamp;
  const timestamp = typeof tsRaw === "string" ? tsRaw : typeof tsRaw === "number" ? new Date(tsRaw).toISOString() : void 0;
  return { role, text, content, seq, timestamp };
}
function extractMessagesFromRecords(records) {
  const messages = [];
  let lastAssistantText = "";
  if (!Array.isArray(records)) {
    return { messages, lastAssistantText };
  }
  for (const record of records) {
    const ev = unwrapSessionEvent(record);
    if (!ev) continue;
    const msg = extractMessageFromEvent(ev);
    if (!msg) continue;
    messages.push(msg);
    if (msg.role === "assistant" && msg.text) {
      lastAssistantText = msg.text;
    }
  }
  return { messages, lastAssistantText };
}
async function readLastAssistantText(controller, sessionId, signal) {
  const address = { kind: "session", sessionId };
  try {
    if (typeof controller.page === "function") {
      const page = await controller.page({ address, maxMessages: 30 }, signal);
      const { lastAssistantText } = extractMessagesFromRecords(page?.records);
      if (lastAssistantText) return lastAssistantText;
    }
  } catch {
  }
  try {
    if (typeof controller.events === "function") {
      const page = await controller.events({ address, maxMessages: 30 }, signal);
      const { lastAssistantText } = extractMessagesFromRecords(page?.records);
      if (lastAssistantText) return lastAssistantText;
    }
  } catch {
  }
  return "";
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
      return {
        id: String(m.id ?? ""),
        name: String(m.name ?? m.id ?? ""),
        ...typeof m.description === "string" ? { description: m.description } : {},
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
        return normalized;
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
          modelList.filter((m) => Boolean(m && typeof m.id === "string" && m.id)).map(async (model) => {
            let reasoning;
            if (typeof llm.resolveModelInfo === "function") {
              try {
                const info = await llm.resolveModelInfo(provider.id, model.id);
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
    this.host = options?.host ?? "127.0.0.1";
    this.requestedPort = options?.port ?? 0;
    this.wsPollIntervalMs = options?.wsPollIntervalMs ?? 750;
    this.runtimeFilePath = join3(registry.dataDir, "runtime.json");
    this.attachBuildPanelQuestionListener();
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
    await new Promise((resolve5, reject) => {
      server.once("error", reject);
      server.listen(this.requestedPort, this.host, () => {
        server.removeListener("error", reject);
        resolve5();
      });
    });
    if (this.stopped) {
      this.server = null;
      this.boundPort = 0;
      server.closeAllConnections?.();
      await new Promise((resolve5) => {
        server.close(() => resolve5());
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
    mkdirSync2(dirname(this.runtimeFilePath), { recursive: true });
    writeFileSync2(
      this.runtimeFilePath,
      JSON.stringify(runtimeRecord, null, 2) + "\n",
      { encoding: "utf8", mode: 384 }
    );
    try {
      chmodSync2(this.runtimeFilePath, 384);
    } catch {
    }
    this.attachBuildPanelQuestionListener();
    return this.getStatus();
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
      await new Promise((resolve5) => {
        srv.close(() => resolve5());
      });
    }
    if (existsSync3(this.runtimeFilePath)) {
      try {
        const parsed = JSON.parse(readFileSync3(this.runtimeFilePath, "utf8"));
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
  async readJsonBody(req) {
    const chunks = [];
    let total = 0;
    for await (const chunk of req) {
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      total += buf.length;
      if (total > MAX_HTTP_BODY_BYTES) {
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
    const shellBin = join3(this.registry.pluginRoot, "native", "bin", "dsh-app-shell");
    if (!existsSync3(shellBin)) return false;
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
        const bundlePath = join3(this.registry.pluginRoot, "build-panel.js");
        if (!existsSync3(bundlePath)) {
          this.sendJson(res, 404, { ok: false, error: "build-panel.js bundle not found. Run npm run build." });
          return;
        }
        const js = readFileSync3(bundlePath, "utf8");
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
          const absAppDir = resolve3(appDir);
          const candidate = resolve3(body.annotationImagePath.trim());
          if ((candidate === absAppDir || candidate.startsWith(absAppDir + "/")) && existsSync3(candidate)) {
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
            const imgData = readFileSync3(safeImagePath);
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
          lastAssistantText = await readLastAssistantText(controller, sessionId, signal);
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
        const bundleInstalled = manifest ? existsSync3(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)) : void 0;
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
        const created = await controller.create({ cwd: appDir, agentPreset: preset });
        const sessionId = created.sessionId ?? created.id;
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: "Failed to obtain sessionId from DSH" });
          return;
        }
        this.registry.tagSession(sessionId, appId, "runtime", preset);
        if (typeof body.title === "string" && body.title.trim() && controller.rename) {
          try {
            await controller.rename({ sessionId, title: body.title.trim() });
          } catch {
          }
        }
        this.sendJson(res, 200, { ok: true, sessionId, cwd: appDir, preset });
        return;
      }
      if (pathname === "/v1/agent/sessions" && method === "GET") {
        if (!await this.checkCapability(res, appId, "agent", "agent.listSessions", "List agent sessions")) {
          return;
        }
        const sessions = await this.registry.listSessionsForApp(appId, this.ctx);
        this.sendJson(res, 200, { ok: true, sessions: sessions.runtime, all: sessions });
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
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            messages,
            lastAssistantText,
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
    const accept = createHash("sha1").update(wsKey + WS_MAGIC_GUID).digest("base64");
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
      const emitSessionEvent = (ev) => {
        client.sendJson({ type: "event", sessionId, event: ev });
        const unwrapped = unwrapSessionEvent(ev);
        if (unwrapped && unwrapped.type === "assistant/message") {
          const extracted = extractMessageFromEvent(unwrapped);
          if (extracted) {
            client.sendJson({
              type: "message",
              sessionId,
              role: "assistant",
              text: extracted.text,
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
                const text = extractStreamChunkText(chunk);
                client.sendJson({
                  type: "delta",
                  sessionId,
                  frame: inner,
                  chunk,
                  text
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

// src/host/live-activity.ts
import { basename as basename2 } from "node:path";
var MAX_TRACKED_SESSIONS = 64;
var MAX_RECENT_ACTIONS = 4;
var MAX_DETAIL_LEN = 60;
function sanitizeShort(input, maxLen = MAX_DETAIL_LEN) {
  if (typeof input !== "string") return void 0;
  const collapsed = input.replace(/[\r\n\t\x00-\x1f]+/g, " ").replace(/\s+/g, " ").trim();
  if (!collapsed) return void 0;
  return collapsed.length > maxLen ? `${collapsed.slice(0, maxLen - 1)}\u2026` : collapsed;
}
function safeBaseName(pathVal) {
  if (typeof pathVal !== "string" || !pathVal.trim()) return void 0;
  const base = basename2(pathVal.trim());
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
      trackedSubagents: 0,
      recentActions: []
    };
    this.sessions.set(sessionId, created);
    return created;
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
    if (frame.type === "start" && st.activeTools === 0) {
      st.toolName = void 0;
      st.detail = void 0;
    }
  }
  handleSessionEvent(sessionId, event, now = Date.now()) {
    const evType = typeof event.type === "string" ? event.type : "";
    if (!evType) return;
    const st = this.getOrCreate(sessionId, now);
    st.lastActivityAt = now;
    const data = event.data && typeof event.data === "object" ? event.data : event;
    switch (evType) {
      case "turn/start": {
        if (st.phase === "idle") {
          st.startedAt = now;
        }
        st.phase = "thinking";
        st.activeTools = 0;
        st.toolName = void 0;
        st.detail = void 0;
        break;
      }
      case "turn/end": {
        st.phase = "idle";
        st.activeTools = 0;
        st.trackedSubagents = 0;
        st.toolName = void 0;
        st.detail = void 0;
        break;
      }
      case "step/start":
      case "assistant/attempt": {
        if (st.phase === "idle") st.startedAt = now;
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
        st.activeTools += 1;
        st.toolName = toolName;
        st.detail = detail;
        st.phase = toolName.toLowerCase().includes("subagent") ? "subagent" : "tool";
        this.pushRecentAction(st, detail ? `${toolName} \xB7 ${detail}` : toolName);
        break;
      }
      case "tool/result":
      case "tool/ptc-dispatch": {
        st.activeTools = Math.max(0, st.activeTools - 1);
        if (st.activeTools === 0 && st.phase !== "approval" && st.phase !== "question") {
          st.phase = st.trackedSubagents > 0 ? "subagent" : "thinking";
          st.toolName = void 0;
          st.detail = void 0;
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

// src/host/permissions.ts
import { randomUUID as randomUUID2 } from "node:crypto";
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
    const approvalId = randomUUID2();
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
    const decision = await new Promise((resolve5) => {
      const entry = {
        request,
        timer: setTimeout(() => {
          const cur = this.pending.get(approvalId);
          this.pending.delete(approvalId);
          try {
            cur?.cancelExternalPrompt?.();
          } catch {
          }
          resolve5("timeout");
        }, this.approvalTimeoutMs),
        resolve: resolve5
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

// src/host/registry.ts
import { randomBytes, timingSafeEqual } from "node:crypto";
import {
  chmodSync as chmodSync3,
  cpSync,
  existsSync as existsSync4,
  mkdirSync as mkdirSync3,
  readdirSync as readdirSync2,
  readFileSync as readFileSync4,
  realpathSync as realpathSync2,
  rmSync as rmSync2,
  statSync as statSync2,
  writeFileSync as writeFileSync3
} from "node:fs";
import { homedir as homedir2 } from "node:os";
import { dirname as dirname2, join as join4, resolve as resolve4, sep } from "node:path";
import { fileURLToPath } from "node:url";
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
function isMeaningfulSessionTitle(title) {
  if (typeof title !== "string") return false;
  const trimmed = title.trim();
  return trimmed.length > 0 && !GENERIC_SESSION_TITLES.has(trimmed);
}
function truncatePromptAsTitle(prompt) {
  const first = prompt?.trim().split(/\r?\n/)[0]?.trim();
  if (!first) return void 0;
  return first.length > 36 ? `${first.slice(0, 36)}\u2026` : first;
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
  let current = startDir ? resolve4(startDir) : dirname2(fileURLToPath(import.meta.url));
  for (let i = 0; i < 6; i += 1) {
    const pkgPath = join4(current, "package.json");
    if (existsSync4(pkgPath)) {
      try {
        const parsed = JSON.parse(readFileSync4(pkgPath, "utf8"));
        if (parsed?.name === "dsh-app-center") {
          return current;
        }
      } catch {
      }
    }
    const parent = dirname2(current);
    if (parent === current) break;
    current = parent;
  }
  return resolve4(dirname2(fileURLToPath(import.meta.url)));
}
function isValidAppId(appId) {
  return typeof appId === "string" && APP_ID_PATTERN.test(appId);
}
function normalizePathSafe(p) {
  const abs = resolve4(p);
  try {
    return existsSync4(abs) ? realpathSync2(abs) : abs;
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
  mkdirSync3(dirname2(filePath), { recursive: true });
  const text = JSON.stringify(data, null, 2) + "\n";
  writeFileSync3(filePath, text, { encoding: "utf8", mode });
  if (mode !== void 0) {
    try {
      chmodSync3(filePath, mode);
    } catch {
    }
  }
}
function readJsonFile(filePath, fallback) {
  if (!existsSync4(filePath)) return fallback;
  try {
    return JSON.parse(readFileSync4(filePath, "utf8"));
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
    this.dataDir = resolve4(
      options?.dataDir ?? process.env.DSH_APP_CENTER_DIR ?? join4(homedir2(), ".dsh", "app-center")
    );
    this.appsDir = join4(this.dataDir, "apps");
    this.applicationsDir = resolve4(
      options?.applicationsDir ?? process.env.DSH_APP_CENTER_APPLICATIONS_DIR ?? join4(homedir2(), "Applications")
    );
    this.pluginRoot = resolve4(options?.pluginRoot ?? resolvePluginRoot());
    this.statePath = join4(this.dataDir, "state.json");
    this.tokensPath = join4(this.dataDir, "tokens.json");
    this.sessionsPath = join4(this.dataDir, "app-sessions.json");
    this.pendingNavPath = join4(this.dataDir, "pending-nav.json");
  }
  ensureDataDirs() {
    mkdirSync3(this.dataDir, { recursive: true });
    mkdirSync3(this.appsDir, { recursive: true });
  }
  getAppDir(appId) {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`);
    }
    return join4(this.appsDir, appId);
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
    if (existsSync4(this.pendingNavPath)) {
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
    const manifestPath = join4(this.appsDir, appId, "app.json");
    if (!existsSync4(manifestPath)) return null;
    try {
      const raw = JSON.parse(readFileSync4(manifestPath, "utf8"));
      if (!raw || typeof raw !== "object") return null;
      const schemaVersion = raw.schemaVersion === 2 ? 2 : 1;
      return {
        schemaVersion,
        id: typeof raw.id === "string" && isValidAppId(raw.id) ? raw.id : appId,
        name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : appId,
        description: typeof raw.description === "string" ? raw.description : "",
        version: typeof raw.version === "string" && raw.version.trim() ? raw.version.trim() : "0.1.0",
        icon: typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "icon.svg",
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
    mkdirSync3(appDir, { recursive: true });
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
    writeJsonFile(join4(appDir, "app.json"), normalized);
    return normalized;
  }
  listAppIds() {
    if (!existsSync4(this.appsDir)) return [];
    const entries = readdirSync2(this.appsDir, { withFileTypes: true });
    const ids = [];
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (!isValidAppId(entry.name)) continue;
      if (existsSync4(join4(this.appsDir, entry.name, "app.json"))) {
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
    while (existsSync4(join4(this.appsDir, appId))) {
      appId = `${baseId.slice(0, 50)}-${attempt}`;
      attempt += 1;
    }
    const appDir = this.getAppDir(appId);
    mkdirSync3(appDir, { recursive: true });
    const templateDir = join4(this.pluginRoot, "templates", "app");
    if (existsSync4(templateDir)) {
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
      const sdkSrc = join4(this.pluginRoot, "sdk", sdkFile);
      if (existsSync4(sdkSrc)) {
        const sdkDestDir = join4(appDir, "sdk");
        mkdirSync3(sdkDestDir, { recursive: true });
        cpSync(sdkSrc, join4(sdkDestDir, sdkFile), { force: true });
      }
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const manifest = {
      schemaVersion: 2,
      id: appId,
      name: displayName,
      description: params.idea.trim().slice(0, 200),
      version: "0.1.0",
      icon: "icon.svg",
      createdAt: now,
      updatedAt: now,
      mode: params.mode ?? this.getMode() ?? "ordinary",
      runtime: {
        type: "native-shell",
        entry: "ui/index.html",
        window: {
          width: 960,
          height: 680,
          minWidth: 520,
          minHeight: 400,
          resizable: true,
          showOnLaunch: true,
          title: displayName
        },
        floating: {
          enabled: false,
          entry: "ui/floating.html",
          width: 360,
          height: 240,
          alwaysOnTop: true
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
    return { appId, appDir, manifest: saved, appToken };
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
    if (!sessionId || !isValidAppId(appId)) return;
    const tags = this.readSessionTags();
    const prev = tags[sessionId];
    tags[sessionId] = {
      appId,
      role,
      presetId: presetId ?? prev?.presetId,
      title: meta?.title?.trim() || prev?.title,
      initialPrompt: meta?.initialPrompt?.trim() || prev?.initialPrompt,
      createdAt: prev?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString()
    };
    this.writeSessionTags(tags);
  }
  getSessionTag(sessionId) {
    if (!sessionId) return null;
    const tags = this.readSessionTags();
    return tags[sessionId] ?? null;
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
      const dshTitle = (isMeaningfulSessionTitle(entry.title) ? entry.title.trim() : void 0) || (isMeaningfulSessionTitle(entry.name) ? entry.name.trim() : void 0) || (isMeaningfulSessionTitle(entry.header?.title) ? entry.header?.title.trim() : void 0);
      const resolvedTitle = dshTitle || (isMeaningfulSessionTitle(tag?.title) ? tag.title.trim() : void 0) || truncatePromptAsTitle(tag?.initialPrompt) || (role === "runtime" ? "APP \u8FD0\u884C\u4F1A\u8BDD" : "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD");
      const info = {
        id: sid,
        title: resolvedTitle,
        initialPrompt: tag?.initialPrompt,
        role,
        running: Boolean(entry.running),
        cwd,
        agentPreset,
        createdAt: entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt,
        updatedAt: entry.updatedAt ?? entry.header?.updatedAt ?? tag?.createdAt
      };
      if (role === "runtime") runtime.push(info);
      else build.push(info);
    }
    for (const [sid, tag] of Object.entries(tags)) {
      if (tag.appId !== appId || seen.has(sid)) continue;
      const info = {
        id: sid,
        title: (isMeaningfulSessionTitle(tag.title) ? tag.title.trim() : void 0) || truncatePromptAsTitle(tag.initialPrompt) || (tag.role === "runtime" ? "APP \u8FD0\u884C\u4F1A\u8BDD" : "\u6784\u5EFA\u4E0E\u8FED\u4EE3\u4F1A\u8BDD"),
        initialPrompt: tag.initialPrompt,
        role: tag.role,
        running: false,
        cwd: appDirReal,
        agentPreset: tag.presetId,
        createdAt: tag.createdAt,
        updatedAt: tag.createdAt
      };
      if (tag.role === "runtime") runtime.push(info);
      else build.push(info);
    }
    const byUpdatedDesc = (a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt);
    build.sort(byUpdatedDesc);
    runtime.sort(byUpdatedDesc);
    return { build, runtime };
  }
  readIconPreview(appDir, iconFile) {
    const appDirReal = normalizePathSafe(appDir);
    const tryReadSvg = (relPath) => {
      if (!relPath.toLowerCase().endsWith(".svg")) return void 0;
      const iconPath = resolve4(appDir, relPath);
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync4(iconPath)) return void 0;
      try {
        const st = statSync2(iconPath);
        if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES) return void 0;
        const content = readFileSync4(iconPath, "utf8");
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
      const iconPath = resolve4(appDir, relPath);
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync4(iconPath)) return void 0;
      try {
        const st = statSync2(iconPath);
        if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_ICON_BYTES) return void 0;
        const b64 = readFileSync4(iconPath).toString("base64");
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
  buildSummary(manifest, sessions) {
    const appDir = this.getAppDir(manifest.id);
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.applicationsDir);
    const bundleInstalled = existsSync4(bundlePath);
    const running = bundleInstalled ? findRunningAppPids(manifest.id, bundlePath).length > 0 : false;
    const runningSessionCount = sessions.build.filter((s) => s.running).length + sessions.runtime.filter((s) => s.running).length;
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
  async listAppSummaries(ctx) {
    const ids = this.listAppIds();
    if (ids.length === 0) return [];
    const hostSessions = await this.discoverAllHostSessions(ctx);
    const summaries = [];
    for (const id of ids) {
      const manifest = this.readManifest(id);
      if (!manifest) continue;
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions);
      summaries.push(this.buildSummary(manifest, sessions));
    }
    summaries.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt));
    return summaries;
  }
  async getAppDetail(appId, ctx) {
    const manifest = this.readManifest(appId);
    if (!manifest) return null;
    const sessions = await this.listSessionsForApp(appId, ctx);
    const app = this.buildSummary(manifest, sessions);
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
    if (options?.removeFiles) {
      const appDir = this.getAppDir(appId);
      if (existsSync4(appDir)) {
        rmSync2(appDir, { recursive: true, force: true });
      }
    }
    return { bundlePath };
  }
};

// src/host/rpc.ts
import { execFile } from "node:child_process";
import { randomUUID as randomUUID3 } from "node:crypto";
import { existsSync as existsSync6, mkdirSync as mkdirSync4 } from "node:fs";
import { promisify } from "node:util";

// src/host/diagnostics.ts
import { accessSync, constants as fsConstants, existsSync as existsSync5, readFileSync as readFileSync5 } from "node:fs";
import { join as join5 } from "node:path";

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
  const runtimeFile = join5(registry.dataDir, "runtime.json");
  let runtimeMatches = false;
  if (bridgeStatus?.running && existsSync5(runtimeFile)) {
    try {
      const parsed = JSON.parse(readFileSync5(runtimeFile, "utf8"));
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
  const shellBin = deps.shellBinaryPath ?? join5(registry.pluginRoot, "native", "bin", "dsh-app-shell");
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
    join5(registry.pluginRoot, "build-panel.js"),
    join5(registry.pluginRoot, "sdk", "dsh-quick-edit.js"),
    join5(registry.pluginRoot, "sdk", "dsh-ui.js")
  ];
  const missingQuickEdit = quickEditFiles.filter((p) => !existsSync5(p));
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
    if (!existsSync5(bundlePath)) {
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
      const runtimeFile = join5(registry.dataDir, "runtime.json");
      const needsRestart = !status?.running || !existsSync5(runtimeFile);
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
      if (!existsSync5(bundlePath)) {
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
var execFileAsync = promisify(execFile);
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
  const { ctx, registry, permissions, bridge } = deps;
  return async function handleAppCenterRpc(method, payload, signal, peer) {
    if (peer?.principal?.kind !== "owner") {
      return rpcErr("app-center/forbidden", "Forbidden: owner principal required.");
    }
    const effectiveSignal = signal ?? new AbortController().signal;
    const body = asObj(payload);
    try {
      switch (method) {
        case "getState": {
          const hostSessions = await registry.discoverAllHostSessions(ctx, effectiveSignal);
          const [apps, activeBuilds, voice] = await Promise.all([
            registry.listAppSummaries(ctx),
            registry.listActiveBuilds(ctx, hostSessions, deps.liveActivity),
            getVoiceStatus(ctx)
          ]);
          return rpcOk({
            mode: registry.getMode(),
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
        case "listApps": {
          const apps = await registry.listAppSummaries(ctx);
          return rpcOk({ apps });
        }
        case "getApp": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const detail = await registry.getAppDetail(appId, ctx);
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
                requestId: randomUUID3(),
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
                requestId: randomUUID3(),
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
            pluginRoot: registry.pluginRoot,
            shellBinaryPath: deps.shellBinaryPath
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
          if (!existsSync6(bundlePath)) {
            const appDir = registry.getAppDir(appId);
            const token = registry.getOrCreateToken(appId);
            const packed = packageApp(appDir, manifest, token, {
              applicationsDir: registry.applicationsDir,
              pluginRoot: registry.pluginRoot,
              shellBinaryPath: deps.shellBinaryPath
            });
            bundlePath = packed.bundlePath;
          }
          const result = (deps.launchBundle ?? launchBundle)(bundlePath);
          return rpcOk(result);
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
          if (existsSync6(bundlePath)) {
            uninstallBundle(bundlePath, registry.applicationsDir);
          }
          registry.deleteAppRecord(appId, { removeFiles });
          return rpcOk({ deleted: true });
        }
        case "updateCapabilities": {
          const appId = typeof body.appId === "string" ? body.appId.trim() : "";
          const capabilities = body.capabilities ?? {};
          const cuaPolicy = body.cuaPolicy === "ask" || body.cuaPolicy === "allow_always" || body.cuaPolicy === "deny" ? body.cuaPolicy : void 0;
          registry.updateCapabilities(appId, capabilities, cuaPolicy);
          const detail = await registry.getAppDetail(appId, ctx);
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
            const latestText = await readLastAssistantText(controller, sessionId, effectiveSignal);
            if (latestText) {
              lastAssistantText = latestText;
            }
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
              bundleInstalled = existsSync6(
                getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
              );
            }
          }
          return rpcOk({
            running,
            timeline,
            lastError,
            lastAssistantText,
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
            mkdirSync4(registry.applicationsDir, { recursive: true });
            resolvedPath = registry.applicationsDir;
          } else if (target === "appDir" || target === "bundle") {
            const appId = typeof body.appId === "string" ? body.appId.trim() : "";
            const manifest = registry.readManifest(appId);
            if (!manifest) {
              return rpcErr("app-center/not-found", `App not found: "${appId}"`, { appId });
            }
            if (target === "appDir") {
              resolvedPath = registry.getAppDir(appId);
              if (!existsSync6(resolvedPath)) {
                return rpcErr("app-center/not-found", `App directory not found: "${appId}"`, { appId });
              }
            } else {
              resolvedPath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
              if (!existsSync6(resolvedPath)) {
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
            await execFileAsync("/usr/bin/open", openArgs);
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
var name = "dsh-app-center";
function createNativeApprovalPrompter(pluginRoot) {
  const shellBin = join6(pluginRoot, "native", "bin", "dsh-app-shell");
  return (request, onDecision) => {
    if (process.platform !== "darwin" || process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === "1" || !existsSync7(shellBin)) {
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
    const child = spawn2(shellBin, ["--approval-dialog", "--approval-payload", encoded], {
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
  const liveActivity = new LiveActivityTracker();
  const disposeActivity = liveActivity.attach(ctx);
  const permissions = new PermissionManager(registry, {
    externalPrompter: createNativeApprovalPrompter(registry.pluginRoot)
  });
  const bridge = new CapabilityBridge(ctx, registry, permissions, { liveActivity });
  const disposeRpc = registerAppCenterRpc({
    ctx,
    registry,
    permissions,
    bridge,
    liveActivity
  });
  const visualHookDisposers = [];
  const bindVisualPresets = (targetCtx) => {
    const askSvc = getHostService(targetCtx, "betterAskUser");
    if (!askSvc?.requireVisualForPreset) return;
    const d1 = askSvc.requireVisualForPreset(PRESET_ORDINARY_ID, {
      required: true,
      descriptionHint: "App Center ordinary creation mode: save minimalist interactive HTML prototype files under prototypes/*.html and attach visualPath on questions or options."
    });
    const d2 = askSvc.requireVisualForPreset(PRESET_PROFESSIONAL_ID, {
      required: true,
      descriptionHint: "App Center professional creation mode: save minimalist HTML prototype files under prototypes/*.html and attach visualPath when confirming UI/layout options."
    });
    if (typeof d1 === "function") visualHookDisposers.push(d1);
    if (typeof d2 === "function") visualHookDisposers.push(d2);
  };
  if (typeof ctx.inject === "function") {
    ctx.inject(["betterAskUser"], (askCtx) => {
      bindVisualPresets(askCtx);
      askCtx.on?.("dispose", () => {
        for (const dispose of visualHookDisposers.splice(0)) {
          try {
            dispose();
          } catch {
          }
        }
      });
    });
  } else {
    bindVisualPresets(ctx);
  }
  bindRemoteVoiceSetup(ctx);
  void bridge.start().catch((err) => {
    console.error("[dsh-app-center] failed to start capability bridge:", err);
  });
  ctx.on?.("dispose", () => {
    disposeRpc();
    disposeActivity();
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
  const buildRes = options?.skipBuild ? { ran: false } : runAppBuildIfPresent(appDir);
  const appToken = registry.getOrCreateToken(appId);
  if (options?.relaunch) {
    const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
    quitRunningApp(manifest.id, existingBundlePath);
  }
  const packed = packageApp(appDir, manifest, appToken, {
    applicationsDir: registry.applicationsDir,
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
  const buildRes = options?.skipBuild ? { ran: false } : runAppBuildIfPresent(appDir);
  syncSdkFiles(registry.pluginRoot, [join6(appDir, "sdk")]);
  const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir);
  const res = reloadRunningAppUi(manifest.id, bundlePath);
  return { appId: manifest.id, bundlePath, ...res, built: buildRes.ran };
}
export {
  AppRegistry,
  CapabilityBridge,
  LiveActivityTracker,
  PermissionManager,
  REMOTE_STT_PROVIDER_ID,
  REMOTE_TTS_PROVIDER_ID,
  SDK_SYNC_FILES,
  apply,
  autoFixDiagnostics,
  bindRemoteVoiceSetup,
  buildInfoPlist,
  createAppCenterRpcDispatcher,
  ensureRemoteStt,
  ensureRemoteTts,
  ensureRemoteVoiceCapabilities,
  extractSanitizedToolDetail,
  findRunningAppPids,
  getBundleIdentifier,
  getBundlePath,
  getVoiceStatus,
  launchBundle,
  name,
  normalizeSvgForIcon,
  packageApp,
  packageAppById,
  quitRunningApp,
  readVisualHtmlFile,
  registerAppCenterRpc,
  reloadAppUiById,
  reloadRunningAppUi,
  runAppBuildIfPresent,
  runDiagnostics,
  syncSdkFiles,
  uninstallBundle
};
