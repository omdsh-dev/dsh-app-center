/* Built from src/client/index.ts by scripts/build.mjs — do not edit directly. */
window.__ModuleLoader__.load({
  id: "dsh-app-center",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  createAskInterceptor: () => createAskInterceptor,
  inject: () => inject,
  resolveRequestSessionId: () => resolveRequestSessionId2
});
module.exports = __toCommonJS(index_exports);
var import_react14 = __toESM(require("react"), 1);

// src/client/AppCenterPage.tsx
var import_react13 = require("react");

// src/client/AppDetail.tsx
var import_react = require("react");

// src/client/icons.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function PlusIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 3.25v9.5M3.25 8h9.5", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" }) });
}
function CloseIcon({ size = 16, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" }) });
}
function SidebarIcon({ size }) {
  const edge = size == null ? 18 : size;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: edge, height: edge, viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 3.25, y: 3.25, width: 5.5, height: 5.5, rx: 1.5, stroke: "currentColor", strokeWidth: 1.4 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 11.25, y: 3.25, width: 5.5, height: 5.5, rx: 1.5, stroke: "currentColor", strokeWidth: 1.4 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 3.25, y: 11.25, width: 5.5, height: 5.5, rx: 1.5, stroke: "currentColor", strokeWidth: 1.4 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 11.5v5M11.5 14h5", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" })
  ] });
}
function AppFallbackIcon({ size = 22, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 3.5, y: 3.5, width: 7.5, height: 7.5, rx: 2, fill: "currentColor", fillOpacity: 0.18, stroke: "currentColor", strokeWidth: 1.5 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 13, y: 3.5, width: 7.5, height: 7.5, rx: 2, stroke: "currentColor", strokeWidth: 1.5 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 3.5, y: 13, width: 7.5, height: 7.5, rx: 2, stroke: "currentColor", strokeWidth: 1.5 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 13, y: 13, width: 7.5, height: 7.5, rx: 2, stroke: "currentColor", strokeWidth: 1.5 })
  ] });
}
function PlayIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 3.6v8.8L12.4 8 5 3.6z", fill: "currentColor" }) });
}
function StopIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 4, y: 4, width: 8, height: 8, rx: 1.5, fill: "currentColor" }) });
}
function MicIcon({ size = 15, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 5.75, y: 2.25, width: 4.5, height: 7.5, rx: 2.25, stroke: "currentColor", strokeWidth: 1.4 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2M5.75 14h4.5", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" })
  ] });
}
function ArrowLeftIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.75 3.5L5.25 8l4.5 4.5", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function ExternalLinkIcon({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V9.5M9.5 2.5h4v4M13.25 2.75L7.5 8.5", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function RefreshIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 8a5 5 0 1 1-1.35-3.42M13 2.75v2.75h-2.75", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function SparklesIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2l1.35 3.65L13 7l-3.65 1.35L8 12l-1.35-3.65L3 7l3.65-1.35L8 2z", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }) });
}
function TrashIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.25 4.5h9.5M6 4.5V3.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function CheckIcon({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 8.5l3 3 6-6.5", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function ChevronRightIcon({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 3.75L10.25 8 6 12.25", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function BranchIcon({ size = 11, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 4.5, cy: 4, r: 1.5, stroke: "currentColor", strokeWidth: 1.3 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 4.5, cy: 12, r: 1.5, stroke: "currentColor", strokeWidth: 1.3 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 11.5, cy: 8, r: 1.5, stroke: "currentColor", strokeWidth: 1.3 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 5.5v5M4.5 8h5.5", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" })
  ] });
}
function ExpandIcon({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.5 2.75h3.75V6.5M13 3L9 7M6.5 13.25H2.75V9.5M3 13l4-4", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function ShieldAlertIcon({ size = 15, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2l5 2v3.75c0 3.1-2.1 5.3-5 6.25-2.9-.95-5-3.15-5-6.25V4l5-2z", stroke: "currentColor", strokeWidth: 1.4, strokeLinejoin: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 5.75v2.75M8 10.75h.01", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" })
  ] });
}
function QuietSpinner({ size = 14, className }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      className: className ? `dsh-app-center-spinner ${className}` : "dsh-app-center-spinner",
      "aria-hidden": "true",
      focusable: "false",
      children: rays.map((deg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "line",
        {
          x1: 8,
          y1: 2.2,
          x2: 8,
          y2: 4.4,
          stroke: "currentColor",
          strokeWidth: 1.35,
          strokeLinecap: "round",
          opacity: Number((0.18 + idx / 11 * 0.82).toFixed(2)),
          transform: `rotate(${deg} 8 8)`
        },
        deg
      ))
    }
  );
}
function GearIcon({ size = 15, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 12, cy: 12, r: 3, stroke: "currentColor", strokeWidth: 1.7 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "path",
      {
        d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }
    )
  ] });
}
function SearchIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 11, cy: 11, r: 7, stroke: "currentColor", strokeWidth: 1.8 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 20l-3.5-3.5", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" })
  ] });
}
function MoreHorizontalIcon({ size = 15, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 3.5, cy: 8, r: 1.2, fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 8, cy: 8, r: 1.2, fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 12.5, cy: 8, r: 1.2, fill: "currentColor" })
  ] });
}
function FolderIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.25 4.25A1.25 1.25 0 0 1 3.5 3h2.6l1.25 1.5h5.15a1.25 1.25 0 0 1 1.25 1.25v5.75a1.25 1.25 0 0 1-1.25 1.25H3.5a1.25 1.25 0 0 1-1.25-1.25V4.25z", stroke: "currentColor", strokeWidth: 1.35, strokeLinejoin: "round" }) });
}
function ArrowUpIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 12.75V3.5M4 7.25L8 3.25l4 4", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round", strokeLinejoin: "round" }) });
}

// src/client/locale.ts
var NS = "appCenter";
var zh = {
  // Core & Header
  panel: "APP \u4E2D\u5FC3",
  title: "APP \u4E2D\u5FC3",
  modeLabel: "\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",
  modeOrdinary: "\u666E\u901A\u7528\u6237",
  modeProfessional: "\u4E13\u4E1A\u7528\u6237",
  modeOrdinaryHint: "\u4E0D\u60F3\u5173\u5FC3\u6280\u672F\u7EC6\u8282",
  modeProfessionalHint: "\u6211\u9700\u8981\u5173\u5FC3\u6280\u672F\u7EC6\u8282",
  modeSwitchedOrdinary: "\u5DF2\u5207\u6362\u4E3A\u666E\u901A\u7528\u6237\u6A21\u5F0F\u3002",
  modeSwitchedProfessional: "\u5DF2\u5207\u6362\u4E3A\u4E13\u4E1A\u7528\u6237\u6A21\u5F0F\u3002",
  modeSaveError: "\u65E0\u6CD5\u4FDD\u5B58\u6A21\u5F0F\u3002\u672C\u6B21\u9009\u62E9\u53EA\u5728\u5F53\u524D\u7A97\u53E3\u6709\u6548\u3002",
  // Onboarding (streamlined)
  onboardingTitle: "\u9009\u62E9\u534F\u4F5C\u65B9\u5F0F",
  onboardingSubtitle: "\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u5207\u6362\u3002",
  onboardingOrdinaryDescription: "\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",
  onboardingProfessionalDescription: "\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",
  continue: "\u7EE7\u7EED",
  // Top bar & Search
  searchPlaceholder: "\u641C\u7D22\u5E94\u7528\u2026",
  searchEmptyTitle: "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",
  searchEmptyClear: "\u6E05\u7A7A\u641C\u7D22",
  newAppShort: "\u65B0\u5EFA",
  newApp: "\u65B0\u5EFA\u5E94\u7528",
  settingsTitle: "\u8BBE\u7F6E\u4E2D\u5FC3",
  back: "\u8FD4\u56DE",
  backToList: "APP \u4E2D\u5FC3",
  refresh: "\u5237\u65B0",
  loadingApps: "\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",
  // Empty Home = Instant Studio
  emptyStudioHeading: "\u60F3\u7ED9\u4F60\u7684 Mac \u505A\u4E2A\u4EC0\u4E48\u5C0F\u5E94\u7528\uFF1F",
  emptyStudioSubtitle: "\u8BF4\u51FA\u4F60\u7684\u60F3\u6CD5\uFF0C\u5148\u770B\u754C\u9762\u8349\u56FE\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",
  emptyStudioPlaceholder: "\u4F8B\u5982\uFF1A\u6309 \u2325 Space \u5524\u51FA\u4E00\u4E2A\u684C\u9762\u5C0F\u6D6E\u7A97\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5E2E\u6211\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\u5E76\u8BFB\u51FA\u6765\u2026",
  emptyStudioSubmit: "\u5F00\u59CB\u8BBE\u8BA1",
  emptyStudioStarting: "\u6B63\u5728\u542F\u52A8\u2026",
  starterSectionHeading: "\u6216\u8005\u76F4\u63A5\u4ECE\u4E00\u4E2A\u5E38\u89C1\u5F62\u6001\u5F00\u59CB",
  starterUseAction: "\u7528\u6B64\u7075\u611F \u2192",
  // 4 Miniature Desktop Preview Starters (Version B)
  starterVoiceName: "\u968F\u8EAB\u542C\u8BB0",
  starterVoiceForm: "\u60AC\u6D6E\u7A97 \xB7 \u2325Space",
  starterVoiceDesc: "\u6309\u4F4F\u5FEB\u6377\u952E\u968F\u65F6\u53E3\u8FF0\u63D0\u95EE\uFF0C\u81EA\u52A8\u8BFB\u51FA\u56DE\u7B54\u5E76\u6574\u7406\u8981\u70B9",
  starterVoicePrompt: "\u505A\u4E00\u4E2A\u6309 \u2325 Space \u5524\u51FA\u7684\u684C\u9762\u60AC\u6D6E\u7A97\u5E94\u7528\u300C\u968F\u8EAB\u542C\u8BB0\u300D\uFF0C\u6309\u4F4F\u8BF4\u8BDD\u5C31\u80FD\u5411 DSH \u63D0\u95EE\u6216\u603B\u7ED3\u526A\u8D34\u677F\u5185\u5BB9\uFF0C\u5E76\u81EA\u52A8\u7528\u8BED\u97F3\u8BFB\u51FA\u56DE\u7B54\u4E0E\u6574\u7406\u8981\u70B9",
  starterVoicePreviewHint: "\u5E2E\u6211\u603B\u7ED3\u521A\u624D\u526A\u8D34\u677F\u2026",
  starterMorningName: "\u6668\u95F4\u64AD\u62A5",
  starterMorningForm: "\u83DC\u5355\u680F \xB7 \u6BCF\u65E5 09:00",
  starterMorningDesc: "\u6BCF\u5929 09:00 \u81EA\u52A8\u6C47\u603B\u65E5\u5386\u4E0E\u5F85\u529E\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5373\u53EF\u8FFD\u95EE",
  starterMorningPrompt: "\u505A\u4E00\u4E2A\u5E38\u9A7B\u83DC\u5355\u680F\u7684\u5E94\u7528\u300C\u6668\u95F4\u64AD\u62A5\u300D\uFF0C\u6BCF\u5929 09:00 \u5B9A\u65F6\u6C47\u603B\u4ECA\u65E5\u91CD\u70B9\u4E0E\u5F85\u529E\uFF0C\u652F\u6301\u4E00\u952E\u8BED\u97F3\u64AD\u62A5\uFF0C\u70B9\u51FB\u83DC\u5355\u680F\u5F39\u7A97\u53EF\u76F4\u63A5\u7EE7\u7EED\u8FFD\u95EE",
  starterMorningPreviewTitle: "\u4ECA\u65E5 3 \u9879\u91CD\u70B9",
  starterMorningPreviewPlay: "\u25B6 \u64AD\u62A5",
  starterTidyName: "\u684C\u9762\u7406\u8D27\u5458",
  starterTidyForm: "\u72EC\u7ACB\u7A97\u53E3",
  starterTidyDesc: "\u4E00\u952E\u8BC6\u522B\u4E0B\u8F7D\u4E0E\u622A\u56FE\u76EE\u5F55\uFF0C\u81EA\u52A8\u91CD\u547D\u540D\u5F52\u6863\u5E76\u53D1\u7CFB\u7EDF\u901A\u77E5",
  starterTidyPrompt: "\u505A\u4E00\u4E2A\u72EC\u7ACB\u7A97\u53E3\u5E94\u7528\u300C\u684C\u9762\u7406\u8D27\u5458\u300D\uFF0C\u4E00\u952E\u626B\u63CF\u4E0B\u8F7D\u548C\u622A\u56FE\u6587\u4EF6\u5939\uFF0C\u81EA\u52A8\u5206\u7C7B\u91CD\u547D\u540D\u5E76\u5F52\u6863\u6574\u7406\uFF0C\u5B8C\u6210\u540E\u53D1\u9001 macOS \u7CFB\u7EDF\u901A\u77E5",
  starterTidyPreviewStatus: "\u5DF2\u5F52\u6863 14 \u9879",
  starterPomoName: "\u9759\u9ED8\u756A\u8304",
  starterPomoForm: "\u83DC\u5355\u680F\u8BA1\u65F6\u5668",
  starterPomoDesc: "\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u8BA1\u65F6\u5668\uFF0C\u652F\u6301\u5FEB\u6377\u952E\u5F00\u5173\u4E0E\u4E13\u6CE8\u7EDF\u8BA1",
  starterPomoPrompt: "\u505A\u4E00\u4E2A\u4E0D\u9700\u8981\u8054\u7F51\u6216 AI \u7684\u7EAF\u672C\u5730\u6781\u7B80\u83DC\u5355\u680F\u756A\u8304\u949F\u300C\u9759\u9ED8\u756A\u8304\u300D\uFF0C\u652F\u6301\u5168\u5C40\u5FEB\u6377\u952E\u5F00\u59CB/\u6682\u505C\u300125 \u5206\u949F\u4E13\u6CE8\u5012\u8BA1\u65F6\u4E0E\u6BCF\u65E5\u4E13\u6CE8\u7EDF\u8BA1",
  starterPomoPreviewCaption: "\u4E13\u6CE8\u4E2D \xB7 \u65E0\u9700 AI",
  // Active Build Banner (Studio Re-entry)
  activeBuildRunning: "\u6B63\u5728\u6784\u5EFA\u4E2D",
  activeBuildPhaseThinking: "\u6B63\u5728\u6784\u601D\u65B9\u6848",
  activeBuildPhaseTool: "\u6B63\u5728\u7F16\u5199\u4E0E\u9A8C\u8BC1",
  activeBuildPhaseSubagent: "\u540E\u53F0\u5E76\u884C\u6784\u5EFA\u4E2D",
  activeBuildPhaseQuestion: "\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",
  activeBuildPhaseApproval: "\u7B49\u5F85\u4F60\u7684\u5BA1\u6279",
  activeBuildReturn: "\u8FD4\u56DE\u6784\u5EFA\u89C6\u56FE \u2192",
  // App Form Factors
  formFactor_window: "\u72EC\u7ACB\u7A97\u53E3",
  formFactor_floating: "\u60AC\u6D6E\u7A97",
  formFactor_tray: "\u83DC\u5355\u680F",
  // App Cards & Actions
  openApp: "\u6253\u5F00",
  focusApp: "\u5207\u5230\u524D\u53F0",
  openingApp: "\u6B63\u5728\u6253\u5F00\u2026",
  quitApp: "\u9000\u51FA",
  quittingApp: "\u6B63\u5728\u9000\u51FA\u2026",
  quitSuccess: "\u5DF2\u9000\u51FA\u300C{name}\u300D\u3002",
  quitError: "\u9000\u51FA\u5E94\u7528\u5931\u8D25\uFF1A{error}",
  runningBadge: "\u8FD0\u884C\u4E2D",
  chatModify: "\u5BF9\u8BDD\u4FEE\u6539",
  continueChatModify: "\u7EE7\u7EED\u5BF9\u8BDD\u4FEE\u6539",
  packagedBadge: "\u5DF2\u5B89\u88C5",
  draftBadge: "\u8349\u7A3F",
  noDescription: "\u6682\u65E0\u5E94\u7528\u8BF4\u660E",
  launchSuccess: "\u5DF2\u6253\u5F00\u300C{name}\u300D\u3002",
  launchError: "\u6253\u5F00\u5E94\u7528\u5931\u8D25\uFF1A{error}",
  repackSuccess: "\u5DF2\u91CD\u65B0\u6253\u5305\u5230 {path}\u3002",
  repackError: "\u91CD\u65B0\u6253\u5305\u5931\u8D25\uFF1A{error}",
  deleteSuccess: "\u5DF2\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\u3002",
  deleteError: "\u5378\u8F7D\u5220\u9664\u5931\u8D25\uFF1A{error}",
  // Quiet Read-Only Capability Tags (only shown when enabled in app.json)
  cap_agent: "\u667A\u80FD\u5BF9\u8BDD",
  cap_stt: "\u8BED\u97F3\u8F93\u5165",
  cap_tts: "\u8BED\u97F3\u6717\u8BFB",
  cap_cua: "\u684C\u9762\u64CD\u63A7",
  cap_schedule: "\u5B9A\u65F6\u8FD0\u884C",
  cap_mcp: "MCP",
  cap_skills: "Skills",
  cap_workspace: "\u5DE5\u4F5C\u533A",
  // HITL Permission Banner
  approvalBannerTitle: "\u684C\u9762\u64CD\u63A7\u786E\u8BA4",
  approvalPendingCount: "{count} \u9879\u5F85\u786E\u8BA4",
  approvalHighRisk: "\u9AD8\u98CE\u9669",
  approvalFromApp: "\u6765\u81EA {name}",
  approvalAllowOnce: "\u5141\u8BB8\u672C\u6B21",
  approvalAllowAlways: "\u59CB\u7EC8\u5141\u8BB8",
  approvalDeny: "\u62D2\u7EDD",
  approvalResolved: "\u5DF2\u63D0\u4EA4\u5BA1\u6279\u7ED3\u679C\u3002",
  approvalError: "\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",
  // Settings Center
  settingsSectionMode: "\u521B\u5EFA\u534F\u4F5C\u6A21\u5F0F",
  settingsSectionVoice: "\u8BED\u97F3\u4E0E\u6717\u8BFB",
  settingsSectionStorage: "\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",
  settingsSttTitle: "\u8BED\u97F3\u8F93\u5165\uFF08\u6309\u4F4F\u8BF4\u8BDD\uFF09",
  settingsTtsTitle: "\u8BED\u97F3\u6717\u8BFB\uFF08TTS\uFF09",
  settingsVoiceRemote: "\u5F53\u524D\u4F7F\u7528\u8FDC\u7AEF API \xB7 {provider}",
  settingsVoiceLocal: "\u5F53\u524D\u4F7F\u7528\u672C\u5730\u63D0\u4F9B\u5546 \xB7 {provider}",
  settingsVoiceUnavailable: "\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u670D\u52A1",
  settingsVoiceReady: "\u5DF2\u5C31\u7EEA",
  settingsVoiceNotReady: "\u672A\u5C31\u7EEA",
  settingsSyncVoice: "\u68C0\u6D4B\u5E76\u5207\u6362\u8FDC\u7AEF API",
  settingsSyncingVoice: "\u68C0\u6D4B\u4E2D\u2026",
  settingsSyncVoiceDone: "\u5DF2\u5237\u65B0\u8BED\u97F3\u4E0E\u6717\u8BFB\u670D\u52A1\u914D\u7F6E\u3002",
  settingsSyncVoiceError: "\u5237\u65B0\u8BED\u97F3\u914D\u7F6E\u5931\u8D25\uFF1A{error}",
  settingsCuaPolicyTitle: "\u684C\u9762\u64CD\u63A7 (CUA) \u9ED8\u8BA4\u7B56\u7565",
  settingsCuaPolicyDesc: "\u5F53\u72EC\u7ACB\u5E94\u7528\u8BF7\u6C42\u63A7\u5236\u5C4F\u5E55\u6216\u952E\u9F20\u65F6\u7684\u9ED8\u8BA4\u5904\u7406\u65B9\u5F0F",
  settingsCuaAsk: "\u6BCF\u6B21\u8BE2\u95EE",
  settingsCuaDeny: "\u59CB\u7EC8\u62D2\u7EDD",
  settingsCuaSaved: "\u5DF2\u66F4\u65B0\u684C\u9762\u64CD\u63A7\u9ED8\u8BA4\u7B56\u7565\u3002",
  settingsBridgeTitle: "\u7CFB\u7EDF\u5065\u5EB7\u4E0E\u81EA\u52A8\u6392\u969C",
  settingsBridgeReady: "\u8FD0\u884C\u6B63\u5E38",
  settingsBridgeOffline: "\u9700\u8981\u6392\u969C",
  settingsOpenTroubleshoot: "\u81EA\u52A8\u6392\u969C \u2192",
  settingsAppsDirTitle: "\u5E94\u7528\u6E90\u7801\u76EE\u5F55",
  settingsApplicationsDirTitle: "\u5E94\u7528\u5B89\u88C5\u76EE\u5F55",
  settingsOpenInFinder: "\u5728 Finder \u6253\u5F00",
  settingsOpenFinderError: "\u65E0\u6CD5\u5728 Finder \u6253\u5F00\uFF1A{error}",
  // Auto-Troubleshoot View
  troubleshootTitle: "\u81EA\u52A8\u6392\u969C",
  troubleshootChecking: "\u6B63\u5728\u68C0\u6D4B\u7CFB\u7EDF\u4E0E\u5E95\u5EA7\u72B6\u6001\u2026",
  troubleshootRecheck: "\u91CD\u65B0\u68C0\u6D4B",
  troubleshootAutoFixAll: "\u4E00\u952E\u81EA\u52A8\u4FEE\u590D",
  troubleshootFixing: "\u6B63\u5728\u4FEE\u590D\u2026",
  troubleshootFixOne: "\u4FEE\u590D",
  troubleshootFixDone: "\u5DF2\u5B8C\u6210\u81EA\u52A8\u4FEE\u590D\u5E76\u91CD\u65B0\u68C0\u6D4B\u3002",
  troubleshootNothingToFix: "\u6240\u6709\u53EF\u81EA\u52A8\u4FEE\u590D\u9879\u5747\u5DF2\u6B63\u5E38\u3002",
  troubleshootError: "\u6392\u969C\u6267\u884C\u5931\u8D25\uFF1A{error}",
  troubleshootIncomingTitle: "\u6765\u81EA\u72EC\u7ACB\u5E94\u7528\u7684\u6392\u969C\u8BF7\u6C42",
  troubleshootOverallOk: "\u5E95\u5EA7\u4E0E\u5168\u90E8\u670D\u52A1\u8FD0\u884C\u6B63\u5E38",
  troubleshootOverallAttention: "\u68C0\u6D4B\u5230\u4EE5\u4E0B\u9879\u76EE\u9700\u8981\u5904\u7406",
  troubleshootShowDetails: "\u67E5\u770B\u6280\u672F\u8BE6\u60C5",
  troubleshootHideDetails: "\u6536\u8D77\u6280\u672F\u8BE6\u60C5",
  troubleshootStatusOk: "\u6B63\u5E38",
  troubleshootStatusWarn: "\u5F85\u4F18\u5316",
  troubleshootStatusError: "\u5F02\u5E38",
  troubleshootAllGoodHint: "\u73B0\u5728\u53EF\u4EE5\u76F4\u63A5\u56DE\u5230\u72EC\u7ACB\u5E94\u7528\u7EE7\u7EED\u4F7F\u7528\uFF0C\u5E95\u5EA7\u4F1A\u81EA\u52A8\u4FDD\u6301\u9759\u9ED8\u8FDE\u63A5\u3002",
  // App Detail
  moreActions: "\u66F4\u591A",
  repackApp: "\u4EC5\u91CD\u65B0\u6253\u5305",
  repackingApp: "\u6253\u5305\u4E2D\u2026",
  repackAndRelaunch: "\u91CD\u88C5\u5E76\u91CD\u542F",
  repackingAndRelaunching: "\u6B63\u5728\u91CD\u88C5\u2026",
  repackRelaunchSuccess: "\u5DF2\u91CD\u65B0\u6253\u5305\u5E76\u91CD\u542F\u300C{name}\u300D\u3002",
  revealSourceInFinder: "\u5728 Finder \u663E\u793A\u6E90\u7801",
  revealBundleInFinder: "\u5728 Finder \u663E\u793A\u5E94\u7528",
  uninstallApp: "\u5378\u8F7D\u5220\u9664",
  uninstallConfirmTitle: "\u5378\u8F7D\u5E76\u5220\u9664\u300C{name}\u300D\uFF1F",
  uninstallConfirmBody: "\u5C06\u4ECE ~/Applications \u79FB\u9664\u5E94\u7528\u5305\uFF0C\u5E76\u53EF\u540C\u65F6\u5220\u9664\u672C\u5730\u6E90\u7801\u76EE\u5F55\u3002\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\u3002",
  uninstallRemoveFiles: "\u540C\u65F6\u5220\u9664\u672C\u5730\u9879\u76EE\u76EE\u5F55\uFF08\u4E0D\u53EF\u6062\u590D\uFF09",
  cancel: "\u53D6\u6D88",
  confirmDelete: "\u5378\u8F7D\u5E76\u5220\u9664",
  deleting: "\u6B63\u5728\u79FB\u9664\u2026",
  dialogClose: "\u5173\u95ED",
  // Unified Sessions
  sessionsTitle: "\u5BF9\u8BDD\u8BB0\u5F55",
  sessionsTabBuild: "\u6784\u5EFA\u4E0E\u8FED\u4EE3",
  sessionsTabRuntime: "\u8FD0\u884C\u8BB0\u5F55",
  sessionsEmptyBuild: "\u6682\u65E0\u6784\u5EFA\u6216\u8FED\u4EE3\u8BB0\u5F55\u3002",
  sessionsEmptyRuntime: "\u8BE5\u5E94\u7528\u5C1A\u672A\u4EA7\u751F\u8FD0\u884C\u8BB0\u5F55\u3002",
  sessionUntitled: "\u672A\u547D\u540D\u4F1A\u8BDD",
  sessionRunning: "\u8FDB\u884C\u4E2D",
  returnToBuildView: "\u56DE\u5230\u6784\u5EFA\u89C6\u56FE",
  openRawSession: "\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD",
  // Create Studio
  studioTitle: "\u65B0\u5EFA\u5E94\u7528",
  studioHeaderSubtitle: "\u5148\u7528\u8349\u56FE\u786E\u8BA4\uFF0C\u518D\u4E00\u952E\u88C5\u8FDB\u5E94\u7528\u7A0B\u5E8F",
  iterateTitle: "\u5BF9\u8BDD\u4FEE\u6539",
  iterateHeaderSubtitle: "\u5148\u8BF4\u660E\u4FEE\u6539\u76EE\u6807\uFF0C\u6D89\u53CA\u754C\u9762\u6539\u52A8\u65F6\u518D\u51FA\u8349\u56FE\u786E\u8BA4",
  iterateStudioHeading: "\u60F3\u5BF9\u300C{name}\u300D\u505A\u4EC0\u4E48\u4FEE\u6539\uFF1F",
  iterateStudioSubtitle: "\u5148\u544A\u8BC9\u6211\u4F60\u60F3\u6539\u4EC0\u4E48\uFF0C\u9700\u8981\u8C03\u6574\u754C\u9762\u65F6\u4F1A\u5148\u51FA\u8349\u56FE\u786E\u8BA4",
  iterateStudioPlaceholder: "\u4F8B\u5982\uFF1A\u8C03\u6574\u6D6E\u7A97\u5E03\u5C40\u3001\u65B0\u589E\u4E00\u4E2A\u5FEB\u6377\u952E\u3001\u4FEE\u590D\u67D0\u4E2A\u6309\u94AE\u4EA4\u4E92\u6216\u8865\u5145\u65B0\u529F\u80FD\u2026",
  iterateStudioSubmit: "\u5F00\u59CB\u4FEE\u6539",
  iterateStudioStarting: "\u6B63\u5728\u542F\u52A8\u2026",
  iterateStartError: "\u542F\u52A8\u4FEE\u6539\u5931\u8D25\uFF1A{error}",
  studioStartError: "\u542F\u52A8\u521B\u5EFA\u5931\u8D25\uFF1A{error}",
  studioDraftFallback: "\u65B0\u5EFA\u5E94\u7528",
  studioStatusWorking: "\u6784\u5EFA\u4E2D",
  studioStatusWaitingAsk: "\u5F85\u786E\u8BA4",
  studioStatusWaitingApproval: "\u7B49\u5F85\u5BA1\u6279",
  studioStatusCompleted: "\u5DF2\u5B8C\u6210",
  studioStatusIdle: "\u5DF2\u6682\u505C",
  studioStatusError: "\u9700\u5904\u7406",
  studioAppDetail: "\u5E94\u7528\u8BE6\u60C5",
  studioViewFullSession: "\u5B8C\u6574\u4F1A\u8BDD",
  studioAiName: "APP \u4E2D\u5FC3",
  studioNarrativeWorking: "\u6B63\u5728\u4E3A\u4F60\u89C4\u5212\u5E76\u6784\u5EFA\u8FD9\u4E2A macOS \u5E94\u7528\uFF0C\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u7B7E\u540D\u5E76\u88C5\u8FDB\u300C\u5E94\u7528\u7A0B\u5E8F\u300D\u3002",
  studioNarrativeAsk: "\u8BF7\u5148\u786E\u8BA4\u4E0B\u9762\u7684\u754C\u9762\u4E0E\u4EA4\u4E92\u65B9\u6848\uFF0C\u9009\u597D\u540E\u6211\u5C06\u7EE7\u7EED\u5B9E\u73B0\u5E76\u6253\u5305\u3002",
  studioNarrativeApproval: "\u6784\u5EFA\u8FC7\u7A0B\u89E6\u53D1\u4E86\u4E00\u9879\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\uFF0C\u8BF7\u5BA1\u6279\u540E\u7EE7\u7EED\u3002",
  studioNarrativeDone: "\u5DF2\u6784\u5EFA\u5E76\u7B7E\u540D\u5B8C\u6210\uFF0C\u968F\u65F6\u53EF\u4EE5\u6253\u5F00\u4F53\u9A8C\u6216\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u8C03\u6574\u3002",
  studioNarrativeIdle: "\u5F53\u524D\u6784\u5EFA\u5DF2\u6682\u505C\uFF0C\u4F60\u53EF\u4EE5\u5728\u4E0B\u65B9\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\u6216\u5FAE\u8C03\u8981\u6C42\u3002",
  studioWorkingInline: "\u6B63\u5728\u8BBE\u8BA1\u4E0E\u6784\u5EFA\u2026",
  // Inline DSH Tool/Permission Approval Card (CreateStudio)
  sessionApprovalBadge: "\u9700\u8981\u4F60\u7684\u5BA1\u6279",
  sessionApprovalFallbackReason: "\u6784\u5EFA\u52A9\u624B\u8BF7\u6C42\u6267\u884C\u8BE5\u64CD\u4F5C\uFF0C\u786E\u8BA4\u540E\u5C06\u7EE7\u7EED\u63A8\u8FDB\u3002",
  sessionApprovalAllowOnce: "\u5141\u8BB8\u672C\u6B21",
  sessionApprovalReject: "\u62D2\u7EDD",
  sessionApprovalResolving: "\u63D0\u4EA4\u4E2D\u2026",
  sessionApprovalError: "\u63D0\u4EA4\u5BA1\u6279\u5931\u8D25\uFF1A{error}",
  sessionApprovalRemoteNotice: "\u5F53\u524D\u64CD\u4F5C\u6B63\u5728\u7B49\u5F85\u5BA1\u6279\uFF0C\u8BF7\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u786E\u8BA4",
  sessionApprovalGoApprove: "\u524D\u5F80\u5BA1\u6279 \u2192",
  // Live Working Activity Pulse
  activityThinking: "\u6B63\u5728\u601D\u8003\u5E76\u89C4\u5212\u4E0B\u4E00\u6B65\u2026",
  activityWriteFile: "\u6B63\u5728\u7F16\u5199 {detail}",
  activityWriteFallback: "\u6B63\u5728\u7F16\u5199\u5E94\u7528\u4EE3\u7801\u2026",
  activityReadFile: "\u6B63\u5728\u67E5\u9605 {detail}",
  activityReadFallback: "\u6B63\u5728\u67E5\u9605\u9879\u76EE\u6587\u4EF6\u2026",
  activityRunBash: "\u6B63\u5728\u6267\u884C\u547D\u4EE4 {detail}",
  activityRunBashFallback: "\u6B63\u5728\u6267\u884C\u7EC8\u7AEF\u547D\u4EE4\u2026",
  activityWebSearch: "\u6B63\u5728\u68C0\u7D22\u8D44\u6599\u2026",
  activityWebSearchDetail: "\u6B63\u5728\u68C0\u7D22 {detail}",
  activityRunCode: "\u6B63\u5728\u6267\u884C\u6784\u5EFA\u811A\u672C\u2026",
  activityRunCodeDetail: "\u6B63\u5728\u6267\u884C {detail}",
  activitySubagent: "\u6B63\u5728\u534F\u8C03\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",
  activitySubagentsRunning: "\u6B63\u5728\u5E76\u884C\u8FD0\u884C {count} \u4E2A\u540E\u53F0\u5B50\u4EFB\u52A1\u2026",
  activitySubagentsPill: "{count} \u4E2A\u5B50\u4EFB\u52A1\u5E76\u884C",
  activityToolGeneric: "\u6B63\u5728\u4F7F\u7528 {tool}\u2026",
  activityToolGenericDetail: "\u6B63\u5728\u4F7F\u7528 {tool} \xB7 {detail}",
  activityRecentLabel: "\u6700\u8FD1\uFF1A{action}",
  studioSteerPlaceholder: "\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\uFF0CEnter \u53D1\u9001\u2026",
  studioSteerSend: "\u53D1\u9001",
  studioSteerSending: "\u53D1\u9001\u4E2D\u2026",
  studioSteerSent: "\u5DF2\u53D1\u9001\u7ED9\u6784\u5EFA\u52A9\u624B\u3002",
  studioSteerError: "\u53D1\u9001\u5931\u8D25\uFF1A{error}",
  studioStopRun: "\u505C\u6B62",
  studioStopping: "\u505C\u6B62\u4E2D\u2026",
  studioCompletionTitle: "\u5E94\u7528\u5DF2\u5C31\u7EEA",
  studioCompletionDesc: "\u5DF2\u5B89\u88C5\u5230\u300C\u5E94\u7528\u7A0B\u5E8F\u300D \xB7 \u5DF2\u7B7E\u540D",
  studioLaunchNow: "\u7ACB\u5373\u6253\u5F00",
  studioViewDetail: "\u5E94\u7528\u8BE6\u60C5",
  studioOpenFullChat: "\u5B8C\u6574\u4F1A\u8BDD",
  // Voice Hold Button
  voiceHoldLabel: "\u6309\u4F4F\u8BF4\u8BDD",
  voiceReleaseLabel: "\u677E\u5F00\u8BC6\u522B",
  voiceTranscribing: "\u8BC6\u522B\u4E2D\u2026",
  voiceUnavailable: "\u8BED\u97F3\u4E0D\u53EF\u7528",
  voicePermissionDenied: "\u65E0\u6CD5\u8BBF\u95EE\u9EA6\u514B\u98CE\uFF0C\u8BF7\u68C0\u67E5 macOS \u9EA6\u514B\u98CE\u6743\u9650\u3002",
  voiceTooShort: "\u6309\u4F4F\u65F6\u95F4\u8FC7\u77ED\uFF0C\u8BF7\u6309\u4F4F\u540E\u518D\u8BF4\u8BDD\u3002",
  voiceEmptyResult: "\u672A\u8BC6\u522B\u5230\u6709\u6548\u8BED\u97F3\u5185\u5BB9\u3002",
  voiceError: "\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF1A{error}",
  // Timeline View
  timelineTitle: "\u6784\u5EFA\u8FDB\u5EA6",
  timelinePreparingTitle: "\u6B63\u5728\u6784\u601D\u65B9\u6848\u5E76\u7ED8\u5236\u754C\u9762\u8349\u56FE\u2026",
  timelinePreparingDesc: "\u7A0D\u540E\u5C06\u5C55\u793A\u53EF\u4EA4\u4E92\u8349\u56FE\u4F9B\u4F60\u786E\u8BA4\u3002\u968F\u65F6\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u67E5\u770B\u5B8C\u6574\u4F1A\u8BDD\u300D\u67E5\u770B\u8BE6\u7EC6\u8FC7\u7A0B\u3002",
  timelineIdleEmptyTitle: "\u7B49\u5F85\u4E0B\u4E00\u6B65\u6307\u793A",
  timelineIdleEmptyDesc: "\u53EF\u5728\u4E0B\u65B9\u8F93\u5165\u6216\u6309\u4F4F\u8BF4\u8BDD\u7EE7\u7EED\u8865\u5145\u60F3\u6CD5\uFF0C\u6216\u6253\u5F00\u5B8C\u6574\u4F1A\u8BDD\u3002",
  timelineProgressSteps: "\u5DF2\u5B8C\u6210 {done} / {total} \u9879",
  timelineParallelTag: "\u5E76\u884C",
  timelineParallelBranch: "\u5206\u652F {index}",
  timelineStatusPending: "\u5F85\u5F00\u59CB",
  timelineStatusActive: "\u8FDB\u884C\u4E2D",
  timelineStatusPaused: "\u5DF2\u6682\u505C",
  timelineStatusBlocked: "\u53D7\u963B",
  timelineStatusDone: "\u5DF2\u5B8C\u6210",
  timelineStatusRetired: "\u5DF2\u8DF3\u8FC7",
  timelineExpand: "\u5C55\u5F00",
  timelineCollapse: "\u6536\u8D77",
  timelineRemainingMin: "\u9884\u8BA1\u5269\u4F59 {min} \u5206\u949F",
  // Visual Ask Card
  askBadge: "\u754C\u9762\u8349\u56FE\u786E\u8BA4",
  askVisualBadge: "\u53EF\u4EA4\u4E92\u9884\u89C8",
  askMultiSelectHint: "\u53EF\u591A\u9009",
  askSingleSelectHint: "\u5355\u9009\u4E00\u9879",
  askZoomIn: "\u653E\u5927\u67E5\u770B",
  askZoomTitle: "\u8349\u56FE\u9884\u89C8",
  askCompareAll: "\u5E76\u6392\u5BF9\u6BD4",
  askCompareTitle: "\u65B9\u6848\u5E76\u6392\u5BF9\u6BD4",
  askCompareFit: "\u9002\u914D\u89C6\u56FE",
  askCompareActual: "\u539F\u59CB\u6BD4\u4F8B 1:1",
  askSelectThisOption: "\u9009\u62E9\u6B64\u65B9\u6848",
  askSelectedOption: "\u5DF2\u9009\u62E9",
  askLoadingVisual: "\u6B63\u5728\u52A0\u8F7D\u8349\u56FE\u9884\u89C8\u2026",
  askVisualLoadError: "\u8349\u56FE\u52A0\u8F7D\u5931\u8D25\uFF1A{error}",
  askCustomPlaceholder: "\u8865\u5145\u4FEE\u6539\u610F\u89C1\u6216\u504F\u597D\uFF08\u53EF\u9009\uFF09\u2026",
  askSubmit: "\u786E\u8BA4\u5E76\u7EE7\u7EED",
  askSubmitting: "\u63D0\u4EA4\u4E2D\u2026",
  askSubmitError: "\u63D0\u4EA4\u786E\u8BA4\u5931\u8D25\uFF1A{error}",
  askStepProgress: "\u7B2C {current} / {total} \u9898",
  askPrev: "\u4E0A\u4E00\u9879",
  askNext: "\u4E0B\u4E00\u9879",
  askSelectRequired: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u65B9\u6848\u6216\u586B\u5199\u8865\u5145\u610F\u89C1\u3002",
  askNeedConfirm: "\u9700\u8981\u4F60\u786E\u8BA4",
  askLetAiDecide: "\u7531 AI \u81EA\u4E3B\u51B3\u5B9A\uFF0C\u4E0D\u518D\u8BE2\u95EE",
  askLetAiDecidePayload: "\u8BF7\u7531\u4F60\u81EA\u4E3B\u51B3\u5B9A\u5269\u4F59\u7EC6\u8282\uFF0C\u4E0D\u8981\u518D\u7EE7\u7EED\u8BE2\u95EE\uFF0C\u76F4\u63A5\u6309\u6700\u4F73\u65B9\u6848\u5B9E\u73B0\u5E76\u6253\u5305\u4EA4\u4ED8\u3002"
};
var en = {
  // Core & Header
  panel: "App Center",
  title: "App Center",
  modeLabel: "Collaboration mode",
  modeOrdinary: "General",
  modeProfessional: "Professional",
  modeOrdinaryHint: "Handle technical details automatically",
  modeProfessionalHint: "Review architecture and trade-offs first",
  modeSwitchedOrdinary: "Switched to General mode.",
  modeSwitchedProfessional: "Switched to Professional mode.",
  modeSaveError: "Could not save the mode. This choice applies to the current window only.",
  // Onboarding (streamlined)
  onboardingTitle: "Choose how to collaborate",
  onboardingSubtitle: "You can change this anytime in Settings.",
  onboardingOrdinaryDescription: "Skip technical details\u2014frameworks and dependencies are handled automatically, and you confirm via visual sketches.",
  onboardingProfessionalDescription: "Review architecture, tech stack choices, permissions, and trade-offs first before building.",
  continue: "Continue",
  // Top bar & Search
  searchPlaceholder: "Search apps\u2026",
  searchEmptyTitle: "No matching apps found",
  searchEmptyClear: "Clear search",
  newAppShort: "New",
  newApp: "New app",
  settingsTitle: "Settings",
  back: "Back",
  backToList: "App Center",
  refresh: "Refresh",
  loadingApps: "Loading apps\u2026",
  // Empty Home = Instant Studio
  emptyStudioHeading: "What would you like to build for your Mac?",
  emptyStudioSubtitle: "Describe your idea, pick a visual sketch, and install it right into Applications",
  emptyStudioPlaceholder: "e.g., Press \u2325 Space to summon a small floating panel where I can hold to talk, summarize my clipboard, and hear it read aloud\u2026",
  emptyStudioSubmit: "Start designing",
  emptyStudioStarting: "Starting\u2026",
  starterSectionHeading: "Or start from a familiar desktop shape",
  starterUseAction: "Use idea \u2192",
  // 4 Miniature Desktop Preview Starters (Version B)
  starterVoiceName: "Quick Voice Note",
  starterVoiceForm: "Floating \xB7 \u2325Space",
  starterVoiceDesc: "Summon with a hotkey to speak a question, hear the reply aloud, and capture takeaways",
  starterVoicePrompt: "Build a floating panel app summoned with \u2325 Space where I can hold to speak, ask DSH or summarize my clipboard, and hear spoken replies with bullet takeaways",
  starterVoicePreviewHint: "Summarize my clipboard\u2026",
  starterMorningName: "Morning Brief",
  starterMorningForm: "Menu bar \xB7 09:00",
  starterMorningDesc: "Summarizes today\u2019s schedule and tasks at 09:00; click the menu bar to ask follow-ups",
  starterMorningPrompt: "Build a menu-bar app that runs daily at 09:00 to summarize today\u2019s priorities and tasks, with one-click read-aloud and a popover for quick follow-up questions",
  starterMorningPreviewTitle: "3 priorities today",
  starterMorningPreviewPlay: "\u25B6 Play",
  starterTidyName: "Desk Organizer",
  starterTidyForm: "Window",
  starterTidyDesc: "Scans Downloads and Screenshots, renames and files them neatly, and sends a notification",
  starterTidyPrompt: "Build a standalone window app that scans my Downloads and Screenshots folders, renames and organizes files cleanly, and sends a macOS notification when done",
  starterTidyPreviewStatus: "14 filed",
  starterPomoName: "Quiet Pomodoro",
  starterPomoForm: "Menu bar timer",
  starterPomoDesc: "Minimal local menu-bar timer with global shortcut toggle and daily focus stats",
  starterPomoPrompt: "Build a clean local-only menu-bar Pomodoro timer with no AI needed, featuring a 25-minute countdown, global shortcut toggle, and daily focus history",
  starterPomoPreviewCaption: "Focusing \xB7 Local only",
  // Active Build Banner (Studio Re-entry)
  activeBuildRunning: "Building now",
  activeBuildPhaseThinking: "Planning & designing",
  activeBuildPhaseTool: "Coding & verifying",
  activeBuildPhaseSubagent: "Building in parallel",
  activeBuildPhaseQuestion: "Waiting for your input",
  activeBuildPhaseApproval: "Waiting for approval",
  activeBuildReturn: "Open build view \u2192",
  // App Form Factors
  formFactor_window: "Window",
  formFactor_floating: "Floating panel",
  formFactor_tray: "Menu bar",
  // App Cards & Actions
  openApp: "Open",
  focusApp: "Focus",
  openingApp: "Opening\u2026",
  quitApp: "Quit",
  quittingApp: "Quitting\u2026",
  quitSuccess: 'Quit "{name}".',
  quitError: "Failed to quit app: {error}",
  runningBadge: "Running",
  chatModify: "Edit via chat",
  continueChatModify: "Continue editing via chat",
  packagedBadge: "Installed",
  draftBadge: "Draft",
  noDescription: "No description yet",
  launchSuccess: 'Opened "{name}".',
  launchError: "Failed to open app: {error}",
  repackSuccess: "Repackaged to {path}.",
  repackError: "Failed to repackage: {error}",
  deleteSuccess: 'Uninstalled "{name}".',
  deleteError: "Failed to uninstall: {error}",
  // Quiet Read-Only Capability Tags
  cap_agent: "Chat",
  cap_stt: "Voice input",
  cap_tts: "Read aloud",
  cap_cua: "Desktop control",
  cap_schedule: "Scheduled",
  cap_mcp: "MCP",
  cap_skills: "Skills",
  cap_workspace: "Workspace",
  // HITL Permission Banner
  approvalBannerTitle: "Desktop control request",
  approvalPendingCount: "{count} pending",
  approvalHighRisk: "High risk",
  approvalFromApp: "From {name}",
  approvalAllowOnce: "Allow once",
  approvalAllowAlways: "Always allow",
  approvalDeny: "Deny",
  approvalResolved: "Approval decision submitted.",
  approvalError: "Failed to submit approval: {error}",
  // Settings Center
  settingsSectionMode: "Collaboration mode",
  settingsSectionVoice: "Voice & Read Aloud",
  settingsSectionStorage: "Permissions & Local Storage",
  settingsSttTitle: "Voice input (Hold to talk)",
  settingsTtsTitle: "Read aloud (TTS)",
  settingsVoiceRemote: "Remote API \xB7 {provider}",
  settingsVoiceLocal: "Local provider \xB7 {provider}",
  settingsVoiceUnavailable: "Service unavailable",
  settingsVoiceReady: "Ready",
  settingsVoiceNotReady: "Not ready",
  settingsSyncVoice: "Detect & use remote API",
  settingsSyncingVoice: "Checking\u2026",
  settingsSyncVoiceDone: "Voice & read-aloud configuration refreshed.",
  settingsSyncVoiceError: "Failed to refresh voice config: {error}",
  settingsCuaPolicyTitle: "Desktop control (CUA) default policy",
  settingsCuaPolicyDesc: "Default action when a standalone app requests screen or input control",
  settingsCuaAsk: "Ask every time",
  settingsCuaDeny: "Always deny",
  settingsCuaSaved: "Updated default CUA policy.",
  settingsBridgeTitle: "System health & troubleshooting",
  settingsBridgeReady: "Healthy",
  settingsBridgeOffline: "Needs attention",
  settingsOpenTroubleshoot: "Auto-troubleshoot \u2192",
  settingsAppsDirTitle: "App source directory",
  settingsApplicationsDirTitle: "Installed apps directory",
  settingsOpenInFinder: "Open in Finder",
  settingsOpenFinderError: "Could not open in Finder: {error}",
  // Auto-Troubleshoot View
  troubleshootTitle: "Auto-Troubleshoot",
  troubleshootChecking: "Checking runtime and services\u2026",
  troubleshootRecheck: "Recheck",
  troubleshootAutoFixAll: "Auto-fix all",
  troubleshootFixing: "Fixing\u2026",
  troubleshootFixOne: "Fix",
  troubleshootFixDone: "Auto-fix completed and rechecked.",
  troubleshootNothingToFix: "Everything fixable is already healthy.",
  troubleshootError: "Troubleshooting failed: {error}",
  troubleshootIncomingTitle: "Troubleshooting request from standalone app",
  troubleshootOverallOk: "All core services are healthy",
  troubleshootOverallAttention: "Some items need attention",
  troubleshootShowDetails: "Technical details",
  troubleshootHideDetails: "Hide details",
  troubleshootStatusOk: "OK",
  troubleshootStatusWarn: "Warning",
  troubleshootStatusError: "Error",
  troubleshootAllGoodHint: "You can return to your standalone app now\u2014it reconnects silently.",
  // App Detail
  moreActions: "More",
  repackApp: "Repackage only",
  repackingApp: "Packaging\u2026",
  repackAndRelaunch: "Reinstall & relaunch",
  repackingAndRelaunching: "Reinstalling\u2026",
  repackRelaunchSuccess: 'Reinstalled and relaunched "{name}".',
  revealSourceInFinder: "Reveal source in Finder",
  revealBundleInFinder: "Reveal app in Finder",
  uninstallApp: "Uninstall",
  uninstallConfirmTitle: 'Uninstall "{name}"?',
  uninstallConfirmBody: "Removes the app bundle from ~/Applications and optionally deletes its local source folder. This cannot be undone.",
  uninstallRemoveFiles: "Also delete local project files (irreversible)",
  cancel: "Cancel",
  confirmDelete: "Uninstall & delete",
  deleting: "Removing\u2026",
  dialogClose: "Close",
  // Unified Sessions
  sessionsTitle: "Conversations",
  sessionsTabBuild: "Build & iterate",
  sessionsTabRuntime: "Runtime logs",
  sessionsEmptyBuild: "No build or iteration conversations yet.",
  sessionsEmptyRuntime: "This app has no runtime conversations yet.",
  sessionUntitled: "Untitled session",
  sessionRunning: "In progress",
  returnToBuildView: "Open build view",
  openRawSession: "Open full session",
  // Create Studio
  studioTitle: "New app",
  studioHeaderSubtitle: "Review interactive sketches first, then install to Applications",
  iterateTitle: "Edit via chat",
  iterateHeaderSubtitle: "Describe your changes first; UI tweaks will be sketched for confirmation",
  iterateStudioHeading: 'What would you like to change in "{name}"?',
  iterateStudioSubtitle: "Tell me what to update first\u2014if the UI needs changes, I will sketch it for you to confirm",
  iterateStudioPlaceholder: "e.g., refine the floating layout, add a shortcut, fix a button action, or add a new capability\u2026",
  iterateStudioSubmit: "Start editing",
  iterateStudioStarting: "Starting\u2026",
  iterateStartError: "Could not start editing: {error}",
  studioStartError: "Could not start creation: {error}",
  studioDraftFallback: "New app",
  studioStatusWorking: "Building",
  studioStatusWaitingAsk: "Needs input",
  studioStatusWaitingApproval: "Approval needed",
  studioStatusCompleted: "Ready",
  studioStatusIdle: "Paused",
  studioStatusError: "Attention",
  studioAppDetail: "App details",
  studioViewFullSession: "Full session",
  studioAiName: "App Center",
  studioNarrativeWorking: "Planning and building your macOS app. Once finished, it will be signed and installed in Applications.",
  studioNarrativeAsk: "Review the interface options below so we can finish implementing and packaging your app.",
  studioNarrativeApproval: "This build step requires your approval before continuing.",
  studioNarrativeDone: "Built, signed, and ready to launch. You can also send follow-up tweaks below anytime.",
  studioNarrativeIdle: "Build paused. Send a follow-up note below to continue refining this app.",
  studioWorkingInline: "Designing & building\u2026",
  // Inline DSH Tool/Permission Approval Card (CreateStudio)
  sessionApprovalBadge: "Approval required",
  sessionApprovalFallbackReason: "The build assistant is requesting permission to run this action.",
  sessionApprovalAllowOnce: "Allow once",
  sessionApprovalReject: "Reject",
  sessionApprovalResolving: "Submitting\u2026",
  sessionApprovalError: "Failed to submit approval: {error}",
  sessionApprovalRemoteNotice: "This action is waiting for approval. Open the full session to respond.",
  sessionApprovalGoApprove: "Open to approve \u2192",
  // Live Working Activity Pulse
  activityThinking: "Thinking & planning next step\u2026",
  activityWriteFile: "Writing {detail}",
  activityWriteFallback: "Writing app code\u2026",
  activityReadFile: "Reading {detail}",
  activityReadFallback: "Inspecting project files\u2026",
  activityRunBash: "Running {detail}",
  activityRunBashFallback: "Running shell command\u2026",
  activityWebSearch: "Searching references\u2026",
  activityWebSearchDetail: "Searching {detail}",
  activityRunCode: "Running build script\u2026",
  activityRunCodeDetail: "Running {detail}",
  activitySubagent: "Coordinating background task\u2026",
  activitySubagentsRunning: "Running {count} background tasks in parallel\u2026",
  activitySubagentsPill: "{count} parallel",
  activityToolGeneric: "Using {tool}\u2026",
  activityToolGenericDetail: "Using {tool} \xB7 {detail}",
  activityRecentLabel: "Recent: {action}",
  studioSteerPlaceholder: "Add a note or tweak to the app, press Enter to send\u2026",
  studioSteerSend: "Send",
  studioSteerSending: "Sending\u2026",
  studioSteerSent: "Follow-up sent.",
  studioSteerError: "Failed to send: {error}",
  studioStopRun: "Stop",
  studioStopping: "Stopping\u2026",
  studioCompletionTitle: "Your app is ready",
  studioCompletionDesc: "Installed in Applications \xB7 Signed",
  studioLaunchNow: "Open app",
  studioViewDetail: "App details",
  studioOpenFullChat: "Full session",
  // Voice Hold Button
  voiceHoldLabel: "Hold to talk",
  voiceReleaseLabel: "Release to send",
  voiceTranscribing: "Transcribing\u2026",
  voiceUnavailable: "Voice unavailable",
  voicePermissionDenied: "Microphone access denied. Check macOS microphone permissions.",
  voiceTooShort: "Hold slightly longer while speaking.",
  voiceEmptyResult: "No speech detected.",
  voiceError: "Transcription failed: {error}",
  // Timeline View
  timelineTitle: "Build progress",
  timelinePreparingTitle: "Planning & sketching interface previews\u2026",
  timelinePreparingDesc: "Interactive sketches will appear here shortly. You can open the full session anytime.",
  timelineIdleEmptyTitle: "Ready for your next step",
  timelineIdleEmptyDesc: "Type or hold to talk below to guide changes, or open the full session.",
  timelineProgressSteps: "{done} / {total} steps done",
  timelineParallelTag: "Parallel",
  timelineParallelBranch: "Branch {index}",
  timelineStatusPending: "Pending",
  timelineStatusActive: "Active",
  timelineStatusPaused: "Paused",
  timelineStatusBlocked: "Blocked",
  timelineStatusDone: "Done",
  timelineStatusRetired: "Skipped",
  timelineExpand: "Expand",
  timelineCollapse: "Collapse",
  timelineRemainingMin: "~{min}m left",
  // Visual Ask Card
  askBadge: "Sketch review",
  askVisualBadge: "Interactive preview",
  askMultiSelectHint: "Multi-select",
  askSingleSelectHint: "Choose one",
  askZoomIn: "Expand",
  askZoomTitle: "Sketch preview",
  askCompareAll: "Compare side by side",
  askCompareTitle: "Side-by-side comparison",
  askCompareFit: "Fit to view",
  askCompareActual: "Actual size 1:1",
  askSelectThisOption: "Choose this option",
  askSelectedOption: "Selected",
  askLoadingVisual: "Loading sketch preview\u2026",
  askVisualLoadError: "Could not load sketch: {error}",
  askCustomPlaceholder: "Add feedback or tweaks (optional)\u2026",
  askSubmit: "Confirm & continue",
  askSubmitting: "Submitting\u2026",
  askSubmitError: "Failed to submit choice: {error}",
  askStepProgress: "Step {current} / {total}",
  askPrev: "Previous",
  askNext: "Next",
  askSelectRequired: "Please select an option or enter custom feedback.",
  askNeedConfirm: "Needs confirmation",
  askLetAiDecide: "Let AI decide, stop asking",
  askLetAiDecidePayload: "Please decide the remaining details autonomously, stop asking further questions, and implement and package the best solution directly."
};
function formatText(t, key, params) {
  const raw = t(key, params);
  if (!params) return raw;
  return raw.replace(
    /\{(\w+)\}/g,
    (_match, name) => params[name] !== void 0 ? String(params[name]) : `{${name}}`
  );
}

// src/shared/types.ts
var HIGH_RISK_CAPABILITIES = ["cua"];
var APP_CENTER_RPC_CHANNEL = "/app-center";
var APP_CENTER_MODE_STORAGE_KEY = "dsh-app-center.mode.v1";

// src/client/rpc.ts
var MODE_KEY = APP_CENTER_MODE_STORAGE_KEY;
function isUserMode(value) {
  return value === "ordinary" || value === "professional";
}
function readStoredMode() {
  try {
    const value = window.localStorage.getItem(MODE_KEY);
    return isUserMode(value) ? value : null;
  } catch {
    return null;
  }
}
function writeStoredMode(value) {
  try {
    window.localStorage.setItem(MODE_KEY, value);
    return true;
  } catch {
    return false;
  }
}
function getClientService(ctx, name) {
  if (typeof ctx.get === "function") {
    try {
      return ctx.get(name);
    } catch {
      return void 0;
    }
  }
  return ctx[name];
}
function getRemoteNamespace(ctx, namespace) {
  const direct = getClientService(
    ctx,
    `remote.${String(namespace)}`
  );
  if (direct !== void 0) return direct;
  const remote = getClientService(ctx, "remote");
  if (!remote) return void 0;
  try {
    return remote[namespace];
  } catch {
    return void 0;
  }
}
function getConnection(ctx) {
  return getClientService(ctx, "connection");
}
function getWorkspace(ctx) {
  return getClientService(ctx, "uiWorkspace");
}
function getSessions(ctx) {
  return getClientService(ctx, "sessions");
}
function extractErrorMessage(err) {
  if (typeof err === "string" && err.trim().length > 0) return err;
  if (err && typeof err === "object") {
    const rec = err;
    if (typeof rec.message === "string" && rec.message.trim().length > 0) return rec.message;
    if (typeof rec.error === "string" && rec.error.trim().length > 0) return rec.error;
  }
  return "RPC request failed";
}
async function callAppCenterRpc(ctx, method, payload, signal) {
  const connection = getConnection(ctx);
  if (!connection?.rpc?.call) {
    throw new Error("DSH connection RPC is unavailable");
  }
  const raw = await connection.rpc.call(APP_CENTER_RPC_CHANNEL, method, payload ?? {}, signal);
  if (!raw || typeof raw !== "object") {
    throw new Error(`Invalid RPC response for ${method}`);
  }
  const outer = raw;
  if (outer.ok === false) {
    throw new Error(extractErrorMessage(outer.error));
  }
  const inner = "value" in outer ? outer.value : "data" in outer ? outer.data : outer;
  if (inner && typeof inner === "object") {
    const rec = inner;
    if (rec.ok === false) {
      throw new Error(extractErrorMessage(rec.error));
    }
    if (rec.ok === true && "data" in rec) {
      return rec.data;
    }
    if (rec.ok === true && "value" in rec) {
      return rec.value;
    }
  }
  return inner;
}
function openDshSession(ctx, sessionId) {
  const workspace = getWorkspace(ctx);
  if (typeof workspace?.openSession === "function") {
    workspace.openSession(sessionId);
    return true;
  }
  return false;
}
async function steerDshSession(ctx, sessionId, text, signal) {
  const sessions = getSessions(ctx);
  if (typeof sessions?.using !== "function") return false;
  return sessions.using(sessionId, { source: "appCenterSteer", signal }, async ({ ready }) => {
    const { session } = await ready;
    const snap = session.getSnapshot?.();
    if (snap?.removed || snap?.openState !== void 0 && snap.openState !== "open") {
      return false;
    }
    if (typeof session.prompt !== "function") return false;
    const result = await session.prompt(
      [{ type: "text", text }],
      snap?.running === true ? "steer" : "queue",
      signal
    );
    if (!result.ok) {
      throw new Error(result.error?.message || "Failed to send prompt");
    }
    return true;
  });
}
async function cancelDshSession(ctx, sessionId, signal) {
  const remoteSession = getRemoteNamespace(ctx, "session");
  if (typeof remoteSession?.cancel === "function") {
    await remoteSession.cancel(sessionId, signal);
    return true;
  }
  const sessions = getSessions(ctx);
  if (typeof sessions?.using === "function") {
    return sessions.using(sessionId, { source: "appCenterCancel", signal }, async ({ ready }) => {
      const { session } = await ready;
      if (typeof session.cancel === "function") {
        await session.cancel(signal);
        return true;
      }
      return false;
    });
  }
  return false;
}
function hasClientSpeechRemote(ctx) {
  const speech = getRemoteNamespace(ctx, "speech");
  return typeof speech?.transcribe === "function";
}
async function transcribeAudioBase64(ctx, audioBase64, signal) {
  const speech = getRemoteNamespace(ctx, "speech");
  if (typeof speech?.transcribe !== "function") {
    throw new Error("SPEECH_UNAVAILABLE");
  }
  const res = await speech.transcribe({ audioBase64 }, signal);
  return typeof res?.text === "string" ? res.text.trim() : "";
}
function svgToDataUrl(svg) {
  if (!svg || typeof svg !== "string") return null;
  const trimmed = svg.trim();
  if (!trimmed.startsWith("<svg")) return null;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(trimmed)}`;
}
function resolveAppIconUrl(app) {
  if (!app) return null;
  if (typeof app.iconDataUrl === "string" && app.iconDataUrl.startsWith("data:image/")) {
    return app.iconDataUrl;
  }
  return svgToDataUrl(app.iconSvg);
}

// src/client/AppDetail.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var DISPLAY_AI_CAPABILITIES = [
  "agent",
  "stt",
  "tts",
  "cua",
  "schedule",
  "mcp",
  "skills"
];
function formatUpdatedAt(value) {
  if (value === void 0 || value === null || value === "") return "";
  const ts = typeof value === "number" ? value : Date.parse(value);
  if (!Number.isFinite(ts)) return "";
  try {
    return new Intl.DateTimeFormat(void 0, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(ts));
  } catch {
    return "";
  }
}
function AppDetail({
  ctx,
  t,
  appId,
  onBack,
  onDeleted,
  onRequestIterate,
  onOpenBuildSession
}) {
  const [detail, setDetail] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  const [notice, setNotice] = (0, import_react.useState)(null);
  const [busyAction, setBusyAction] = (0, import_react.useState)(null);
  const [sessionTab, setSessionTab] = (0, import_react.useState)("build");
  const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
  const [confirmOpen, setConfirmOpen] = (0, import_react.useState)(false);
  const [removeFiles, setRemoveFiles] = (0, import_react.useState)(true);
  const menuRef = (0, import_react.useRef)(null);
  const dialogRef = (0, import_react.useRef)(null);
  const cancelBtnRef = (0, import_react.useRef)(null);
  const confirmTitleId = (0, import_react.useId)();
  const loadDetail = (0, import_react.useCallback)(async () => {
    setLoading(true);
    try {
      const data = await callAppCenterRpc(ctx, "getApp", { appId });
      setDetail(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: msg });
    } finally {
      setLoading(false);
    }
  }, [ctx, appId]);
  (0, import_react.useEffect)(() => {
    void loadDetail();
  }, [loadDetail]);
  (0, import_react.useEffect)(() => {
    if (!menuOpen) return void 0;
    const onPointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);
  (0, import_react.useEffect)(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (confirmOpen && !dialog.open) {
      dialog.showModal();
      cancelBtnRef.current?.focus();
    }
    if (!confirmOpen && dialog.open) dialog.close();
  }, [confirmOpen]);
  (0, import_react.useEffect)(() => {
    if (!notice || notice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const handleLaunch = async () => {
    if (!detail) return;
    setBusyAction("launch");
    try {
      await callAppCenterRpc(ctx, "launchApp", { appId: detail.app.id });
      setNotice({ kind: "status", text: formatText(t, "launchSuccess", { name: detail.app.name }) });
      void loadDetail();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "launchError", { error: msg }) });
    } finally {
      setBusyAction(null);
    }
  };
  const handleQuit = async () => {
    if (!detail) return;
    setBusyAction("quit");
    try {
      await callAppCenterRpc(ctx, "quitApp", { appId: detail.app.id });
      setNotice({ kind: "status", text: formatText(t, "quitSuccess", { name: detail.app.name }) });
      void loadDetail();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "quitError", { error: msg }) });
    } finally {
      setBusyAction(null);
    }
  };
  const handleRepack = async (relaunch) => {
    if (!detail) return;
    setMenuOpen(false);
    setBusyAction(relaunch ? "relaunch" : "repack");
    try {
      const res = await callAppCenterRpc(ctx, "repackApp", {
        appId: detail.app.id,
        ...relaunch ? { relaunch: true } : {}
      });
      setNotice({
        kind: "status",
        text: relaunch ? formatText(t, "repackRelaunchSuccess", { name: detail.app.name }) : formatText(t, "repackSuccess", { path: res.bundlePath })
      });
      await loadDetail();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "repackError", { error: msg }) });
    } finally {
      setBusyAction(null);
    }
  };
  const handleRevealInFinder = async (target) => {
    if (!detail) return;
    setMenuOpen(false);
    try {
      await callAppCenterRpc(ctx, "openPathInFinder", { target, appId: detail.app.id });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "settingsOpenFinderError", { error: msg }) });
    }
  };
  const handleIterate = () => {
    if (!detail) return;
    onRequestIterate(detail.app.id, detail.app.name);
  };
  const handleDeleteConfirm = async () => {
    if (!detail) return;
    setBusyAction("delete");
    try {
      await callAppCenterRpc(ctx, "deleteApp", { appId: detail.app.id, removeFiles });
      setConfirmOpen(false);
      onDeleted(detail.app.name);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "deleteError", { error: msg }) });
      setConfirmOpen(false);
    } finally {
      setBusyAction(null);
    }
  };
  const app = detail?.app;
  const iconUrl = resolveAppIconUrl(app);
  const aiCaps = app ? DISPLAY_AI_CAPABILITIES.filter((key) => Boolean(app.capabilities?.[key])) : [];
  const buildSessions = detail?.sessions.build ?? [];
  const runtimeSessions = detail?.sessions.runtime ?? [];
  const activeSessions = sessionTab === "build" ? buildSessions : runtimeSessions;
  const formLabel = app ? t(`formFactor_${app.formFactor || "window"}`) : "";
  const formMeta = app?.primaryShortcut ? `${formLabel} \xB7 ${app.primaryShortcut}` : formLabel;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: onBack,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ArrowLeftIcon, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("backToList") })
            ]
          }
        ),
        app && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-breadcrumb-current", title: app.name, children: app.name })
        ] })
      ] }) }),
      app && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            disabled: busyAction !== null,
            onClick: () => void handleRepack(true),
            children: [
              busyAction === "relaunch" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RefreshIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: busyAction === "relaunch" ? t("repackingAndRelaunching") : t("repackAndRelaunch") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-menu-wrap", ref: menuRef, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon",
              "aria-label": t("moreActions"),
              title: t("moreActions"),
              "aria-expanded": menuOpen,
              "aria-haspopup": "menu",
              onClick: () => setMenuOpen((prev) => !prev),
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(MoreHorizontalIcon, { size: 15 })
            }
          ),
          menuOpen && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-popover-menu", role: "menu", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item",
                disabled: busyAction !== null,
                onClick: () => void handleRepack(false),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(RefreshIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: busyAction === "repack" ? t("repackingApp") : t("repackApp") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item",
                onClick: () => void handleRevealInFinder("appDir"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FolderIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("revealSourceInFinder") })
                ]
              }
            ),
            app.bundleInstalled && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item",
                onClick: () => void handleRevealInFinder("bundle"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(FolderIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("revealBundleInFinder") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-menu-sep", role: "separator" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item dsh-app-center-menu-item-danger",
                disabled: busyAction !== null,
                onClick: () => {
                  setMenuOpen(false);
                  setConfirmOpen(true);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrashIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("uninstallApp") })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-container-detail", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      loading && !app ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-loading-state", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(QuietSpinner, { size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("loadingApps") })
      ] }) : app ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "dsh-app-center-detail-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-detail-identity", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-squircle dsh-app-center-squircle-lg", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AppFallbackIcon, { size: 26 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-app-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-title-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "dsh-app-center-detail-title", children: app.name }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-pill",
                    "data-tone": app.running ? "business" : app.bundleInstalled ? "success" : void 0,
                    children: app.running ? t("runningBadge") : app.bundleInstalled ? t("packagedBadge") : t("draftBadge")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-form-meta dsh-app-center-num", children: formMeta })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dsh-app-center-detail-desc", children: app.description || t("noDescription") }),
              aiCaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-chip-row", style: { marginTop: "12px" }, children: aiCaps.map((cap) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "span",
                {
                  className: "dsh-app-center-chip",
                  "data-risk": HIGH_RISK_CAPABILITIES.includes(cap) ? "high" : void 0,
                  children: t(`cap_${cap}`)
                },
                cap
              )) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-detail-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-primary",
                disabled: busyAction !== null,
                onClick: () => void handleLaunch(),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PlayIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: busyAction === "launch" ? t("openingApp") : app.running ? t("focusApp") : t("openApp") })
                ]
              }
            ),
            app.running && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle",
                disabled: busyAction !== null,
                onClick: () => void handleQuit(),
                children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: busyAction === "quit" ? t("quittingApp") : t("quitApp") })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle",
                disabled: busyAction !== null,
                onClick: handleIterate,
                children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("continueChatModify") })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "dsh-app-center-detail-sessions", "aria-label": t("sessionsTitle"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-tabstrip", role: "tablist", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": sessionTab === "build",
                className: "dsh-app-center-tab",
                onClick: () => setSessionTab("build"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sessionsTabBuild") }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-tab-count", children: buildSessions.length })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": sessionTab === "runtime",
                className: "dsh-app-center-tab",
                onClick: () => setSessionTab("runtime"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("sessionsTabRuntime") }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-tab-count", children: runtimeSessions.length })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-session-body", children: activeSessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-session-empty", children: sessionTab === "build" ? t("sessionsEmptyBuild") : t("sessionsEmptyRuntime") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-session-list", children: activeSessions.map((session) => {
            const displayTitle = session.title || session.initialPrompt || t("sessionUntitled");
            const isBuildTab = sessionTab === "build";
            if (isBuildTab) {
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "div",
                {
                  role: "button",
                  tabIndex: 0,
                  className: "dsh-app-center-session-row",
                  onClick: () => onOpenBuildSession(
                    app.id,
                    app.name,
                    session.id,
                    session.initialPrompt ?? session.title
                  ),
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenBuildSession(
                        app.id,
                        app.name,
                        session.id,
                        session.initialPrompt ?? session.title
                      );
                    }
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dsh-app-center-session-left", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: "dsh-app-center-dot",
                          "data-state": session.running ? "active" : "idle",
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-session-title", title: displayTitle, children: displayTitle }),
                      session.running && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("sessionRunning") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dsh-app-center-session-right", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: formatUpdatedAt(session.updatedAt ?? session.createdAt) }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-session-action-pill", children: t("returnToBuildView") }),
                      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-app-center-icon-button",
                          "aria-label": t("openRawSession"),
                          title: t("openRawSession"),
                          onClick: (e) => {
                            e.stopPropagation();
                            openDshSession(ctx, session.id);
                          },
                          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ExternalLinkIcon, { size: 13 })
                        }
                      )
                    ] })
                  ]
                },
                session.id
              );
            }
            return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-session-row",
                onClick: () => openDshSession(ctx, session.id),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dsh-app-center-session-left", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-dot",
                        "data-state": session.running ? "active" : "idle",
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-session-title", title: displayTitle, children: displayTitle }),
                    session.running && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("sessionRunning") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dsh-app-center-session-right", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: formatUpdatedAt(session.updatedAt ?? session.createdAt) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ExternalLinkIcon, { size: 13 })
                  ] })
                ]
              },
              session.id
            );
          }) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "dialog",
          {
            ref: dialogRef,
            className: "dsh-app-center-dialog",
            "aria-modal": "true",
            "aria-labelledby": confirmTitleId,
            onCancel: (event) => {
              event.preventDefault();
              setConfirmOpen(false);
            },
            onClick: (event) => {
              if (event.target === event.currentTarget) setConfirmOpen(false);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-dialog-content", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-dialog-header", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: confirmTitleId, className: "dsh-app-center-dialog-title", children: formatText(t, "uninstallConfirmTitle", { name: app.name }) }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-icon-button",
                    "aria-label": t("dialogClose"),
                    title: t("dialogClose"),
                    onClick: () => setConfirmOpen(false),
                    children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CloseIcon, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dsh-app-center-dialog-description", children: t("uninstallConfirmBody") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "dsh-app-center-checkbox-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: removeFiles,
                    onChange: (e) => setRemoveFiles(e.target.checked)
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("uninstallRemoveFiles") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-dialog-actions", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "button",
                  {
                    ref: cancelBtnRef,
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-subtle",
                    onClick: () => setConfirmOpen(false),
                    children: t("cancel")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-danger-solid",
                    disabled: busyAction === "delete",
                    onClick: () => void handleDeleteConfirm(),
                    children: busyAction === "delete" ? t("deleting") : t("confirmDelete")
                  }
                )
              ] })
            ] })
          }
        )
      ] }) : null
    ] }) })
  ] });
}

// src/client/AppList.tsx
var import_react5 = require("react");

// src/client/IdeaComposer.tsx
var import_react3 = require("react");

// src/client/VoiceHoldButton.tsx
var import_react2 = require("react");

// src/client/wav.ts
var TARGET_SAMPLE_RATE = 16e3;
var MIN_DURATION_SECONDS = 0.25;
function downsampleFloat32(input, inputRate, targetRate = TARGET_SAMPLE_RATE) {
  if (input.length === 0 || inputRate <= 0) return new Float32Array(0);
  if (inputRate === targetRate) return input;
  const ratio = inputRate / targetRate;
  const outLength = Math.max(1, Math.round(input.length / ratio));
  const output = new Float32Array(outLength);
  for (let i = 0; i < outLength; i += 1) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const nextIdx = Math.min(idx + 1, input.length - 1);
    const frac = pos - idx;
    output[i] = input[idx] * (1 - frac) + input[nextIdx] * frac;
  }
  return output;
}
function encodePcm16Wav(samples, sampleRate = TARGET_SAMPLE_RATE) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const bytesPerSample = bitsPerSample / 8;
  const dataSize = samples.length * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeAscii = (offset2, str) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset2 + i, str.charCodeAt(i));
    }
  };
  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
  view.setUint16(32, numChannels * bytesPerSample, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(36, "data");
  view.setUint32(40, dataSize, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const int16 = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
    view.setInt16(offset, int16, true);
    offset += 2;
  }
  return new Uint8Array(buffer);
}
function uint8ToBase64(bytes) {
  const chunkSize = 32768;
  const chunks = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    let str = "";
    for (let j = 0; j < slice.length; j += 1) {
      str += String.fromCharCode(slice[j]);
    }
    chunks.push(str);
  }
  return btoa(chunks.join(""));
}
function concatFloat32(chunks) {
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const out = new Float32Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}
async function startVoiceRecording(onLevel) {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new Error("MIC_UNSUPPORTED");
  }
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    }
  });
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    for (const track of stream.getTracks()) track.stop();
    throw new Error("AUDIO_CONTEXT_UNSUPPORTED");
  }
  const audioContext = new AudioCtx();
  if (audioContext.state === "suspended") {
    try {
      await audioContext.resume();
    } catch {
    }
  }
  const source = audioContext.createMediaStreamSource(stream);
  const processor = audioContext.createScriptProcessor(4096, 1, 1);
  const silentGain = audioContext.createGain();
  silentGain.gain.value = 0;
  const chunks = [];
  let active = true;
  processor.onaudioprocess = (event) => {
    if (!active) return;
    const input = event.inputBuffer.getChannelData(0);
    const copy = new Float32Array(input.length);
    copy.set(input);
    chunks.push(copy);
    if (onLevel) {
      let sum = 0;
      for (let i = 0; i < input.length; i += 1) {
        sum += input[i] * input[i];
      }
      const rms = Math.sqrt(sum / Math.max(1, input.length));
      onLevel(Math.min(1, rms * 5));
    }
  };
  source.connect(processor);
  processor.connect(silentGain);
  silentGain.connect(audioContext.destination);
  const cleanup = () => {
    active = false;
    try {
      processor.disconnect();
    } catch {
    }
    try {
      source.disconnect();
    } catch {
    }
    try {
      silentGain.disconnect();
    } catch {
    }
    for (const track of stream.getTracks()) {
      try {
        track.stop();
      } catch {
      }
    }
    try {
      void audioContext.close();
    } catch {
    }
  };
  return {
    cancel: () => {
      cleanup();
    },
    stop: async () => {
      const sampleRate = audioContext.sampleRate || 48e3;
      cleanup();
      const merged = concatFloat32(chunks);
      const downsampled = downsampleFloat32(merged, sampleRate, TARGET_SAMPLE_RATE);
      const durationSeconds = downsampled.length / TARGET_SAMPLE_RATE;
      if (durationSeconds < MIN_DURATION_SECONDS) {
        throw new Error("RECORDING_TOO_SHORT");
      }
      const wav = encodePcm16Wav(downsampled, TARGET_SAMPLE_RATE);
      return {
        audioBase64: uint8ToBase64(wav),
        durationSeconds,
        byteLength: wav.byteLength
      };
    }
  };
}

// src/client/VoiceHoldButton.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function VoiceHoldButton({
  ctx,
  t,
  speechAvailable,
  disabled = false,
  compact = false,
  onTranscript
}) {
  const [phase, setPhase] = (0, import_react2.useState)("idle");
  const [level, setLevel] = (0, import_react2.useState)(0);
  const [elapsedSec, setElapsedSec] = (0, import_react2.useState)(0);
  const [errorMsg, setErrorMsg] = (0, import_react2.useState)(null);
  const sessionRef = (0, import_react2.useRef)(null);
  const holdingRef = (0, import_react2.useRef)(false);
  const timerRef = (0, import_react2.useRef)(null);
  const startedAtRef = (0, import_react2.useRef)(0);
  const canUseSpeech = speechAvailable && hasClientSpeechRemote(ctx);
  const clearTimer = (0, import_react2.useCallback)(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  (0, import_react2.useEffect)(() => {
    return () => {
      clearTimer();
      sessionRef.current?.cancel();
      sessionRef.current = null;
    };
  }, [clearTimer]);
  (0, import_react2.useEffect)(() => {
    if (!errorMsg) return void 0;
    const timer = window.setTimeout(() => setErrorMsg(null), 5e3);
    return () => window.clearTimeout(timer);
  }, [errorMsg]);
  const beginRecording = (0, import_react2.useCallback)(async () => {
    if (disabled || !canUseSpeech || phase !== "idle" || holdingRef.current) return;
    holdingRef.current = true;
    setErrorMsg(null);
    setLevel(0);
    setElapsedSec(0);
    try {
      const rec = await startVoiceRecording((rms) => {
        setLevel(rms);
      });
      if (!holdingRef.current) {
        rec.cancel();
        return;
      }
      sessionRef.current = rec;
      startedAtRef.current = Date.now();
      setPhase("recording");
      clearTimer();
      timerRef.current = window.setInterval(() => {
        setElapsedSec((Date.now() - startedAtRef.current) / 1e3);
      }, 100);
    } catch (err) {
      holdingRef.current = false;
      setPhase("idle");
      const msg = err instanceof Error ? err.message : String(err);
      if (/Permission|NotAllowed|denied/i.test(msg)) {
        setErrorMsg(t("voicePermissionDenied"));
      } else {
        setErrorMsg(formatText(t, "voiceError", { error: msg }));
      }
    }
  }, [disabled, canUseSpeech, phase, clearTimer, t]);
  const finishRecording = (0, import_react2.useCallback)(async () => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    clearTimer();
    const rec = sessionRef.current;
    sessionRef.current = null;
    if (!rec) {
      setPhase("idle");
      return;
    }
    setPhase("transcribing");
    setLevel(0);
    try {
      const wav = await rec.stop();
      const text = await transcribeAudioBase64(ctx, wav.audioBase64);
      if (!text) {
        setErrorMsg(t("voiceEmptyResult"));
      } else {
        onTranscript(text);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === "RECORDING_TOO_SHORT") {
        setErrorMsg(t("voiceTooShort"));
      } else if (msg === "SPEECH_UNAVAILABLE") {
        setErrorMsg(t("voiceUnavailable"));
      } else {
        setErrorMsg(formatText(t, "voiceError", { error: msg }));
      }
    } finally {
      setPhase("idle");
      setElapsedSec(0);
    }
  }, [clearTimer, ctx, onTranscript, t]);
  const cancelRecording = (0, import_react2.useCallback)(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    clearTimer();
    sessionRef.current?.cancel();
    sessionRef.current = null;
    setPhase("idle");
    setLevel(0);
    setElapsedSec(0);
  }, [clearTimer]);
  const onPointerDown = (0, import_react2.useCallback)((event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
    }
    void beginRecording();
  }, [beginRecording]);
  const onPointerUp = (0, import_react2.useCallback)((event) => {
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
    }
    void finishRecording();
  }, [finishRecording]);
  const onKeyDown = (0, import_react2.useCallback)((event) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      void beginRecording();
    } else if (event.key === "Escape") {
      cancelRecording();
    }
  }, [beginRecording, cancelRecording]);
  const onKeyUp = (0, import_react2.useCallback)((event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      void finishRecording();
    }
  }, [finishRecording]);
  const label = !canUseSpeech ? t("voiceUnavailable") : phase === "recording" ? t("voiceReleaseLabel") : phase === "transcribing" ? t("voiceTranscribing") : t("voiceHoldLabel");
  const barMultipliers = [0.55, 0.95, 0.75, 1, 0.6];
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dsh-app-center-voice-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: compact ? "dsh-app-center-voice-btn dsh-app-center-voice-btn-compact" : "dsh-app-center-voice-btn",
        "data-state": !canUseSpeech ? "unavailable" : phase,
        disabled: disabled || !canUseSpeech || phase === "transcribing",
        "aria-label": label,
        title: label,
        onPointerDown,
        onPointerUp,
        onPointerCancel: cancelRecording,
        onKeyDown,
        onKeyUp,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MicIcon, { size: compact ? 14 : 15 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: label }),
          phase === "recording" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-app-center-voice-bars", "aria-hidden": "true", children: barMultipliers.map((mult, idx) => {
              const px = Math.round(4 + Math.min(1, level * mult + 0.12) * 10);
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "span",
                {
                  className: "dsh-app-center-voice-bar",
                  style: { height: `${px}px` }
                },
                idx
              );
            }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dsh-app-center-voice-timer", children: [
              elapsedSec.toFixed(1),
              "s"
            ] })
          ] })
        ]
      }
    ),
    errorMsg && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-app-center-voice-error", role: "alert", children: errorMsg })
  ] });
}

// src/client/IdeaComposer.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var MIN_TEXTAREA_HEIGHT = 60;
var MAX_TEXTAREA_HEIGHT = 200;
function IdeaComposer({
  ctx,
  t,
  value,
  placeholder,
  submitLabel,
  submittingLabel,
  submitting,
  speechAvailable,
  autoFocus = false,
  onChange,
  onSubmit
}) {
  const textareaRef = (0, import_react3.useRef)(null);
  (0, import_react3.useEffect)(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextHeight = Math.min(MAX_TEXTAREA_HEIGHT, Math.max(MIN_TEXTAREA_HEIGHT, el.scrollHeight));
    el.style.height = `${nextHeight}px`;
  }, [value]);
  const handleVoiceTranscript = (0, import_react3.useCallback)(
    (text) => {
      const trimmed = value.trim();
      onChange(trimmed ? `${trimmed} ${text}` : text);
      textareaRef.current?.focus();
    },
    [value, onChange]
  );
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!submitting && value.trim().length > 0) {
      onSubmit();
    }
  };
  const canSubmit = !submitting && value.trim().length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("form", { className: "dsh-app-center-composer", onSubmit: handleFormSubmit, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "textarea",
      {
        ref: textareaRef,
        rows: 2,
        className: "dsh-app-center-textarea",
        value,
        placeholder,
        disabled: submitting,
        autoFocus,
        onChange: (e) => onChange(e.target.value),
        onKeyDown: (e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
            e.preventDefault();
            if (canSubmit) onSubmit();
          }
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-composer-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-composer-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          VoiceHoldButton,
          {
            ctx,
            t,
            speechAvailable,
            disabled: submitting,
            onTranscript: handleVoiceTranscript
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-composer-kbd dsh-app-center-num", "aria-hidden": "true", children: "\u2318\u21B5" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "submit",
          className: "dsh-app-center-composer-submit",
          disabled: !canSubmit,
          "aria-busy": submitting || void 0,
          children: [
            submitting ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(QuietSpinner, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ArrowUpIcon, { size: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: submitting ? submittingLabel : submitLabel })
          ]
        }
      )
    ] })
  ] });
}

// src/client/PermissionBanner.tsx
var import_react4 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
function PermissionBanner({ t, approvals, onResolve }) {
  const [busyId, setBusyId] = (0, import_react4.useState)(null);
  if (approvals.length === 0) return null;
  const handleDecision = async (approvalId, decision) => {
    setBusyId(approvalId);
    try {
      await onResolve(approvalId, decision);
    } finally {
      setBusyId(null);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    {
      className: "dsh-app-center-approval-stack",
      role: "region",
      "aria-label": t("approvalBannerTitle"),
      children: approvals.map((req) => {
        const busy = busyId === req.approvalId;
        const capLabel = t(`cap_${req.capability}`);
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "div",
          {
            className: "dsh-app-center-tray dsh-app-center-approval-tray",
            role: "alert",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-tray-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-approval-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ShieldAlertIcon, { size: 15, className: "dsh-app-center-approval-icon" }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("approvalBannerTitle") }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: [
                    capLabel,
                    " \xB7 ",
                    t("approvalHighRisk")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-pill", children: formatText(t, "approvalFromApp", { name: req.appName || req.appId }) })
                ] }),
                approvals.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: formatText(t, "approvalPendingCount", { count: approvals.length }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-approval-inner", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-approval-body", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "dsh-app-center-approval-summary", children: req.summary || req.action }) }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-approval-actions", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-danger dsh-app-center-button-sm",
                      disabled: busy,
                      onClick: () => void handleDecision(req.approvalId, "deny"),
                      children: t("approvalDeny")
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                      disabled: busy,
                      onClick: () => void handleDecision(req.approvalId, "allow_always"),
                      children: t("approvalAllowAlways")
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                      disabled: busy,
                      onClick: () => void handleDecision(req.approvalId, "allow_once"),
                      children: t("approvalAllowOnce")
                    }
                  )
                ] })
              ] })
            ]
          },
          req.approvalId
        );
      })
    }
  );
}

// src/client/StarterPreviewGrid.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var STARTERS = [
  {
    id: "voice-buddy",
    kind: "floating",
    nameKey: "starterVoiceName",
    formKey: "starterVoiceForm",
    descKey: "starterVoiceDesc",
    promptKey: "starterVoicePrompt"
  },
  {
    id: "morning-brief",
    kind: "menubar",
    nameKey: "starterMorningName",
    formKey: "starterMorningForm",
    descKey: "starterMorningDesc",
    promptKey: "starterMorningPrompt"
  },
  {
    id: "desk-tidy",
    kind: "window",
    nameKey: "starterTidyName",
    formKey: "starterTidyForm",
    descKey: "starterTidyDesc",
    promptKey: "starterTidyPrompt"
  },
  {
    id: "pure-pomo",
    kind: "utility",
    nameKey: "starterPomoName",
    formKey: "starterPomoForm",
    descKey: "starterPomoDesc",
    promptKey: "starterPomoPrompt"
  }
];
function MiniaturePreview({ kind, t }) {
  if (kind === "floating") {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-float", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-float-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-title", children: t("starterVoiceName") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-kbd", children: "\u2325 Space" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-float-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-dot", "data-tone": "accent" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "dsh-app-center-mini-wave", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { height: "6px", opacity: 0.5 } }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { height: "13px" } }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { height: "8px", opacity: 0.78 } }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { height: "11px" } }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { style: { height: "5px", opacity: 0.5 } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-muted", children: t("starterVoicePreviewHint") })
      ] })
    ] }) });
  }
  if (kind === "menubar") {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-stage dsh-app-center-mini-stage-menubar", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-menubar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-tray-mark" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-num", children: "09:00" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-popover-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-popover", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-popover-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-title", children: t("starterMorningPreviewTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-play", children: t("starterMorningPreviewPlay") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-skel", style: { width: "84%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-skel", style: { width: "62%" } })
      ] }) })
    ] });
  }
  if (kind === "window") {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-window", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-winbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-winmeta dsh-app-center-num", children: t("starterTidyPreviewStatus") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-winbody", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-winrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-dot", "data-tone": "success" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "62%" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-winrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-dot", "data-tone": "accent" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "78%" } })
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-mini-timer", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-timer-digits dsh-app-center-num", children: "24:58" }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-timer-caption", children: t("starterPomoPreviewCaption") }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-timer-track", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-mini-timer-fill" }) })
  ] }) });
}
function StarterPreviewGrid({ t, onSelectIdea }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-starter-section", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-quick-label", children: t("starterSectionHeading") }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-starter-grid", children: STARTERS.map((starter) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-preview-card",
        onClick: () => onSelectIdea(t(starter.promptKey)),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(MiniaturePreview, { kind: starter.kind, t }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-preview-foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-preview-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-preview-name", children: t(starter.nameKey) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-preview-form dsh-app-center-num", children: t(starter.formKey) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "dsh-app-center-preview-desc", children: t(starter.descKey) })
          ] })
        ]
      },
      starter.id
    )) })
  ] });
}

// src/client/AppList.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var DISPLAY_AI_CAPABILITIES2 = [
  "agent",
  "stt",
  "tts",
  "cua",
  "schedule",
  "mcp",
  "skills"
];
function AppList({
  ctx,
  t,
  headingId,
  headingRef,
  apps,
  activeBuilds,
  loading,
  speechAvailable,
  pendingApprovals,
  notice,
  onOpenSettings,
  onStartCreate,
  onInstantCreate,
  onResumeBuild,
  onOpenDetail,
  onLaunchApp,
  onQuitApp,
  onIterateApp,
  onResolveApproval
}) {
  const [search, setSearch] = (0, import_react5.useState)("");
  const [busyAppId, setBusyAppId] = (0, import_react5.useState)(null);
  const [instantIdea, setInstantIdea] = (0, import_react5.useState)("");
  const [instantStarting, setInstantStarting] = (0, import_react5.useState)(false);
  const filteredApps = (0, import_react5.useMemo)(() => {
    const q = search.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter(
      (app) => app.name.toLowerCase().includes(q) || app.description && app.description.toLowerCase().includes(q)
    );
  }, [apps, search]);
  const handleLaunch = async (event, app) => {
    event.stopPropagation();
    setBusyAppId(app.id);
    try {
      await onLaunchApp(app);
    } finally {
      setBusyAppId(null);
    }
  };
  const handleQuit = async (event, app) => {
    event.stopPropagation();
    setBusyAppId(app.id);
    try {
      await onQuitApp(app);
    } finally {
      setBusyAppId(null);
    }
  };
  const handleIterate = (event, app) => {
    event.stopPropagation();
    onIterateApp(app);
  };
  const handleInstantSubmit = async () => {
    const trimmed = instantIdea.trim();
    if (!trimmed || instantStarting) return;
    setInstantStarting(true);
    try {
      await onInstantCreate(trimmed);
    } finally {
      setInstantStarting(false);
    }
  };
  const hasApps = apps.length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-topbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "h1",
          {
            id: headingId,
            ref: headingRef,
            tabIndex: -1,
            className: "dsh-app-center-title",
            children: t("title")
          }
        ),
        hasApps && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-title-count dsh-app-center-num", children: apps.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        hasApps && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-search", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SearchIcon, { size: 13, className: "dsh-app-center-search-icon" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: "dsh-app-center-search-input",
                value: search,
                placeholder: t("searchPlaceholder"),
                "aria-label": t("searchPlaceholder"),
                onChange: (e) => setSearch(e.target.value)
              }
            ),
            search.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-search-clear",
                "aria-label": t("searchEmptyClear"),
                title: t("searchEmptyClear"),
                onClick: () => setSearch(""),
                children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(CloseIcon, { size: 12 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
              onClick: () => onStartCreate(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PlusIcon, { size: 13 }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("newApp") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon",
            "aria-label": t("settingsTitle"),
            title: t("settingsTitle"),
            onClick: onOpenSettings,
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(GearIcon, { size: 15 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: hasApps ? "dsh-app-center-container" : "dsh-app-center-container-narrow", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        PermissionBanner,
        {
          t,
          approvals: pendingApprovals,
          onResolve: onResolveApproval
        }
      ),
      activeBuilds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-active-builds", role: "region", "aria-live": "polite", children: activeBuilds.map((build) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-active-build-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-active-build-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "span",
            {
              className: "dsh-app-center-dot",
              "data-state": build.running ? "active" : "warn",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-active-build-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-active-build-name", children: build.appName || t("studioDraftFallback") }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "span",
              {
                className: "dsh-app-center-pill",
                "data-tone": build.phase === "question" || build.phase === "approval" ? "warn" : "business",
                children: build.phase === "question" ? t("activeBuildPhaseQuestion") : build.phase === "approval" ? t("activeBuildPhaseApproval") : build.phase === "subagent" ? t("activeBuildPhaseSubagent") : build.phase === "tool" ? t("activeBuildPhaseTool") : build.phase === "thinking" ? t("activeBuildPhaseThinking") : t("activeBuildRunning")
              }
            ),
            (build.detail || build.initialPrompt || build.title) && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-active-build-meta", children: build.detail || build.initialPrompt || build.title })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
            onClick: () => onResumeBuild(build),
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("activeBuildReturn") })
          }
        )
      ] }) }, build.sessionId)) }),
      loading && !hasApps ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-loading-state", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(QuietSpinner, { size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("loadingApps") })
      ] }) : !hasApps ? (
        /* Empty State = Instant Studio + Tactile Desktop Previews */
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-instant-studio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-instant-hero", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "dsh-app-center-instant-heading", children: t("emptyStudioHeading") }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsh-app-center-instant-sub", children: t("emptyStudioSubtitle") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            IdeaComposer,
            {
              ctx,
              t,
              value: instantIdea,
              placeholder: t("emptyStudioPlaceholder"),
              submitLabel: t("emptyStudioSubmit"),
              submittingLabel: t("emptyStudioStarting"),
              submitting: instantStarting,
              speechAvailable,
              onChange: setInstantIdea,
              onSubmit: () => void handleInstantSubmit()
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(StarterPreviewGrid, { t, onSelectIdea: (idea) => onStartCreate(idea) })
        ] })
      ) : filteredApps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-search-empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: t("searchEmptyTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: () => setSearch(""),
            children: t("searchEmptyClear")
          }
        )
      ] }) : (
        /* Populated State = Version B 2-Column Shadow-Ring App Library */
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-app-grid", children: filteredApps.map((app) => {
          const iconUrl = resolveAppIconUrl(app);
          const aiCaps = DISPLAY_AI_CAPABILITIES2.filter((key) => Boolean(app.capabilities?.[key]));
          const formLabel = t(`formFactor_${app.formFactor || "window"}`);
          const formMeta = app.primaryShortcut ? `${formLabel} \xB7 ${app.primaryShortcut}` : formLabel;
          const isBusy = busyAppId === app.id;
          return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "article",
            {
              className: "dsh-app-center-app-card",
              onClick: () => onOpenDetail(app.id),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-app-card-top", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-squircle", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AppFallbackIcon, { size: 21 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-app-info", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-app-name-row", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "dsh-app-center-app-name", title: app.name, children: app.name }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-form-meta dsh-app-center-num", children: formMeta })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                      disabled: isBusy,
                      "aria-busy": isBusy || void 0,
                      onClick: (e) => void handleLaunch(e, app),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PlayIcon, { size: 11 }),
                        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: isBusy ? t("openingApp") : app.running ? t("focusApp") : t("openApp") })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsh-app-center-app-desc", title: app.description, children: app.description || t("noDescription") }),
                aiCaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsh-app-center-chip-row", children: aiCaps.map((cap) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-chip",
                    "data-risk": HIGH_RISK_CAPABILITIES.includes(cap) ? "high" : void 0,
                    children: t(`cap_${cap}`)
                  },
                  cap
                )) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-app-foot", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsh-app-center-status-inline", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-dot",
                        "data-state": app.running ? "active" : app.bundleInstalled ? "online" : "idle",
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: app.running ? t("runningBadge") : app.bundleInstalled ? t("packagedBadge") : t("draftBadge") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsh-app-center-app-foot-actions", children: [
                    app.running && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                        disabled: isBusy,
                        onClick: (e) => void handleQuit(e, app),
                        children: t("quitApp")
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                        disabled: isBusy,
                        onClick: (e) => handleIterate(e, app),
                        children: t("chatModify")
                      }
                    )
                  ] })
                ] })
              ]
            },
            app.id
          );
        }) })
      )
    ] }) })
  ] });
}

// src/client/CreateStudio.tsx
var import_react9 = require("react");

// src/client/SessionApprovalCard.tsx
var import_react6 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
function resolveApprovalReason(ctx, approval, t) {
  if (approval.displayReason !== void 0 && approval.displayReason !== null) {
    try {
      const resolved = ctx.locale?.resolveText?.(approval.displayReason);
      if (typeof resolved === "string" && resolved.trim().length > 0) {
        return resolved.trim();
      }
    } catch {
    }
    if (typeof approval.displayReason === "string" && approval.displayReason.trim().length > 0) {
      return approval.displayReason.trim();
    }
  }
  if (typeof approval.reason === "string" && approval.reason.trim().length > 0) {
    return approval.reason.trim();
  }
  return t("sessionApprovalFallbackReason");
}
function SessionApprovalCard({
  ctx,
  t,
  approval,
  onOpenFullSession,
  onResolved
}) {
  const [busyOutcome, setBusyOutcome] = (0, import_react6.useState)(null);
  const [errorText, setErrorText] = (0, import_react6.useState)(null);
  const handleAnswer = async (outcome) => {
    if (!approval || !approval.answerable || busyOutcome !== null) return;
    setBusyOutcome(outcome);
    setErrorText(null);
    try {
      await approval.answer(outcome);
      onResolved?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorText(formatText(t, "sessionApprovalError", { error: msg }));
    } finally {
      setBusyOutcome(null);
    }
  };
  if (!approval) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "section",
      {
        className: "dsh-app-center-tray dsh-app-center-approval-tray",
        role: "alert",
        "aria-live": "polite",
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-approval-card-inner", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsh-app-center-approval-meta-row", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ShieldAlertIcon, { size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("sessionApprovalBadge") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsh-app-center-approval-reason", children: t("sessionApprovalRemoteNotice") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-approval-card-foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {}),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                onClick: onOpenFullSession,
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("sessionApprovalGoApprove") })
              }
            )
          ] })
        ] })
      }
    );
  }
  const reasonText = resolveApprovalReason(ctx, approval, t);
  const isBusy = busyOutcome !== null;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "section",
    {
      className: "dsh-app-center-tray dsh-app-center-approval-tray",
      role: "alert",
      "aria-live": "polite",
      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-approval-card-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-approval-meta-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ShieldAlertIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("sessionApprovalBadge") })
            ] }),
            approval.toolName && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-mono", children: approval.toolName })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: onOpenFullSession,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ExternalLinkIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("studioViewFullSession") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsh-app-center-approval-reason", children: reasonText }),
        errorText && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", style: { margin: 0 }, children: errorText }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-approval-card-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
              disabled: isBusy || !approval.answerable,
              onClick: () => void handleAnswer("rejected"),
              children: [
                busyOutcome === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(QuietSpinner, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: busyOutcome === "rejected" ? t("sessionApprovalResolving") : t("sessionApprovalReject") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
              disabled: isBusy || !approval.answerable,
              onClick: () => void handleAnswer("allowed-once"),
              children: [
                busyOutcome === "allowed-once" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(QuietSpinner, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: busyOutcome === "allowed-once" ? t("sessionApprovalResolving") : t("sessionApprovalAllowOnce") })
              ]
            }
          )
        ] })
      ] })
    }
  );
}

// src/client/TimelineView.tsx
var import_react7 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
var VALID_STATUSES = /* @__PURE__ */ new Set(["pending", "active", "paused", "blocked", "done", "retired"]);
var PROGRESS_PARTS = ["done", "active", "pending", "blocked"];
function isRecord(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function asStatus(v) {
  return typeof v === "string" && VALID_STATUSES.has(v) ? v : "pending";
}
function asDone(v) {
  if (Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && Number.isFinite(v[0]) && v[0] >= 0 && typeof v[1] === "number" && Number.isFinite(v[1]) && v[1] > 0) {
    return [v[0], v[1]];
  }
  return [0, 1];
}
function parseTimelinePayload(raw) {
  if (!isRecord(raw) || !Array.isArray(raw.trees)) return null;
  const trees = [];
  for (const rawTree of raw.trees) {
    if (!isRecord(rawTree) || typeof rawTree.id !== "string") continue;
    const tasks = [];
    if (Array.isArray(rawTree.tasks)) {
      for (const rawTask of rawTree.tasks) {
        if (!isRecord(rawTask) || typeof rawTask.id !== "string" || typeof rawTask.title !== "string") {
          continue;
        }
        tasks.push({
          id: rawTask.id,
          parent: typeof rawTask.parent === "string" ? rawTask.parent : null,
          title: rawTask.title,
          description: typeof rawTask.description === "string" ? rawTask.description : "",
          status: asStatus(rawTask.status),
          done: asDone(rawTask.done),
          timeShare: typeof rawTask.timeShare === "number" && rawTask.timeShare > 0 ? rawTask.timeShare : 1,
          remaining: typeof rawTask.remaining === "number" && rawTask.remaining >= 0 ? rawTask.remaining : void 0,
          mode: rawTask.mode === "parallel" ? "parallel" : "serial",
          note: typeof rawTask.note === "string" ? rawTask.note : "",
          details: typeof rawTask.details === "string" ? rawTask.details : ""
        });
      }
    }
    trees.push({
      id: rawTree.id,
      title: typeof rawTree.title === "string" ? rawTree.title : void 0,
      tasks,
      createdAt: typeof rawTree.createdAt === "number" ? rawTree.createdAt : void 0
    });
  }
  return {
    trees,
    activeTreeId: typeof raw.activeTreeId === "string" ? raw.activeTreeId : null,
    error: typeof raw.error === "string" ? raw.error : null
  };
}
function remainderKey(status) {
  return status === "active" || status === "blocked" ? status : "pending";
}
function measureTasks(tasks) {
  const children = /* @__PURE__ */ new Map();
  for (const task of tasks) {
    if (task.status === "retired") continue;
    const list = children.get(task.parent);
    if (list) list.push(task);
    else children.set(task.parent, [task]);
  }
  const result = /* @__PURE__ */ new Map();
  const visited = /* @__PURE__ */ new Set();
  const visit = (id, mode) => {
    if (visited.has(id)) return void 0;
    visited.add(id);
    const rows = children.get(id);
    if (!rows || rows.length === 0) return void 0;
    const values = rows.map((task) => {
      const donePair = task.done ?? [0, 1];
      const childMeasure = visit(task.id, task.mode ?? "serial");
      if (childMeasure) {
        result.set(task.id, childMeasure);
        return { task, measure: childMeasure };
      }
      const progress2 = task.status === "done" ? 1 : Math.min(1, donePair[0] / donePair[1]);
      const parts2 = { done: progress2, active: 0, pending: 0, blocked: 0 };
      parts2[remainderKey(task.status)] = 1 - progress2;
      const leaf = {
        progress: progress2,
        status: task.status,
        remaining: task.status === "done" ? 0 : task.remaining ?? null,
        parts: parts2
      };
      result.set(task.id, leaf);
      return { task, measure: leaf };
    });
    const largest = Math.max(...rows.map((r) => r.timeShare ?? 1));
    const totalWeight = values.reduce((sum, { task }) => sum + (task.timeShare ?? 1) / largest, 0);
    const states = values.map(({ measure }) => measure.status);
    const status = states.every((s) => s === "done") ? "done" : states.includes("active") ? "active" : states.includes("blocked") ? "blocked" : states.includes("paused") ? "paused" : "pending";
    const progress = status === "done" ? 1 : Math.min(
      0.9999,
      values.reduce(
        (sum, { task, measure }) => sum + (task.timeShare ?? 1) / largest * measure.progress,
        0
      ) / Math.max(1e-4, totalWeight)
    );
    const durations = values.map(({ measure }) => measure.remaining ?? 0);
    const remaining = values.some(({ measure }) => measure.remaining === null) ? null : mode === "parallel" ? Math.max(...durations) : durations.reduce((sum, d) => sum + d, 0);
    const parts = { done: progress, active: 0, pending: 0, blocked: 0 };
    for (const { task, measure } of values) {
      const share = (task.timeShare ?? 1) / largest / Math.max(1e-4, totalWeight);
      for (const key of PROGRESS_PARTS) {
        parts[key] += share * measure.parts[key];
      }
    }
    parts.done = progress;
    const rest = parts.active + parts.pending + parts.blocked;
    if (rest > 0) {
      for (const k of ["active", "pending", "blocked"]) {
        parts[k] = parts[k] / rest * (1 - progress);
      }
    } else {
      parts[remainderKey(status)] = 1 - progress;
    }
    const node = { progress, status, remaining, parts };
    result.set(id, node);
    return node;
  };
  visit(null, "serial");
  return result;
}
function statusLabelKey(status) {
  switch (status) {
    case "active":
      return "timelineStatusActive";
    case "done":
      return "timelineStatusDone";
    case "blocked":
      return "timelineStatusBlocked";
    case "paused":
      return "timelineStatusPaused";
    case "retired":
      return "timelineStatusRetired";
    default:
      return "timelineStatusPending";
  }
}
var NOOP_SUBSCRIBE = () => () => {
};
var EMPTY_SNAPSHOT = () => void 0;
function useSessionTimelineProjection(ctx, sessionId, fallbackTimeline) {
  const sessions = getClientService(ctx, "sessions");
  const list = sessions?.list;
  const listSnapshot = (0, import_react7.useSyncExternalStore)(
    (0, import_react7.useCallback)((listener) => list ? list.subscribe(listener) : () => {
    }, [list]),
    (0, import_react7.useCallback)(() => list ? list.getSnapshot() : void 0, [list])
  );
  const face = (0, import_react7.useMemo)(() => {
    try {
      return sessions?.binding?.(sessionId)?.session.projections.faceOf("timeline");
    } catch {
      return void 0;
    }
  }, [sessions, sessionId, listSnapshot]);
  const liveRaw = (0, import_react7.useSyncExternalStore)(
    (0, import_react7.useCallback)((listener) => face ? face.subscribe(listener) : NOOP_SUBSCRIBE(), [face]),
    (0, import_react7.useCallback)(() => face ? face.getSnapshot() : EMPTY_SNAPSHOT(), [face])
  );
  const publishedRaw = listSnapshot?.projectionsBySession?.[sessionId]?.values?.timeline;
  const liveRunning = listSnapshot?.byId?.[sessionId]?.running;
  const raw = liveRaw ?? publishedRaw ?? fallbackTimeline;
  const view = (0, import_react7.useMemo)(() => parseTimelinePayload(raw), [raw]);
  return { view, liveRunning };
}
function TimelineView({
  ctx,
  t,
  sessionId,
  running,
  fallbackTimeline,
  suppressEmptyWorkingPill = false
}) {
  const { view, liveRunning } = useSessionTimelineProjection(ctx, sessionId, fallbackTimeline);
  const [collapsedIds, setCollapsedIds] = (0, import_react7.useState)(() => /* @__PURE__ */ new Set());
  const effectiveRunning = liveRunning ?? running;
  const activeTree = (0, import_react7.useMemo)(() => {
    if (!view || view.trees.length === 0) return null;
    if (view.activeTreeId) {
      const match = view.trees.find((tr) => tr.id === view.activeTreeId);
      if (match) return match;
    }
    return view.trees[view.trees.length - 1] ?? null;
  }, [view]);
  const activeTasks = (0, import_react7.useMemo)(
    () => activeTree ? activeTree.tasks.filter((task) => task.status !== "retired") : [],
    [activeTree]
  );
  const measures = (0, import_react7.useMemo)(() => measureTasks(activeTasks), [activeTasks]);
  const childrenByParent = (0, import_react7.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const task of activeTasks) {
      const list = map.get(task.parent);
      if (list) list.push(task);
      else map.set(task.parent, [task]);
    }
    return map;
  }, [activeTasks]);
  const leafCounts = (0, import_react7.useMemo)(() => {
    const cache = /* @__PURE__ */ new Map();
    const count = (taskId) => {
      const cached = cache.get(taskId);
      if (cached) return cached;
      const kids = childrenByParent.get(taskId) ?? [];
      if (kids.length === 0) {
        const self = activeTasks.find((item) => item.id === taskId);
        const val2 = { done: self?.status === "done" ? 1 : 0, total: 1 };
        cache.set(taskId, val2);
        return val2;
      }
      let done = 0;
      let total = 0;
      for (const kid of kids) {
        const sub = count(kid.id);
        done += sub.done;
        total += sub.total;
      }
      const val = { done, total };
      cache.set(taskId, val);
      return val;
    };
    let allDone = 0;
    let allTotal = 0;
    for (const task of activeTasks) {
      const kids = childrenByParent.get(task.id) ?? [];
      if (kids.length === 0) {
        allTotal += 1;
        if (task.status === "done") allDone += 1;
      }
      count(task.id);
    }
    return { cache, allDone, allTotal };
  }, [activeTasks, childrenByParent]);
  const toggleCollapse = (0, import_react7.useCallback)((taskId) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  }, []);
  if (!activeTree || activeTasks.length === 0) {
    if (effectiveRunning) {
      if (suppressEmptyWorkingPill) return null;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-inline-working", role: "status", "aria-live": "polite", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(QuietSpinner, { size: 13 }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("studioWorkingInline") })
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsh-app-center-idle-note", children: t("timelineIdleEmptyDesc") });
  }
  const rootMeasure = measures.get(null) ?? {
    progress: 0,
    status: effectiveRunning ? "active" : "pending",
    remaining: null,
    parts: { done: 0, active: 0, pending: 1, blocked: 0 }
  };
  const overallPct = Math.round(rootMeasure.progress * 100);
  const shimmerWidth = Math.min(1, rootMeasure.parts.done + rootMeasure.parts.active);
  const topLevel = childrenByParent.get(null) ?? [];
  const loneRoot = topLevel.length === 1 ? topLevel[0] : void 0;
  const shouldUnwrap = loneRoot !== void 0 && (childrenByParent.get(loneRoot.id)?.length ?? 0) > 0 && activeTree.title !== void 0 && loneRoot.title.trim() === activeTree.title.trim();
  const roots = shouldUnwrap ? childrenByParent.get(loneRoot.id) ?? [] : topLevel;
  const renderStepGlyph = (status) => {
    if (status === "done") {
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-step-icon", "data-status": "done", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CheckIcon, { size: 11 }) });
    }
    if (status === "active") {
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-step-icon", "data-status": "active", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(QuietSpinner, { size: 13 }) });
    }
    if (status === "blocked" || status === "paused") {
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-step-icon", "data-status": status, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "span",
        {
          className: "dsh-app-center-dot",
          "data-state": status === "blocked" ? "error" : "warn"
        }
      ) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-step-icon", "data-status": "pending", "aria-hidden": "true" });
  };
  const renderTask = (task, depth, inParallelLane = false) => {
    const kids = childrenByParent.get(task.id) ?? [];
    const isGroup = kids.length > 0;
    const measure = measures.get(task.id) ?? {
      progress: task.status === "done" ? 1 : 0,
      status: task.status,
      remaining: task.remaining ?? null,
      parts: { done: 0, active: 0, pending: 1, blocked: 0 }
    };
    const status = measure.status;
    const collapsed = isGroup && collapsedIds.has(task.id);
    const subCounts = leafCounts.cache.get(task.id);
    const parallelKids = isGroup && task.mode === "parallel" && kids.length > 1;
    const showNote = !isGroup && Boolean(task.note) && (status === "active" || status === "blocked" || status === "paused");
    const rowInner = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      renderStepGlyph(status),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-primary", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "span",
            {
              className: isGroup || status === "active" ? "dsh-app-center-step-title dsh-app-center-step-title-strong" : "dsh-app-center-step-title",
              title: task.title,
              children: task.title
            }
          ),
          isGroup && task.mode === "parallel" && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BranchIcon, { size: 10 }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("timelineParallelTag") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-app-center-step-meta", children: [
            !isGroup && (status === "blocked" || status === "paused") && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "span",
              {
                className: "dsh-app-center-pill",
                "data-tone": status === "blocked" ? "error" : "warn",
                children: t(statusLabelKey(status))
              }
            ),
            isGroup && subCounts && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
              subCounts.done,
              "/",
              subCounts.total
            ] }),
            isGroup && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "span",
              {
                className: "dsh-app-center-step-caret",
                "data-open": !collapsed ? "true" : void 0,
                "aria-hidden": "true",
                children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ChevronRightIcon, { size: 12 })
              }
            )
          ] })
        ] }),
        showNote && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-step-note", title: task.note, children: task.note })
      ] })
    ] });
    const rowElement = isGroup ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-step-row dsh-app-center-step-row-btn",
        "data-status": status === "active" && depth > 0 ? "active" : status === "blocked" ? "blocked" : void 0,
        "aria-expanded": !collapsed,
        "aria-label": `${task.title} (${t(collapsed ? "timelineExpand" : "timelineCollapse")})`,
        onClick: () => toggleCollapse(task.id),
        children: rowInner
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-step-row", "data-status": status, children: rowInner });
    const renderedKids = kids.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-collapse", "data-open": !collapsed ? "true" : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-collapse-body", children: parallelKids ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-step-parallel-grid", children: kids.map((child, idx) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-lane", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-lane-caption", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BranchIcon, { size: 10 }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: formatText(t, "timelineParallelBranch", { index: idx + 1 }) })
      ] }),
      renderTask(child, depth + 1, true)
    ] }, child.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-step-children", children: kids.map((child) => renderTask(child, depth + 1, false)) }) }) }) : null;
    if (inParallelLane) {
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        rowElement,
        renderedKids
      ] }, task.id);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-group", children: [
      rowElement,
      renderedKids
    ] }, task.id);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-wrap", role: "region", "aria-label": t("timelineTitle"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-overview", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-step-overview-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-step-plan-title", title: activeTree.title || t("timelineTitle"), children: activeTree.title || t("timelineTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-app-center-num", children: [
          formatText(t, "timelineProgressSteps", {
            done: leafCounts.allDone,
            total: leafCounts.allTotal
          }),
          " \xB7 ",
          overallPct,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "div",
        {
          className: "dsh-app-center-progress-track",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": overallPct,
          "aria-label": activeTree.title || t("timelineTitle"),
          children: [
            PROGRESS_PARTS.map((part) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "span",
              {
                className: "dsh-app-center-progress-seg",
                "data-part": part,
                style: { width: `${Math.max(0, Math.min(1, rootMeasure.parts[part])) * 100}%` }
              },
              part
            )),
            (rootMeasure.status === "active" || effectiveRunning) && shimmerWidth > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "span",
              {
                className: "dsh-app-center-progress-shimmer",
                style: { width: `${shimmerWidth * 100}%` }
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-step-list", role: "tree", "aria-label": t("timelineTitle"), children: roots.map((root) => renderTask(root, 0, false)) })
  ] });
}

// src/client/VisualAskCard.tsx
var import_react8 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var LOGICAL_PREVIEW_WIDTH = 900;
function getInlineHtml(visual, directHtml) {
  if (typeof directHtml === "string" && directHtml.trim().length > 0) return directHtml;
  if (typeof visual?.html === "string" && visual.html.trim().length > 0) return visual.html;
  return void 0;
}
function getVisualPath(visual, directPath) {
  if (typeof directPath === "string" && directPath.trim().length > 0) return directPath.trim();
  if (typeof visual?.path === "string" && visual.path.trim().length > 0) return visual.path.trim();
  return void 0;
}
function ScaledPrototypeFrame({
  html,
  title,
  variant = "card",
  fitMode = "fit"
}) {
  const containerRef = (0, import_react8.useRef)(null);
  const [size, setSize] = (0, import_react8.useState)({ width: 0, height: 0 });
  (0, import_react8.useEffect)(() => {
    const el = containerRef.current;
    if (!el) return void 0;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      setSize(
        (prev) => Math.abs(prev.width - rect.width) < 1 && Math.abs(prev.height - rect.height) < 1 ? prev : { width: rect.width, height: rect.height }
      );
    };
    measure();
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const shouldScale = fitMode === "fit" && size.width > 0 && size.width < LOGICAL_PREVIEW_WIDTH;
  const scale = shouldScale ? size.width / LOGICAL_PREVIEW_WIDTH : 1;
  const iframeStyle = shouldScale ? {
    width: `${LOGICAL_PREVIEW_WIDTH}px`,
    height: `${Math.max(240, Math.ceil((size.height || 240) / scale))}px`,
    transform: `scale(${scale})`
  } : {
    width: "100%",
    height: "100%"
  };
  const viewportClass = [
    "dsh-app-center-scaled-viewport",
    variant === "tall" ? "dsh-app-center-scaled-viewport-tall" : "",
    variant === "compare" ? "dsh-app-center-scaled-viewport-compare" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { ref: containerRef, className: viewportClass, "data-mode": fitMode, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    "iframe",
    {
      className: "dsh-app-center-scaled-iframe",
      style: iframeStyle,
      sandbox: "allow-scripts",
      srcDoc: html,
      title
    }
  ) });
}
function PrototypeFrame({ t, title, state, tall = false, onZoom }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
    "div",
    {
      className: "dsh-app-center-visual-frame-box",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-visual-frame-toolbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: title }),
          state?.status === "ready" && state.html && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: (e) => {
                e.stopPropagation();
                onZoom(title, state.html);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ExpandIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t("askZoomIn") })
              ]
            }
          )
        ] }),
        !state || state.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: t("askLoadingVisual") }) : state.status === "error" || !state.html ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: formatText(t, "askVisualLoadError", { error: state.error ?? "empty" }) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          ScaledPrototypeFrame,
          {
            html: state.html,
            title,
            variant: tall ? "tall" : "card",
            fitMode: "fit"
          }
        )
      ]
    }
  );
}
function VisualAskCard({
  ctx,
  t,
  ask,
  appId,
  speechAvailable,
  onSubmitted
}) {
  const [stepIndex, setStepIndex] = (0, import_react8.useState)(0);
  const [activeTabIdx, setActiveTabIdx] = (0, import_react8.useState)(0);
  const [selections, setSelections] = (0, import_react8.useState)({});
  const [customNotes, setCustomNotes] = (0, import_react8.useState)({});
  const [visualCache, setVisualCache] = (0, import_react8.useState)({});
  const [submitting, setSubmitting] = (0, import_react8.useState)(false);
  const [errorText, setErrorText] = (0, import_react8.useState)(null);
  const [zoomed, setZoomed] = (0, import_react8.useState)(null);
  const [compareOpen, setCompareOpen] = (0, import_react8.useState)(false);
  const [compareFitMode, setCompareFitMode] = (0, import_react8.useState)("fit");
  const lightboxRef = (0, import_react8.useRef)(null);
  const compareRef = (0, import_react8.useRef)(null);
  const lightboxTitleId = (0, import_react8.useId)();
  const compareTitleId = (0, import_react8.useId)();
  (0, import_react8.useEffect)(() => {
    setStepIndex(0);
    setActiveTabIdx(0);
    setSelections({});
    setCustomNotes({});
    setSubmitting(false);
    setErrorText(null);
    setZoomed(null);
    setCompareOpen(false);
    setCompareFitMode("fit");
  }, [ask.key]);
  (0, import_react8.useEffect)(() => {
    setActiveTabIdx(0);
  }, [stepIndex]);
  (0, import_react8.useEffect)(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (zoomed && !dialog.open) dialog.showModal();
    if (!zoomed && dialog.open) dialog.close();
  }, [zoomed]);
  (0, import_react8.useEffect)(() => {
    const dialog = compareRef.current;
    if (!dialog) return;
    if (compareOpen && !dialog.open) dialog.showModal();
    if (!compareOpen && dialog.open) dialog.close();
  }, [compareOpen]);
  const pathsToFetch = (0, import_react8.useMemo)(() => {
    const paths = /* @__PURE__ */ new Set();
    for (const q of ask.questions) {
      const qDirect = q.html;
      const qInline = getInlineHtml(q.visual, qDirect);
      const qPath = getVisualPath(q.visual, q.visualPath);
      if (!qInline && qPath) paths.add(qPath);
      for (const opt of q.options ?? []) {
        const optDirect = opt.html;
        const optInline = getInlineHtml(opt.visual, optDirect);
        const optPath = getVisualPath(opt.visual, opt.visualPath);
        if (!optInline && optPath) paths.add(optPath);
      }
    }
    return [...paths];
  }, [ask]);
  (0, import_react8.useEffect)(() => {
    let cancelled = false;
    for (const visualPath of pathsToFetch) {
      setVisualCache((prev) => {
        if (prev[visualPath]) return prev;
        return { ...prev, [visualPath]: { status: "loading" } };
      });
      void callAppCenterRpc(ctx, "readVisualFile", {
        sessionId: ask.sessionId,
        ...appId ? { appId } : {},
        visualPath
      }).then((res) => {
        if (cancelled) return;
        setVisualCache((prev) => ({
          ...prev,
          [visualPath]: { status: "ready", html: res.html }
        }));
      }).catch((err) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        setVisualCache((prev) => ({
          ...prev,
          [visualPath]: { status: "error", error: msg }
        }));
      });
    }
    return () => {
      cancelled = true;
    };
  }, [ctx, ask.sessionId, appId, pathsToFetch]);
  const resolveVisualState = (0, import_react8.useCallback)(
    (visual, directPath, directHtml) => {
      const inline = getInlineHtml(visual, directHtml);
      if (inline) return { status: "ready", html: inline };
      if (visual?.error) return { status: "error", error: visual.error };
      const p = getVisualPath(visual, directPath);
      if (!p) return void 0;
      return visualCache[p] ?? { status: "loading" };
    },
    [visualCache]
  );
  const questions = ask.questions;
  const currentQuestion = questions[stepIndex] ?? questions[0];
  if (!currentQuestion) return null;
  const currentSelected = selections[currentQuestion.id] ?? [];
  const currentCustom = customNotes[currentQuestion.id] ?? "";
  const isMulti = Boolean(currentQuestion.multiSelect);
  const toggleOption = (label) => {
    setErrorText(null);
    setSelections((prev) => {
      const cur = prev[currentQuestion.id] ?? [];
      if (isMulti) {
        const exists = cur.includes(label);
        return {
          ...prev,
          [currentQuestion.id]: exists ? cur.filter((x) => x !== label) : [...cur, label]
        };
      }
      return {
        ...prev,
        [currentQuestion.id]: [label]
      };
    });
  };
  const updateCustom = (value) => {
    setErrorText(null);
    setCustomNotes((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };
  const appendVoiceCustom = (text) => {
    setErrorText(null);
    setCustomNotes((prev) => {
      const cur = (prev[currentQuestion.id] ?? "").trim();
      return { ...prev, [currentQuestion.id]: cur ? `${cur} ${text}` : text };
    });
  };
  const questionDirectHtml = currentQuestion.html;
  const questionVisualState = resolveVisualState(
    currentQuestion.visual,
    currentQuestion.visualPath,
    questionDirectHtml
  );
  const options = currentQuestion.options ?? [];
  const optionVisualStates = options.map(
    (opt) => resolveVisualState(opt.visual, opt.visualPath, opt.html)
  );
  const hasOptionVisuals = optionVisualStates.some((st) => st !== void 0);
  const comparableItems = options.map((opt, idx) => ({ opt, state: optionVisualStates[idx] })).filter((entry) => entry.state !== void 0);
  const hasAnyVisual = questionVisualState !== void 0 || hasOptionVisuals;
  const canProceedCurrent = currentSelected.length > 0 || currentCustom.trim().length > 0 || options.length === 0;
  const handleSubmitAll = async () => {
    if (!canProceedCurrent) {
      setErrorText(t("askSelectRequired"));
      return;
    }
    setSubmitting(true);
    setErrorText(null);
    try {
      const answers = questions.map((q) => {
        const picked = selections[q.id] ?? [];
        const custom = (customNotes[q.id] ?? "").trim();
        return {
          id: q.id,
          selected: picked,
          ...custom ? { custom } : {}
        };
      });
      ask.resolve({ answers });
      onSubmitted?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorText(formatText(t, "askSubmitError", { error: msg }));
      setSubmitting(false);
    }
  };
  const handleLetAiDecide = () => {
    if (submitting) return;
    setSubmitting(true);
    setErrorText(null);
    try {
      const directive = t("askLetAiDecidePayload");
      const answers = questions.map((q) => ({
        id: q.id,
        selected: [],
        custom: directive
      }));
      ask.resolve({ answers });
      onSubmitted?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorText(formatText(t, "askSubmitError", { error: msg }));
      setSubmitting(false);
    }
  };
  const renderOptions = () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    "div",
    {
      className: hasOptionVisuals ? "dsh-app-center-ask-option-grid" : "dsh-app-center-ask-option-list",
      children: options.map((opt, idx) => {
        const selected = currentSelected.includes(opt.label);
        const optVisual = optionVisualStates[idx];
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "div",
          {
            role: isMulti ? "checkbox" : "radio",
            "aria-checked": selected,
            tabIndex: 0,
            className: "dsh-app-center-ask-option-card",
            "data-selected": selected ? "true" : void 0,
            onClick: () => toggleOption(opt.label),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleOption(opt.label);
              }
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-option-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-ask-option-label", children: opt.label }),
                  opt.description && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-app-center-ask-option-desc", children: opt.description })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-ask-check",
                    "data-multi": isMulti ? "true" : void 0,
                    "data-selected": selected ? "true" : void 0,
                    "aria-hidden": "true",
                    children: selected && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CheckIcon, { size: 11 })
                  }
                )
              ] }),
              optVisual && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                PrototypeFrame,
                {
                  t,
                  title: opt.label,
                  state: optVisual,
                  onZoom: (title, html) => setZoomed({ title, html })
                }
              )
            ]
          },
          opt.label
        );
      })
    }
  );
  const effectiveLayout = currentQuestion.visualLayout === "tabs" && hasOptionVisuals ? "tabs" : currentQuestion.visualLayout === "split" || questionVisualState !== void 0 && !hasOptionVisuals ? "split" : "grid";
  const renderTabsView = () => {
    const safeIdx = Math.min(activeTabIdx, Math.max(0, options.length - 1));
    const activeOpt = options[safeIdx];
    const activeVisual = optionVisualStates[safeIdx];
    if (!activeOpt) return null;
    const selected = currentSelected.includes(activeOpt.label);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-option-list", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-tabstrip", role: "tablist", children: options.map((opt, idx) => {
        const isPicked = currentSelected.includes(opt.label);
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": idx === safeIdx,
            className: "dsh-app-center-tab",
            onClick: () => setActiveTabIdx(idx),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: opt.label }),
              isPicked && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CheckIcon, { size: 11 })
            ]
          },
          opt.label
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "div",
        {
          role: isMulti ? "checkbox" : "radio",
          "aria-checked": selected,
          tabIndex: 0,
          className: "dsh-app-center-ask-option-card",
          "data-selected": selected ? "true" : void 0,
          onClick: () => toggleOption(activeOpt.label),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleOption(activeOpt.label);
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-option-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-ask-option-label", children: activeOpt.label }),
                activeOpt.description && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-app-center-ask-option-desc", children: activeOpt.description })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "span",
                {
                  className: "dsh-app-center-ask-check",
                  "data-multi": isMulti ? "true" : void 0,
                  "data-selected": selected ? "true" : void 0,
                  "aria-hidden": "true",
                  children: selected && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CheckIcon, { size: 11 })
                }
              )
            ] }),
            activeVisual && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              PrototypeFrame,
              {
                t,
                title: activeOpt.label,
                state: activeVisual,
                tall: true,
                onZoom: (title, html) => setZoomed({ title, html })
              }
            )
          ]
        }
      )
    ] });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "dsh-app-center-ask-section", "aria-live": "polite", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-meta-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: currentQuestion.header || t("askNeedConfirm") }),
        hasAnyVisual && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-pill", children: t("askVisualBadge") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-pill", children: isMulti ? t("askMultiSelectHint") : t("askSingleSelectHint") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-nav", children: [
        comparableItems.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: () => setCompareOpen(true),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ExpandIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t("askCompareAll") })
            ]
          }
        ),
        questions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: formatText(t, "askStepProgress", {
          current: stepIndex + 1,
          total: questions.length
        }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-title-block", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { className: "dsh-app-center-ask-question", children: currentQuestion.question }),
      currentQuestion.detail && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-app-center-ask-detail", children: currentQuestion.detail })
    ] }),
    effectiveLayout === "tabs" ? renderTabsView() : effectiveLayout === "split" && questionVisualState ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-split", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        PrototypeFrame,
        {
          t,
          title: currentQuestion.header || t("askZoomTitle"),
          state: questionVisualState,
          tall: true,
          onZoom: (title, html) => setZoomed({ title, html })
        }
      ),
      renderOptions()
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      questionVisualState && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        PrototypeFrame,
        {
          t,
          title: currentQuestion.header || t("askZoomTitle"),
          state: questionVisualState,
          tall: true,
          onZoom: (title, html) => setZoomed({ title, html })
        }
      ),
      options.length > 0 && renderOptions()
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-custom-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "input",
        {
          type: "text",
          className: "dsh-app-center-steer-input",
          value: currentCustom,
          placeholder: t("askCustomPlaceholder"),
          onChange: (e) => updateCustom(e.target.value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        VoiceHoldButton,
        {
          ctx,
          t,
          speechAvailable,
          compact: true,
          disabled: submitting,
          onTranscript: appendVoiceCustom
        }
      )
    ] }),
    errorText && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: errorText }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-footer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-ask-nav", children: [
        questions.length > 1 && stepIndex > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle",
            disabled: submitting,
            onClick: () => setStepIndex((i) => Math.max(0, i - 1)),
            children: t("askPrev")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",
            disabled: submitting,
            onClick: handleLetAiDecide,
            children: t("askLetAiDecide")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-ask-nav", children: questions.length > 1 && stepIndex < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-primary",
          disabled: !canProceedCurrent,
          onClick: () => setStepIndex((i) => Math.min(questions.length - 1, i + 1)),
          children: t("askNext")
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-primary",
          disabled: submitting || !canProceedCurrent,
          onClick: () => void handleSubmitAll(),
          children: submitting ? t("askSubmitting") : t("askSubmit")
        }
      ) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "dialog",
      {
        ref: lightboxRef,
        className: "dsh-app-center-dialog dsh-app-center-dialog-lightbox",
        "aria-modal": "true",
        "aria-labelledby": lightboxTitleId,
        onCancel: (event) => {
          event.preventDefault();
          setZoomed(null);
        },
        onClick: (event) => {
          if (event.target === event.currentTarget) setZoomed(null);
        },
        children: zoomed && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-dialog-header", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { id: lightboxTitleId, className: "dsh-app-center-dialog-title", children: zoomed.title }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-icon-button",
                "aria-label": t("dialogClose"),
                title: t("dialogClose"),
                onClick: () => setZoomed(null),
                children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CloseIcon, { size: 16 })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            "iframe",
            {
              className: "dsh-app-center-lightbox-iframe",
              sandbox: "allow-scripts",
              srcDoc: zoomed.html,
              title: zoomed.title
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "dialog",
      {
        ref: compareRef,
        className: "dsh-app-center-dialog dsh-app-center-dialog-lightbox",
        "aria-modal": "true",
        "aria-labelledby": compareTitleId,
        onCancel: (event) => {
          event.preventDefault();
          setCompareOpen(false);
        },
        onClick: (event) => {
          if (event.target === event.currentTarget) setCompareOpen(false);
        },
        children: compareOpen && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-dialog-header", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { id: compareTitleId, className: "dsh-app-center-dialog-title", children: t("askCompareTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-dialog-header-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                  onClick: () => setCompareFitMode((prev) => prev === "fit" ? "actual" : "fit"),
                  children: compareFitMode === "fit" ? t("askCompareActual") : t("askCompareFit")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-icon-button",
                  "aria-label": t("dialogClose"),
                  title: t("dialogClose"),
                  onClick: () => setCompareOpen(false),
                  children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CloseIcon, { size: 16 })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-compare-body", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-compare-grid", children: comparableItems.map(({ opt, state }) => {
            const selected = currentSelected.includes(opt.label);
            return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
              "div",
              {
                className: "dsh-app-center-compare-pane",
                "data-selected": selected ? "true" : void 0,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-compare-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-compare-title", title: opt.label, children: opt.label }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: selected ? "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm" : "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                        onClick: () => toggleOption(opt.label),
                        children: [
                          selected && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CheckIcon, { size: 11 }),
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: selected ? t("askSelectedOption") : t("askSelectThisOption") })
                        ]
                      }
                    )
                  ] }),
                  !state || state.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: t("askLoadingVisual") }) : state.status === "error" || !state.html ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: formatText(t, "askVisualLoadError", { error: state.error ?? "empty" }) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                    ScaledPrototypeFrame,
                    {
                      html: state.html,
                      title: opt.label,
                      variant: "compare",
                      fitMode: compareFitMode
                    }
                  )
                ]
              },
              opt.label
            );
          }) }) })
        ] })
      }
    )
  ] });
}

// src/client/CreateStudio.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var DELEGATED_SYMBOL = Symbol("app-center-ask-delegated");
var NOOP_SUBSCRIBE2 = () => () => {
};
var EMPTY_MAP_SNAPSHOT = () => void 0;
function deriveDraftName(idea, fallback) {
  const cleaned = idea.trim().replace(/\s+/g, " ");
  if (!cleaned) return fallback;
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}\u2026` : cleaned;
}
function formatElapsedMmSs(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function isPendingApproval(item) {
  return Boolean(
    item && item.kind === "approval" && item.answerable === true && typeof item.answer === "function"
  );
}
function formatLiveActivityLabel(activity, t) {
  if (!activity) {
    return { primary: t("activityThinking"), showSubagentPill: false };
  }
  const subCount = Math.max(0, Number(activity.activeSubagents) || 0);
  const detail = activity.detail?.trim() || "";
  if (activity.phase === "tool" && activity.toolName) {
    const rawTool = activity.toolName.trim();
    const tool = rawTool.toLowerCase();
    let primary;
    if (tool.includes("write") || tool.includes("edit") || tool.includes("patch") || tool.includes("create")) {
      primary = detail ? formatText(t, "activityWriteFile", { detail }) : t("activityWriteFallback");
    } else if (tool.includes("read") || tool.includes("glob") || tool.includes("grep") || tool.includes("find") || tool.includes("list") || tool.includes("ls")) {
      primary = detail ? formatText(t, "activityReadFile", { detail }) : t("activityReadFallback");
    } else if (tool.includes("bash") || tool.includes("shell") || tool.includes("exec")) {
      primary = detail ? formatText(t, "activityRunBash", { detail }) : t("activityRunBashFallback");
    } else if (tool.includes("web") || tool.includes("fetch") || tool.includes("search")) {
      primary = detail ? formatText(t, "activityWebSearchDetail", { detail }) : t("activityWebSearch");
    } else if (tool.includes("run_code") || tool.includes("ptc")) {
      primary = detail ? formatText(t, "activityRunCodeDetail", { detail }) : t("activityRunCode");
    } else if (tool.includes("subagent")) {
      primary = subCount > 0 ? formatText(t, "activitySubagentsRunning", { count: subCount }) : t("activitySubagent");
      return { primary, showSubagentPill: false };
    } else {
      primary = detail ? formatText(t, "activityToolGenericDetail", { tool: rawTool, detail }) : formatText(t, "activityToolGeneric", { tool: rawTool });
    }
    return { primary, showSubagentPill: subCount > 0 };
  }
  if (activity.phase === "subagent" || subCount > 0) {
    return {
      primary: subCount > 0 ? formatText(t, "activitySubagentsRunning", { count: subCount }) : t("activitySubagent"),
      showSubagentPill: false
    };
  }
  return { primary: t("activityThinking"), showSubagentPill: false };
}
function resolveRequestSessionId(ctx, owner, request) {
  if (typeof request.sessionId === "string" && request.sessionId.length > 0) {
    return request.sessionId;
  }
  const sessions = getClientService(ctx, "sessions");
  if (typeof sessions?.scopeOf === "function") {
    const fromOwner = sessions.scopeOf(owner);
    if (fromOwner) return fromOwner;
    if (request.agent !== void 0) {
      const fromAgent = sessions.scopeOf(request.agent);
      if (fromAgent) return fromAgent;
    }
  }
  return void 0;
}
function CreateStudio({
  ctx,
  t,
  mode,
  speechAvailable,
  askInterceptor,
  initialIdea,
  initialPrompt,
  initialSessionId,
  initialAppId,
  initialAppName,
  iterateApp,
  onBack,
  onOpenAppDetail,
  onAppCreated
}) {
  const [idea, setIdea] = (0, import_react9.useState)(initialIdea ?? "");
  const [starting, setStarting] = (0, import_react9.useState)(false);
  const [startError, setStartError] = (0, import_react9.useState)(null);
  const [active, setActive] = (0, import_react9.useState)(
    () => initialSessionId && initialAppId ? {
      appId: initialAppId,
      appName: initialAppName || t("studioDraftFallback"),
      sessionId: initialSessionId,
      initialPrompt: initialPrompt || initialIdea || void 0
    } : null
  );
  const [pendingAsk, setPendingAsk] = (0, import_react9.useState)(null);
  const [pollRunning, setPollRunning] = (0, import_react9.useState)(Boolean(initialSessionId));
  const [fallbackTimeline, setFallbackTimeline] = (0, import_react9.useState)(void 0);
  const [pendingInput, setPendingInput] = (0, import_react9.useState)([]);
  const [liveActivity, setLiveActivity] = (0, import_react9.useState)(null);
  const [bundleInstalled, setBundleInstalled] = (0, import_react9.useState)(false);
  const [hadRunningTurn, setHadRunningTurn] = (0, import_react9.useState)(Boolean(initialSessionId));
  const [lastError, setLastError] = (0, import_react9.useState)(null);
  const [elapsedSec, setElapsedSec] = (0, import_react9.useState)(0);
  const [steerText, setSteerText] = (0, import_react9.useState)("");
  const [sendingSteer, setSendingSteer] = (0, import_react9.useState)(false);
  const [stopping, setStopping] = (0, import_react9.useState)(false);
  const [launching, setLaunching] = (0, import_react9.useState)(false);
  const [studioNotice, setStudioNotice] = (0, import_react9.useState)(null);
  const delegatePendingRef = (0, import_react9.useRef)(null);
  const runStartedAtRef = (0, import_react9.useRef)(null);
  const isRunningRef = (0, import_react9.useRef)(Boolean(initialSessionId));
  const sessionsService = getClientService(ctx, "sessions");
  const sessionList = sessionsService?.list;
  const listSnapshot = (0, import_react9.useSyncExternalStore)(
    (0, import_react9.useCallback)(
      (listener) => sessionList ? sessionList.subscribe(listener) : NOOP_SUBSCRIBE2(),
      [sessionList]
    ),
    (0, import_react9.useCallback)(() => sessionList ? sessionList.getSnapshot() : void 0, [sessionList])
  );
  const uiSessionService = getClientService(ctx, "uiSession");
  const pendingInteractionsStore = uiSessionService?.pendingInteractions;
  const pendingInteractionsMap = (0, import_react9.useSyncExternalStore)(
    (0, import_react9.useCallback)(
      (listener) => pendingInteractionsStore ? pendingInteractionsStore.subscribe(listener) : NOOP_SUBSCRIBE2(),
      [pendingInteractionsStore]
    ),
    (0, import_react9.useCallback)(
      () => pendingInteractionsStore ? pendingInteractionsStore.getSnapshot() : EMPTY_MAP_SNAPSHOT(),
      [pendingInteractionsStore]
    )
  );
  const activeSessionId = active?.sessionId;
  const embedService = getClientService(ctx, "betterAskUserEmbed");
  const embeddedPending = (0, import_react9.useSyncExternalStore)(
    (0, import_react9.useCallback)(
      (listener) => embedService?.subscribe ? embedService.subscribe(listener) : NOOP_SUBSCRIBE2(),
      [embedService]
    ),
    (0, import_react9.useCallback)(
      () => activeSessionId && embedService?.getPending ? embedService.getPending(activeSessionId) : null,
      [embedService, activeSessionId]
    )
  );
  const hasEmbeddedAsk = Boolean(activeSessionId && embeddedPending);
  const hasAnyAsk = hasEmbeddedAsk || Boolean(pendingAsk);
  const rawPendingInteraction = activeSessionId ? pendingInteractionsMap?.get(activeSessionId) : void 0;
  const pendingApproval = isPendingApproval(rawPendingInteraction) ? rawPendingInteraction : null;
  const hasFallbackApproval = !pendingApproval && !hasAnyAsk && (pendingInput.includes("approval") || pendingInput.includes("other"));
  const hasAnyApproval = Boolean(pendingApproval) || hasFallbackApproval;
  const liveSessionRunning = activeSessionId ? listSnapshot?.byId?.[activeSessionId]?.running : void 0;
  const isRunning = liveSessionRunning ?? pollRunning;
  isRunningRef.current = isRunning;
  (0, import_react9.useEffect)(() => {
    if (isRunning) setHadRunningTurn(true);
  }, [isRunning]);
  (0, import_react9.useEffect)(() => {
    if (!activeSessionId || !isRunning) {
      runStartedAtRef.current = null;
      return void 0;
    }
    if (runStartedAtRef.current === null) {
      runStartedAtRef.current = Date.now();
      setElapsedSec(0);
    }
    const tick = () => {
      if (runStartedAtRef.current !== null) {
        setElapsedSec(Math.max(0, Math.floor((Date.now() - runStartedAtRef.current) / 1e3)));
      }
    };
    tick();
    const id = window.setInterval(tick, 1e3);
    return () => window.clearInterval(id);
  }, [activeSessionId, isRunning]);
  (0, import_react9.useEffect)(() => {
    if (!studioNotice || studioNotice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setStudioNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [studioNotice]);
  (0, import_react9.useEffect)(() => {
    if (!activeSessionId) return void 0;
    let disposed = false;
    let timer;
    const poll = async () => {
      if (disposed) return;
      let nextRunning = isRunningRef.current;
      if (typeof document === "undefined" || !document.hidden) {
        try {
          const status = await callAppCenterRpc(ctx, "getCreationPromptStatus", {
            sessionId: activeSessionId
          });
          if (disposed) return;
          const statusRunning = Boolean(status.running);
          nextRunning = statusRunning;
          setPollRunning(statusRunning);
          if (statusRunning) setHadRunningTurn(true);
          if (status.timeline !== void 0 && status.timeline !== null) {
            setFallbackTimeline(status.timeline);
          }
          setPendingInput(Array.isArray(status.pendingInput) ? status.pendingInput : []);
          setLiveActivity(status.liveActivity ?? null);
          const hostElapsedMs = status.liveActivity?.elapsedMs;
          if (statusRunning && typeof hostElapsedMs === "number" && Number.isFinite(hostElapsedMs) && hostElapsedMs > 0) {
            const impliedStart = Date.now() - hostElapsedMs;
            if (runStartedAtRef.current === null || impliedStart < runStartedAtRef.current - 1500) {
              runStartedAtRef.current = impliedStart;
              setElapsedSec(Math.floor(hostElapsedMs / 1e3));
            }
          }
          if (status.bundleInstalled) {
            setBundleInstalled(true);
          }
          if (status.appName || status.initialPrompt || status.appId) {
            setActive((prev) => {
              if (!prev || prev.sessionId !== activeSessionId) return prev;
              const nextName = status.appName || prev.appName;
              const nextPrompt = prev.initialPrompt || status.initialPrompt || status.title;
              const nextAppId = status.appId || prev.appId;
              if (nextName === prev.appName && nextPrompt === prev.initialPrompt && nextAppId === prev.appId) {
                return prev;
              }
              return {
                ...prev,
                appId: nextAppId,
                appName: nextName,
                initialPrompt: nextPrompt
              };
            });
          }
          setLastError(status.lastError ?? null);
        } catch {
        }
      }
      if (!disposed) {
        const delayMs = nextRunning || isRunningRef.current ? 1200 : 3500;
        timer = window.setTimeout(() => {
          void poll();
        }, delayMs);
      }
    };
    void poll();
    return () => {
      disposed = true;
      if (timer !== void 0) window.clearTimeout(timer);
    };
  }, [ctx, activeSessionId]);
  (0, import_react9.useEffect)(() => {
    if (!activeSessionId || embedService) return void 0;
    const remote = getClientService(ctx, "remote");
    const remoteUserQuestions = getRemoteNamespace(ctx, "userQuestions");
    const handleQuestionRequest = async (owner, rawRequest, next) => {
      if (!rawRequest || typeof rawRequest !== "object") {
        return next();
      }
      const request = rawRequest;
      const targetSessionId = resolveRequestSessionId(ctx, owner, request);
      if (targetSessionId !== activeSessionId) {
        return next();
      }
      const rawQuestions = Array.isArray(request.questions) ? request.questions : [];
      if (rawQuestions.length === 0) {
        return next();
      }
      const waitInfo = request.wait;
      const callId = typeof waitInfo?.callId === "string" ? waitInfo.callId : typeof request.callId === "string" ? request.callId : void 0;
      const requestSignal = request.signal instanceof AbortSignal ? request.signal : void 0;
      const claimAbort = new AbortController();
      const combinedSignal = requestSignal ? AbortSignal.any([claimAbort.signal, requestSignal]) : claimAbort.signal;
      let claim;
      let claimEnded;
      try {
        if (waitInfo?.timed === true && callId !== void 0 && typeof remoteUserQuestions?.attachWait === "function") {
          claim = remoteUserQuestions.attachWait(activeSessionId, callId, combinedSignal);
          const iter = claim[Symbol.asyncIterator]();
          const opening = await iter.next();
          if (opening.done) {
            return await next();
          }
          claimEnded = (async () => {
            await iter.next();
            throw new Error("foreground wait ended");
          })();
        }
        const askKey = `${activeSessionId}:${callId ?? Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
        let resolveAsk;
        let rejectAsk;
        const answerPromise = new Promise((res, rej) => {
          resolveAsk = res;
          rejectAsk = rej;
        });
        const onAbort = () => {
          const err = new Error("ask_user_question was aborted");
          err.name = "UserQuestionError";
          err.code = "ASK_ABORTED";
          rejectAsk(err);
        };
        if (combinedSignal.aborted) {
          onAbort();
        } else {
          combinedSignal.addEventListener("abort", onAbort, { once: true });
        }
        delegatePendingRef.current = () => {
          rejectAsk(DELEGATED_SYMBOL);
        };
        setPendingAsk({
          key: askKey,
          sessionId: activeSessionId,
          callId,
          questions: rawQuestions,
          resolve: (answer) => {
            setPendingAsk((cur) => cur?.key === askKey ? null : cur);
            delegatePendingRef.current = null;
            resolveAsk(answer);
          },
          reject: (reason) => {
            setPendingAsk((cur) => cur?.key === askKey ? null : cur);
            delegatePendingRef.current = null;
            rejectAsk(reason);
          }
        });
        try {
          return await (claimEnded ? Promise.race([answerPromise, claimEnded]) : answerPromise);
        } catch (err) {
          setPendingAsk((cur) => cur?.key === askKey ? null : cur);
          delegatePendingRef.current = null;
          if (err === DELEGATED_SYMBOL) {
            claimAbort.abort();
            claim?.dispose?.();
            return await next();
          }
          throw err;
        } finally {
          combinedSignal.removeEventListener("abort", onAbort);
        }
      } finally {
        claimAbort.abort();
        claim?.dispose?.();
      }
    };
    const releaseInterceptorClaim = askInterceptor?.claim(activeSessionId, handleQuestionRequest);
    let disposeDirectListener;
    if (!askInterceptor && typeof remote?.$on === "function") {
      const dispose = remote.$on(
        "user-questions/request",
        function(rawRequest, next) {
          return handleQuestionRequest(this, rawRequest, next);
        }
      );
      if (typeof dispose === "function") disposeDirectListener = dispose;
    }
    return () => {
      releaseInterceptorClaim?.();
      delegatePendingRef.current?.();
      delegatePendingRef.current = null;
      setPendingAsk(null);
      disposeDirectListener?.();
    };
  }, [ctx, activeSessionId, askInterceptor, embedService]);
  const handleStartCreate = async (event) => {
    event?.preventDefault();
    const trimmed = idea.trim();
    if (!trimmed || starting) return;
    setStarting(true);
    setStartError(null);
    try {
      if (iterateApp) {
        const result = await callAppCenterRpc(ctx, "startIterate", {
          appId: iterateApp.appId,
          instruction: trimmed
        });
        runStartedAtRef.current = Date.now();
        setElapsedSec(0);
        setActive({
          appId: iterateApp.appId,
          appName: iterateApp.appName,
          sessionId: result.sessionId,
          initialPrompt: trimmed
        });
      } else {
        const result = await callAppCenterRpc(ctx, "startCreate", {
          idea: trimmed,
          mode
        });
        runStartedAtRef.current = Date.now();
        setElapsedSec(0);
        setActive({
          appId: result.appId,
          appName: deriveDraftName(trimmed, t("studioDraftFallback")),
          sessionId: result.sessionId,
          appDir: result.appDir,
          initialPrompt: trimmed
        });
      }
      setPollRunning(true);
      setHadRunningTurn(true);
      setBundleInstalled(false);
      setFallbackTimeline(void 0);
      setPendingInput([]);
      setLiveActivity(null);
      onAppCreated?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStartError(
        formatText(t, iterateApp ? "iterateStartError" : "studioStartError", { error: msg })
      );
    } finally {
      setStarting(false);
    }
  };
  const appendSteerTranscript = (0, import_react9.useCallback)((text) => {
    setSteerText((prev) => {
      const trimmed = prev.trim();
      return trimmed ? `${trimmed} ${text}` : text;
    });
  }, []);
  const handleOpenFullSession = () => {
    if (!active) return;
    askInterceptor?.release(active.sessionId);
    delegatePendingRef.current?.();
    delegatePendingRef.current = null;
    openDshSession(ctx, active.sessionId);
  };
  const handleSendSteer = async (event) => {
    event?.preventDefault();
    if (!active || !steerText.trim() || sendingSteer) return;
    const text = steerText.trim();
    setSendingSteer(true);
    setStudioNotice(null);
    try {
      const sent = await steerDshSession(ctx, active.sessionId, text);
      if (!sent) {
        await callAppCenterRpc(ctx, "startIterate", {
          appId: active.appId,
          instruction: text
        });
      }
      setSteerText("");
      runStartedAtRef.current = Date.now();
      setElapsedSec(0);
      setPollRunning(true);
      setHadRunningTurn(true);
      setStudioNotice({ kind: "status", text: t("studioSteerSent") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStudioNotice({ kind: "error", text: formatText(t, "studioSteerError", { error: msg }) });
    } finally {
      setSendingSteer(false);
    }
  };
  const handleStop = async () => {
    if (!active || stopping) return;
    setStopping(true);
    try {
      await cancelDshSession(ctx, active.sessionId);
      setPollRunning(false);
    } catch {
    } finally {
      setStopping(false);
    }
  };
  const handleLaunchBuiltApp = async () => {
    if (!active || launching) return;
    setLaunching(true);
    try {
      await callAppCenterRpc(ctx, "launchApp", { appId: active.appId });
      setStudioNotice({
        kind: "status",
        text: formatText(t, "launchSuccess", { name: active.appName })
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStudioNotice({
        kind: "error",
        text: formatText(t, "launchError", { error: msg })
      });
    } finally {
      setLaunching(false);
    }
  };
  if (!active) {
    const isIterateMode = Boolean(iterateApp);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-view", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: onBack,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ArrowLeftIcon, { size: 13 }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("backToList") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
          iterateApp ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                onClick: () => onOpenAppDetail(iterateApp.appId),
                children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: iterateApp.appName })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-breadcrumb-current", children: t("iterateTitle") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-breadcrumb-current", children: t("studioTitle") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-topbar-right", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-topbar-hint", children: isIterateMode ? t("iterateHeaderSubtitle") : t("studioHeaderSubtitle") }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-instant-studio", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-instant-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { className: "dsh-app-center-instant-heading", children: iterateApp ? formatText(t, "iterateStudioHeading", { name: iterateApp.appName }) : t("emptyStudioHeading") }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-instant-sub", children: isIterateMode ? t("iterateStudioSubtitle") : t("emptyStudioSubtitle") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          IdeaComposer,
          {
            ctx,
            t,
            value: idea,
            placeholder: isIterateMode ? t("iterateStudioPlaceholder") : t("emptyStudioPlaceholder"),
            submitLabel: isIterateMode ? t("iterateStudioSubmit") : t("emptyStudioSubmit"),
            submittingLabel: isIterateMode ? t("iterateStudioStarting") : t("emptyStudioStarting"),
            submitting: starting,
            speechAvailable,
            autoFocus: true,
            onChange: (next) => {
              setIdea(next);
              if (startError) setStartError(null);
            },
            onSubmit: () => void handleStartCreate()
          }
        ),
        startError && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: startError }),
        !isIterateMode && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(StarterPreviewGrid, { t, onSelectIdea: (sample) => setIdea(sample) })
      ] }) })
    ] });
  }
  const isCompleted = !isRunning && !hasAnyAsk && !hasAnyApproval && (bundleInstalled || hadRunningTurn) && !lastError;
  const statusTone2 = hasAnyApproval || hasAnyAsk ? "warn" : lastError ? "error" : isRunning ? "business" : isCompleted ? "success" : void 0;
  const statusDot = hasAnyApproval || hasAnyAsk ? "warn" : lastError ? "error" : isRunning ? "active" : isCompleted ? "done" : "idle";
  const statusLabel = hasAnyApproval ? t("studioStatusWaitingApproval") : hasAnyAsk ? t("studioStatusWaitingAsk") : lastError ? t("studioStatusError") : isRunning ? t("studioStatusWorking") : isCompleted ? t("studioStatusCompleted") : t("studioStatusIdle");
  const narrativeText = hasAnyApproval ? t("studioNarrativeApproval") : hasAnyAsk ? t("studioNarrativeAsk") : isCompleted ? t("studioNarrativeDone") : isRunning ? t("studioNarrativeWorking") : t("studioNarrativeIdle");
  const showLiveActivityBar = isRunning && !hasAnyAsk && !hasAnyApproval;
  const activityDisplay = formatLiveActivityLabel(liveActivity, t);
  const lastRecentAction = liveActivity?.recentActions && liveActivity.recentActions.length > 0 ? liveActivity.recentActions[liveActivity.recentActions.length - 1] : void 0;
  const activeSubagentsCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0);
  const canSendSteer = !sendingSteer && steerText.trim().length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-topbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: onBack,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ArrowLeftIcon, { size: 13 }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("backToList") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-breadcrumb-current", title: active.appName, children: active.appName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": statusTone2, children: [
          isRunning && !hasAnyAsk && !hasAnyApproval && !lastError ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(QuietSpinner, { size: 11 }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-dot", "data-state": statusDot, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: statusLabel })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        active.appId && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: () => onOpenAppDetail(active.appId),
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("studioAppDetail") })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: handleOpenFullSession,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ExternalLinkIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("studioViewFullSession") })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-stream-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-stream", children: [
      lastError && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: lastError }),
      studioNotice && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": studioNotice.kind,
          role: studioNotice.kind === "error" ? "alert" : "status",
          children: studioNotice.text
        }
      ),
      active.initialPrompt && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-user-bubble", children: active.initialPrompt }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-ai-block", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-ai-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-ai-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SparklesIcon, { size: 12 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-ai-name", children: t("studioAiName") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-ai-prose", children: narrativeText }),
        hasAnyApproval && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          SessionApprovalCard,
          {
            ctx,
            t,
            approval: pendingApproval,
            onOpenFullSession: handleOpenFullSession,
            onResolved: () => {
              setPollRunning(true);
              setHadRunningTurn(true);
            }
          }
        ),
        hasEmbeddedAsk && embedService?.EmbeddedQuestionPanel ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-embed-ask", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          embedService.EmbeddedQuestionPanel,
          {
            sessionId: active.sessionId,
            letAiDecideLabel: t("askLetAiDecide"),
            letAiDecideMessage: t("askLetAiDecidePayload"),
            onLetAiDecide: () => {
              setPollRunning(true);
              setHadRunningTurn(true);
            }
          }
        ) }) : pendingAsk ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          VisualAskCard,
          {
            ctx,
            t,
            ask: pendingAsk,
            appId: active.appId,
            speechAvailable,
            onSubmitted: () => {
              setPollRunning(true);
              setHadRunningTurn(true);
            }
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          showLiveActivityBar && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-activity-bar", role: "status", "aria-live": "polite", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-activity-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-activity-left", children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(QuietSpinner, { size: 14, className: "dsh-app-center-activity-spinner" }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-activity-label",
                    title: activityDisplay.primary,
                    children: activityDisplay.primary
                  }
                ),
                activityDisplay.showSubagentPill && activeSubagentsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: formatText(t, "activitySubagentsPill", {
                  count: activeSubagentsCount
                }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-activity-timer dsh-app-center-num", children: formatElapsedMmSs(elapsedSec) })
            ] }),
            lastRecentAction && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "div",
              {
                className: "dsh-app-center-activity-recent",
                title: lastRecentAction,
                children: formatText(t, "activityRecentLabel", { action: lastRecentAction })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            TimelineView,
            {
              ctx,
              t,
              sessionId: active.sessionId,
              running: isRunning,
              fallbackTimeline,
              suppressEmptyWorkingPill: showLiveActivityBar
            }
          ),
          isCompleted && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-completion-inner", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-completion-left", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-completion-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CheckIcon, { size: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "dsh-app-center-completion-title", children: active.appName || t("studioCompletionTitle") }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-completion-desc", children: t("studioCompletionDesc") })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-detail-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-primary",
                  disabled: launching,
                  onClick: () => void handleLaunchBuiltApp(),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(PlayIcon, { size: 12 }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: launching ? t("openingApp") : t("studioLaunchNow") })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle",
                  onClick: () => onOpenAppDetail(active.appId),
                  children: t("studioViewDetail")
                }
              )
            ] })
          ] }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-steer-dock", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "form",
      {
        className: "dsh-app-center-steer-bar",
        onSubmit: (e) => void handleSendSteer(e),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "input",
            {
              type: "text",
              className: "dsh-app-center-steer-input",
              value: steerText,
              placeholder: t("studioSteerPlaceholder"),
              disabled: sendingSteer,
              onChange: (e) => setSteerText(e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            VoiceHoldButton,
            {
              ctx,
              t,
              speechAvailable,
              compact: true,
              disabled: sendingSteer,
              onTranscript: appendSteerTranscript
            }
          ),
          isRunning && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-danger dsh-app-center-button-sm",
              disabled: stopping,
              onClick: () => void handleStop(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(StopIcon, { size: 11 }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: stopping ? t("studioStopping") : t("studioStopRun") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "submit",
              className: "dsh-app-center-steer-send",
              disabled: !canSendSteer,
              "aria-label": sendingSteer ? t("studioSteerSending") : t("studioSteerSend"),
              title: sendingSteer ? t("studioSteerSending") : t("studioSteerSend"),
              children: sendingSteer ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(QuietSpinner, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ArrowUpIcon, { size: 14 })
            }
          )
        ]
      }
    ) })
  ] });
}

// src/client/Onboarding.tsx
var import_react10 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var MODE_RADIO_NAME = "dsh-app-center-mode";
var MODE_OPTIONS = [
  {
    value: "ordinary",
    label: "modeOrdinary",
    hint: "modeOrdinaryHint",
    description: "onboardingOrdinaryDescription"
  },
  {
    value: "professional",
    label: "modeProfessional",
    hint: "modeProfessionalHint",
    description: "onboardingProfessionalDescription"
  }
];
function Onboarding({ t, headingId, onChoose }) {
  const [selected, setSelected] = (0, import_react10.useState)("ordinary");
  const headingRef = (0, import_react10.useRef)(null);
  (0, import_react10.useEffect)(() => {
    headingRef.current?.focus();
  }, []);
  const handleSubmit = (0, import_react10.useCallback)(
    (event) => {
      event.preventDefault();
      if (selected !== null) onChoose(selected);
    },
    [selected, onChoose]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-app-center-onboarding", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-app-center-onboarding-hero", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "h1",
        {
          id: headingId,
          ref: headingRef,
          tabIndex: -1,
          className: "dsh-app-center-onboarding-title",
          children: t("onboardingTitle")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-app-center-onboarding-subtitle", children: t("onboardingSubtitle") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("form", { onSubmit: handleSubmit, "aria-labelledby": headingId, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("fieldset", { className: "dsh-app-center-choices", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("legend", { className: "dsh-app-center-sr-only", children: t("modeLabel") }),
        MODE_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "label",
          {
            className: "dsh-app-center-choice",
            "data-selected": selected === option.value ? "true" : void 0,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsh-app-center-choice-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-app-center-choice-title", children: t(option.label) }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "input",
                  {
                    type: "radio",
                    className: "dsh-app-center-choice-radio",
                    name: MODE_RADIO_NAME,
                    value: option.value,
                    checked: selected === option.value,
                    onChange: () => setSelected(option.value)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-app-center-choice-hint", children: t(option.hint) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-app-center-choice-description", children: t(option.description) })
            ]
          },
          option.value
        ))
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsh-app-center-onboarding-actions", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "button",
        {
          type: "submit",
          className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md",
          disabled: selected === null,
          children: t("continue")
        }
      ) })
    ] })
  ] });
}

// src/client/SettingsView.tsx
var import_react11 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
function SettingsView({
  ctx,
  t,
  mode,
  voice,
  bridge,
  paths,
  defaultCuaPolicy,
  onBack,
  onOpenTroubleshoot,
  onModeChange,
  onVoiceUpdated,
  onDefaultCuaPolicyUpdated
}) {
  const [syncingVoice, setSyncingVoice] = (0, import_react11.useState)(false);
  const [savingPolicy, setSavingPolicy] = (0, import_react11.useState)(false);
  const [openingTarget, setOpeningTarget] = (0, import_react11.useState)(null);
  const [notice, setNotice] = (0, import_react11.useState)(null);
  (0, import_react11.useEffect)(() => {
    if (!notice || notice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const handleSyncVoice = async () => {
    setSyncingVoice(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "syncVoiceRemote", void 0);
      onVoiceUpdated(res.voice);
      setNotice({ kind: "status", text: t("settingsSyncVoiceDone") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "settingsSyncVoiceError", { error: msg }) });
    } finally {
      setSyncingVoice(false);
    }
  };
  const handleChangeCuaPolicy = async (policy) => {
    if (policy === defaultCuaPolicy || savingPolicy) return;
    setSavingPolicy(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "setDefaultCuaPolicy", { policy });
      onDefaultCuaPolicyUpdated(res.defaultCuaPolicy);
      setNotice({ kind: "status", text: t("settingsCuaSaved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: msg });
    } finally {
      setSavingPolicy(false);
    }
  };
  const handleOpenFinder = async (target) => {
    setOpeningTarget(target);
    try {
      await callAppCenterRpc(ctx, "openPathInFinder", { target });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "settingsOpenFinderError", { error: msg }) });
    } finally {
      setOpeningTarget(null);
    }
  };
  const sttSub = !voice || !voice.sttAvailable ? t("settingsVoiceUnavailable") : formatText(t, voice.sttIsRemote ? "settingsVoiceRemote" : "settingsVoiceLocal", {
    provider: voice.sttProvider || "deepseek-asr"
  });
  const ttsSub = !voice || !voice.ttsAvailable ? t("settingsVoiceUnavailable") : formatText(t, voice.ttsIsRemote ? "settingsVoiceRemote" : "settingsVoiceLocal", {
    provider: voice.ttsProvider || "deepseek-tts"
  });
  const bridgeOnline = bridge?.running === true;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
          onClick: onBack,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ArrowLeftIcon, { size: 13 }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t("backToList") })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h1", { className: "dsh-app-center-breadcrumb-current", style: { margin: 0, fontSize: "inherit" }, children: t("settingsTitle") })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-container-settings dsh-app-center-settings", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionMode") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-choices", role: "radiogroup", "aria-label": t("settingsSectionMode"), children: ["ordinary", "professional"].map((option) => {
          const selected = mode === option;
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": selected,
              className: "dsh-app-center-choice",
              "data-selected": selected ? "true" : void 0,
              onClick: () => {
                if (!selected) onModeChange(option);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsh-app-center-choice-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsh-app-center-choice-title", children: t(option === "ordinary" ? "modeOrdinary" : "modeProfessional") }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-radio-dot",
                      "data-selected": selected ? "true" : void 0,
                      "aria-hidden": "true"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsh-app-center-choice-description", children: t(
                  option === "ordinary" ? "onboardingOrdinaryDescription" : "onboardingProfessionalDescription"
                ) })
              ]
            },
            option
          );
        }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-group-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionVoice") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
              disabled: syncingVoice,
              onClick: () => void handleSyncVoice(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(RefreshIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: syncingVoice ? t("settingsSyncingVoice") : t("settingsSyncVoice") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsSttTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: sttSub })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": voice?.sttAvailable ? "success" : "muted",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": voice?.sttAvailable ? "online" : "idle",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: voice?.sttAvailable ? t("settingsVoiceReady") : t("settingsVoiceNotReady") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsTtsTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: ttsSub })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": voice?.ttsAvailable ? "success" : "muted",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": voice?.ttsAvailable ? "online" : "idle",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: voice?.ttsAvailable ? t("settingsVoiceReady") : t("settingsVoiceNotReady") })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionStorage") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsCuaPolicyTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: t("settingsCuaPolicyDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-mode-switch", role: "group", "aria-label": t("settingsCuaPolicyTitle"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": defaultCuaPolicy === "ask",
                  disabled: savingPolicy,
                  onClick: () => void handleChangeCuaPolicy("ask"),
                  children: t("settingsCuaAsk")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": defaultCuaPolicy === "deny",
                  disabled: savingPolicy,
                  onClick: () => void handleChangeCuaPolicy("deny"),
                  children: t("settingsCuaDeny")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsBridgeTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: bridgeOnline ? t("settingsBridgeReady") : t("settingsBridgeOffline") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
                "span",
                {
                  className: "dsh-app-center-status-inline",
                  "data-tone": bridgeOnline ? "success" : "muted",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-dot",
                        "data-state": bridgeOnline ? "online" : "warn",
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: bridgeOnline ? t("settingsBridgeReady") : t("settingsBridgeOffline") })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                  onClick: onOpenTroubleshoot,
                  children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t("settingsOpenTroubleshoot") })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsAppsDirTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-mono", title: paths?.appsDir, children: paths?.appsDir || "~/.dsh/app-center/apps" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                disabled: openingTarget !== null,
                onClick: () => void handleOpenFinder("appsDir"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(FolderIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t("settingsOpenInFinder") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsApplicationsDirTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                "div",
                {
                  className: "dsh-app-center-settings-row-desc dsh-app-center-mono",
                  title: paths?.applicationsDir,
                  children: paths?.applicationsDir || "~/Applications"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                disabled: openingTarget !== null,
                onClick: () => void handleOpenFinder("applicationsDir"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(FolderIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t("settingsOpenInFinder") })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }) })
  ] });
}

// src/client/styles.ts
var CSS = `
.dsh-app-center-page,
.dsh-app-center-dialog {
  /* ---- Exact Real DSH 0.3.0-rc.4 Host Token Mapping ---- */
  --ui-bg-canvas: var(--dsw-alias-bg-base);
  --ui-bg-base: var(--dsw-alias-bg-layer-1);
  --ui-bg-subtle: var(--dsw-alias-bg-module-platform);
  --ui-bg-muted: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 76%, var(--dsw-alias-border-l2));
  --ui-bg-hover: var(--dsw-alias-interactive-bg-hover);
  --ui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-module-platform));

  --ui-ink-1: var(--dsw-alias-label-primary);
  --ui-ink-2: var(--dsw-alias-label-secondary);
  --ui-ink-3: var(--dsw-alias-label-tertiary);
  --ui-ink-4: var(--dsw-alias-label-quaternary, var(--dsw-alias-label-tertiary));

  --ui-line-hairline: var(--dsw-alias-border-l1);
  --ui-line-1: var(--dsw-alias-border-l2);
  --ui-line-2: var(--dsw-alias-border-l3);
  --ui-line-3: var(--dsw-alias-border-l4, var(--dsw-alias-border-l3));

  /* Unified Accent Blue CTA (replaces clashing black --dsw-alias-button-primary-fill) */
  --ui-accent: var(--dsw-alias-state-business-primary);
  --ui-accent-hover: color-mix(in srgb, var(--dsw-alias-state-business-primary) 88%, var(--dsw-alias-label-primary));
  --ui-accent-soft: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  --ui-accent-ring: color-mix(in srgb, var(--dsw-alias-state-business-primary) 26%, transparent);
  --ui-on-solid: var(--dsw-alias-label-primary-foreground);

  --ui-success: var(--dsw-alias-state-success-primary, var(--dsw-alias-state-business-primary));
  --ui-success-soft: color-mix(in srgb, var(--dsw-alias-state-success-primary, var(--dsw-alias-state-business-primary)) 11%, transparent);
  --ui-warn: var(--dsw-alias-state-warn-primary);
  --ui-warn-soft: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 11%, transparent);
  --ui-danger: var(--dsw-alias-state-error-primary);
  --ui-danger-soft: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);

  /* ---- Geometry & Density (Standard Production: 13.5px / 32px) ---- */
  --ui-base-size: 13.5px;
  --ui-base-leading: 20px;
  --ui-control-h: 32px;
  --ui-control-sm-h: 28px;
  --ui-control-lg-h: 38px;
  --ui-radius-xs: 5px;
  --ui-radius-sm: 8px;
  --ui-radius-md: 10px;
  --ui-radius-lg: 12px;
  --ui-radius-xl: 16px;
  --ui-tray-pad: 5px;

  /* ---- Critically Damped Motion (ZERO bounce / overshoot) ---- */
  --ui-dur-fast: 110ms;
  --ui-dur: 160ms;
  --ui-dur-collapse: 230ms;
  --ui-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* ---- Ambient Shadow Rings (Borderless Editorial Depth) ---- */
  --ui-shadow-xs: 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
  --ui-shadow-card: 0 0 0 1px var(--ui-line-1), 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card-hover: 0 0 0 1px var(--ui-line-2), 0 8px 22px -8px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  --ui-shadow-composer: 0 4px 18px -6px color-mix(in srgb, var(--ui-ink-1) 8%, transparent), 0 1px 3px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
  --ui-shadow-composer-focus: 0 0 0 1px var(--ui-accent), 0 0 0 3.5px var(--ui-accent-soft), 0 6px 22px -6px color-mix(in srgb, var(--ui-ink-1) 10%, transparent);
}

/* ---- Full-Bleed Borderless Shell ---- */

.dsh-app-center-page {
  box-sizing: border-box;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  color: var(--ui-ink-1);
  background: var(--ui-bg-base);
  font-size: var(--ui-base-size);
  line-height: var(--ui-base-leading);
  letter-spacing: -0.006em;
  accent-color: var(--ui-accent);
  -webkit-font-smoothing: antialiased;
}

.dsh-app-center-view {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 28px clamp(20px, 4vw, 36px) 56px;
  box-sizing: border-box;
}

.dsh-app-center-scroll-onboarding {
  padding-top: calc(56px + var(--dsh-frame-top-clearance, 0px));
}

.dsh-app-center-container {
  box-sizing: border-box;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
}

.dsh-app-center-container-narrow {
  box-sizing: border-box;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

.dsh-app-center-container-detail {
  box-sizing: border-box;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
}

.dsh-app-center-container-settings {
  box-sizing: border-box;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

.dsh-app-center-num {
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-mono {
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0;
}

/* ---- Full-Bleed Borderless Top Bar (52px + macOS frame clearance) ---- */

.dsh-app-center-topbar {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: calc(52px + var(--dsh-frame-top-clearance, 0px));
  padding: var(--dsh-frame-top-clearance, 0px) clamp(18px, 3vw, 28px) 0;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-topbar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-app-center-topbar-hint {
  font-size: 12px;
  color: var(--ui-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-title {
  margin: 0;
  font-size: 15.5px;
  line-height: 22px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--ui-ink-1);
}

.dsh-app-center-title-count {
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-breadcrumb {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  color: var(--ui-ink-3);
}

.dsh-app-center-breadcrumb-sep {
  color: var(--ui-ink-4);
  user-select: none;
}

.dsh-app-center-breadcrumb-current {
  color: var(--ui-ink-1);
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- Concentric Double-Tray (Active Build Banner, Completion Card, HITL, Mode Selector) ---- */

.dsh-app-center-tray {
  box-sizing: border-box;
  padding: var(--ui-tray-pad);
  border-radius: 17px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-tray-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding: 5px 12px 9px;
}

.dsh-app-center-tray-inner {
  box-sizing: border-box;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
}

/* ---- Compact Search Input (Soft Subtle Fill, Zero Harsh Border) ---- */

.dsh-app-center-search {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  width: 210px;
  padding: 0 8px 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  transition: background-color var(--ui-dur) var(--ui-ease), box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-search:focus-within {
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
  color: var(--ui-ink-1);
}

.dsh-app-center-search-icon {
  flex: none;
}

.dsh-app-center-search-input {
  width: 100%;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  outline: none;
}

.dsh-app-center-search-input::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-search-clear {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-search-clear:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-search-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 56px 16px;
  color: var(--ui-ink-2);
  font-size: 13.5px;
}

.dsh-app-center-loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 64px 16px;
  color: var(--ui-ink-3);
  font-size: 13px;
}

/* ---- Segmented Control ---- */

.dsh-app-center-mode-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  box-sizing: border-box;
  height: var(--ui-control-h);
  padding: 2px;
  border-radius: calc(var(--ui-radius-sm) + 2px);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-mode-option {
  box-sizing: border-box;
  height: 28px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  line-height: 17px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-mode-option[aria-pressed=true] {
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  font-weight: 500;
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
}

@media (hover: hover) {
  .dsh-app-center-mode-option:hover:not([aria-pressed=true]) {
    color: var(--ui-ink-1);
  }
}

/* ---- Status Pills, Dots & Spinner ---- */

.dsh-app-center-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11.5px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dsh-app-center-pill[data-tone='business'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-pill[data-tone='warn'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-pill[data-tone='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-pill[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-status-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ui-ink-3);
  white-space: nowrap;
}

.dsh-app-center-status-inline[data-tone='success'] {
  color: var(--ui-success);
}

.dsh-app-center-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-line-3);
}

.dsh-app-center-dot[data-state='online'],
.dsh-app-center-dot[data-state='done'] {
  background: var(--ui-success);
}

.dsh-app-center-dot[data-state='active'] {
  background: var(--ui-accent);
  animation: dsh-app-center-pulse 1.6s ease-in-out infinite;
}

.dsh-app-center-dot[data-state='warn'] {
  background: var(--ui-warn);
}

.dsh-app-center-dot[data-state='error'] {
  background: var(--ui-danger);
}

@keyframes dsh-app-center-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

.dsh-app-center-spinner {
  flex: none;
  animation: dsh-app-center-spin 960ms linear infinite;
}

@keyframes dsh-app-center-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ---- Buttons (Unified Accent Blue Primary + Soft Tonal Secondary) ---- */

.dsh-app-center-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: var(--ui-control-h);
  margin: 0;
  padding: 0 13px;
  border: 0;
  border-radius: var(--ui-radius-sm);
  font: inherit;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  color: var(--ui-ink-1);
  background: transparent;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-button:disabled {
  cursor: not-allowed;
  opacity: 0.42;
}

.dsh-app-center-button-primary {
  background: var(--ui-accent);
  color: var(--ui-on-solid);
}

.dsh-app-center-button-subtle {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
}

.dsh-app-center-button-outline {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
}

.dsh-app-center-button-ghost {
  color: var(--ui-ink-2);
}

.dsh-app-center-button-danger {
  color: var(--ui-danger);
  background: var(--ui-danger-soft);
}

.dsh-app-center-button-danger-solid {
  background: var(--ui-danger);
  color: var(--ui-on-solid);
}

.dsh-app-center-button-md {
  height: var(--ui-control-lg-h);
  padding: 0 20px;
  font-size: 13.5px;
  border-radius: var(--ui-radius-md);
}

.dsh-app-center-button-sm {
  height: var(--ui-control-sm-h);
  padding: 0 10px;
  font-size: 12px;
}

.dsh-app-center-button-icon {
  width: var(--ui-control-h);
  padding: 0;
}

.dsh-app-center-button-icon.dsh-app-center-button-sm {
  width: var(--ui-control-sm-h);
}

@media (hover: hover) {
  .dsh-app-center-button-primary:hover:not(:disabled) {
    background: var(--ui-accent-hover);
  }
  .dsh-app-center-button-subtle:hover:not(:disabled),
  .dsh-app-center-button-outline:hover:not(:disabled) {
    background: var(--ui-bg-selected);
  }
  .dsh-app-center-button-ghost:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
  .dsh-app-center-button-danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-danger) 16%, transparent);
  }
  .dsh-app-center-button-danger-solid:hover:not(:disabled) {
    opacity: 0.9;
  }
}

/* Focus rings ONLY on discrete interactive controls \u2014 NEVER on borderless inner inputs */
.dsh-app-center-page :is(button, a, [role='button'], [role='radio'], [role='checkbox'], [role='tab']):focus-visible,
.dsh-app-center-dialog :is(button, input):focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: 2px;
}

.dsh-app-center-icon-button {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-icon-button:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

/* ---- Notice ---- */

.dsh-app-center-notice {
  margin: 0 0 18px;
  padding: 9px 13px;
  border-radius: var(--ui-radius-md);
  border: 0;
  background: var(--ui-bg-subtle);
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-app-center-notice[data-kind=error] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

/* ---- Streamlined Onboarding ---- */

.dsh-app-center-onboarding {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 660px;
  margin: 0 auto;
  gap: 24px;
}

.dsh-app-center-onboarding-hero {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: center;
}

.dsh-app-center-onboarding-title {
  margin: 0;
  font-size: 24px;
  line-height: 32px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-ink-1);
}

.dsh-app-center-onboarding-subtitle {
  margin: 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-2);
}

.dsh-app-center-choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.dsh-app-center-choice {
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  padding: 16px 18px;
  border: 0;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow var(--ui-dur) var(--ui-ease), background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-choice[data-selected=true] {
  background: color-mix(in srgb, var(--ui-accent) 4%, var(--ui-bg-base));
  box-shadow: 0 0 0 1.5px var(--ui-accent), var(--ui-shadow-xs);
}

@media (hover: hover) {
  .dsh-app-center-choice:hover:not([data-selected=true]) {
    box-shadow: 0 0 0 1px var(--ui-line-2), var(--ui-shadow-xs);
  }
}

.dsh-app-center-choice-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-choice-title {
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-choice-radio {
  flex: none;
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--ui-accent);
  cursor: pointer;
}

.dsh-app-center-radio-dot {
  flex: none;
  width: 15px;
  height: 15px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1.5px solid var(--ui-line-3);
  transition: border-color var(--ui-dur-fast) ease, border-width var(--ui-dur-fast) ease;
}

.dsh-app-center-radio-dot[data-selected='true'] {
  border-color: var(--ui-accent);
  border-width: 4.5px;
}

.dsh-app-center-choice-hint {
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-choice-description {
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-3);
}

.dsh-app-center-onboarding-actions {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

/* ---- Active Build Banner (Studio Re-entry on Home) ---- */

.dsh-app-center-active-builds {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.dsh-app-center-active-build-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 12px 15px;
}

.dsh-app-center-active-build-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 240px;
}

.dsh-app-center-active-build-text {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 10px;
  min-width: 0;
}

.dsh-app-center-active-build-name {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-active-build-meta {
  font-size: 12.5px;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- HITL Permission Approval Tray ---- */

.dsh-app-center-approval-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 22px;
}

.dsh-app-center-approval-tray {
  background: color-mix(in srgb, var(--ui-warn) 7%, var(--ui-bg-subtle));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-warn) 28%, transparent);
}

.dsh-app-center-approval-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 14px 16px;
}

.dsh-app-center-approval-body {
  flex: 1 1 300px;
  min-width: 0;
}

.dsh-app-center-approval-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-approval-icon {
  color: var(--ui-warn);
  flex: none;
}

.dsh-app-center-approval-summary {
  margin: 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-1);
}

.dsh-app-center-approval-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

/* ---- Floating Editorial Idea Composer (Soft Ambient Elevation, Zero Harsh Border) ---- */

.dsh-app-center-instant-studio {
  width: 100%;
  max-width: 720px;
  margin: 20px auto 0;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.dsh-app-center-instant-hero {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-instant-heading {
  margin: 0;
  font-size: 26px;
  line-height: 34px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--ui-ink-1);
}

.dsh-app-center-instant-sub {
  margin: 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-3);
}

.dsh-app-center-composer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 18px 12px;
  border-radius: 18px;
  border: 0;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--ui-shadow-composer);
  transition: box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-composer:focus-within {
  box-shadow: var(--ui-shadow-composer-focus);
}

.dsh-app-center-textarea {
  display: block;
  width: 100%;
  min-height: 60px;
  max-height: 200px;
  box-sizing: border-box;
  margin: 0;
  padding: 2px 0;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 14.5px;
  line-height: 22px;
  resize: none;
  overflow-y: auto;
  outline: none;
}

.dsh-app-center-textarea::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-composer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 2px;
}

.dsh-app-center-composer-left {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.dsh-app-center-composer-kbd {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  user-select: none;
}

.dsh-app-center-composer-submit {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 15px;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--ui-on-solid);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease;
}

.dsh-app-center-composer-submit-sm {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
}

.dsh-app-center-composer-submit:disabled {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-composer-submit:hover:not(:disabled) {
    background: var(--ui-accent-hover);
  }
}

/* ---- Version B Tactile Miniature Desktop Previews ---- */

.dsh-app-center-starter-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-app-center-quick-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-starter-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-preview-card {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  overflow: hidden;
  cursor: pointer;
  transition: box-shadow var(--ui-dur) var(--ui-ease), transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-preview-card:hover {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-mini-stage {
  height: 118px;
  background: var(--ui-bg-subtle);
  padding: 14px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.dsh-app-center-mini-stage-menubar {
  padding: 0;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
}

.dsh-app-center-mini-float {
  width: 226px;
  max-width: 100%;
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 16px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-mini-float-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-mini-title {
  font-size: 12px;
  line-height: 16px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-mini-kbd {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-mini-float-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-mini-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-line-3);
}

.dsh-app-center-mini-dot[data-tone='accent'] {
  background: var(--ui-accent);
}

.dsh-app-center-mini-dot[data-tone='success'] {
  background: var(--ui-success);
}

.dsh-app-center-mini-wave {
  flex: none;
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 13px;
}

.dsh-app-center-mini-wave > span {
  width: 2px;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-muted {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-mini-menubar {
  height: 24px;
  padding: 0 12px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-mini-tray-mark {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-popover-wrap {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 8px 12px;
}

.dsh-app-center-mini-popover {
  width: 204px;
  max-width: 100%;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-popover-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-play {
  font-size: 11px;
  font-weight: 600;
  color: var(--ui-accent);
}

.dsh-app-center-mini-skel {
  height: 5px;
  border-radius: 999px;
  background: var(--ui-bg-muted);
}

.dsh-app-center-mini-window {
  width: 232px;
  max-width: 100%;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-mini-winbar {
  height: 24px;
  padding: 0 10px;
  border-bottom: 1px solid var(--ui-line-hairline);
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-app-center-mini-traffic {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-line-2);
}

.dsh-app-center-mini-winmeta {
  margin-left: auto;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-success);
}

.dsh-app-center-mini-winbody {
  padding: 10px 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-mini-winrow {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-mini-timer {
  width: 180px;
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  padding: 11px 14px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-timer-digits {
  font-size: 21px;
  line-height: 24px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-ink-1);
}

.dsh-app-center-mini-timer-caption {
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-app-center-mini-timer-track {
  height: 4px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-app-center-mini-timer-fill {
  width: 66%;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-preview-foot {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px 14px;
}

.dsh-app-center-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-preview-name {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-preview-form {
  flex: none;
  font-size: 11.5px;
  color: var(--ui-ink-3);
  white-space: nowrap;
}

.dsh-app-center-preview-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ---- Version B App Library Grid (Shadow-Ring Cards) ---- */

.dsh-app-center-app-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-app-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  cursor: pointer;
  transition: box-shadow var(--ui-dur) var(--ui-ease), transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-app-card:hover {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-app-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

/* macOS Squircle Icon Tile (border-radius: 22%) */
.dsh-app-center-squircle {
  flex: none;
  width: 44px;
  height: 44px;
  aspect-ratio: 1 / 1;
  border-radius: 22%;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.dsh-app-center-squircle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dsh-app-center-squircle-lg {
  width: 56px;
  height: 56px;
}

.dsh-app-center-app-info {
  flex: 1;
  min-width: 0;
}

.dsh-app-center-app-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-app-name {
  margin: 0;
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-form-meta {
  font-size: 12px;
  color: var(--ui-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-app-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-chip-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-chip {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11.5px;
  line-height: 16px;
}

.dsh-app-center-chip[data-risk='high'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-app-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-app-foot-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ---- Dedicated Settings Center ---- */

.dsh-app-center-settings {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.dsh-app-center-settings-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-settings-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-settings-label {
  margin: 0;
  padding: 0 2px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-card {
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
}

.dsh-app-center-settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
  padding: 14px 16px;
}

.dsh-app-center-settings-row + .dsh-app-center-settings-row {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-settings-row-info {
  flex: 1 1 260px;
  min-width: 0;
}

.dsh-app-center-settings-row-title {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-settings-row-desc {
  margin-top: 2px;
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- Frameless App Detail (Version B) ---- */

.dsh-app-center-menu-wrap {
  position: relative;
}

.dsh-app-center-popover-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 40;
  min-width: 196px;
  padding: 5px;
  border-radius: var(--ui-radius-md);
  border: 0;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-menu-item:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-menu-item:hover:not(:disabled) {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-menu-item-danger {
  color: var(--ui-danger);
}

.dsh-app-center-menu-sep {
  height: 1px;
  margin: 4px 6px;
  background: var(--ui-line-hairline);
}

/* Frameless Hero \u2014 NO outer card box, separated by crisp hairline */
.dsh-app-center-detail-hero {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 0 0 24px;
  border-bottom: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-detail-identity {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
}

.dsh-app-center-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
}

.dsh-app-center-detail-title {
  margin: 0;
  font-size: 20px;
  line-height: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--ui-ink-1);
}

.dsh-app-center-detail-desc {
  margin: 6px 0 0;
  font-size: 13.5px;
  line-height: 21px;
  color: var(--ui-ink-2);
}

.dsh-app-center-detail-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-detail-sessions {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* ---- Bottom-Underlined Tabs (Frameless) ---- */

.dsh-app-center-tabstrip {
  display: flex;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color var(--ui-dur-fast) ease;
}

.dsh-app-center-tab::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 999px 999px 0 0;
  background: transparent;
  transition: background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-tab[aria-selected='true'] {
  color: var(--ui-ink-1);
}

.dsh-app-center-tab[aria-selected='true']::after {
  background: var(--ui-accent);
}

.dsh-app-center-tab-count {
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-ink-3);
}

/* ---- Frameless Conversations List ---- */

.dsh-app-center-session-body {
  padding-top: 8px;
}

.dsh-app-center-session-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-session-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  box-sizing: border-box;
  min-height: 44px;
  padding: 8px 10px;
  margin: 0 -10px;
  width: calc(100% + 20px);
  border: 0;
  border-radius: var(--ui-radius-md);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-session-row:hover {
    background: var(--ui-bg-subtle);
  }
}

.dsh-app-center-session-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-session-title {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-session-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-ink-3);
}

.dsh-app-center-session-action-pill {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-accent);
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  white-space: nowrap;
}

.dsh-app-center-session-empty {
  padding: 36px 16px;
  text-align: center;
  font-size: 13px;
  color: var(--ui-ink-3);
}

/* ---- Sleek Pill Voice Hold Button ---- */

.dsh-app-center-voice-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-voice-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  touch-action: none;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-voice-btn-compact {
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
}

.dsh-app-center-voice-btn[data-state='recording'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-voice-btn[data-state='transcribing'] {
  opacity: 0.78;
}

.dsh-app-center-voice-btn[data-state='unavailable'],
.dsh-app-center-voice-btn:disabled {
  color: var(--ui-ink-3);
  background: var(--ui-bg-subtle);
  opacity: 0.6;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-voice-btn:hover:not(:disabled):not([data-state='recording']) {
    background: var(--ui-bg-selected);
  }
}

.dsh-app-center-voice-bars {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 14px;
}

.dsh-app-center-voice-bar {
  width: 2px;
  border-radius: 999px;
  background: currentColor;
  transition: height 80ms ease;
}

.dsh-app-center-voice-timer {
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-voice-error {
  font-size: 11.5px;
  color: var(--ui-danger);
}

/* ---- Version B Editorial Build Stream (CreateStudio Stage 2) ---- */

.dsh-app-center-stream-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 24px clamp(18px, 4vw, 28px) 22px;
  box-sizing: border-box;
}

.dsh-app-center-stream {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dsh-app-center-user-bubble {
  align-self: flex-end;
  max-width: 78%;
  padding: 10px 15px;
  border-radius: 16px 16px 4px 16px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font-size: 13.5px;
  line-height: 21px;
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-app-center-ai-block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-ai-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-ai-mark {
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-ai-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ai-prose {
  margin: 0;
  font-size: 13.5px;
  line-height: 22px;
  color: var(--ui-ink-2);
}

.dsh-app-center-inline-working {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  font-size: 12.5px;
  font-weight: 500;
}

/* Inline Session Approval Card (CreateStudio) */
.dsh-app-center-approval-card-inner {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px 17px;
}

.dsh-app-center-approval-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-approval-reason {
  margin: 0;
  font-size: 13.5px;
  line-height: 21px;
  color: var(--ui-ink-1);
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-app-center-approval-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
}

/* Live Working Activity Bar (CreateStudio Editorial Stream) */
.dsh-app-center-activity-bar {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px 14px;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-activity-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-activity-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-activity-spinner {
  color: var(--ui-accent);
  flex: none;
}

.dsh-app-center-activity-label {
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-activity-timer {
  flex: none;
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-3);
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-activity-recent {
  padding-inline-start: 22px;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-completion-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  padding: 15px 18px;
}

.dsh-app-center-completion-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-completion-icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--ui-success-soft);
  color: var(--ui-success);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-completion-title {
  margin: 0;
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-completion-desc {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

/* Floating Docked Capsule Steer Bar */
.dsh-app-center-steer-dock {
  flex: none;
  padding: 10px clamp(18px, 4vw, 28px) 18px;
  background: var(--ui-bg-base);
}

.dsh-app-center-steer-bar {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px 6px 16px;
  border-radius: 999px;
  border: 0;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--ui-shadow-composer);
  transition: box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-steer-bar:focus-within {
  box-shadow: var(--ui-shadow-composer-focus);
}

.dsh-app-center-steer-input {
  flex: 1;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13.5px;
  outline: none;
}

.dsh-app-center-steer-input::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-steer-send {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--ui-on-solid);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease;
}

.dsh-app-center-steer-send:disabled {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-steer-send:hover:not(:disabled) {
    background: var(--ui-accent-hover);
  }
}

/* ---- Frameless Editorial Timeline Steps ---- */

.dsh-app-center-step-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-step-overview {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 0 2px;
}

.dsh-app-center-step-overview-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-step-plan-title {
  font-weight: 500;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-progress-track {
  position: relative;
  display: flex;
  align-items: stretch;
  width: 100%;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-progress-seg {
  height: 100%;
  transition: width var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-progress-seg[data-part='done'] {
  background: var(--ui-success);
}

.dsh-app-center-progress-seg[data-part='active'] {
  background: var(--ui-accent);
}

.dsh-app-center-progress-seg[data-part='blocked'] {
  background: var(--ui-danger);
}

.dsh-app-center-progress-seg[data-part='pending'] {
  background: transparent;
}

.dsh-app-center-progress-shimmer {
  position: absolute;
  inset-block: 0;
  left: 0;
  pointer-events: none;
  background: color-mix(in srgb, var(--ui-on-solid) 24%, transparent);
  animation: dsh-app-center-shimmer 2s ease-in-out infinite;
}

@keyframes dsh-app-center-shimmer {
  0%, 100% { opacity: 0.1; }
  50% { opacity: 0.45; }
}

.dsh-app-center-step-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dsh-app-center-step-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-step-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  padding: 7px 10px;
  border: 0;
  border-radius: var(--ui-radius-md);
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  text-align: left;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-step-row-btn {
  cursor: pointer;
}

@media (hover: hover) {
  .dsh-app-center-step-row-btn:hover {
    background: var(--ui-bg-subtle);
  }
}

.dsh-app-center-step-row[data-status='active'] {
  background: var(--ui-accent-soft);
  color: var(--ui-ink-1);
}

.dsh-app-center-step-row[data-status='pending'] {
  color: var(--ui-ink-3);
}

.dsh-app-center-step-row[data-status='blocked'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-step-icon {
  flex: none;
  width: 17px;
  height: 17px;
  margin-top: 1px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.dsh-app-center-step-icon[data-status='done'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-step-icon[data-status='active'] {
  color: var(--ui-accent);
}

.dsh-app-center-step-icon[data-status='blocked'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-step-icon[data-status='paused'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-step-icon[data-status='pending'] {
  border: 1.5px solid var(--ui-line-2);
}

.dsh-app-center-step-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-step-primary {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-step-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-step-title-strong {
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-step-meta {
  flex: none;
  margin-inline-start: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-ink-3);
}

.dsh-app-center-step-note {
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-step-caret {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: var(--ui-ink-3);
  transition: transform var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-step-caret[data-open='true'] {
  transform: rotate(90deg);
}

.dsh-app-center-step-children {
  margin-inline-start: 18px;
  padding-inline-start: 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-step-parallel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
  margin-inline-start: 26px;
  padding: 4px 0 6px;
}

.dsh-app-center-step-lane {
  min-width: 0;
  padding: 8px 10px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
}

.dsh-app-center-step-lane-caption {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 4px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-collapse[data-open='true'] {
  grid-template-rows: 1fr;
}

.dsh-app-center-collapse-body {
  min-height: 0;
  overflow: hidden;
}

.dsh-app-center-idle-note {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ink-3);
}

/* ---- Frameless Editorial Visual Ask Card ---- */

.dsh-app-center-ask-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 4px;
}

.dsh-app-center-ask-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}

.dsh-app-center-ask-title-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-ask-question {
  margin: 0;
  font-size: 15.5px;
  line-height: 23px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-detail {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ink-2);
  white-space: pre-wrap;
}

.dsh-app-center-ask-split {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(240px, 0.85fr);
  gap: 14px;
  align-items: start;
}

.dsh-app-center-ask-option-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dsh-app-center-embed-ask {
  width: 100%;
  min-width: 0;
}

.dsh-app-center-scaled-viewport {
  position: relative;
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-scaled-viewport-tall {
  height: 360px;
}

.dsh-app-center-scaled-viewport-compare {
  flex: 1;
  min-height: 0;
  height: auto;
}

.dsh-app-center-scaled-viewport[data-mode='actual'] {
  overflow: auto;
}

.dsh-app-center-scaled-iframe {
  display: block;
  border: 0;
  background: var(--ui-bg-base);
  transform-origin: top left;
}

.dsh-app-center-compare-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  box-sizing: border-box;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-compare-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-compare-pane {
  display: flex;
  flex-direction: column;
  height: clamp(360px, 50vh, 500px);
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
}

.dsh-app-center-compare-pane[data-selected='true'] {
  box-shadow: 0 0 0 1.5px var(--ui-accent), var(--ui-shadow-xs);
}

.dsh-app-center-compare-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 12px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-compare-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-dialog-header-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-ask-option-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-ask-option-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 13px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  cursor: pointer;
  text-align: left;
  transition: box-shadow var(--ui-dur) var(--ui-ease), background-color var(--ui-dur-fast) ease, transform var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-ask-option-card[data-selected='true'] {
  background: color-mix(in srgb, var(--ui-accent) 4%, var(--ui-bg-base));
  box-shadow: 0 0 0 1.5px var(--ui-accent), 0 4px 14px -4px color-mix(in srgb, var(--ui-accent) 18%, transparent);
}

@media (hover: hover) {
  .dsh-app-center-ask-option-card:hover:not([data-selected='true']) {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-ask-option-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.dsh-app-center-ask-option-label {
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-option-desc {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-2);
}

.dsh-app-center-ask-check {
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: 1.5px solid var(--ui-line-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-on-solid);
  background: transparent;
  transition: background-color var(--ui-dur-fast) ease, border-color var(--ui-dur-fast) ease;
}

.dsh-app-center-ask-check[data-multi='true'] {
  border-radius: var(--ui-radius-xs);
}

.dsh-app-center-ask-check[data-selected='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent);
}

.dsh-app-center-visual-frame-box {
  position: relative;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  overflow: hidden;
}

.dsh-app-center-visual-frame-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px 5px 10px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-visual-iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 220px;
  border: 0;
  background: var(--ui-bg-base);
}

.dsh-app-center-visual-iframe-tall {
  aspect-ratio: 16 / 10;
  min-height: 340px;
}

.dsh-app-center-visual-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 10;
  min-height: 200px;
  padding: 16px;
  font-size: 12.5px;
  color: var(--ui-ink-3);
  text-align: center;
}

.dsh-app-center-ask-custom-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px 5px 14px;
  border-radius: 12px;
  border: 0;
  background: var(--ui-bg-subtle);
  transition: background-color var(--ui-dur) var(--ui-ease), box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-ask-custom-row:focus-within {
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-ask-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-ask-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-ask-skip {
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

/* ---- Dialogs & Lightbox (NO backdrop-filter blur) ---- */

.dsh-app-center-dialog {
  box-sizing: border-box;
  width: min(460px, calc(100vw - 32px));
  max-width: none;
  max-height: calc(100vh - 48px);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 0;
  border-radius: 14px;
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent);
  font: inherit;
}

.dsh-app-center-dialog-lightbox {
  width: min(1040px, calc(100vw - 48px));
  height: min(760px, calc(100vh - 56px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-dialog::backdrop {
  background: var(--dsw-alias-bg-mask-1);
}

.dsh-app-center-dialog-content {
  padding: 20px 24px 22px;
}

.dsh-app-center-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.dsh-app-center-dialog-lightbox .dsh-app-center-dialog-header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
}

.dsh-app-center-lightbox-iframe {
  flex: 1;
  width: 100%;
  border: 0;
  background: var(--ui-bg-base);
}

.dsh-app-center-dialog-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-dialog-description {
  margin: 8px 0 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ink-2);
}

.dsh-app-center-checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
  font-size: 13px;
  color: var(--ui-ink-1);
  cursor: pointer;
}

.dsh-app-center-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 22px;
}

.dsh-app-center-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 860px) {
  .dsh-app-center-compare-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-starter-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-topbar-hint {
    display: none;
  }
}

@media (max-width: 640px) {
  .dsh-app-center-choices {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-search {
    width: 148px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-app-center-page *,
  .dsh-app-center-page *::before,
  .dsh-app-center-page *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
`;

// src/client/TroubleshootView.tsx
var import_react12 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function statusTone(status) {
  if (status === "ok") return "success";
  if (status === "warn") return "warn";
  return "warn";
}
function TroubleshootView({
  ctx,
  t,
  initialError,
  fromAppId,
  onBack,
  onFixed
}) {
  const [report, setReport] = (0, import_react12.useState)(null);
  const [checking, setChecking] = (0, import_react12.useState)(true);
  const [fixing, setFixing] = (0, import_react12.useState)(false);
  const [showTechDetails, setShowTechDetails] = (0, import_react12.useState)(false);
  const [notice, setNotice] = (0, import_react12.useState)(null);
  const runCheck = (0, import_react12.useCallback)(async () => {
    setChecking(true);
    try {
      const next = await callAppCenterRpc(ctx, "runDiagnostics", void 0);
      setReport(next);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "troubleshootError", { error: msg }) });
    } finally {
      setChecking(false);
    }
  }, [ctx, t]);
  (0, import_react12.useEffect)(() => {
    void runCheck();
  }, [runCheck]);
  const handleAutoFix = async (checkIds) => {
    if (fixing) return;
    setFixing(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "autoFixDiagnostics", checkIds ? { checkIds } : void 0);
      setReport(res.report);
      setNotice({
        kind: "status",
        text: res.fixed.length > 0 ? t("troubleshootFixDone") : t("troubleshootNothingToFix")
      });
      onFixed?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "troubleshootError", { error: msg }) });
    } finally {
      setFixing(false);
    }
  };
  const hasFixableIssue = Boolean(
    report?.checks.some((c) => c.status !== "ok" && c.fixable)
  );
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: onBack,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ArrowLeftIcon, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("backToList") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h1", { className: "dsh-app-center-breadcrumb-current", style: { margin: 0, fontSize: "inherit" }, children: t("troubleshootTitle") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            disabled: checking || fixing,
            onClick: () => void runCheck(),
            children: [
              checking ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(RefreshIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: checking ? t("troubleshootChecking") : t("troubleshootRecheck") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
            disabled: checking || fixing || !report,
            onClick: () => void handleAutoFix(),
            children: [
              fixing ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CheckIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: fixing ? t("troubleshootFixing") : t("troubleshootAutoFixAll") })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-container-settings dsh-app-center-settings", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      initialError && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-tray-inner", style: { padding: "14px 16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-chip-row", style: { marginBottom: "6px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ShieldAlertIcon, { size: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("strong", { children: t("troubleshootIncomingTitle") }),
          fromAppId && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-app-center-pill", children: fromAppId })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { style: { margin: 0, fontSize: "12.5px", opacity: 0.85 }, children: initialError })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-settings-group-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { className: "dsh-app-center-settings-label", children: report ? report.overall === "ok" ? t("troubleshootOverallOk") : t("troubleshootOverallAttention") : t("troubleshootChecking") }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: () => setShowTechDetails((prev) => !prev),
              children: showTechDetails ? t("troubleshootHideDetails") : t("troubleshootShowDetails")
            }
          )
        ] }),
        checking && !report ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-loading-state", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(QuietSpinner, { size: 16 }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: t("troubleshootChecking") })
        ] }) : report ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-settings-card", children: report.checks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-settings-row-title", children: item.title }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: item.summary }),
            showTechDetails && item.detail && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-mono", style: { marginTop: "4px" }, children: item.detail })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
            item.status !== "ok" && item.fixable && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                disabled: fixing,
                onClick: () => void handleAutoFix([item.id]),
                children: t("troubleshootFixOne")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": statusTone(item.status),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": item.status === "ok" ? "online" : "warn",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: item.status === "ok" ? t("troubleshootStatusOk") : item.status === "warn" ? t("troubleshootStatusWarn") : t("troubleshootStatusError") })
                ]
              }
            )
          ] })
        ] }, item.id)) }) : null,
        report && !hasFixableIssue && report.overall === "ok" && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "dsh-app-center-settings-row-desc", style: { marginTop: "8px" }, children: t("troubleshootAllGoodHint") })
      ] })
    ] }) })
  ] });
}

// src/client/AppCenterPage.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function deriveDraftName2(idea, fallback) {
  const cleaned = idea.trim().replace(/\s+/g, " ");
  if (!cleaned) return fallback;
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}\u2026` : cleaned;
}
function AppCenterPage({ ctx, t, askInterceptor }) {
  const [mode, setMode] = (0, import_react13.useState)(readStoredMode);
  const [view, setView] = (0, import_react13.useState)({ kind: "list" });
  const [apps, setApps] = (0, import_react13.useState)([]);
  const [activeBuilds, setActiveBuilds] = (0, import_react13.useState)([]);
  const [bridge, setBridge] = (0, import_react13.useState)(null);
  const [voice, setVoice] = (0, import_react13.useState)(null);
  const [paths, setPaths] = (0, import_react13.useState)(null);
  const [defaultCuaPolicy, setDefaultCuaPolicy] = (0, import_react13.useState)("ask");
  const [pendingApprovals, setPendingApprovals] = (0, import_react13.useState)([]);
  const [speechAvailable, setSpeechAvailable] = (0, import_react13.useState)(false);
  const [loading, setLoading] = (0, import_react13.useState)(true);
  const [notice, setNotice] = (0, import_react13.useState)(null);
  const headingRef = (0, import_react13.useRef)(null);
  const focusHeadingRef = (0, import_react13.useRef)(false);
  const headingId = (0, import_react13.useId)();
  const refreshState = (0, import_react13.useCallback)(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const state = await callAppCenterRpc(ctx, "getState", void 0);
      setApps(Array.isArray(state.apps) ? state.apps : []);
      setActiveBuilds(Array.isArray(state.activeBuilds) ? state.activeBuilds : []);
      setBridge(state.bridge ?? null);
      setVoice(state.voice ?? null);
      setPaths(state.paths ?? null);
      if (state.defaultCuaPolicy === "ask" || state.defaultCuaPolicy === "deny") {
        setDefaultCuaPolicy(state.defaultCuaPolicy);
      }
      setPendingApprovals(Array.isArray(state.pendingApprovals) ? state.pendingApprovals : []);
      setSpeechAvailable(Boolean(state.speechAvailable));
      const incomingNav = state.pendingNav;
      if (incomingNav && typeof incomingNav.view === "string") {
        void callAppCenterRpc(ctx, "consumePendingNav", void 0).catch(() => {
        });
        if (incomingNav.view === "troubleshoot") {
          setView({
            kind: "troubleshoot",
            initialError: incomingNav.error,
            fromAppId: incomingNav.appId
          });
        } else if (incomingNav.view === "create" && incomingNav.sessionId && incomingNav.appId) {
          const matched = (state.apps || []).find((a) => a.id === incomingNav.appId);
          setView({
            kind: "create",
            appId: incomingNav.appId,
            appName: matched?.name || incomingNav.appId,
            sessionId: incomingNav.sessionId
          });
        } else if (incomingNav.view === "detail" && incomingNav.appId) {
          setView({ kind: "detail", appId: incomingNav.appId });
        }
      }
      const localMode = readStoredMode();
      if (localMode === null && isUserMode(state.mode)) {
        writeStoredMode(state.mode);
        setMode(state.mode);
      } else if (localMode !== null && state.mode !== localMode) {
        void callAppCenterRpc(ctx, "setMode", { mode: localMode }).catch(() => {
        });
      }
    } catch {
    } finally {
      if (!silent) setLoading(false);
    }
  }, [ctx]);
  (0, import_react13.useEffect)(() => {
    void refreshState(false);
  }, [refreshState]);
  (0, import_react13.useEffect)(() => {
    if (mode === null || view.kind !== "list") return void 0;
    let disposed = false;
    let timer;
    const tick = async () => {
      if (disposed) return;
      if (typeof document === "undefined" || !document.hidden) {
        await refreshState(true);
      }
      if (!disposed) {
        timer = window.setTimeout(() => {
          void tick();
        }, 6e3);
      }
    };
    timer = window.setTimeout(() => {
      void tick();
    }, 6e3);
    return () => {
      disposed = true;
      if (timer !== void 0) window.clearTimeout(timer);
    };
  }, [mode, view.kind, refreshState]);
  (0, import_react13.useEffect)(() => {
    if (!notice || notice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [notice]);
  (0, import_react13.useEffect)(() => {
    if (focusHeadingRef.current && headingRef.current !== null) {
      focusHeadingRef.current = false;
      headingRef.current.focus();
    }
  }, [mode]);
  const chooseMode = (0, import_react13.useCallback)((next) => {
    const hadMode = mode !== null;
    const saved = writeStoredMode(next);
    setMode(next);
    if (!hadMode) focusHeadingRef.current = true;
    void callAppCenterRpc(ctx, "setMode", { mode: next }).catch(() => {
    });
    if (!saved) {
      setNotice({ kind: "error", text: t("modeSaveError") });
      return;
    }
    setNotice(
      hadMode ? {
        kind: "status",
        text: t(next === "ordinary" ? "modeSwitchedOrdinary" : "modeSwitchedProfessional")
      } : null
    );
  }, [ctx, mode, t]);
  const handleInstantCreate = (0, import_react13.useCallback)(async (idea) => {
    if (mode === null) return;
    try {
      const result = await callAppCenterRpc(ctx, "startCreate", { idea, mode });
      setView({
        kind: "create",
        appId: result.appId,
        appName: deriveDraftName2(idea, t("studioDraftFallback")),
        sessionId: result.sessionId,
        initialPrompt: idea
      });
      void refreshState(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "studioStartError", { error: msg }) });
    }
  }, [ctx, mode, t, refreshState]);
  const handleResumeBuild = (0, import_react13.useCallback)((build) => {
    setView({
      kind: "create",
      appId: build.appId,
      appName: build.appName,
      sessionId: build.sessionId,
      initialPrompt: build.initialPrompt || build.title
    });
  }, []);
  const handleOpenBuildSession = (0, import_react13.useCallback)(
    (appId, appName, sessionId, initialPrompt) => {
      setView({
        kind: "create",
        appId,
        appName,
        sessionId,
        initialPrompt
      });
    },
    []
  );
  const handleLaunchApp = (0, import_react13.useCallback)(async (app) => {
    try {
      await callAppCenterRpc(ctx, "launchApp", { appId: app.id });
      setNotice({ kind: "status", text: formatText(t, "launchSuccess", { name: app.name }) });
      void refreshState(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "launchError", { error: msg }) });
    }
  }, [ctx, t, refreshState]);
  const handleQuitApp = (0, import_react13.useCallback)(async (app) => {
    try {
      await callAppCenterRpc(ctx, "quitApp", { appId: app.id });
      setNotice({ kind: "status", text: formatText(t, "quitSuccess", { name: app.name }) });
      void refreshState(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "quitError", { error: msg }) });
    }
  }, [ctx, t, refreshState]);
  const handleIterateApp = (0, import_react13.useCallback)((app) => {
    setView({
      kind: "create",
      iterateApp: { appId: app.id, appName: app.name }
    });
  }, []);
  const handleResolveApproval = (0, import_react13.useCallback)(
    async (approvalId, decision) => {
      try {
        await callAppCenterRpc(ctx, "resolveApproval", { approvalId, decision });
        setPendingApprovals((prev) => prev.filter((item) => item.approvalId !== approvalId));
        setNotice({ kind: "status", text: t("approvalResolved") });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setNotice({ kind: "error", text: formatText(t, "approvalError", { error: msg }) });
      }
    },
    [ctx, t]
  );
  const onboardingHeadingId = `${headingId}-onboarding`;
  if (mode === null) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      "section",
      {
        className: "dsh-app-center-page",
        "data-app-center": "onboarding",
        "aria-labelledby": onboardingHeadingId,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("style", { children: CSS }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsh-app-center-scroll dsh-app-center-scroll-onboarding", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Onboarding, { t, headingId: onboardingHeadingId, onChoose: chooseMode }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    "section",
    {
      className: "dsh-app-center-page",
      "data-app-center": view.kind,
      "aria-labelledby": view.kind === "list" ? headingId : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("style", { children: CSS }),
        view.kind === "list" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          AppList,
          {
            ctx,
            t,
            headingId,
            headingRef,
            apps,
            activeBuilds,
            loading,
            speechAvailable,
            pendingApprovals,
            notice,
            onOpenSettings: () => {
              setView({ kind: "settings" });
              void refreshState(true);
            },
            onStartCreate: (initialIdea) => setView({ kind: "create", initialIdea }),
            onInstantCreate: handleInstantCreate,
            onResumeBuild: handleResumeBuild,
            onOpenDetail: (appId) => setView({ kind: "detail", appId }),
            onLaunchApp: handleLaunchApp,
            onQuitApp: handleQuitApp,
            onIterateApp: handleIterateApp,
            onResolveApproval: handleResolveApproval
          }
        ),
        view.kind === "settings" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          SettingsView,
          {
            ctx,
            t,
            mode,
            voice,
            bridge,
            paths,
            defaultCuaPolicy,
            onBack: () => {
              setView({ kind: "list" });
              void refreshState(true);
            },
            onOpenTroubleshoot: () => setView({ kind: "troubleshoot" }),
            onModeChange: chooseMode,
            onVoiceUpdated: (nextVoice) => {
              setVoice(nextVoice);
              setSpeechAvailable(nextVoice.sttAvailable);
            },
            onDefaultCuaPolicyUpdated: (nextPolicy) => setDefaultCuaPolicy(nextPolicy)
          }
        ),
        view.kind === "troubleshoot" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          TroubleshootView,
          {
            ctx,
            t,
            initialError: view.initialError,
            fromAppId: view.fromAppId,
            onBack: () => {
              setView({ kind: "list" });
              void refreshState(true);
            },
            onFixed: () => {
              void refreshState(true);
            }
          }
        ),
        view.kind === "detail" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          AppDetail,
          {
            ctx,
            t,
            appId: view.appId,
            onBack: () => {
              setView({ kind: "list" });
              void refreshState(false);
            },
            onDeleted: (appName) => {
              setView({ kind: "list" });
              setNotice({ kind: "status", text: formatText(t, "deleteSuccess", { name: appName }) });
              void refreshState(false);
            },
            onRequestIterate: (appId, appName) => {
              setView({ kind: "create", iterateApp: { appId, appName } });
            },
            onOpenBuildSession: handleOpenBuildSession
          }
        ),
        view.kind === "create" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          CreateStudio,
          {
            ctx,
            t,
            mode,
            speechAvailable,
            askInterceptor,
            initialIdea: view.initialIdea,
            initialPrompt: view.initialPrompt,
            initialSessionId: view.sessionId,
            initialAppId: view.appId,
            initialAppName: view.appName,
            iterateApp: view.iterateApp,
            onBack: () => {
              setView({ kind: "list" });
              void refreshState(false);
            },
            onOpenAppDetail: (appId) => {
              void refreshState(true);
              setView({ kind: "detail", appId });
            },
            onAppCreated: () => {
              void refreshState(true);
            }
          }
        )
      ]
    }
  );
}

// src/client/index.ts
var inject = ["slots", "locale"];
function resolveRequestSessionId2(ctx, owner, request) {
  if (typeof request.sessionId === "string" && request.sessionId.length > 0) {
    return request.sessionId;
  }
  const sessions = getClientService(ctx, "sessions");
  if (typeof sessions?.scopeOf === "function") {
    const fromOwner = sessions.scopeOf(owner);
    if (fromOwner) return fromOwner;
    if (request.agent !== void 0) {
      const fromAgent = sessions.scopeOf(request.agent);
      if (fromAgent) return fromAgent;
    }
  }
  return void 0;
}
function createAskInterceptor(ctx) {
  const claimed = /* @__PURE__ */ new Map();
  return {
    claims(sessionId) {
      const entry = claimed.get(sessionId);
      return entry !== void 0 && entry.count > 0;
    },
    claim(sessionId, handler) {
      const prev = claimed.get(sessionId);
      const count = (prev?.count ?? 0) + 1;
      claimed.set(sessionId, { count, handler: handler ?? prev?.handler });
      let released = false;
      return () => {
        if (released) return;
        released = true;
        const current = claimed.get(sessionId);
        if (!current) return;
        if (current.count <= 1) {
          claimed.delete(sessionId);
        } else {
          claimed.set(sessionId, {
            count: current.count - 1,
            handler: current.handler === handler ? void 0 : current.handler
          });
        }
      };
    },
    release(sessionId) {
      claimed.delete(sessionId);
    },
    async dispatch(owner, request, next) {
      if (!request || typeof request !== "object") {
        return next();
      }
      const sessionId = resolveRequestSessionId2(ctx, owner, request);
      if (!sessionId) {
        return next();
      }
      const entry = claimed.get(sessionId);
      if (!entry || entry.count <= 0 || !entry.handler) {
        return next();
      }
      return entry.handler(owner, request, next);
    }
  };
}
function apply(ctx) {
  if (typeof document === "undefined" || document.documentElement.dataset.platform !== "darwin") {
    return;
  }
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "app-center: dictionaries");
  const t = ctx.locale.bind(NS);
  const askInterceptor = createAskInterceptor(ctx);
  ctx.effect(() => {
    const dispose = ctx.reflect?.provide?.("appCenterAskInterceptor", askInterceptor) ?? ctx.provide?.("appCenterAskInterceptor", askInterceptor);
    return () => {
      if (typeof dispose === "function") dispose();
    };
  }, "app-center: ask interceptor");
  const attachRemoteWaterfall = (targetCtx) => {
    const remote = getClientService(targetCtx, "remote");
    if (typeof remote?.$on !== "function") return void 0;
    const dispose = remote.$on(
      "user-questions/request",
      function(request, next) {
        return askInterceptor.dispatch(this, request, next);
      }
    );
    return typeof dispose === "function" ? dispose : void 0;
  };
  if (typeof ctx.inject === "function") {
    ctx.inject(["remote"], (remoteCtx) => {
      remoteCtx.effect(() => attachRemoteWaterfall(remoteCtx), "app-center: visual ask waterfall");
    });
  } else {
    ctx.effect(() => attachRemoteWaterfall(ctx), "app-center: visual ask waterfall");
  }
  ctx.slots.inject(
    "sidebar.panellist",
    () => ctx.slots.register(
      {
        name: "sidebar.panellist",
        id: "app-center",
        order: 20,
        label: () => t("panel"),
        locale: NS
      },
      SidebarIcon
    )
  );
  function MainPanel(props) {
    return import_react14.default.createElement(AppCenterPage, {
      ctx,
      t: props?.t ?? t,
      askInterceptor
    });
  }
  ctx.slots.inject(
    "main",
    () => ctx.slots.register(
      {
        name: "main",
        key: "app-center",
        locale: NS
      },
      MainPanel
    )
  );
}

    return module.exports;
  }
});
