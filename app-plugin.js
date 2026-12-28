/* Built from src/host/app-plugin.ts by scripts/build.mjs — do not edit directly. */

// src/host/app-plugin.ts
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
function resolveUpstreamDir(appDir) {
  if (appDir instanceof URL) {
    return resolve(fileURLToPath(appDir));
  }
  const str = String(appDir || "").trim();
  if (str.startsWith("file://")) {
    return resolve(fileURLToPath(new URL(str)));
  }
  return resolve(str);
}
function defineAppPluginHost(options) {
  const packageName = String(options.packageName || "").trim();
  const appId = String(options.appId || "").trim();
  const version = String(options.version || "1.0.0").trim();
  const upstreamDir = resolveUpstreamDir(options.appDir);
  const displayName = typeof options.name === "string" && options.name.trim() ? options.name.trim() : void 0;
  const triggerRegister = (targetCtx) => {
    const appCenter = typeof targetCtx.get === "function" ? targetCtx.get("appCenter") : targetCtx.appCenter;
    if (!appCenter || typeof appCenter.registerAppPlugin !== "function") return;
    void Promise.resolve(
      appCenter.registerAppPlugin({
        packageName,
        appId,
        upstreamDir,
        version,
        ...displayName ? { name: displayName } : {}
      })
    ).catch((err) => {
      console.error(`[${packageName}] failed to sync app plugin "${appId}":`, err);
    });
  };
  return {
    name: packageName || `dsh-app-${appId}`,
    inject: ["appCenter"],
    apply(ctx) {
      if (process.platform !== "darwin") return;
      const hostCtx = ctx;
      if (typeof ctx.inject === "function") {
        ctx.inject(["appCenter"], (acCtx) => {
          triggerRegister(acCtx);
        });
        return;
      }
      triggerRegister(hostCtx);
    }
  };
}
var app_plugin_default = defineAppPluginHost;
export {
  app_plugin_default as default,
  defineAppPluginHost
};
