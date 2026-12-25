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
var import_react30 = __toESM(require("react"), 1);

// src/client/AppCenterPage.tsx
var import_react28 = require("react");

// src/client/AppDetail.tsx
var import_react3 = require("react");

// src/client/EditAppModal.tsx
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
function DownloadIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2.75v7.5M5 7.5L8 10.5l3-3M2.75 12.25v.5a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1v-.5", stroke: "currentColor", strokeWidth: 1.45, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function EditIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11.35 2.65a1.5 1.5 0 0 1 2.12 2.12l-7.2 7.2-2.77.65.65-2.77 7.2-7.2z", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function LayoutSidebarIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 2.25, y: 2.75, width: 11.5, height: 10.5, rx: 2, stroke: "currentColor", strokeWidth: 1.35 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 2.75v10.5", stroke: "currentColor", strokeWidth: 1.35 })
  ] });
}
function AppWindowIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 2.25, y: 2.75, width: 11.5, height: 10.5, rx: 2, stroke: "currentColor", strokeWidth: 1.35 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.25 6h11.5", stroke: "currentColor", strokeWidth: 1.35 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 4.25, cy: 4.4, r: 0.55, fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 6, cy: 4.4, r: 0.55, fill: "currentColor" })
  ] });
}
function LayersIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2.5L2.5 5.5 8 8.5l5.5-3L8 2.5zM2.5 8.25L8 11.25l5.5-3M2.5 11L8 14l5.5-3", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function UploadIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 10.5V3M5 5.75L8 2.75l3 3M2.75 12.25v.5a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1v-.5", stroke: "currentColor", strokeWidth: 1.45, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function PauseIcon({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 4.25, y: 3.25, width: 2.5, height: 9.5, rx: 0.9, fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 9.25, y: 3.25, width: 2.5, height: 9.5, rx: 0.9, fill: "currentColor" })
  ] });
}
function PackageIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2.25L13.25 5v6L8 13.75 2.75 11V5L8 2.25zM8 7.75V13.75M8 7.75L13.25 5M8 7.75L2.75 5", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }) });
}
function ArchiveIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 2.25, y: 2.75, width: 11.5, height: 3, rx: 1, stroke: "currentColor", strokeWidth: 1.35 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.25 5.75v6.5a1.25 1.25 0 0 0 1.25 1.25h7a1.25 1.25 0 0 0 1.25-1.25v-6.5M6.5 8.75h3", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
}
function SlidersIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 4.5h7M12 4.5h1.5M2.5 8h2M7 8h6.5M2.5 11.5h8.5M13.5 11.5H13.5", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 10.75, cy: 4.5, r: 1.4, stroke: "currentColor", strokeWidth: 1.3 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 5.75, cy: 8, r: 1.4, stroke: "currentColor", strokeWidth: 1.3 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: 12, cy: 11.5, r: 1.4, stroke: "currentColor", strokeWidth: 1.3 })
  ] });
}
function WandIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 13.5l7.75-7.75M8.25 4.75l3 3M11.5 2v2M13 3.5h-2M5.5 2.5v1.5M6.25 3.25h-1.5M12.5 8.5V10M13.25 9.25h-1.5", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function FloatingPanelIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 2.25, y: 2.75, width: 11.5, height: 10.5, rx: 2, stroke: "currentColor", strokeWidth: 1.35 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 7.25, y: 7.25, width: 4.75, height: 4, rx: 1, fill: "currentColor", fillOpacity: 0.22, stroke: "currentColor", strokeWidth: 1.25 })
  ] });
}
function KeyboardIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: 1.75, y: 3.75, width: 12.5, height: 8.5, rx: 1.75, stroke: "currentColor", strokeWidth: 1.35 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.25 6.5h1M6.75 6.5h1M9.25 6.5h1M11.75 6.5h.5M4.5 9.5h7", stroke: "currentColor", strokeWidth: 1.35, strokeLinecap: "round" })
  ] });
}
function ShieldCheckIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 2l5 2v3.75c0 3.1-2.1 5.3-5 6.25-2.9-.95-5-3.15-5-6.25V4l5-2z", stroke: "currentColor", strokeWidth: 1.35, strokeLinejoin: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.75 8.15l1.6 1.6 3-3.25", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" })
  ] });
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
  // Onboarding (versioned 2-step visual wizard)
  onboardingTitle: "\u6B22\u8FCE\u4F7F\u7528 APP \u4E2D\u5FC3",
  onboardingSubtitle: "\u5B8C\u6210\u4E24\u6B65\u57FA\u7840\u504F\u597D\u8BBE\u7F6E\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u5728\u8BBE\u7F6E\u4E2D\u5FC3\u8C03\u6574\u3002",
  onboardingUpdateBadge: "\u65B0\u7248\u5F15\u5BFC",
  onboardingStep1Label: "\u534F\u4F5C\u6A21\u5F0F",
  onboardingStep2Label: "\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",
  onboardingStepProgress: "\u7B2C {step} / {total} \u6B65",
  onboardingStep1Title: "\u9009\u62E9\u521B\u5EFA\u534F\u4F5C\u65B9\u5F0F",
  onboardingStep1Subtitle: "\u51B3\u5B9A\u65B0\u5EFA\u5E94\u7528\u65F6\uFF0C\u7531 AI \u76F4\u63A5\u51B3\u7B56\u8FD8\u662F\u5148\u548C\u4F60\u5BF9\u9F50\u6280\u672F\u7EC6\u8282\u3002",
  onboardingStep2Title: "\u914D\u7F6E\u589E\u5F3A\u63D2\u4EF6\u7684\u4F5C\u7528\u8303\u56F4",
  onboardingStep2Subtitle: "APP \u4E2D\u5FC3\u5185\u7F6E\u4E86 Better PTC \u4E0E Better Ask \u4E24\u9879\u53EF\u914D\u7F6E\u8303\u56F4\u7684\u589E\u5F3A\u63D2\u4EF6\uFF0C\u5E76\u968F\u5305\u96C6\u6210\u5B98\u65B9 GenUI \u53EF\u89C6\u5316\u6E32\u67D3\u7EC4\u4EF6\u3002\u4FEE\u6539\u540E\u5373\u65F6\u751F\u6548\uFF0C\u65E0\u9700\u91CD\u542F\u3002",
  onboardingOrdinaryDescription: "\u4E0D\u5173\u5FC3\u6280\u672F\u7EC6\u8282\uFF0C\u81EA\u52A8\u9009\u597D\u6846\u67B6\u4E0E\u4F9D\u8D56\uFF0C\u7528\u754C\u9762\u8349\u56FE\u786E\u8BA4\u540E\u76F4\u63A5\u6253\u5305\u3002",
  onboardingProfessionalDescription: "\u5148\u8BF4\u660E\u67B6\u6784\u3001\u6280\u672F\u6808\u9009\u62E9\u3001\u80FD\u529B\u6743\u9650\u4E0E\u53D6\u820D\uFF0C\u786E\u8BA4\u540E\u518D\u52A8\u624B\u6784\u5EFA\u3002",
  onboardingNext: "\u4E0B\u4E00\u6B65",
  onboardingPrev: "\u4E0A\u4E00\u6B65",
  onboardingFinish: "\u5B8C\u6210\u5E76\u5F00\u59CB",
  onboardingSaving: "\u6B63\u5728\u4FDD\u5B58\u2026",
  onboardingCancelReturn: "\u8FD4\u56DE\u8BBE\u7F6E",
  onboardingSaveError: "\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{error}",
  // Plugin Scopes & Visual Previews (Better PTC & Better Ask)
  scopeAppCenterOnly: "\u4EC5 App Center \u4F1A\u8BDD",
  scopeAllSessions: "\u5E94\u7528\u5230\u6240\u6709 DSH \u4F1A\u8BDD",
  pluginScopePtcTitle: "Better PTC\uFF08\u7B49\u5F85\u671F\u95F4\u6682\u505C\u8BA1\u65F6\uFF09",
  pluginScopePtcDesc: "\u5728\u7B49\u5F85\u4F60\u56DE\u7B54\u95EE\u9898\u6216\u5BA1\u67E5\u65B9\u6848\u671F\u95F4\u81EA\u52A8\u6682\u505C PTC 60 \u79D2\u5012\u8BA1\u65F6\uFF0C\u907F\u514D\u957F\u4EFB\u52A1\u88AB\u610F\u5916\u8D85\u65F6\u4E2D\u65AD\u3002",
  pluginScopePtcStandardLabel: "\u666E\u901A PTC",
  pluginScopePtcStandardStep1: "\u8FD0\u884C\u4EE3\u7801",
  pluginScopePtcStandardStep2: "\u7B49\u5F85\u56DE\u7B54 \xB7 60s \u8017\u5C3D",
  pluginScopePtcStandardResult: "\u8D85\u65F6\u4E2D\u65AD",
  pluginScopePtcBetterLabel: "Better PTC",
  pluginScopePtcBetterStep1: "\u8FD0\u884C\u4EE3\u7801",
  pluginScopePtcBetterStep2: "\u7B49\u5F85\u56DE\u7B54 \xB7 \u6682\u505C\u8BA1\u65F6",
  pluginScopePtcBetterResult: "\u6062\u590D\u5E76\u5B8C\u6210",
  pluginScopeAskTitle: "Better Ask\uFF08\u53EF\u89C6\u5316\u8349\u56FE\u63D0\u95EE\uFF09",
  pluginScopeAskDesc: "\u652F\u6301\u4EA4\u4E92\u5F0F\u754C\u9762\u8349\u56FE\u9884\u89C8\u3001\u5E76\u6392\u65B9\u6848\u5BF9\u6BD4\u4E0E\u66F4\u6E05\u6670\u7684\u63D0\u95EE\u5361\u7247\uFF0C\u70B9\u51FB\u4E0B\u65B9\u6807\u7B7E\u53EF\u76F4\u63A5\u4F53\u9A8C\u3002",
  pluginScopeAskPreviewBadge: "\u53EF\u4EA4\u4E92\u793A\u4F8B",
  pluginScopeAskPreviewTimer: "\u8BA1\u65F6\u5DF2\u6682\u505C",
  pluginScopeAskPreviewQ: "\u4F60\u66F4\u504F\u597D\u54EA\u79CD\u5DE5\u4F5C\u533A\u5E03\u5C40\uFF1F",
  pluginScopeAskTabA: "\u65B9\u6848 A \xB7 \u7D27\u51D1\u5206\u680F",
  pluginScopeAskTabB: "\u65B9\u6848 B \xB7 \u5361\u7247\u7F51\u683C",
  pluginScopeAskPreviewNoteA: "\u5DE6\u4FA7\u5927\u7EB2\u6811 + \u53F3\u4FA7\u4E13\u6CE8\u7F16\u8F91\u533A",
  pluginScopeAskPreviewNoteB: "\u53CC\u680F\u6982\u89C8\u5361\u7247 + \u5FEB\u901F\u7B5B\u9009\u9876\u680F",
  pluginScopeGenuiTitle: "GenUI\uFF08@changfenhuang/dsh-genui\uFF09",
  pluginScopeGenuiDesc: "\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E\u5B98\u65B9 GenUI \u6E32\u67D3\u80FD\u529B\uFF0C\u5728\u6240\u6709 DSH \u5BF9\u8BDD\u4E0E\u5185\u7F6E\u5E94\u7528\u4E2D\u652F\u6301\u4EA4\u4E92\u5F0F\u56FE\u8868\u3001Mermaid \u6D41\u7A0B\u56FE\u3001ECharts \u4E0E 3D \u89C6\u56FE\uFF1B\u53EF\u5728 DSH \u539F\u751F\u8BBE\u7F6E\u4E2D\u7BA1\u7406\u3002",
  pluginScopeGenuiBadge: "\u5DF2\u968F\u63D2\u4EF6\u5185\u7F6E",
  pluginScopeGenuiTagCharts: "ECharts \u56FE\u8868",
  pluginScopeGenuiTagMermaid: "Mermaid \u6D41\u7A0B\u56FE",
  pluginScopeGenuiTag3d: "3D / \u4EA4\u4E92\u89C6\u56FE",
  pluginScopeSaved: "\u5DF2\u66F4\u65B0\u63D2\u4EF6\u80FD\u529B\u8303\u56F4\uFF0C\u7ACB\u5373\u751F\u6548\u3002",
  pluginScopeSaveError: "\u66F4\u65B0\u63D2\u4EF6\u8303\u56F4\u5931\u8D25\uFF1A{error}",
  continue: "\u7EE7\u7EED",
  // Top bar & Search
  searchPlaceholder: "\u641C\u7D22\u5E94\u7528\u2026",
  searchEmptyTitle: "\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u5E94\u7528",
  searchEmptyClear: "\u6E05\u7A7A\u641C\u7D22",
  installApp: "\u5B89\u88C5",
  installExternalApp: "\u5B89\u88C5\u5916\u90E8\u5E94\u7528",
  newAppShort: "\u65B0\u5EFA",
  newApp: "\u65B0\u5EFA\u5E94\u7528",
  settingsTitle: "\u8BBE\u7F6E\u4E2D\u5FC3",
  back: "\u8FD4\u56DE",
  backToList: "APP \u4E2D\u5FC3",
  refresh: "\u5237\u65B0",
  loadingApps: "\u6B63\u5728\u52A0\u8F7D\u5E94\u7528\u2026",
  myAppsSectionHeading: "\u6211\u7684\u5E94\u7528",
  // Display Modes
  displayModeLabel: "\u5C55\u793A\u5F62\u6001",
  displayMode_sidebar: "\u4EC5\u4FA7\u8FB9\u680F",
  displayMode_app: "\u4EC5\u72EC\u7ACB APP",
  displayMode_both: "\u4FA7\u8FB9\u680F + \u72EC\u7ACB APP",
  displayModeShort_sidebar: "\u4FA7\u8FB9\u680F",
  displayModeShort_app: "\u72EC\u7ACB APP",
  displayModeShort_both: "\u4FA7\u8FB9\u680F \xB7 APP",
  displayModeDesc_sidebar: "\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u4E2D\u5373\u5F00\u5373\u7528\uFF0C\u4E0D\u989D\u5916\u5360\u7528\u5E94\u7528\u7A0B\u5E8F\u76EE\u5F55",
  displayModeDesc_app: "\u6253\u5305\u5B89\u88C5\u5230 ~/Applications\uFF0C\u652F\u6301 Dock\u3001\u60AC\u6D6E\u7A97\u4E0E\u5168\u5C40\u5FEB\u6377\u952E",
  displayModeDesc_both: "\u540C\u65F6\u56FA\u5B9A\u5728 DSH \u5DE6\u4FA7\u680F\u5E76\u5B89\u88C5\u72EC\u7ACB macOS \u5E94\u7528\u5305",
  displayModeNoMainViewHint: "\u6B64\u5E94\u7528\u4E3A\u83DC\u5355\u680F/\u60AC\u6D6E\u7A97\u4E13\u7528\u5F62\u6001\uFF0C\u4EC5\u652F\u6301\u4F5C\u4E3A\u72EC\u7ACB APP \u8FD0\u884C\u3002",
  openInSidebar: "\u4FA7\u8FB9\u680F\u6253\u5F00",
  openStandaloneApp: "\u72EC\u7ACB APP \u6253\u5F00",
  openStandaloneShort: "\u72EC\u7ACB\u6253\u5F00",
  switchToBothAndOpen: "\u4EE5\u72EC\u7ACB APP \u6253\u5F00",
  switchingToApp: "\u6B63\u5728\u6253\u5305\u72EC\u7ACB APP\u2026",
  embeddedReload: "\u5237\u65B0\u9875\u9762",
  embeddedQuickEdit: "\u5FEB\u6377\u4FEE\u6539",
  embeddedQuickEditDrawerTitle: "\u5FEB\u6377\u4FEE\u6539\u8FDB\u5C55",
  embeddedQuickEditResizeHandle: "\u62D6\u62FD\u8C03\u6574\u5FEB\u6377\u4FEE\u6539\u62BD\u5C49\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09",
  embeddedQuickEditPopout: "\u5728\u6784\u5EFA\u89C6\u56FE\u6253\u5F00",
  embeddedQuickEditDoneReloaded: "\u4FEE\u6539\u5DF2\u5B8C\u6210\uFF0C\u9875\u9762\u5DF2\u81EA\u52A8\u5237\u65B0\u3002",
  embeddedFloatingOpen: "\u547C\u51FA\u60AC\u6D6E\u7A97",
  embeddedFloatingOpened: "\u5DF2\u547C\u51FA\u60AC\u6D6E\u7A97\u3002",
  embeddedFloatingError: "\u65E0\u6CD5\u547C\u51FA\u60AC\u6D6E\u7A97\uFF1A{error}",
  embeddedSettings: "\u5E94\u7528\u8BBE\u7F6E",
  embeddedUnavailableTitle: "\u5E94\u7528\u89C6\u56FE\u6682\u4E0D\u53EF\u7528",
  embeddedUnavailableDesc: "\u672C\u5730\u5E95\u5EA7\u6865\u63A5\u5C1A\u672A\u5C31\u7EEA\u6216\u8BE5\u5E94\u7528\u7F3A\u5C11\u4E3B\u9875\u9762\u5165\u53E3\u3002",
  embeddedOpenTroubleshoot: "\u524D\u5F80\u81EA\u52A8\u6392\u969C",
  // Built-in Recommended Apps
  builtinSectionHeading: "\u5185\u7F6E\u63A8\u8350\u5E94\u7528",
  builtinSectionSubtitle: "\u5F00\u7BB1\u5373\u7528\uFF0C\u4E00\u952E\u56FA\u5B9A\u5230 DSH \u5DE6\u4FA7\u680F\u6216\u5B89\u88C5\u4E3A\u72EC\u7ACB macOS \u5E94\u7528",
  builtinInstalledBadge: "\u5DF2\u5B89\u88C5",
  builtinUpdateBadge: "\u6709\u65B0\u7248\u672C",
  builtinInstallNow: "\u4E00\u952E\u5B89\u88C5",
  builtinInstalling: "\u5B89\u88C5\u4E2D\u2026",
  builtinUpdateNow: "\u66F4\u65B0\u81F3 v{version}",
  builtinUpdating: "\u66F4\u65B0\u4E2D\u2026",
  builtinInstallSuccess: "\u5DF2\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u300C{name}\u300D\u3002",
  builtinUpdateSuccess: "\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3\u6700\u65B0\u7248\u672C\u3002",
  builtinInstallError: "\u5B89\u88C5\u5185\u7F6E\u5E94\u7528\u5931\u8D25\uFF1A{error}",
  builtinPreviewKnowledgeBadge: "\u6587\u6863 \xB7 \u77E5\u8BC6\u5E93",
  builtinPreviewKnowledgeExport: "DOCX / PPTX",
  builtinPreviewPaperBadge: "PDF \xB7 arXiv",
  builtinPreviewPaperAsk: "AI \u7CBE\u8BFB",
  // External Install Modal
  installModalTitle: "\u5B89\u88C5\u5916\u90E8\u5E94\u7528",
  installTabGithub: "GitHub",
  installTabNpm: "npm",
  installTabArchive: "\u538B\u7F29\u5305",
  installTabLocal: "\u672C\u5730\u8DEF\u5F84",
  installGithubPlaceholder: "owner/repo \u6216 https://github.com/owner/repo",
  installGithubRefLabel: "\u5206\u652F / \u6807\u7B7E\uFF08\u53EF\u9009\uFF09",
  installGithubRefPlaceholder: "\u5982 main \u6216 v1.0.0",
  installGithubSubpathLabel: "\u5B50\u76EE\u5F55\uFF08\u53EF\u9009\uFF09",
  installGithubSubpathPlaceholder: "\u5982 apps/my-tool",
  installNpmPlaceholder: "\u5305\u540D\u6216\u5305\u540D@\u7248\u672C\uFF0C\u5982 @org/dsh-tool@latest",
  installArchivePlaceholder: "\u8F93\u5165\u6216\u9009\u62E9\u672C\u5730 .zip / .tar.gz / .tgz \u6587\u4EF6\u8DEF\u5F84",
  installLocalPlaceholder: "\u8F93\u5165\u6216\u9009\u62E9\u5305\u542B app.json \u7684\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84",
  installBrowseFile: "\u9009\u62E9\u6587\u4EF6\u2026",
  installBrowseFolder: "\u9009\u62E9\u6587\u4EF6\u5939\u2026",
  installInspectAction: "\u89E3\u6790\u5E76\u9884\u89C8",
  installInspecting: "\u6B63\u5728\u89E3\u6790\u6765\u6E90\u2026",
  installInspectError: "\u89E3\u6790\u6765\u6E90\u5931\u8D25\uFF1A{error}",
  installLocationRequired: "\u8BF7\u5148\u8F93\u5165\u6216\u9009\u62E9\u5B89\u88C5\u6765\u6E90\u8DEF\u5F84\u3002",
  installCandidatesTitle: "\u68C0\u6D4B\u5230\u591A\u4E2A\u5E94\u7528\uFF0C\u8BF7\u9009\u62E9\u8981\u5B89\u88C5\u7684\u4E00\u9879",
  installCustomNameLabel: "\u81EA\u5B9A\u4E49\u5E94\u7528\u540D\u79F0\uFF08\u53EF\u9009\uFF09",
  installCustomNamePlaceholder: "\u7559\u7A7A\u5219\u4F7F\u7528\u9ED8\u8BA4\u540D\u79F0",
  installOverwriteLabel: "\u5DF2\u5B58\u5728\u540C ID \u5E94\u7528\uFF0C\u8986\u76D6\u66F4\u65B0\u5B89\u88C5",
  installConfirmAction: "\u786E\u8BA4\u5B89\u88C5",
  installConfirming: "\u6B63\u5728\u5B89\u88C5\u2026",
  installConfirmError: "\u5B89\u88C5\u5931\u8D25\uFF1A{error}",
  installSuccessTitle: "\u5DF2\u5B89\u88C5\u300C{name}\u300D",
  installSuccessDesc: "\u5E94\u7528\u5DF2\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002",
  installOpenNow: "\u7ACB\u5373\u6253\u5F00",
  installBackToSource: "\u66F4\u6362\u6765\u6E90",
  installSourceKind_github: "GitHub",
  installSourceKind_npm: "npm",
  installSourceKind_archive: "\u538B\u7F29\u5305",
  installSourceKind_local: "\u672C\u5730\u76EE\u5F55",
  installSourceKind_builtin: "\u5185\u7F6E\u5E94\u7528",
  installSourceKind_created: "\u672C\u5730\u521B\u5EFA",
  // Edit App Modal & Updates
  editAppAction: "\u7F16\u8F91",
  editModalTitle: "\u7F16\u8F91\u5E94\u7528\u4FE1\u606F",
  editNameLabel: "\u5E94\u7528\u540D\u79F0",
  editNamePlaceholder: "\u8F93\u5165\u5E94\u7528\u663E\u793A\u540D\u79F0",
  editDescLabel: "\u5E94\u7528\u7B80\u4ECB",
  editDescPlaceholder: "\u7B80\u77ED\u63CF\u8FF0\u8FD9\u4E2A\u5E94\u7528\u7684\u7528\u9014\u2026",
  editIconLabel: "\u5E94\u7528\u56FE\u6807",
  editIconTabTemplate: "\u5185\u7F6E\u56FE\u6807\u6A21\u677F",
  editIconTabUpload: "\u4E0A\u4F20\u672C\u5730\u56FE\u7247",
  editIconUploadAction: "\u9009\u62E9 SVG / PNG \u56FE\u7247",
  editIconUploadHint: "\u652F\u6301 SVG\u3001PNG\u3001WebP\uFF08\u6700\u5927 2 MB\uFF09\uFF0C\u5EFA\u8BAE\u65B9\u5F62\u56FE\u6807",
  editIconTooLarge: "\u56FE\u6807\u6587\u4EF6\u4E0D\u80FD\u8D85\u8FC7 2 MB\u3002",
  editIconInvalidType: "\u4EC5\u652F\u6301 SVG\u3001PNG\u3001JPEG \u6216 WebP \u683C\u5F0F\u56FE\u7247\u3002",
  editIconReset: "\u6062\u590D\u539F\u56FE\u6807",
  editSaveAction: "\u4FDD\u5B58\u66F4\u6539",
  editSaving: "\u6B63\u5728\u4FDD\u5B58\u2026",
  editSaveSuccess: "\u5DF2\u66F4\u65B0\u300C{name}\u300D\u7684\u5E94\u7528\u4FE1\u606F\u3002",
  editSaveError: "\u4FDD\u5B58\u5E94\u7528\u4FE1\u606F\u5931\u8D25\uFF1A{error}",
  editNameRequired: "\u5E94\u7528\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002",
  checkUpdateAction: "\u68C0\u67E5\u66F4\u65B0",
  checkingUpdate: "\u68C0\u67E5\u4E2D\u2026",
  updateNowAction: "\u7ACB\u5373\u66F4\u65B0",
  updatingApp: "\u6B63\u5728\u66F4\u65B0\u2026",
  updateAvailableNotice: "\u53D1\u73B0\u65B0\u7248\u672C v{latest}\uFF08\u5F53\u524D v{current}\uFF09",
  updateUpToDateNotice: "\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u7248\u672C\uFF08v{current}\uFF09\u3002",
  updateSuccessNotice: "\u5DF2\u66F4\u65B0\u300C{name}\u300D\u81F3 v{version}\u3002",
  updateErrorNotice: "\u66F4\u65B0\u5931\u8D25\uFF1A{error}",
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
  settingsSectionAppModels: "\u5168\u5C40 APP \u6A21\u578B\u4E0E API",
  settingsSectionPlugins: "\u63D2\u4EF6\u80FD\u529B\u8303\u56F4",
  settingsSectionHelper: "\u6743\u9650\u4E0E Helper \u72B6\u6001",
  settingsSectionHotkeys: "\u5168\u5C40\u5FEB\u6377\u952E",
  settingsSectionVoice: "\u8BED\u97F3\u4E0E\u6717\u8BFB",
  settingsSectionStorage: "\u6743\u9650\u4E0E\u672C\u5730\u76EE\u5F55",
  helperSectionDesc: "\u7531\u5355\u4E00\u5E38\u9A7B Helper App \u7EDF\u4E00\u6258\u7BA1\u7CFB\u7EDF\u9EA6\u514B\u98CE\u3001\u5168\u5C40\u5FEB\u6377\u952E\u4E0E\u60AC\u6D6E\u7A97\uFF0C\u7528\u6237\u5E94\u7528\u91CD\u5EFA\u65F6\u65E0\u9700\u91CD\u590D\u6388\u6743\u3002",
  helperStatusTitle: "DSH App Center Helper",
  helperStatusRunning: "\u8FD0\u884C\u4E2D \xB7 PID {pid}",
  helperStatusInstalledStopped: "\u5DF2\u5B89\u88C5 \xB7 \u672A\u8FD0\u884C",
  helperStatusNotInstalled: "\u672A\u5B89\u88C5",
  helperMicLabel: "\u9EA6\u514B\u98CE\u6743\u9650",
  helperAccessibilityLabel: "\u8F85\u52A9\u529F\u80FD\u6743\u9650",
  helperPermAuthorized: "\u5DF2\u6388\u6743",
  helperPermDenied: "\u5DF2\u62D2\u7EDD",
  helperPermNotDetermined: "\u5F85\u9996\u6B21\u8BF7\u6C42",
  helperPermUnknown: "\u672A\u77E5",
  helperPermTrusted: "\u5DF2\u6388\u6743",
  helperPermUntrusted: "\u672A\u6388\u6743",
  helperInstallStartBtn: "\u5B89\u88C5 / \u542F\u52A8 Helper",
  helperRestartBtn: "\u91CD\u542F Helper",
  helperInstalling: "\u6B63\u5728\u542F\u52A8\u2026",
  helperInstallDone: "Helper \u72B6\u6001\u5DF2\u66F4\u65B0\u3002",
  helperInstallError: "\u542F\u52A8 Helper \u5931\u8D25\uFF1A{error}",
  helperRefreshBtn: "\u5237\u65B0\u72B6\u6001",
  helperStatsSummary: "\u5DF2\u6CE8\u518C {hotkeys} \u4E2A\u5FEB\u6377\u952E \xB7 {panels} \u4E2A\u60AC\u6D6E\u7A97",
  hotkeysSectionDesc: "\u6240\u6709\u5E94\u7528\u5171\u4EAB\u7EDF\u4E00\u5FEB\u6377\u952E\u6CE8\u518C\u8868\uFF0C\u51B2\u7A81\u81EA\u52A8\u63D0\u793A\uFF0C\u4FEE\u6539\u540E\u5373\u65F6\u540C\u6B65\u5230 Helper\u3002",
  hotkeysEmpty: "\u5F53\u524D\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",
  hotkeysAppEmpty: "\u8BE5\u5E94\u7528\u5C1A\u672A\u914D\u7F6E\u5168\u5C40\u5FEB\u6377\u952E\u3002",
  hotkeysAction_toggleFloating: "\u547C\u51FA\u60AC\u6D6E\u7A97",
  hotkeysAction_focusApp: "\u805A\u7126\u5E94\u7528",
  hotkeysAction_custom: "\u81EA\u5B9A\u4E49\u52A8\u4F5C",
  hotkeysRecordPrompt: "\u6309\u4E0B\u7EC4\u5408\u952E\u2026",
  hotkeysRecordClickHint: "\u70B9\u51FB\u5F55\u5236\u5FEB\u6377\u952E\uFF08\u9700\u542B \u2318/\u2325/\u2303\uFF09",
  hotkeysRecordCancel: "Esc \u53D6\u6D88",
  hotkeysConflictBadge: "\u5FEB\u6377\u952E\u51B2\u7A81",
  hotkeysAddForApp: "\u6DFB\u52A0\u5FEB\u6377\u952E",
  hotkeysRemove: "\u79FB\u9664\u5FEB\u6377\u952E",
  hotkeysSaved: "\u5DF2\u66F4\u65B0\u5FEB\u6377\u952E\u914D\u7F6E\u3002",
  hotkeysRemoved: "\u5DF2\u79FB\u9664\u5FEB\u6377\u952E\u3002",
  hotkeysError: "\u66F4\u65B0\u5FEB\u6377\u952E\u5931\u8D25\uFF1A{error}",
  hotkeysEnableAria: "\u542F\u7528\u6216\u7981\u7528\u5FEB\u6377\u952E",
  hotkeysDetailSection: "\u5168\u5C40\u5FEB\u6377\u952E",
  settingsAppModelsHint: "\u6240\u6709\u5185\u7F6E\u4E0E\u81EA\u5EFA\u5E94\u7528\u5171\u7528\u6B64\u6A21\u578B\u4E0E\u5E76\u53D1\u914D\u7F6E\uFF0C\u5E38\u89C4\u7FFB\u8BD1\u3001\u603B\u7ED3\u4E0E\u95EE\u7B54\u8D70\u65E0\u4F1A\u8BDD\u76F4\u8FDE\uFF0C\u4E0D\u6C61\u67D3\u4F1A\u8BDD\u5217\u8868",
  settingsLlmConcurrencyTitle: "\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570",
  settingsLlmConcurrencyDesc: "\u6240\u6709 APP \u7684\u76F4\u8FDE LLM API \u8BF7\u6C42\u5171\u4EAB\u6B64\u5E76\u53D1\u4E0A\u9650\uFF081\u2013100\uFF0C\u9ED8\u8BA4 20\uFF09\uFF0C\u8D85\u51FA\u90E8\u5206\u81EA\u52A8\u6392\u961F",
  settingsLlmConcurrencyReset: "\u6062\u590D\u9ED8\u8BA4 (20)",
  settingsLlmConcurrencyQueueStatus: "\u5F53\u524D\u8FD0\u884C {active} \xB7 \u6392\u961F {queued}",
  settingsLlmConcurrencySaved: "\u5DF2\u66F4\u65B0\u5168\u5C40 API \u6700\u5927\u5E76\u53D1\u6570\u4E3A {value}\u3002",
  settingsLlmConcurrencySaveError: "\u66F4\u65B0\u5E76\u53D1\u4E0A\u9650\u5931\u8D25\uFF1A{error}",
  settingsLlmConcurrencyDecrease: "\u51CF\u5C11\u6700\u5927\u5E76\u53D1\u6570",
  settingsLlmConcurrencyIncrease: "\u589E\u52A0\u6700\u5927\u5E76\u53D1\u6570",
  settingsPrimaryModelTitle: "\u4E3B\u6A21\u578B\uFF08\u6DF1\u5EA6\u95EE\u7B54\u4E0E\u62A5\u544A\u751F\u6210\uFF09",
  settingsPrimaryModelDesc: "\u7528\u4E8E\u6DF1\u5EA6\u95EE\u7B54\u3001\u8BBA\u6587\u5BFC\u8BFB\u3001Word/PPT \u62A5\u544A\u64B0\u5199\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 High",
  settingsAuxiliaryModelTitle: "\u8F85\u52A9\u6A21\u578B\uFF08\u7FFB\u8BD1\u3001\u6458\u8981\u4E0E\u5F52\u7C7B\uFF09",
  settingsAuxiliaryModelDesc: "\u7528\u4E8E\u9010\u9875\u7FFB\u8BD1\u3001\u7F51\u9875\u63D0\u70BC\u3001\u81EA\u52A8\u6807\u7B7E\u7B49\u8F7B\u91CF\u9AD8\u9891\u4EFB\u52A1\uFF1B\u9ED8\u8BA4 DeepSeek Flash \xB7 Low",
  settingsModelReset: "\u6062\u590D\u9ED8\u8BA4",
  settingsModelDefaultTag: "\u9ED8\u8BA4",
  settingsModelSaved: "\u5DF2\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u914D\u7F6E\u3002",
  settingsModelResetDone: "\u5DF2\u6062\u590D\u4E3A\u9ED8\u8BA4\u6A21\u578B\u914D\u7F6E\u3002",
  settingsModelSaveError: "\u66F4\u65B0\u5168\u5C40 APP \u6A21\u578B\u5931\u8D25\uFF1A{error}",
  settingsReopenOnboardingTitle: "\u5F00\u59CB\u6307\u5F15\u4E0E\u529F\u80FD\u4ECB\u7ECD",
  settingsReopenOnboardingDesc: "\u91CD\u65B0\u6253\u5F00\u53EF\u89C6\u5316\u5F15\u5BFC\uFF0C\u67E5\u770B\u534F\u4F5C\u6A21\u5F0F\u4E0E\u589E\u5F3A\u63D2\u4EF6\u8BF4\u660E",
  settingsReopenOnboardingBtn: "\u91CD\u65B0\u6253\u5F00\u5F00\u59CB\u6307\u5F15",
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
  studioSteerPlaceholder: "\u7EE7\u7EED\u8865\u5145\u8981\u6C42\u6216\u5FAE\u8C03\u754C\u9762\u2026",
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
  studioLatestReplyLabel: "\u6700\u65B0\u8FDB\u5C55",
  skipSelfVerifyLabel: "\u8BA9 Agent \u81EA\u52A8\u6821\u9A8C APP \u529F\u80FD",
  skipSelfVerifyHint: "\u9ED8\u8BA4\u5173\u95ED\u4EE5\u52A0\u5FEB\u4EA4\u4ED8\u901F\u5EA6\uFF1B\u5F00\u542F\u540E\u6784\u5EFA\u5B8C\u6210\u5C06\u7531 Agent \u81EA\u52A8\u622A\u56FE\u5E76\u6821\u9A8C\u6838\u5FC3\u529F\u80FD",
  modelDefault: "\u9ED8\u8BA4\u6A21\u578B",
  modelLoading: "\u52A0\u8F7D\u6A21\u578B\u2026",
  modelLabel: "\u6A21\u578B",
  modelEffortLabel: "\u63A8\u7406\u5F3A\u5EA6",
  modelEffortDefault: "\u9ED8\u8BA4",
  modelMenuAria: "\u9009\u62E9\u6A21\u578B\u4E0E\u63A8\u7406\u5F3A\u5EA6",
  modelSearchPlaceholder: "\u641C\u7D22\u6A21\u578B\u6216\u63D0\u4F9B\u5546\u2026",
  modelEmpty: "\u6682\u65E0\u53EF\u7528\u6A21\u578B",
  retryAction: "\u91CD\u8BD5",
  // Unified Voice Input (Hybrid Press-to-Talk + Hold-to-Talk, strictly self-contained)
  voiceHoldLabel: "\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD",
  voiceHoldOnlyLabel: "\u6309\u4F4F\u8BF4\u8BDD",
  voiceToggleOnlyLabel: "\u70B9\u51FB\u8BF4\u8BDD",
  voiceHybridHint: "\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3",
  voiceStartingLabel: "\u51C6\u5907\u4E2D\u2026",
  voiceReleaseLabel: "\u677E\u5F00\u5B8C\u6210",
  voiceTapStopLabel: "\u70B9\u51FB\u5B8C\u6210",
  voiceCancelLabel: "\u53D6\u6D88\u5F55\u97F3",
  voiceTranscribing: "\u8BC6\u522B\u4E2D\u2026",
  voiceUnavailable: "\u8BED\u97F3\u4E0D\u53EF\u7528",
  voicePermissionDenied: "\u9EA6\u514B\u98CE\u65E0\u6743\u9650",
  voiceTooShort: "\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED",
  voiceEmptyResult: "\u672A\u8BC6\u522B\u5230\u8BED\u97F3",
  voiceError: "\u8BC6\u522B\u5931\u8D25\uFF1A{error}",
  voiceErrorShort: "\u8BED\u97F3\u8BC6\u522B\u5931\u8D25",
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
  askZoomIn: "\u5168\u5C4F\u9884\u89C8",
  askOpenFullscreen: "\u5168\u5C4F\u9884\u89C8\u4E0E\u9009\u62E9",
  askOptionsHeading: "\u9009\u62E9\u65B9\u6848",
  askSingleView: "\u5355\u56FE\u5168\u5C4F",
  askZoomTitle: "\u539F\u578B\u5168\u5C4F\u9884\u89C8",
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
  // Onboarding (versioned 2-step visual wizard)
  onboardingTitle: "Welcome to App Center",
  onboardingSubtitle: "Set two quick preferences\u2014you can change them anytime in Settings.",
  onboardingUpdateBadge: "Updated guide",
  onboardingStep1Label: "Collaboration",
  onboardingStep2Label: "Plugin scope",
  onboardingStepProgress: "Step {step} of {total}",
  onboardingStep1Title: "Choose how to collaborate",
  onboardingStep1Subtitle: "Decide whether AI handles technical choices directly or reviews architecture with you first.",
  onboardingStep2Title: "Choose scope for enhancement plugins",
  onboardingStep2Subtitle: "Configure scope for Better PTC and Better Ask below. Official GenUI rendering is also bundled for all sessions\u2014changes apply live without restart.",
  onboardingOrdinaryDescription: "Skip technical details\u2014frameworks and dependencies are handled automatically, and you confirm via visual sketches.",
  onboardingProfessionalDescription: "Review architecture, tech stack choices, permissions, and trade-offs first before building.",
  onboardingNext: "Next",
  onboardingPrev: "Back",
  onboardingFinish: "Finish & start",
  onboardingSaving: "Saving\u2026",
  onboardingCancelReturn: "Back to Settings",
  onboardingSaveError: "Failed to save preferences: {error}",
  // Plugin Scopes & Visual Previews (Better PTC & Better Ask)
  scopeAppCenterOnly: "App Center only",
  scopeAllSessions: "All DSH sessions",
  pluginScopePtcTitle: "Better PTC (Pause timer while waiting)",
  pluginScopePtcDesc: "Automatically pauses the 60s PTC timeout while waiting for your answer or review so long builds never abort unexpectedly.",
  pluginScopePtcStandardLabel: "Standard PTC",
  pluginScopePtcStandardStep1: "Run code",
  pluginScopePtcStandardStep2: "Waiting \xB7 60s expires",
  pluginScopePtcStandardResult: "Timed out",
  pluginScopePtcBetterLabel: "Better PTC",
  pluginScopePtcBetterStep1: "Run code",
  pluginScopePtcBetterStep2: "Waiting \xB7 timer paused",
  pluginScopePtcBetterResult: "Resumes & finishes",
  pluginScopeAskTitle: "Better Ask (Visual sketch Q&A)",
  pluginScopeAskDesc: "Interactive UI sketch previews, side-by-side layout comparisons, and structured question cards. Click the tabs below to try it.",
  pluginScopeAskPreviewBadge: "Interactive preview",
  pluginScopeAskPreviewTimer: "Timer paused",
  pluginScopeAskPreviewQ: "Which workspace layout do you prefer?",
  pluginScopeAskTabA: "Option A \xB7 Split panes",
  pluginScopeAskTabB: "Option B \xB7 Card grid",
  pluginScopeAskPreviewNoteA: "Left outline tree + focused editor pane",
  pluginScopeAskPreviewNoteB: "2-column overview cards + quick filter bar",
  pluginScopeGenuiTitle: "GenUI (@changfenhuang/dsh-genui)",
  pluginScopeGenuiDesc: "Bundled with official GenUI for rich interactive charts, diagrams, Mermaid flowcharts, and 3D views across all DSH chats and built-in apps. Manageable in native DSH Settings.",
  pluginScopeGenuiBadge: "Bundled",
  pluginScopeGenuiTagCharts: "ECharts",
  pluginScopeGenuiTagMermaid: "Mermaid",
  pluginScopeGenuiTag3d: "3D & Interactive",
  pluginScopeSaved: "Plugin scope updated and applied live.",
  pluginScopeSaveError: "Failed to update plugin scope: {error}",
  continue: "Continue",
  // Top bar & Search
  searchPlaceholder: "Search apps\u2026",
  searchEmptyTitle: "No matching apps found",
  searchEmptyClear: "Clear search",
  installApp: "Install",
  installExternalApp: "Install external app",
  newAppShort: "New",
  newApp: "New app",
  settingsTitle: "Settings",
  back: "Back",
  backToList: "App Center",
  refresh: "Refresh",
  loadingApps: "Loading apps\u2026",
  myAppsSectionHeading: "My apps",
  // Display Modes
  displayModeLabel: "Display mode",
  displayMode_sidebar: "Sidebar only",
  displayMode_app: "Standalone app only",
  displayMode_both: "Sidebar + Standalone app",
  displayModeShort_sidebar: "Sidebar",
  displayModeShort_app: "Desktop app",
  displayModeShort_both: "Sidebar \xB7 App",
  displayModeDesc_sidebar: "Pinned in the DSH left sidebar for instant access without creating a .app bundle",
  displayModeDesc_app: "Packaged to ~/Applications with Dock icon, floating panels, and global shortcuts",
  displayModeDesc_both: "Available both inside the DSH left sidebar and as a standalone macOS app",
  displayModeNoMainViewHint: "This app uses a menu bar or floating-only shape and can only run as a standalone app.",
  openInSidebar: "Open in sidebar",
  openStandaloneApp: "Open desktop app",
  openStandaloneShort: "Desktop app",
  switchToBothAndOpen: "Open as standalone app",
  switchingToApp: "Packaging standalone app\u2026",
  embeddedReload: "Reload view",
  embeddedQuickEdit: "Quick edit",
  embeddedQuickEditDrawerTitle: "Quick edit progress",
  embeddedQuickEditResizeHandle: "Drag to resize quick-edit drawer (double-click to reset)",
  embeddedQuickEditPopout: "Open in Build Studio",
  embeddedQuickEditDoneReloaded: "Edit completed\u2014view reloaded.",
  embeddedFloatingOpen: "Open floating capsule",
  embeddedFloatingOpened: "Floating capsule opened.",
  embeddedFloatingError: "Could not open floating capsule: {error}",
  embeddedSettings: "App settings",
  embeddedUnavailableTitle: "App view unavailable",
  embeddedUnavailableDesc: "The local bridge is not ready or this app does not expose a main UI entry.",
  embeddedOpenTroubleshoot: "Auto-troubleshoot",
  // Built-in Recommended Apps
  builtinSectionHeading: "Recommended built-in apps",
  builtinSectionSubtitle: "Ready to use\u2014pin directly to the DSH sidebar or install as a standalone macOS app",
  builtinInstalledBadge: "Installed",
  builtinUpdateBadge: "Update available",
  builtinInstallNow: "Install",
  builtinInstalling: "Installing\u2026",
  builtinUpdateNow: "Update to v{version}",
  builtinUpdating: "Updating\u2026",
  builtinInstallSuccess: 'Installed "{name}".',
  builtinUpdateSuccess: 'Updated "{name}" to the latest version.',
  builtinInstallError: "Failed to install built-in app: {error}",
  builtinPreviewKnowledgeBadge: "Docs \xB7 Knowledge",
  builtinPreviewKnowledgeExport: "DOCX / PPTX",
  builtinPreviewPaperBadge: "PDF \xB7 arXiv",
  builtinPreviewPaperAsk: "AI Read",
  // External Install Modal
  installModalTitle: "Install external app",
  installTabGithub: "GitHub",
  installTabNpm: "npm",
  installTabArchive: "Archive",
  installTabLocal: "Local folder",
  installGithubPlaceholder: "owner/repo or https://github.com/owner/repo",
  installGithubRefLabel: "Branch / tag (optional)",
  installGithubRefPlaceholder: "e.g. main or v1.0.0",
  installGithubSubpathLabel: "Subdirectory (optional)",
  installGithubSubpathPlaceholder: "e.g. apps/my-tool",
  installNpmPlaceholder: "package or @scope/pkg@version",
  installArchivePlaceholder: "Enter or browse a local .zip / .tar.gz / .tgz archive",
  installLocalPlaceholder: "Enter or browse a local folder containing app.json",
  installBrowseFile: "Choose file\u2026",
  installBrowseFolder: "Choose folder\u2026",
  installInspectAction: "Inspect & preview",
  installInspecting: "Inspecting source\u2026",
  installInspectError: "Failed to inspect source: {error}",
  installLocationRequired: "Enter or select a source path first.",
  installCandidatesTitle: "Multiple apps found\u2014select one to install",
  installCustomNameLabel: "Custom app name (optional)",
  installCustomNamePlaceholder: "Leave blank to use default name",
  installOverwriteLabel: "App with this ID already exists\u2014overwrite and update",
  installConfirmAction: "Confirm install",
  installConfirming: "Installing\u2026",
  installConfirmError: "Install failed: {error}",
  installSuccessTitle: 'Installed "{name}"',
  installSuccessDesc: "Your app is ready to open right away.",
  installOpenNow: "Open now",
  installBackToSource: "Change source",
  installSourceKind_github: "GitHub",
  installSourceKind_npm: "npm",
  installSourceKind_archive: "Archive",
  installSourceKind_local: "Local",
  installSourceKind_builtin: "Built-in",
  installSourceKind_created: "Created",
  // Edit App Modal & Updates
  editAppAction: "Edit",
  editModalTitle: "Edit app details",
  editNameLabel: "App name",
  editNamePlaceholder: "Enter display name",
  editDescLabel: "Description",
  editDescPlaceholder: "Briefly describe what this app does\u2026",
  editIconLabel: "App icon",
  editIconTabTemplate: "Vector templates",
  editIconTabUpload: "Upload image",
  editIconUploadAction: "Choose SVG / PNG",
  editIconUploadHint: "Supports SVG, PNG, WebP (up to 2 MB). Square icons look best.",
  editIconTooLarge: "Icon file must be 2 MB or smaller.",
  editIconInvalidType: "Only SVG, PNG, JPEG, or WebP images are supported.",
  editIconReset: "Keep current icon",
  editSaveAction: "Save changes",
  editSaving: "Saving\u2026",
  editSaveSuccess: 'Updated "{name}".',
  editSaveError: "Failed to update app: {error}",
  editNameRequired: "App name cannot be empty.",
  checkUpdateAction: "Check updates",
  checkingUpdate: "Checking\u2026",
  updateNowAction: "Update now",
  updatingApp: "Updating\u2026",
  updateAvailableNotice: "Update available: v{latest} (current v{current})",
  updateUpToDateNotice: "Already up to date (v{current}).",
  updateSuccessNotice: 'Updated "{name}" to v{version}.',
  updateErrorNotice: "Update failed: {error}",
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
  settingsSectionAppModels: "Global app models & API",
  settingsSectionPlugins: "Plugin capability scope",
  settingsSectionHelper: "Permissions & Helper Status",
  settingsSectionHotkeys: "Global shortcuts",
  settingsSectionVoice: "Voice & Read Aloud",
  settingsSectionStorage: "Permissions & Local Storage",
  helperSectionDesc: "A single persistent Helper App centralizes microphone capture, global hotkeys, and floating capsules so user apps never re-prompt on rebuild.",
  helperStatusTitle: "DSH App Center Helper",
  helperStatusRunning: "Running \xB7 PID {pid}",
  helperStatusInstalledStopped: "Installed \xB7 Stopped",
  helperStatusNotInstalled: "Not installed",
  helperMicLabel: "Microphone",
  helperAccessibilityLabel: "Accessibility",
  helperPermAuthorized: "Authorized",
  helperPermDenied: "Denied",
  helperPermNotDetermined: "Not requested",
  helperPermUnknown: "Unknown",
  helperPermTrusted: "Authorized",
  helperPermUntrusted: "Not granted",
  helperInstallStartBtn: "Install / Start Helper",
  helperRestartBtn: "Restart Helper",
  helperInstalling: "Starting\u2026",
  helperInstallDone: "Helper status refreshed.",
  helperInstallError: "Failed to start Helper: {error}",
  helperRefreshBtn: "Refresh",
  helperStatsSummary: "{hotkeys} shortcuts \xB7 {panels} floating panels",
  hotkeysSectionDesc: "Unified shortcut registry across all apps with conflict detection and live Helper sync.",
  hotkeysEmpty: "No global shortcuts configured yet.",
  hotkeysAppEmpty: "No global shortcuts configured for this app.",
  hotkeysAction_toggleFloating: "Toggle floating panel",
  hotkeysAction_focusApp: "Focus app",
  hotkeysAction_custom: "Custom action",
  hotkeysRecordPrompt: "Press shortcut\u2026",
  hotkeysRecordClickHint: "Click to record shortcut (include \u2318/\u2325/\u2303)",
  hotkeysRecordCancel: "Esc to cancel",
  hotkeysConflictBadge: "Conflict",
  hotkeysAddForApp: "Add shortcut",
  hotkeysRemove: "Remove shortcut",
  hotkeysSaved: "Shortcut updated.",
  hotkeysRemoved: "Shortcut removed.",
  hotkeysError: "Failed to update shortcut: {error}",
  hotkeysEnableAria: "Toggle shortcut",
  hotkeysDetailSection: "Global shortcuts",
  settingsAppModelsHint: "Shared by built-in and custom apps. Translation, summarization, and direct Q&A run statelessly without creating chat sessions.",
  settingsLlmConcurrencyTitle: "Global API max concurrency",
  settingsLlmConcurrencyDesc: "Shared concurrency limit (1\u2013100, default 20) for direct LLM API calls across all apps; excess requests queue automatically",
  settingsLlmConcurrencyReset: "Reset (20)",
  settingsLlmConcurrencyQueueStatus: "{active} active \xB7 {queued} queued",
  settingsLlmConcurrencySaved: "Updated global API max concurrency to {value}.",
  settingsLlmConcurrencySaveError: "Failed to update max concurrency: {error}",
  settingsLlmConcurrencyDecrease: "Decrease max concurrency",
  settingsLlmConcurrencyIncrease: "Increase max concurrency",
  settingsPrimaryModelTitle: "Primary model (Q&A & document writing)",
  settingsPrimaryModelDesc: "Used for deep Q&A, paper guides, and Word/PPT reports; defaults to DeepSeek Flash \xB7 High",
  settingsAuxiliaryModelTitle: "Auxiliary model (translation & extraction)",
  settingsAuxiliaryModelDesc: "Used for fast page translation, web summarization, and tagging; defaults to DeepSeek Flash \xB7 Low",
  settingsModelReset: "Reset",
  settingsModelDefaultTag: "Default",
  settingsModelSaved: "Updated global app model.",
  settingsModelResetDone: "Reset to default model.",
  settingsModelSaveError: "Failed to update app model: {error}",
  settingsReopenOnboardingTitle: "Setup guide & feature tour",
  settingsReopenOnboardingDesc: "Reopen the visual onboarding wizard to review collaboration mode and plugin scopes",
  settingsReopenOnboardingBtn: "Reopen setup guide",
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
  studioSteerPlaceholder: "Add follow-up instructions or UI tweaks\u2026",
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
  studioLatestReplyLabel: "Latest update",
  skipSelfVerifyLabel: "Auto-verify app with Agent",
  skipSelfVerifyHint: "Off by default for faster packaging; enable to have Agent verify core features before packaging.",
  modelDefault: "Default model",
  modelLoading: "Loading models\u2026",
  modelLabel: "Model",
  modelEffortLabel: "Reasoning effort",
  modelEffortDefault: "Default",
  modelMenuAria: "Select model and reasoning effort",
  modelSearchPlaceholder: "Search models or providers\u2026",
  modelEmpty: "No models available",
  retryAction: "Retry",
  // Unified Voice Input (Hybrid Press-to-Talk + Hold-to-Talk, strictly self-contained)
  voiceHoldLabel: "Hold / tap to talk",
  voiceHoldOnlyLabel: "Hold to talk",
  voiceToggleOnlyLabel: "Tap to talk",
  voiceHybridHint: "Hold to speak and release, or tap once for hands-free recording",
  voiceStartingLabel: "Starting\u2026",
  voiceReleaseLabel: "Release",
  voiceTapStopLabel: "Done",
  voiceCancelLabel: "Cancel recording",
  voiceTranscribing: "Transcribing\u2026",
  voiceUnavailable: "Voice unavailable",
  voicePermissionDenied: "Mic permission denied",
  voiceTooShort: "Too short",
  voiceEmptyResult: "No speech detected",
  voiceError: "Failed: {error}",
  voiceErrorShort: "Transcription failed",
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
  askZoomIn: "Fullscreen",
  askOpenFullscreen: "Preview & select fullscreen",
  askOptionsHeading: "Options",
  askSingleView: "Single view",
  askZoomTitle: "Fullscreen Preview",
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
var APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY = "dsh-app-center.onboardingVersion.v1";
var APP_CENTER_AUTO_VERIFY_STORAGE_KEY = "dsh-app-center.autoVerify.v1";
var CURRENT_ONBOARDING_VERSION = 3;
var DEFAULT_LLM_MAX_CONCURRENCY = 20;
var MIN_LLM_MAX_CONCURRENCY = 1;
var MAX_LLM_MAX_CONCURRENCY = 100;
function normalizeLlmMaxConcurrency(value) {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return DEFAULT_LLM_MAX_CONCURRENCY;
  return Math.max(MIN_LLM_MAX_CONCURRENCY, Math.min(MAX_LLM_MAX_CONCURRENCY, Math.floor(num)));
}
var DEFAULT_PLUGIN_SCOPES = {
  betterPtc: "app-center-only",
  betterAsk: "app-center-only",
  visualChat: "all"
};
function normalizePluginScopes(input) {
  return {
    betterPtc: input?.betterPtc === "all" ? "all" : "app-center-only",
    betterAsk: input?.betterAsk === "all" ? "all" : "app-center-only",
    visualChat: input?.visualChat === "app-center-only" ? "app-center-only" : "all"
  };
}

// src/client/rpc.ts
var MODE_KEY = APP_CENTER_MODE_STORAGE_KEY;
var ONBOARDING_VERSION_KEY = APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY;
var APPS_UPDATED_EVENT = "dsh-app-center:apps-updated";
var PLUGIN_SCOPES_UPDATED_EVENT = "dsh-app-center:plugin-scopes-updated";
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
function readStoredOnboardingVersion() {
  try {
    const raw = window.localStorage.getItem(ONBOARDING_VERSION_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}
function writeStoredOnboardingVersion(version) {
  try {
    window.localStorage.setItem(ONBOARDING_VERSION_KEY, String(Math.max(0, Math.floor(version))));
    return true;
  } catch {
    return false;
  }
}
function dispatchAppsUpdatedEvent(apps) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(APPS_UPDATED_EVENT, { detail: { apps } }));
}
function dispatchPluginScopesUpdatedEvent(pluginScopes) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(PLUGIN_SCOPES_UPDATED_EVENT, { detail: { pluginScopes } }));
}
function sidebarPanelIdForApp(appId) {
  return `app-center-app:${appId}`;
}
var injectedLayoutMap = /* @__PURE__ */ new WeakMap();
var pendingClientNavIntent = null;
function registerInjectedLayoutService(ctx, service) {
  injectedLayoutMap.set(ctx, service);
  return () => {
    if (injectedLayoutMap.get(ctx) === service) {
      injectedLayoutMap.delete(ctx);
    }
  };
}
function selectDshPanel(ctx, panelId) {
  const layout = injectedLayoutMap.get(ctx) ?? getClientService(ctx, "layout");
  if (typeof layout?.selectPanel === "function") {
    layout.selectPanel(panelId);
    return true;
  }
  return false;
}
function navigateToAppCenterView(ctx, nav) {
  pendingClientNavIntent = nav;
  selectDshPanel(ctx, "app-center");
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("dsh-app-center:pending-nav", { detail: nav }));
  }
}
function consumePendingClientNav() {
  const current = pendingClientNavIntent;
  pendingClientNavIntent = null;
  return current;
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
var injectedRemoteMap = /* @__PURE__ */ new WeakMap();
var remoteListenersMap = /* @__PURE__ */ new WeakMap();
function registerInjectedRemoteNamespace(ctx, namespace, service) {
  let map = injectedRemoteMap.get(ctx);
  if (!map) {
    map = /* @__PURE__ */ new Map();
    injectedRemoteMap.set(ctx, map);
  }
  if (service !== void 0) {
    map.set(namespace, service);
  } else {
    map.delete(namespace);
  }
  const listeners = remoteListenersMap.get(ctx);
  if (listeners) {
    for (const fn of listeners) fn();
  }
  return () => {
    const cur = injectedRemoteMap.get(ctx);
    if (cur && cur.get(namespace) === service) {
      cur.delete(namespace);
    }
  };
}
function subscribeRemoteNamespace(ctx, listener) {
  if (!ctx) return () => {
  };
  let set = remoteListenersMap.get(ctx);
  if (!set) {
    set = /* @__PURE__ */ new Set();
    remoteListenersMap.set(ctx, set);
  }
  set.add(listener);
  return () => {
    set?.delete(listener);
  };
}
function getRemoteNamespace(ctx, namespace) {
  const nsKey = String(namespace);
  const injected = injectedRemoteMap.get(ctx)?.get(nsKey);
  if (injected !== void 0) {
    return injected;
  }
  const direct = getClientService(
    ctx,
    `remote.${nsKey}`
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
  const res = await speech.transcribe({ audioBase64 }, signal ?? new AbortController().signal);
  if (!res || typeof res !== "object") return "";
  const rec = res;
  if (rec.ok === false) {
    throw new Error(extractErrorMessage(rec.error));
  }
  if (rec.ok === true && rec.value && typeof rec.value === "object") {
    const val = rec.value;
    return typeof val.text === "string" ? val.text.trim() : "";
  }
  return typeof rec.text === "string" ? rec.text.trim() : "";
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

// src/client/EditAppModal.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var ICON_TONES = [
  { id: "blue", bg: "hsl(221, 77%, 58%)", fg: "hsl(0, 0%, 100%)" },
  { id: "indigo", bg: "hsl(234, 57%, 60%)", fg: "hsl(0, 0%, 100%)" },
  { id: "emerald", bg: "hsl(162, 74%, 32%)", fg: "hsl(0, 0%, 100%)" },
  { id: "amber", bg: "hsl(30, 80%, 42%)", fg: "hsl(0, 0%, 100%)" },
  { id: "rose", bg: "hsl(344, 58%, 51%)", fg: "hsl(0, 0%, 100%)" },
  { id: "ink", bg: "hsl(220, 12%, 14%)", fg: "hsl(220, 10%, 95%)" }
];
var VECTOR_TEMPLATES = [
  {
    id: "grid",
    glyph: '<rect x="14" y="14" width="16" height="16" rx="4" fill="currentColor" fill-opacity="0.92"/><rect x="34" y="14" width="16" height="16" rx="4" stroke="currentColor" stroke-width="2.6" fill="none"/><rect x="14" y="34" width="16" height="16" rx="4" stroke="currentColor" stroke-width="2.6" fill="none"/><rect x="34" y="34" width="16" height="16" rx="4" fill="currentColor" fill-opacity="0.4"/>'
  },
  {
    id: "book",
    glyph: '<path d="M14 19h12a6 6 0 0 1 6 6v22a4 4 0 0 0-4-4H14V19z" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" fill="currentColor" fill-opacity="0.18"/><path d="M50 19H38a6 6 0 0 0-6 6v22a4 4 0 0 1 4-4h14V19z" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" fill="none"/>'
  },
  {
    id: "doc",
    glyph: '<rect x="17" y="12" width="30" height="40" rx="5" stroke="currentColor" stroke-width="2.8" fill="currentColor" fill-opacity="0.14"/><path d="M24 24h16M24 32h16M24 40h10" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'
  },
  {
    id: "spark",
    glyph: '<path d="M32 12l5.2 14.8L52 32l-14.8 5.2L32 52l-5.2-14.8L12 32l14.8-5.2L32 12z" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" fill="currentColor" fill-opacity="0.24"/>'
  },
  {
    id: "terminal",
    glyph: '<rect x="12" y="15" width="40" height="34" rx="6" stroke="currentColor" stroke-width="2.8" fill="currentColor" fill-opacity="0.12"/><path d="M21 26l6 6-6 6M31 38h11" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "clock",
    glyph: '<circle cx="32" cy="32" r="18" stroke="currentColor" stroke-width="2.8" fill="currentColor" fill-opacity="0.14"/><path d="M32 21v11l7 5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    id: "mic",
    glyph: '<rect x="25" y="13" width="14" height="22" rx="7" stroke="currentColor" stroke-width="2.8" fill="currentColor" fill-opacity="0.2"/><path d="M18 30a14 14 0 0 0 28 0M32 44v7M24 51h16" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'
  },
  {
    id: "layers",
    glyph: '<path d="M32 14L13 24l19 10 19-10-19-10z" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round" fill="currentColor" fill-opacity="0.22"/><path d="M13 33l19 10 19-10M13 42l19 10 19-10" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>'
  }
];
function buildTemplateSvg(template, tone) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" color="${tone.fg}"><rect width="64" height="64" rx="15" fill="${tone.bg}"/>` + template.glyph + "</svg>";
}
function buildToneDotUrl(tone) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="${tone.bg}"/></svg>`;
  return svgToDataUrl(svg) ?? "";
}
var MAX_UPLOAD_BYTES = 2 * 1024 * 1024;
function EditAppModal({
  ctx,
  t,
  app,
  open,
  onClose,
  onSaved
}) {
  const dialogRef = (0, import_react.useRef)(null);
  const fileInputRef = (0, import_react.useRef)(null);
  const titleId = (0, import_react.useId)();
  const [name, setName] = (0, import_react.useState)("");
  const [description, setDescription] = (0, import_react.useState)("");
  const [displayMode, setDisplayMode] = (0, import_react.useState)("sidebar");
  const [iconTab, setIconTab] = (0, import_react.useState)("template");
  const [selectedTemplateId, setSelectedTemplateId] = (0, import_react.useState)(null);
  const [selectedToneId, setSelectedToneId] = (0, import_react.useState)("blue");
  const [draftIconSvg, setDraftIconSvg] = (0, import_react.useState)(void 0);
  const [draftIconDataUrl, setDraftIconDataUrl] = (0, import_react.useState)(void 0);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    if (!open || !app) return;
    setName(app.name);
    setDescription(app.description || "");
    setDisplayMode(app.hasMainView ? app.displayMode : "app");
    setSelectedTemplateId(null);
    setSelectedToneId("blue");
    setDraftIconSvg(void 0);
    setDraftIconDataUrl(void 0);
    setError(null);
    setSaving(false);
  }, [open, app]);
  (0, import_react.useEffect)(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);
  if (!open || !app) return null;
  const activeTone = ICON_TONES.find((tone) => tone.id === selectedToneId) ?? ICON_TONES[0];
  const previewIconUrl = draftIconDataUrl ?? (draftIconSvg ? svgToDataUrl(draftIconSvg) : null) ?? resolveAppIconUrl(app);
  const handleSelectTemplate = (tpl, tone) => {
    setSelectedTemplateId(tpl.id);
    setSelectedToneId(tone.id);
    setDraftIconDataUrl(void 0);
    setDraftIconSvg(buildTemplateSvg(tpl, tone));
    setError(null);
  };
  const handleSelectTone = (tone) => {
    setSelectedToneId(tone.id);
    const tpl = VECTOR_TEMPLATES.find((item) => item.id === selectedTemplateId) ?? VECTOR_TEMPLATES[0];
    setSelectedTemplateId(tpl.id);
    setDraftIconDataUrl(void 0);
    setDraftIconSvg(buildTemplateSvg(tpl, tone));
    setError(null);
  };
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > MAX_UPLOAD_BYTES) {
      setError(t("editIconTooLarge"));
      return;
    }
    const isSvg = file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg");
    const isRaster = ["image/png", "image/jpeg", "image/webp"].includes(file.type);
    if (!isSvg && !isRaster) {
      setError(t("editIconInvalidType"));
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) return;
      if (isSvg) {
        setDraftIconSvg(result.trim());
        setDraftIconDataUrl(void 0);
        setSelectedTemplateId(null);
      } else {
        setDraftIconDataUrl(result);
        setDraftIconSvg(void 0);
        setSelectedTemplateId(null);
      }
    };
    if (isSvg) {
      reader.readAsText(file);
    } else {
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError(t("editNameRequired"));
      return;
    }
    if (saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await callAppCenterRpc(ctx, "updateAppMeta", {
        appId: app.id,
        name: trimmedName,
        description: description.trim(),
        displayMode: app.hasMainView ? displayMode : "app",
        ...draftIconSvg ? { iconSvg: draftIconSvg } : {},
        ...draftIconDataUrl ? { iconDataUrl: draftIconDataUrl } : {}
      });
      await onSaved(res.app);
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(formatText(t, "editSaveError", { error: msg }));
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "dialog",
    {
      ref: dialogRef,
      className: "dsh-app-center-dialog dsh-app-center-dialog-wide",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      onCancel: (event) => {
        event.preventDefault();
        if (!saving) onClose();
      },
      onClick: (event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-dialog-content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-dialog-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: titleId, className: "dsh-app-center-dialog-title", children: t("editModalTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-icon-button",
              "aria-label": t("dialogClose"),
              title: t("dialogClose"),
              disabled: saving,
              onClick: onClose,
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CloseIcon, { size: 16 })
            }
          )
        ] }),
        error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dsh-app-center-notice dsh-app-center-modal-notice", "data-kind": "error", role: "alert", children: error }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { className: "dsh-app-center-modal-form", onSubmit: (e) => void handleSubmit(e), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-edit-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-squircle dsh-app-center-squircle-lg", "aria-hidden": "true", children: previewIconUrl ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: previewIconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AppFallbackIcon, { size: 24 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-edit-fields", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "dsh-app-center-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-field-label", children: t("editNameLabel") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "dsh-app-center-text-input",
                    value: name,
                    placeholder: t("editNamePlaceholder"),
                    disabled: saving,
                    onChange: (e) => setName(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "dsh-app-center-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-field-label", children: t("editDescLabel") }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "dsh-app-center-text-input",
                    value: description,
                    placeholder: t("editDescPlaceholder"),
                    disabled: saving,
                    onChange: (e) => setDescription(e.target.value)
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-field-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-field-label", children: t("editIconLabel") }),
              (draftIconSvg || draftIconDataUrl) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                  disabled: saving,
                  onClick: () => {
                    setDraftIconSvg(void 0);
                    setDraftIconDataUrl(void 0);
                    setSelectedTemplateId(null);
                  },
                  children: t("editIconReset")
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-tabstrip", role: "tablist", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": iconTab === "template",
                  className: "dsh-app-center-tab",
                  onClick: () => setIconTab("template"),
                  children: t("editIconTabTemplate")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": iconTab === "upload",
                  className: "dsh-app-center-tab",
                  onClick: () => setIconTab("upload"),
                  children: t("editIconTabUpload")
                }
              )
            ] }),
            iconTab === "template" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-icon-picker-box", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-tone-row", role: "radiogroup", "aria-label": t("editIconLabel"), children: ICON_TONES.map((tone) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": selectedToneId === tone.id,
                  "aria-label": tone.id,
                  className: "dsh-app-center-tone-btn",
                  "data-selected": selectedToneId === tone.id ? "true" : void 0,
                  disabled: saving,
                  onClick: () => handleSelectTone(tone),
                  children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: buildToneDotUrl(tone), alt: "", className: "dsh-app-center-tone-img" })
                },
                tone.id
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-template-grid", children: VECTOR_TEMPLATES.map((tpl) => {
                const url = svgToDataUrl(buildTemplateSvg(tpl, activeTone));
                const selected = selectedTemplateId === tpl.id;
                return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-template-btn",
                    "data-selected": selected ? "true" : void 0,
                    "aria-label": tpl.id,
                    disabled: saving,
                    onClick: () => handleSelectTemplate(tpl, activeTone),
                    children: url && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: url, alt: "" })
                  },
                  tpl.id
                );
              }) })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-upload-zone", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: ".svg,image/svg+xml,image/png,image/jpeg,image/webp",
                  className: "dsh-app-center-sr-only",
                  onChange: handleFileChange
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle",
                  disabled: saving,
                  onClick: () => fileInputRef.current?.click(),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(UploadIcon, { size: 14 }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t("editIconUploadAction") })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-field-hint", children: t("editIconUploadHint") })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-field-label", children: t("displayModeLabel") }),
            !app.hasMainView && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dsh-app-center-field-hint", children: t("displayModeNoMainViewHint") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-app-center-display-grid", role: "radiogroup", "aria-label": t("displayModeLabel"), children: [
              { mode: "sidebar", icon: LayoutSidebarIcon },
              { mode: "app", icon: AppWindowIcon },
              { mode: "both", icon: LayersIcon }
            ].map(({ mode: itemMode, icon: IconComp }) => {
              const disabledOption = !app.hasMainView && itemMode !== "app";
              const selected = displayMode === itemMode;
              return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": selected,
                  disabled: disabledOption || saving,
                  className: "dsh-app-center-display-card",
                  "data-selected": selected ? "true" : void 0,
                  onClick: () => setDisplayMode(itemMode),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconComp, { size: 15 }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-display-card-title", children: t(`displayMode_${itemMode}`) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-app-center-display-card-desc", children: t(`displayModeDesc_${itemMode}`) })
                  ]
                },
                itemMode
              );
            }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-app-center-dialog-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle",
                disabled: saving,
                onClick: onClose,
                children: t("cancel")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
              "button",
              {
                type: "submit",
                className: "dsh-app-center-button dsh-app-center-button-primary",
                disabled: saving || name.trim().length === 0,
                "aria-busy": saving || void 0,
                children: [
                  saving && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(QuietSpinner, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: saving ? t("editSaving") : t("editSaveAction") })
                ]
              }
            )
          ] })
        ] })
      ] })
    }
  );
}

// src/client/HotkeyManager.tsx
var import_react2 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
function formatShortcutDisplay(shortcut) {
  if (!shortcut) return "\u2014";
  const parts = shortcut.split("+").map((p) => p.trim()).filter(Boolean);
  return parts.map((part) => {
    const lower = part.toLowerCase();
    if (lower === "command" || lower === "cmd" || lower === "meta" || lower === "commandorcontrol") {
      return "\u2318";
    }
    if (lower === "option" || lower === "alt") return "\u2325";
    if (lower === "control" || lower === "ctrl") return "\u2303";
    if (lower === "shift") return "\u21E7";
    if (lower === "space") return "Space";
    if (lower === "escape" || lower === "esc") return "Esc";
    if (lower === "return" || lower === "enter") return "\u21A9";
    return part.length === 1 ? part.toUpperCase() : part;
  }).join(" ");
}
function keyEventToShortcut(ev) {
  const mods = [];
  if (ev.metaKey) mods.push("Command");
  if (ev.altKey) mods.push("Option");
  if (ev.ctrlKey) mods.push("Control");
  if (ev.shiftKey) mods.push("Shift");
  const hasPrimaryMod = ev.metaKey || ev.altKey || ev.ctrlKey;
  if (!hasPrimaryMod) return null;
  const code = ev.code || "";
  let keyName = "";
  if (code === "Space" || ev.key === " ") {
    keyName = "Space";
  } else if (/^Key([A-Z])$/.test(code)) {
    keyName = code.slice(3);
  } else if (/^Digit([0-9])$/.test(code)) {
    keyName = code.slice(5);
  } else if (/^F([1-9]|1[0-2])$/.test(code)) {
    keyName = code;
  } else if (code === "Minus") {
    keyName = "-";
  } else if (code === "Equal") {
    keyName = "=";
  } else if (code === "BracketLeft") {
    keyName = "[";
  } else if (code === "BracketRight") {
    keyName = "]";
  } else if (code === "Backquote") {
    keyName = "`";
  } else if (code === "Slash") {
    keyName = "/";
  } else if (code === "Period") {
    keyName = ".";
  } else if (code === "Comma") {
    keyName = ",";
  } else if (code === "Semicolon") {
    keyName = ";";
  } else if (code === "Quote") {
    keyName = "'";
  } else if (code === "Enter") {
    keyName = "Return";
  } else if (code === "Tab") {
    keyName = "Tab";
  } else if (ev.key && ev.key.length === 1 && !/\s/.test(ev.key)) {
    keyName = ev.key.toUpperCase();
  }
  if (!keyName) return null;
  return [...mods, keyName].join("+");
}
function actionLabelKey(action) {
  if (action === "toggle-floating") return "hotkeysAction_toggleFloating";
  if (action === "focus-app") return "hotkeysAction_focusApp";
  return "hotkeysAction_custom";
}
function HotkeyManager({
  t,
  hotkeys,
  conflicts = [],
  apps = [],
  filterAppId,
  defaultActionForNew = "focus-app",
  busy = false,
  onSaveBinding,
  onRemoveBinding
}) {
  const [recordingId, setRecordingId] = (0, import_react2.useState)(null);
  const [addingForApp, setAddingForApp] = (0, import_react2.useState)(false);
  const visibleBindings = filterAppId ? hotkeys.filter((b) => b.appId === filterAppId) : hotkeys;
  const appNameMap = new Map(apps.map((a) => [a.id, a.name]));
  const conflictMap = new Map(conflicts.map((c) => [c.id, c]));
  (0, import_react2.useEffect)(() => {
    if (!recordingId && !addingForApp) return void 0;
    const onKeyDown = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.key === "Escape") {
        setRecordingId(null);
        setAddingForApp(false);
        return;
      }
      if (["Meta", "Alt", "Control", "Shift"].includes(ev.key)) {
        return;
      }
      const nextShortcut = keyEventToShortcut(ev);
      if (!nextShortcut) return;
      if (addingForApp && filterAppId) {
        const newBinding = {
          id: `${filterAppId}:${defaultActionForNew}:${Date.now().toString(36)}`,
          appId: filterAppId,
          shortcut: nextShortcut,
          action: defaultActionForNew,
          label: t(actionLabelKey(defaultActionForNew)),
          enabled: true
        };
        setAddingForApp(false);
        void onSaveBinding(newBinding);
        return;
      }
      if (recordingId) {
        const target = visibleBindings.find((b) => b.id === recordingId);
        setRecordingId(null);
        if (target && target.shortcut !== nextShortcut) {
          void onSaveBinding({ ...target, shortcut: nextShortcut });
        }
      }
    };
    const onBlur = () => {
      setRecordingId(null);
      setAddingForApp(false);
    };
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("blur", onBlur);
    };
  }, [
    recordingId,
    addingForApp,
    filterAppId,
    defaultActionForNew,
    visibleBindings,
    onSaveBinding,
    t
  ]);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dsh-app-center-settings-card", children: visibleBindings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-app-center-hotkey-empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-app-center-hotkey-empty-text", children: filterAppId ? t("hotkeysAppEmpty") : t("hotkeysEmpty") }),
    filterAppId && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
        disabled: busy,
        onClick: () => {
          setRecordingId(null);
          setAddingForApp((prev) => !prev);
        },
        children: addingForApp ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          t("hotkeysRecordPrompt"),
          " (",
          t("hotkeysRecordCancel"),
          ")"
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PlusIcon, { size: 12 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("hotkeysAddForApp") })
        ] })
      }
    )
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    visibleBindings.map((binding) => {
      const conflict = conflictMap.get(binding.id);
      const isRecording = recordingId === binding.id;
      const appName = appNameMap.get(binding.appId) || binding.appId;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-app-center-settings-row dsh-app-center-hotkey-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-app-center-settings-row-title-line", children: [
            !filterAppId && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-app-center-settings-row-title", children: appName }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: filterAppId ? "dsh-app-center-settings-row-title" : "dsh-app-center-settings-subtle-tag", children: binding.label || t(actionLabelKey(binding.action)) }),
            conflict && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "span",
              {
                className: "dsh-app-center-pill",
                "data-tone": "warn",
                title: conflict.error,
                children: t("hotkeysConflictBadge")
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: conflict ? conflict.error : t(actionLabelKey(binding.action)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-app-center-hotkey-controls", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-hotkey-recorder dsh-app-center-num",
              "data-recording": isRecording ? "true" : void 0,
              disabled: busy,
              title: isRecording ? t("hotkeysRecordCancel") : t("hotkeysRecordClickHint"),
              onClick: () => {
                setAddingForApp(false);
                setRecordingId((cur) => cur === binding.id ? null : binding.id);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(KeyboardIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: isRecording ? t("hotkeysRecordPrompt") : formatShortcutDisplay(binding.shortcut) })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              role: "switch",
              "aria-checked": binding.enabled,
              "aria-label": t("hotkeysEnableAria"),
              className: "dsh-app-center-switch",
              disabled: busy,
              onClick: () => void onSaveBinding({ ...binding, enabled: !binding.enabled }),
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-app-center-switch-thumb", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-icon-button",
              disabled: busy,
              "aria-label": t("hotkeysRemove"),
              title: t("hotkeysRemove"),
              onClick: () => void onRemoveBinding(binding.id),
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TrashIcon, { size: 13 })
            }
          )
        ] })
      ] }, binding.id);
    }),
    filterAppId && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dsh-app-center-hotkey-add-bar", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
        disabled: busy,
        onClick: () => {
          setRecordingId(null);
          setAddingForApp((prev) => !prev);
        },
        children: addingForApp ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          t("hotkeysRecordPrompt"),
          " (",
          t("hotkeysRecordCancel"),
          ")"
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PlusIcon, { size: 12 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("hotkeysAddForApp") })
        ] })
      }
    ) })
  ] }) });
}

// src/client/AppDetail.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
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
  onAppUpdated,
  onOpenSidebarApp,
  onRequestIterate,
  onOpenBuildSession
}) {
  const [detail, setDetail] = (0, import_react3.useState)(null);
  const [loading, setLoading] = (0, import_react3.useState)(true);
  const [notice, setNotice] = (0, import_react3.useState)(null);
  const [busyAction, setBusyAction] = (0, import_react3.useState)(null);
  const [sessionTab, setSessionTab] = (0, import_react3.useState)("build");
  const [menuOpen, setMenuOpen] = (0, import_react3.useState)(false);
  const [editOpen, setEditOpen] = (0, import_react3.useState)(false);
  const [confirmOpen, setConfirmOpen] = (0, import_react3.useState)(false);
  const [removeFiles, setRemoveFiles] = (0, import_react3.useState)(true);
  const [hotkeys, setHotkeys] = (0, import_react3.useState)([]);
  const [hotkeyConflicts, setHotkeyConflicts] = (0, import_react3.useState)([]);
  const [hotkeyBusy, setHotkeyBusy] = (0, import_react3.useState)(false);
  const [updateInfo, setUpdateInfo] = (0, import_react3.useState)(null);
  const menuRef = (0, import_react3.useRef)(null);
  const dialogRef = (0, import_react3.useRef)(null);
  const cancelBtnRef = (0, import_react3.useRef)(null);
  const confirmTitleId = (0, import_react3.useId)();
  const loadDetail = (0, import_react3.useCallback)(async () => {
    setLoading(true);
    try {
      const [data, hk] = await Promise.all([
        callAppCenterRpc(ctx, "getApp", { appId }),
        callAppCenterRpc(ctx, "listHotkeys", void 0).catch(() => null)
      ]);
      setDetail(data);
      if (hk) {
        setHotkeys(hk.hotkeys);
        setHotkeyConflicts(hk.conflicts ?? []);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: msg });
    } finally {
      setLoading(false);
    }
  }, [ctx, appId]);
  const handleSaveHotkey = async (binding) => {
    if (hotkeyBusy) return;
    setHotkeyBusy(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "setHotkey", { binding });
      setHotkeys(res.hotkeys);
      setHotkeyConflicts(res.conflicts ?? []);
      setNotice({ kind: "status", text: t("hotkeysSaved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "hotkeysError", { error: msg }) });
    } finally {
      setHotkeyBusy(false);
    }
  };
  const handleRemoveHotkey = async (id) => {
    if (hotkeyBusy) return;
    setHotkeyBusy(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "removeHotkey", { id });
      setHotkeys(res.hotkeys);
      setHotkeyConflicts(res.conflicts ?? []);
      setNotice({ kind: "status", text: t("hotkeysRemoved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "hotkeysError", { error: msg }) });
    } finally {
      setHotkeyBusy(false);
    }
  };
  (0, import_react3.useEffect)(() => {
    setUpdateInfo(null);
    void loadDetail();
  }, [loadDetail]);
  (0, import_react3.useEffect)(() => {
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
  (0, import_react3.useEffect)(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (confirmOpen && !dialog.open) {
      dialog.showModal();
      cancelBtnRef.current?.focus();
    }
    if (!confirmOpen && dialog.open) dialog.close();
  }, [confirmOpen]);
  (0, import_react3.useEffect)(() => {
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
  const handleCheckUpdate = async () => {
    if (!detail) return;
    setBusyAction("checkUpdate");
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "checkAppUpdate", { appId: detail.app.id });
      setUpdateInfo({
        hasUpdate: res.hasUpdate,
        currentVersion: res.currentVersion,
        latestVersion: res.latestVersion
      });
      if (!res.hasUpdate) {
        setNotice({
          kind: "status",
          text: formatText(t, "updateUpToDateNotice", { current: res.currentVersion })
        });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "updateErrorNotice", { error: msg }) });
    } finally {
      setBusyAction(null);
    }
  };
  const handleApplyUpdate = async () => {
    if (!detail) return;
    setBusyAction("update");
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "updateInstalledApp", { appId: detail.app.id });
      setUpdateInfo(null);
      setNotice({
        kind: "status",
        text: formatText(t, "updateSuccessNotice", {
          name: res.app.name,
          version: res.app.version
        })
      });
      await onAppUpdated(res.app);
      await loadDetail();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "updateErrorNotice", { error: msg }) });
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
  const displayMode = app?.displayMode ?? "app";
  const canSidebar = Boolean(app && app.hasMainView !== false && (displayMode === "sidebar" || displayMode === "both"));
  const canStandalone = Boolean(app && (displayMode === "app" || displayMode === "both"));
  const canCheckUpdate = Boolean(
    app?.source?.kind === "github" || app?.source?.kind === "npm" || app?.source?.kind === "builtin"
  );
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: onBack,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ArrowLeftIcon, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("backToList") })
            ]
          }
        ),
        app && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-breadcrumb-current", title: app.name, children: app.name })
        ] })
      ] }) }),
      app && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            disabled: busyAction !== null,
            onClick: () => setEditOpen(true),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(EditIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("editAppAction") })
            ]
          }
        ),
        canCheckUpdate && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            disabled: busyAction !== null,
            onClick: () => void handleCheckUpdate(),
            children: [
              busyAction === "checkUpdate" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DownloadIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: busyAction === "checkUpdate" ? t("checkingUpdate") : t("checkUpdateAction") })
            ]
          }
        ),
        (canStandalone || app.bundleInstalled) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            disabled: busyAction !== null,
            onClick: () => void handleRepack(true),
            children: [
              busyAction === "relaunch" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RefreshIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: busyAction === "relaunch" ? t("repackingAndRelaunching") : t("repackAndRelaunch") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-menu-wrap", ref: menuRef, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon",
              "aria-label": t("moreActions"),
              title: t("moreActions"),
              "aria-expanded": menuOpen,
              "aria-haspopup": "menu",
              onClick: () => setMenuOpen((prev) => !prev),
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(MoreHorizontalIcon, { size: 15 })
            }
          ),
          menuOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-popover-menu", role: "menu", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item",
                disabled: busyAction !== null,
                onClick: () => void handleRepack(false),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RefreshIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: busyAction === "repack" ? t("repackingApp") : t("repackApp") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item",
                onClick: () => void handleRevealInFinder("appDir"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FolderIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("revealSourceInFinder") })
                ]
              }
            ),
            app.bundleInstalled && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                role: "menuitem",
                className: "dsh-app-center-menu-item",
                onClick: () => void handleRevealInFinder("bundle"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(FolderIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("revealBundleInFinder") })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-menu-sep", role: "separator" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TrashIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("uninstallApp") })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-container-detail", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      updateInfo?.hasUpdate && app && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-tray dsh-app-center-update-banner", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-active-build-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-active-build-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-dot", "data-state": "active", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-active-build-name dsh-app-center-num", children: formatText(t, "updateAvailableNotice", {
            latest: updateInfo.latestVersion || "latest",
            current: updateInfo.currentVersion
          }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
            disabled: busyAction !== null,
            onClick: () => void handleApplyUpdate(),
            children: [
              busyAction === "update" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DownloadIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: busyAction === "update" ? t("updatingApp") : t("updateNowAction") })
            ]
          }
        )
      ] }) }),
      loading && !app ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-loading-state", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(QuietSpinner, { size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("loadingApps") })
      ] }) : app ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "dsh-app-center-detail-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-detail-identity", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-squircle dsh-app-center-squircle-lg", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AppFallbackIcon, { size: 26 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-app-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-title-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { className: "dsh-app-center-detail-title", children: app.name }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-pill",
                    "data-tone": app.running ? "business" : app.bundleInstalled || displayMode === "sidebar" ? "success" : void 0,
                    children: app.running ? t("runningBadge") : displayMode === "sidebar" ? t("displayModeShort_sidebar") : app.bundleInstalled ? t("packagedBadge") : t("draftBadge")
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-detail-meta dsh-app-center-num", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                  "v",
                  app.version
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "\xB7" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t(`displayMode_${displayMode}`) }),
                formMeta && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: formMeta })
                ] }),
                app.source?.kind && app.source.kind !== "created" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
                    t(`installSourceKind_${app.source.kind}`),
                    app.source.location ? ` (${app.source.location})` : ""
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-app-center-detail-desc", children: app.description || t("noDescription") }),
              aiCaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-chip-row", style: { marginTop: "12px" }, children: aiCaps.map((cap) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-detail-actions", children: [
            canSidebar && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-primary",
                disabled: busyAction !== null,
                onClick: () => onOpenSidebarApp(app),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LayoutSidebarIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("openInSidebar") })
                ]
              }
            ),
            canStandalone && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: canSidebar ? "dsh-app-center-button dsh-app-center-button-subtle" : "dsh-app-center-button dsh-app-center-button-primary",
                disabled: busyAction !== null,
                onClick: () => void handleLaunch(),
                children: [
                  canSidebar ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AppWindowIcon, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(PlayIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: busyAction === "launch" ? t("openingApp") : app.running ? t("focusApp") : canSidebar ? t("openStandaloneApp") : t("openApp") })
                ]
              }
            ),
            app.running && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle",
                disabled: busyAction !== null,
                onClick: () => void handleQuit(),
                children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: busyAction === "quit" ? t("quittingApp") : t("quitApp") })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle",
                disabled: busyAction !== null,
                onClick: handleIterate,
                children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("continueChatModify") })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "dsh-app-center-detail-hotkeys", "aria-label": t("hotkeysDetailSection"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("hotkeysDetailSection") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            HotkeyManager,
            {
              t,
              hotkeys,
              conflicts: hotkeyConflicts,
              filterAppId: app.id,
              defaultActionForNew: detail?.manifest?.runtime?.floating?.enabled || detail?.manifest?.runtime?.floating?.entry ? "toggle-floating" : "focus-app",
              busy: hotkeyBusy,
              onSaveBinding: handleSaveHotkey,
              onRemoveBinding: handleRemoveHotkey
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "dsh-app-center-detail-sessions", "aria-label": t("sessionsTitle"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-tabstrip", role: "tablist", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": sessionTab === "build",
                className: "dsh-app-center-tab",
                onClick: () => setSessionTab("build"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("sessionsTabBuild") }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-tab-count", children: buildSessions.length })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": sessionTab === "runtime",
                className: "dsh-app-center-tab",
                onClick: () => setSessionTab("runtime"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("sessionsTabRuntime") }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-tab-count", children: runtimeSessions.length })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-session-body", children: activeSessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-session-empty", children: sessionTab === "build" ? t("sessionsEmptyBuild") : t("sessionsEmptyRuntime") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-app-center-session-list", children: activeSessions.map((session) => {
            const displayTitle = session.title || session.initialPrompt || t("sessionUntitled");
            const isBuildTab = sessionTab === "build";
            if (isBuildTab) {
              return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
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
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "dsh-app-center-session-left", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                        "span",
                        {
                          className: "dsh-app-center-dot",
                          "data-state": session.running ? "active" : "idle",
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-session-title", title: displayTitle, children: displayTitle }),
                      session.running && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("sessionRunning") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "dsh-app-center-session-right", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: formatUpdatedAt(session.updatedAt ?? session.createdAt) }),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-session-action-pill", children: t("returnToBuildView") }),
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
                          children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ExternalLinkIcon, { size: 13 })
                        }
                      )
                    ] })
                  ]
                },
                session.id
              );
            }
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-session-row",
                onClick: () => openDshSession(ctx, session.id),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "dsh-app-center-session-left", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-dot",
                        "data-state": session.running ? "active" : "idle",
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-session-title", title: displayTitle, children: displayTitle }),
                    session.running && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("sessionRunning") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "dsh-app-center-session-right", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: formatUpdatedAt(session.updatedAt ?? session.createdAt) }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ExternalLinkIcon, { size: 13 })
                  ] })
                ]
              },
              session.id
            );
          }) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          EditAppModal,
          {
            ctx,
            t,
            app,
            open: editOpen,
            onClose: () => setEditOpen(false),
            onSaved: async (updated) => {
              setNotice({
                kind: "status",
                text: formatText(t, "editSaveSuccess", { name: updated.name })
              });
              await onAppUpdated(updated);
              await loadDetail();
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-dialog-content", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-dialog-header", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { id: confirmTitleId, className: "dsh-app-center-dialog-title", children: formatText(t, "uninstallConfirmTitle", { name: app.name }) }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-icon-button",
                    "aria-label": t("dialogClose"),
                    title: t("dialogClose"),
                    onClick: () => setConfirmOpen(false),
                    children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CloseIcon, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-app-center-dialog-description", children: t("uninstallConfirmBody") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "dsh-app-center-checkbox-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: removeFiles,
                    onChange: (e) => setRemoveFiles(e.target.checked)
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("uninstallRemoveFiles") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-app-center-dialog-actions", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "button",
                  {
                    ref: cancelBtnRef,
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-subtle",
                    onClick: () => setConfirmOpen(false),
                    children: t("cancel")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
var import_react9 = require("react");

// src/client/BuiltinAppsSection.tsx
var import_react4 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
function BuiltinMiniPreview({ builtin, t }) {
  const idLower = builtin.id.toLowerCase();
  if (idLower.includes("knowledge") || idLower.includes("doc")) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-doc", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-doc-side", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "72%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-builtin-nav-active" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "58%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "68%" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-doc-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-bar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-title", children: t("builtinPreviewKnowledgeBadge") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-kbd", children: t("builtinPreviewKnowledgeExport") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "90%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "76%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "52%" } })
      ] })
    ] }) });
  }
  if (idLower.includes("paper") || idLower.includes("pdf") || idLower.includes("reader")) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-mini-builtin-paper", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-paper-page", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-title", children: t("builtinPreviewPaperBadge") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-play", children: t("builtinPreviewPaperAsk") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-cols", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "92%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-builtin-hl" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "74%" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-builtin-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "82%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "88%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "60%" } })
        ] })
      ] })
    ] }) }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-window", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-winbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-traffic" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-mini-winbody", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "68%" } }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "84%" } })
    ] })
  ] }) });
}
function BuiltinAppsSection({
  t,
  builtins,
  installedApps,
  busyId,
  onInstall,
  onOpenApp
}) {
  const [modeById, setModeById] = (0, import_react4.useState)({});
  if (!builtins || builtins.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "dsh-app-center-builtin-section", "aria-label": t("builtinSectionHeading"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-section-head", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "dsh-app-center-section-title", children: t("builtinSectionHeading") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "dsh-app-center-section-sub", children: t("builtinSectionSubtitle") })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-builtin-grid", children: builtins.map((item) => {
      const iconUrl = resolveAppIconUrl(item);
      const selectedMode = modeById[item.id] ?? (item.hasMainView ? item.suggestedDisplayMode || "sidebar" : "app");
      const matchedApp = item.installedAppId ? installedApps.find((a) => a.id === item.installedAppId) : installedApps.find((a) => a.id === item.id || a.source?.builtinId === item.id);
      const isBusy = busyId === item.id;
      const tags = Array.isArray(item.highlights) ? item.highlights.slice(0, 3) : [];
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("article", { className: "dsh-app-center-builtin-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(BuiltinMiniPreview, { builtin: item, t }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-builtin-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-app-card-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-squircle dsh-app-center-squircle-sm", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AppFallbackIcon, { size: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-app-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-app-name-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: "dsh-app-center-app-name", title: item.name, children: item.name }),
                item.installed && item.hasUpdate && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("builtinUpdateBadge") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-form-meta dsh-app-center-num", children: item.category ? `${item.category} \xB7 v${item.version}` : `v${item.version}` })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "dsh-app-center-app-desc", children: item.description }),
          tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-chip-row", children: tags.map((hl) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-chip", children: hl }, hl)) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dsh-app-center-builtin-foot", children: !item.installed ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            item.hasMainView ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "select",
              {
                className: "dsh-app-center-compact-select",
                "aria-label": t("displayModeLabel"),
                value: selectedMode,
                disabled: isBusy,
                onChange: (e) => setModeById((prev) => ({
                  ...prev,
                  [item.id]: e.target.value
                })),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "sidebar", children: t("displayMode_sidebar") }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "app", children: t("displayMode_app") }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "both", children: t("displayMode_both") })
                ]
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dsh-app-center-form-meta", children: t("displayModeShort_app") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                disabled: isBusy,
                "aria-busy": isBusy || void 0,
                onClick: () => void onInstall(item, selectedMode, false),
                children: [
                  isBusy ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DownloadIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: isBusy ? t("builtinInstalling") : t("builtinInstallNow") })
                ]
              }
            )
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "dsh-app-center-status-inline", "data-tone": "success", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CheckIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("builtinInstalledBadge") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "dsh-app-center-app-foot-actions", children: [
              item.hasUpdate && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                  disabled: isBusy,
                  "aria-busy": isBusy || void 0,
                  onClick: () => void onInstall(
                    item,
                    matchedApp?.displayMode ?? selectedMode,
                    true
                  ),
                  children: [
                    isBusy ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefreshIcon, { size: 12 }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: isBusy ? t("builtinUpdating") : formatText(t, "builtinUpdateNow", { version: item.version }) })
                  ]
                }
              ),
              matchedApp && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                  disabled: isBusy,
                  onClick: () => onOpenApp(matchedApp),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(PlayIcon, { size: 11 }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("openApp") })
                  ]
                }
              )
            ] })
          ] }) })
        ] })
      ] }, item.id);
    }) })
  ] });
}

// src/client/IdeaComposer.tsx
var import_react7 = require("react");

// src/client/ModelSelector.tsx
var import_react5 = __toESM(require("react"), 1);
var import_jsx_runtime6 = require("react/jsx-runtime");
var EMPTY_CATALOG = {
  default: null,
  routableProviders: [],
  groups: [],
  failures: []
};
var NOOP_SUBSCRIBE = () => () => {
};
function unwrapRemotePayload(raw) {
  if (raw && typeof raw === "object" && "ok" in raw) {
    const rec = raw;
    if (rec.ok === true && "value" in rec) return rec.value;
  }
  return raw;
}
function normalizeClientCatalog(raw) {
  const unwrapped = unwrapRemotePayload(raw);
  if (!unwrapped || typeof unwrapped !== "object") return EMPTY_CATALOG;
  const rec = unwrapped;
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
    message: String(f.message ?? "")
  })).filter((f) => f.id.length > 0) : [];
  return {
    default: defaultSel,
    routableProviders: Array.isArray(rec.routableProviders) ? rec.routableProviders.filter((p) => typeof p === "string") : groups.map((g) => g.id),
    groups,
    failures
  };
}
async function fetchCatalogSafely(ctx, loadCatalogOverride) {
  if (loadCatalogOverride) {
    return loadCatalogOverride();
  }
  if (!ctx) return EMPTY_CATALOG;
  let next = EMPTY_CATALOG;
  let lastError = null;
  const remoteSession = getRemoteNamespace(ctx, "session");
  if (typeof remoteSession?.modelCatalog === "function") {
    try {
      const raw = await remoteSession.modelCatalog();
      if (raw && typeof raw === "object" && raw.ok === false) {
        const errObj = raw.error;
        lastError = new Error(errObj?.message || errObj?.code || "modelCatalog failed");
      } else {
        next = normalizeClientCatalog(raw);
      }
    } catch (err) {
      lastError = err;
    }
  }
  if (next.groups.length === 0) {
    try {
      const viaRpc = await callAppCenterRpc(ctx, "getModelCatalog", void 0);
      if (viaRpc.groups.length > 0 || viaRpc.failures.length > 0 || !lastError) {
        next = viaRpc;
      }
    } catch (err) {
      if (!lastError) lastError = err;
    }
  }
  if (next.groups.length === 0 && next.failures.length === 0 && lastError) {
    throw lastError;
  }
  return next;
}
async function applySessionModelSafely(selection, opts) {
  if (opts.selectModelOverride) {
    await opts.selectModelOverride(selection);
    return;
  }
  if (!opts.sessionId || !opts.ctx) return;
  const remoteSession = getRemoteNamespace(opts.ctx, "session");
  let applied = false;
  if (typeof remoteSession?.selectModel === "function") {
    try {
      const res = await remoteSession.selectModel({
        sessionId: opts.sessionId,
        provider: selection.provider,
        model: selection.model,
        ...selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}
      });
      if (!res || res.ok !== false) applied = true;
    } catch {
    }
  }
  if (!applied) {
    await callAppCenterRpc(opts.ctx, "selectSessionModel", {
      sessionId: opts.sessionId,
      provider: selection.provider,
      model: selection.model,
      ...selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}
    });
  }
}
function getSlotEntries(ctx, key) {
  if (!ctx) return [];
  const slots = getClientService(ctx, "slots");
  if (!slots) return [];
  try {
    if (typeof slots.entriesOfSlot === "function") {
      const entries = slots.entriesOfSlot(key);
      if (Array.isArray(entries) && entries.length > 0) return entries;
    }
    if (typeof slots.entries === "function") {
      const entries = slots.entries(key);
      if (Array.isArray(entries) && entries.length > 0) return entries;
    }
  } catch {
  }
  return [];
}
function createLocalDirectoryStore(initial) {
  let snapshot = initial;
  const listeners = /* @__PURE__ */ new Set();
  const emit = () => {
    for (const listener of listeners) listener();
  };
  return {
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set: (next) => {
      snapshot = next;
      emit();
    },
    patch: (partial) => {
      snapshot = { ...snapshot, ...partial };
      emit();
    }
  };
}
function isSameSelection(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.provider === b.provider && a.model === b.model && (a.reasoningEffort ?? void 0) === (b.reasoningEffort ?? void 0);
}
function NativeDshModelSelect({
  ctx,
  entry,
  sessionId,
  value,
  disabled,
  autoSelectDefault = true,
  onChange
}) {
  const onChangeRef = (0, import_react5.useRef)(onChange);
  onChangeRef.current = onChange;
  const valueRef = (0, import_react5.useRef)(value);
  valueRef.current = value;
  const sessionsService = getClientService(ctx, "sessions");
  const sessionList = sessionsService?.list;
  const listSnapshot = (0, import_react5.useSyncExternalStore)(
    (0, import_react5.useCallback)(
      (listener) => sessionList ? sessionList.subscribe(listener) : NOOP_SUBSCRIBE(),
      [sessionList]
    ),
    (0, import_react5.useCallback)(() => sessionList ? sessionList.getSnapshot() : void 0, [sessionList])
  );
  const sessionInjected = (0, import_react5.useMemo)(() => {
    if (!sessionId || typeof entry.inject !== "function") return null;
    void listSnapshot?.byId?.[sessionId];
    try {
      const res = entry.inject(sessionId);
      if (res && typeof res.available === "boolean" && res.directory && typeof res.directory.getSnapshot === "function" && typeof res.directory.subscribe === "function" && typeof res.load === "function" && typeof res.select === "function") {
        return res;
      }
    } catch {
    }
    return null;
  }, [entry, sessionId, listSnapshot]);
  const localStore = (0, import_react5.useMemo)(
    () => createLocalDirectoryStore({
      current: value,
      routable: null,
      groups: [],
      failures: [],
      status: "idle",
      pending: null,
      error: null
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ctx]
  );
  (0, import_react5.useEffect)(() => {
    if (sessionInjected) return;
    const snap = localStore.getSnapshot();
    if (value && !isSameSelection(snap.current, value)) {
      const routable = snap.groups.length > 0 ? snap.groups.some((g) => g.id === value.provider && g.models.some((m) => m.id === value.model)) : snap.routable;
      localStore.patch({ current: value, routable });
    }
  }, [sessionInjected, value, localStore]);
  const loadLocalCatalog = (0, import_react5.useCallback)(() => {
    const cur = localStore.getSnapshot();
    if (cur.status === "loading") return;
    localStore.patch({ status: "loading", error: null });
    void fetchCatalogSafely(ctx).then((cat) => {
      const current = valueRef.current ?? localStore.getSnapshot().current ?? cat.default;
      const routable = current ? cat.groups.some((g) => g.id === current.provider && g.models.some((m) => m.id === current.model)) : null;
      localStore.set({
        current,
        routable,
        groups: cat.groups,
        failures: cat.failures,
        status: "ready",
        pending: null,
        error: null
      });
      if (autoSelectDefault && !valueRef.current && cat.default) {
        void onChangeRef.current(cat.default);
      }
    }).catch((err) => {
      localStore.patch({
        status: "error",
        error: err instanceof Error ? err.message : String(err)
      });
    });
  }, [ctx, localStore]);
  (0, import_react5.useEffect)(() => {
    if (sessionInjected) {
      sessionInjected.load();
      return void 0;
    }
    loadLocalCatalog();
    return subscribeRemoteNamespace(ctx, () => {
      if (localStore.getSnapshot().groups.length === 0) {
        loadLocalCatalog();
      }
    });
  }, [ctx, sessionInjected, loadLocalCatalog, localStore]);
  (0, import_react5.useEffect)(() => {
    if (!sessionInjected) return void 0;
    const sync = () => {
      const cur = sessionInjected.directory.getSnapshot()?.current;
      if (cur && !isSameSelection(cur, valueRef.current)) {
        void onChangeRef.current(cur);
      }
    };
    sync();
    return sessionInjected.directory.subscribe(sync);
  }, [sessionInjected]);
  const selectLocal = (0, import_react5.useCallback)(
    async (selection) => {
      const snap = localStore.getSnapshot();
      const matchedModel = snap.groups.find((g) => g.id === selection.provider)?.models.find((m) => m.id === selection.model);
      const normalized = {
        provider: selection.provider,
        model: selection.model,
        ...selection.reasoningEffort !== void 0 ? { reasoningEffort: selection.reasoningEffort } : matchedModel?.reasoning?.defaultEffort !== void 0 ? { reasoningEffort: matchedModel.reasoning.defaultEffort } : {}
      };
      localStore.patch({ status: "selecting", pending: normalized, error: null });
      try {
        if (sessionId) {
          await applySessionModelSafely(normalized, { ctx, sessionId });
        }
        await onChangeRef.current(normalized);
        localStore.patch({
          current: normalized,
          routable: true,
          status: "ready",
          pending: null,
          error: null
        });
        return { ok: true, value: void 0 };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        localStore.patch({ status: "error", pending: null, error: msg });
        return { ok: false, error: { code: "app-center/select-failed", message: msg } };
      }
    },
    [ctx, sessionId, localStore]
  );
  const modelT = (0, import_react5.useMemo)(() => {
    const locale = getClientService(ctx, "locale");
    if (typeof locale?.bind === "function") {
      try {
        return locale.bind(entry.locale || "model");
      } catch {
      }
    }
    return (key) => key;
  }, [ctx, entry.locale]);
  const renderLabelSlot = (0, import_react5.useCallback)(
    (slotKey, owner, opts) => {
      const labelEntries = getSlotEntries(ctx, slotKey);
      const labelEntry = labelEntries[0];
      if (labelEntry && typeof labelEntry.component === "function") {
        const LabelComp = labelEntry.component;
        const locale = getClientService(ctx, "locale");
        const labelT = labelEntry.locale && typeof locale?.bind === "function" ? locale.bind(labelEntry.locale) : modelT;
        return import_react5.default.createElement(LabelComp, { ...owner, t: labelT });
      }
      if (opts && "fallback" in opts) return opts.fallback;
      const model = owner.model;
      return model?.name ?? null;
    },
    [ctx, modelT]
  );
  const NativeComp = entry.component;
  const activeInjected = sessionInjected ?? {
    available: true,
    directory: localStore,
    load: loadLocalCatalog,
    select: selectLocal
  };
  return import_react5.default.createElement(NativeComp, {
    locked: disabled,
    available: activeInjected.available,
    directory: activeInjected.directory,
    load: activeInjected.load,
    select: activeInjected.select,
    t: modelT,
    renderSlot: renderLabelSlot
  });
}
var NativeSelectorErrorBoundary = class extends import_react5.default.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
};
function FallbackModelSelector({
  ctx,
  t,
  sessionId,
  value,
  disabled = false,
  compact = false,
  autoSelectDefault = true,
  menuPlacement = "up",
  onChange,
  loadCatalogOverride,
  selectModelOverride
}) {
  const [catalog, setCatalog] = (0, import_react5.useState)(EMPTY_CATALOG);
  const [loading, setLoading] = (0, import_react5.useState)(false);
  const [switching, setSwitching] = (0, import_react5.useState)(false);
  const [open, setOpen] = (0, import_react5.useState)(false);
  const [pane, setPane] = (0, import_react5.useState)("root");
  const [query, setQuery] = (0, import_react5.useState)("");
  const [errorText, setErrorText] = (0, import_react5.useState)(null);
  const rootRef = (0, import_react5.useRef)(null);
  const searchRef = (0, import_react5.useRef)(null);
  const loadCatalog = (0, import_react5.useCallback)(async () => {
    setLoading(true);
    setErrorText(null);
    try {
      const next = await fetchCatalogSafely(ctx, loadCatalogOverride);
      setCatalog(next);
      if (autoSelectDefault && !value && next.default) {
        void onChange(next.default);
      }
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [ctx, loadCatalogOverride, value, onChange]);
  (0, import_react5.useEffect)(() => {
    void loadCatalog();
  }, [ctx, loadCatalogOverride]);
  (0, import_react5.useEffect)(() => {
    if (!open) return void 0;
    const handlePointer = (ev) => {
      if (rootRef.current && !rootRef.current.contains(ev.target)) {
        setOpen(false);
        setPane("root");
      }
    };
    const handleKey = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        if (pane !== "root") {
          setPane("root");
        } else {
          setOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, pane]);
  (0, import_react5.useEffect)(() => {
    if (open && pane === "model") {
      searchRef.current?.focus();
    }
  }, [open, pane]);
  const effectiveSelection = value ?? catalog.default;
  const allModels = (0, import_react5.useMemo)(
    () => catalog.groups.flatMap(
      (group) => group.models.map((model) => ({ group, model }))
    ),
    [catalog.groups]
  );
  const currentMatch = (0, import_react5.useMemo)(() => {
    if (!effectiveSelection) return void 0;
    return allModels.find(
      (item) => item.group.id === effectiveSelection.provider && item.model.id === effectiveSelection.model
    );
  }, [allModels, effectiveSelection]);
  const currentReasoning = currentMatch?.model.reasoning;
  const effectiveEffortId = effectiveSelection?.reasoningEffort ?? currentReasoning?.defaultEffort;
  const currentEffortLabel = (0, import_react5.useMemo)(() => {
    if (!currentReasoning || !effectiveEffortId) return void 0;
    return currentReasoning.efforts.find((e) => e.id === effectiveEffortId)?.name ?? effectiveEffortId;
  }, [currentReasoning, effectiveEffortId]);
  const filteredGroups = (0, import_react5.useMemo)(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.groups;
    return catalog.groups.map((group) => ({
      ...group,
      models: group.models.filter(
        (m) => m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q) || group.name.toLowerCase().includes(q)
      )
    })).filter((group) => group.models.length > 0);
  }, [catalog.groups, query]);
  const commitSelection = async (next) => {
    setErrorText(null);
    setSwitching(true);
    try {
      await applySessionModelSafely(next, { ctx, sessionId, selectModelOverride });
      await onChange(next);
      setOpen(false);
      setPane("root");
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err));
    } finally {
      setSwitching(false);
    }
  };
  const triggerModelName = currentMatch?.model.name ?? effectiveSelection?.model ?? (loading ? t("modelLoading") : t("modelDefault"));
  const showSearch = allModels.length > 4;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "div",
    {
      ref: rootRef,
      className: compact ? "dsh-app-center-model-wrap dsh-app-center-model-wrap-compact" : "dsh-app-center-model-wrap",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-model-trigger",
            disabled: disabled || switching,
            "aria-haspopup": "menu",
            "aria-expanded": open,
            title: currentEffortLabel ? `${triggerModelName} \xB7 ${currentEffortLabel}` : triggerModelName,
            onClick: () => {
              if (open) {
                setOpen(false);
                setPane("root");
              } else {
                setQuery("");
                setPane(currentReasoning ? "root" : "model");
                setOpen(true);
                void loadCatalog();
              }
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-name", children: triggerModelName }),
              currentEffortLabel && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-effort", children: currentEffortLabel }),
              switching ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(QuietSpinner, { size: 11 }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "svg",
                {
                  className: "dsh-app-center-model-chevron",
                  "data-open": open ? "true" : void 0,
                  width: "12",
                  height: "12",
                  viewBox: "0 0 16 16",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.6",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: "M4.5 6.25L8 9.75l3.5-3.5" })
                }
              )
            ]
          }
        ),
        open && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "div",
          {
            className: "dsh-app-center-model-menu",
            "data-placement": menuPlacement,
            role: "menu",
            "aria-label": t("modelMenuAria"),
            children: [
              pane === "root" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    className: "dsh-app-center-model-row",
                    onClick: () => setPane("model"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-row-label", children: t("modelLabel") }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-row-val", children: triggerModelName }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronRightIcon, { size: 12 })
                    ]
                  }
                ),
                currentReasoning && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    className: "dsh-app-center-model-row",
                    onClick: () => setPane("effort"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-row-label", children: t("modelEffortLabel") }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-row-val", children: currentEffortLabel ?? t("modelEffortDefault") }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ChevronRightIcon, { size: 12 })
                    ]
                  }
                )
              ] }),
              pane === "model" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                currentReasoning && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-pane-head", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-model-back",
                    onClick: () => setPane("root"),
                    children: [
                      "\u2039 ",
                      t("modelLabel")
                    ]
                  }
                ) }),
                showSearch && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-search-row", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    ref: searchRef,
                    type: "text",
                    className: "dsh-app-center-model-search",
                    value: query,
                    placeholder: t("modelSearchPlaceholder"),
                    onChange: (e) => setQuery(e.target.value)
                  }
                ) }),
                loading && catalog.groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-status", children: t("modelLoading") }),
                errorText && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-model-err", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: errorText }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-model-retry",
                      onClick: () => void loadCatalog(),
                      children: t("retryAction")
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-model-groups", children: [
                  filteredGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dsh-app-center-model-group", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-group-title", children: group.name }),
                    group.models.map((m) => {
                      const isSelected = effectiveSelection?.provider === group.id && effectiveSelection?.model === m.id;
                      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                        "button",
                        {
                          type: "button",
                          role: "menuitemradio",
                          "aria-checked": isSelected,
                          className: "dsh-app-center-model-opt",
                          "data-selected": isSelected ? "true" : void 0,
                          disabled: switching,
                          onClick: () => {
                            const nextEffort = isSelected ? effectiveSelection?.reasoningEffort ?? m.reasoning?.defaultEffort : m.reasoning?.defaultEffort;
                            void commitSelection({
                              provider: group.id,
                              model: m.id,
                              ...nextEffort ? { reasoningEffort: nextEffort } : {}
                            });
                          },
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-opt-name", title: m.name, children: m.name }),
                            isSelected && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-check", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(CheckIcon, { size: 13 }) })
                          ]
                        },
                        `${group.id}/${m.id}`
                      );
                    })
                  ] }, group.id)),
                  !loading && filteredGroups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-status", children: t("modelEmpty") })
                ] })
              ] }),
              pane === "effort" && currentReasoning && effectiveSelection && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-pane-head", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-model-back",
                    onClick: () => setPane("root"),
                    children: [
                      "\u2039 ",
                      t("modelEffortLabel")
                    ]
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "dsh-app-center-model-groups", children: currentReasoning.efforts.map((eff) => {
                  const isSelected = effectiveEffortId === eff.id;
                  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                    "button",
                    {
                      type: "button",
                      role: "menuitemradio",
                      "aria-checked": isSelected,
                      className: "dsh-app-center-model-opt",
                      "data-selected": isSelected ? "true" : void 0,
                      disabled: switching,
                      onClick: () => {
                        void commitSelection({
                          provider: effectiveSelection.provider,
                          model: effectiveSelection.model,
                          reasoningEffort: eff.id
                        });
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-opt-name", children: eff.name }),
                        isSelected && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-app-center-model-check", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(CheckIcon, { size: 13 }) })
                      ]
                    },
                    eff.id
                  );
                }) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function ModelSelector(props) {
  const {
    ctx,
    sessionId,
    value,
    disabled = false,
    autoSelectDefault = true,
    onChange,
    loadCatalogOverride,
    selectModelOverride
  } = props;
  const nativeEntry = (0, import_react5.useMemo)(() => {
    if (!ctx || loadCatalogOverride || selectModelOverride) return null;
    const entries = getSlotEntries(ctx, "conversation.input.model");
    const head = entries[0];
    if (head && typeof head.component === "function") return head;
    return null;
  }, [ctx, loadCatalogOverride, selectModelOverride]);
  const fallbackEl = /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(FallbackModelSelector, { ...props });
  if (ctx && nativeEntry) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NativeSelectorErrorBoundary, { fallback: fallbackEl, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      NativeDshModelSelect,
      {
        ctx,
        entry: nativeEntry,
        sessionId,
        value,
        disabled,
        autoSelectDefault,
        onChange
      }
    ) });
  }
  return fallbackEl;
}

// src/client/VoiceHoldButton.tsx
var import_react6 = require("react");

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
var import_jsx_runtime7 = require("react/jsx-runtime");
function getHelperSttApi() {
  if (typeof globalThis === "undefined") return null;
  const dshApp = globalThis.DSHApp;
  if (dshApp?.stt && typeof dshApp.stt.recordStart === "function" && typeof dshApp.stt.recordStop === "function") {
    return dshApp.stt;
  }
  return null;
}
var HOLD_THRESHOLD_MS = 320;
var ERROR_AUTO_CLEAR_MS = 2800;
function VoiceHoldButton({
  ctx,
  t,
  speechAvailable,
  disabled = false,
  compact = false,
  mode = "hybrid",
  transcribeAudioOverride,
  onTranscript
}) {
  const [phase, setPhase] = (0, import_react6.useState)("idle");
  const [recordStyle, setRecordStyle] = (0, import_react6.useState)("hold");
  const [level, setLevel] = (0, import_react6.useState)(0);
  const [elapsedSec, setElapsedSec] = (0, import_react6.useState)(0);
  const [errorState, setErrorState] = (0, import_react6.useState)(null);
  const [speechRemoteTick, setSpeechRemoteTick] = (0, import_react6.useState)(0);
  const sessionRef = (0, import_react6.useRef)(null);
  const phaseRef = (0, import_react6.useRef)("idle");
  const recordStyleRef = (0, import_react6.useRef)("hold");
  const pressStartedAtRef = (0, import_react6.useRef)(0);
  const releasedDuringStartRef = (0, import_react6.useRef)("none");
  const timerRef = (0, import_react6.useRef)(null);
  const errorTimerRef = (0, import_react6.useRef)(null);
  const recStartedAtRef = (0, import_react6.useRef)(0);
  phaseRef.current = phase;
  recordStyleRef.current = recordStyle;
  (0, import_react6.useEffect)(() => {
    if (!ctx) return void 0;
    return subscribeRemoteNamespace(ctx, () => setSpeechRemoteTick((n) => n + 1));
  }, [ctx]);
  void speechRemoteTick;
  const hasHelperMic = Boolean(getHelperSttApi());
  const canUseSpeech = speechAvailable && (Boolean(transcribeAudioOverride) || (ctx ? hasClientSpeechRemote(ctx) : false)) || hasHelperMic;
  const clearTimer = (0, import_react6.useCallback)(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  const clearErrorTimer = (0, import_react6.useCallback)(() => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
  }, []);
  const showInlineError = (0, import_react6.useCallback)(
    (short, detail) => {
      clearErrorTimer();
      setErrorState({ short, detail: detail || short });
      setPhase("error");
      errorTimerRef.current = window.setTimeout(() => {
        setErrorState(null);
        setPhase((cur) => cur === "error" ? "idle" : cur);
      }, ERROR_AUTO_CLEAR_MS);
    },
    [clearErrorTimer]
  );
  const abortHandle = (0, import_react6.useCallback)((handle) => {
    if (!handle) return;
    if (handle.kind === "browser") {
      handle.session.cancel();
    } else {
      if (handle.pollTimer !== null) window.clearInterval(handle.pollTimer);
      void handle.api.recordCancel?.().catch(() => {
      });
    }
  }, []);
  (0, import_react6.useEffect)(() => {
    return () => {
      clearTimer();
      clearErrorTimer();
      abortHandle(sessionRef.current);
      sessionRef.current = null;
    };
  }, [abortHandle, clearTimer, clearErrorTimer]);
  const finishRecording = (0, import_react6.useCallback)(async () => {
    clearTimer();
    const handle = sessionRef.current;
    sessionRef.current = null;
    if (!handle) {
      setPhase("idle");
      setElapsedSec(0);
      setLevel(0);
      return;
    }
    setPhase("transcribing");
    setLevel(0);
    try {
      let text = "";
      if (handle.kind === "helper") {
        if (handle.pollTimer !== null) window.clearInterval(handle.pollTimer);
        const stopped = await handle.api.recordStop({ transcribe: true });
        if (typeof stopped?.text === "string" && stopped.text.trim()) {
          text = stopped.text.trim();
        } else if (typeof stopped?.wavBase64 === "string" && stopped.wavBase64) {
          text = transcribeAudioOverride ? await transcribeAudioOverride(stopped.wavBase64) : ctx ? await transcribeAudioBase64(ctx, stopped.wavBase64) : "";
        }
      } else {
        const wav = await handle.session.stop();
        text = transcribeAudioOverride ? await transcribeAudioOverride(wav.audioBase64) : ctx ? await transcribeAudioBase64(ctx, wav.audioBase64) : "";
      }
      if (!text) {
        showInlineError(t("voiceEmptyResult"));
      } else {
        setErrorState(null);
        setPhase("idle");
        onTranscript(text);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === "RECORDING_TOO_SHORT") {
        showInlineError(t("voiceTooShort"));
      } else if (msg === "SPEECH_UNAVAILABLE") {
        showInlineError(t("voiceUnavailable"));
      } else {
        showInlineError(t("voiceErrorShort"), formatText(t, "voiceError", { error: msg }));
      }
    } finally {
      setElapsedSec(0);
    }
  }, [clearTimer, ctx, onTranscript, showInlineError, t, transcribeAudioOverride]);
  const cancelRecording = (0, import_react6.useCallback)(() => {
    clearTimer();
    clearErrorTimer();
    if (phaseRef.current === "starting") {
      releasedDuringStartRef.current = "cancel";
    }
    abortHandle(sessionRef.current);
    sessionRef.current = null;
    setErrorState(null);
    setPhase("idle");
    setLevel(0);
    setElapsedSec(0);
  }, [abortHandle, clearErrorTimer, clearTimer]);
  const beginRecording = (0, import_react6.useCallback)(
    async (initialStyle) => {
      if (disabled || !canUseSpeech) return;
      if (phaseRef.current !== "idle" && phaseRef.current !== "error") return;
      clearErrorTimer();
      setErrorState(null);
      setLevel(0);
      setElapsedSec(0);
      setRecordStyle(initialStyle);
      recordStyleRef.current = initialStyle;
      releasedDuringStartRef.current = "none";
      pressStartedAtRef.current = Date.now();
      setPhase("starting");
      try {
        let handle;
        const helperApi = getHelperSttApi();
        if (helperApi) {
          try {
            await helperApi.recordStart();
            const pollTimer = typeof helperApi.recordLevel === "function" ? window.setInterval(() => {
              void helperApi.recordLevel?.().then((res) => {
                if (typeof res?.level === "number") setLevel(res.level);
              }).catch(() => {
              });
            }, 120) : null;
            handle = { kind: "helper", api: helperApi, pollTimer };
          } catch {
            const rec = await startVoiceRecording((rms) => setLevel(rms));
            handle = { kind: "browser", session: rec };
          }
        } else {
          const rec = await startVoiceRecording((rms) => setLevel(rms));
          handle = { kind: "browser", session: rec };
        }
        const pendingAction = releasedDuringStartRef.current;
        releasedDuringStartRef.current = "none";
        if (pendingAction === "cancel") {
          abortHandle(handle);
          setPhase("idle");
          return;
        }
        sessionRef.current = handle;
        recStartedAtRef.current = Date.now();
        if (pendingAction === "finish") {
          await finishRecording();
          return;
        }
        if (pendingAction === "lock") {
          setRecordStyle("locked");
          recordStyleRef.current = "locked";
        }
        setPhase("recording");
        clearTimer();
        timerRef.current = window.setInterval(() => {
          setElapsedSec((Date.now() - recStartedAtRef.current) / 1e3);
        }, 100);
      } catch (err) {
        releasedDuringStartRef.current = "none";
        const msg = err instanceof Error ? err.message : String(err);
        if (/Permission|NotAllowed|denied/i.test(msg)) {
          showInlineError(t("voicePermissionDenied"), msg);
        } else {
          showInlineError(t("voiceErrorShort"), formatText(t, "voiceError", { error: msg }));
        }
      }
    },
    [abortHandle, canUseSpeech, clearErrorTimer, clearTimer, disabled, finishRecording, showInlineError, t]
  );
  (0, import_react6.useEffect)(() => {
    if (phase !== "recording" || recordStyle !== "locked") return void 0;
    const onGlobalKey = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        cancelRecording();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [phase, recordStyle, cancelRecording]);
  const handleMainPointerDown = (0, import_react6.useCallback)(
    (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      event.preventDefault();
      if (disabled || !canUseSpeech || phaseRef.current === "transcribing") return;
      if (phaseRef.current === "recording" && recordStyleRef.current === "locked") {
        void finishRecording();
        return;
      }
      if (phaseRef.current === "starting" && recordStyleRef.current === "locked") {
        cancelRecording();
        return;
      }
      if (mode === "toggle") {
        void beginRecording("locked");
        return;
      }
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
      }
      void beginRecording("hold");
    },
    [beginRecording, cancelRecording, canUseSpeech, disabled, finishRecording, mode]
  );
  const handleMainPointerUp = (0, import_react6.useCallback)(
    (event) => {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
      }
      if (mode === "toggle") return;
      if (recordStyleRef.current === "locked") return;
      const heldMs = Date.now() - pressStartedAtRef.current;
      if (phaseRef.current === "starting") {
        if (mode === "hybrid" && heldMs < HOLD_THRESHOLD_MS) {
          releasedDuringStartRef.current = "lock";
          setRecordStyle("locked");
          recordStyleRef.current = "locked";
        } else {
          releasedDuringStartRef.current = "cancel";
        }
        return;
      }
      if (phaseRef.current === "recording") {
        if (mode === "hybrid" && heldMs < HOLD_THRESHOLD_MS) {
          setRecordStyle("locked");
          recordStyleRef.current = "locked";
        } else {
          void finishRecording();
        }
      }
    },
    [finishRecording, mode]
  );
  const handleMainKeyDown = (0, import_react6.useCallback)(
    (event) => {
      if (event.key === "Escape" && (phaseRef.current === "recording" || phaseRef.current === "starting")) {
        event.preventDefault();
        cancelRecording();
        return;
      }
      if ((event.key === " " || event.key === "Enter") && !event.repeat) {
        event.preventDefault();
        if (phaseRef.current === "recording") {
          void finishRecording();
        } else if (phaseRef.current === "idle" || phaseRef.current === "error") {
          void beginRecording(mode === "hold" ? "hold" : "locked");
        }
      }
    },
    [beginRecording, cancelRecording, finishRecording, mode]
  );
  const handleMainKeyUp = (0, import_react6.useCallback)(
    (event) => {
      if (mode === "hold" && (event.key === " " || event.key === "Enter")) {
        event.preventDefault();
        if (phaseRef.current === "recording") {
          void finishRecording();
        }
      }
    },
    [finishRecording, mode]
  );
  const idleLabel = mode === "hold" ? t("voiceHoldOnlyLabel") : mode === "toggle" ? t("voiceToggleOnlyLabel") : t("voiceHoldLabel");
  const isLockedRecording = phase === "recording" && recordStyle === "locked";
  const isHoldRecording = phase === "recording" && recordStyle === "hold";
  const capsuleState = !canUseSpeech ? "unavailable" : phase === "recording" ? isLockedRecording ? "recording-locked" : "recording" : phase;
  const tooltip = !canUseSpeech ? t("voiceUnavailable") : phase === "error" && errorState ? errorState.detail : isLockedRecording ? t("voiceTapStopLabel") : isHoldRecording ? t("voiceReleaseLabel") : mode === "hybrid" ? t("voiceHybridHint") : idleLabel;
  const barMultipliers = [0.55, 0.95, 0.72, 1, 0.6];
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "span",
    {
      className: compact ? "dsh-app-center-voice-capsule dsh-app-center-voice-capsule-compact" : "dsh-app-center-voice-capsule",
      "data-state": capsuleState,
      title: tooltip,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-voice-main",
            disabled: disabled || !canUseSpeech || phase === "transcribing",
            "aria-label": tooltip,
            "aria-pressed": phase === "recording",
            onPointerDown: handleMainPointerDown,
            onPointerUp: handleMainPointerUp,
            onPointerCancel: () => {
              if (recordStyleRef.current !== "locked") cancelRecording();
            },
            onKeyDown: handleMainKeyDown,
            onKeyUp: handleMainKeyUp,
            children: phase === "starting" || phase === "transcribing" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(QuietSpinner, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-text", children: phase === "starting" ? t("voiceStartingLabel") : t("voiceTranscribing") })
            ] }) : phase === "recording" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              isLockedRecording ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-stop-dot", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(StopIcon, { size: 9 }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-rec-dot", "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-bars", "aria-hidden": "true", children: barMultipliers.map((mult, idx) => {
                const px = Math.round(4 + Math.min(1, level * mult + 0.14) * 10);
                return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-voice-bar",
                    style: { height: `${px}px` }
                  },
                  idx
                );
              }) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsh-app-center-voice-timer dsh-app-center-num", children: [
                elapsedSec.toFixed(1),
                "s"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-hint", children: isLockedRecording ? t("voiceTapStopLabel") : t("voiceReleaseLabel") })
            ] }) : phase === "error" && errorState ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "svg",
                {
                  width: "13",
                  height: "13",
                  viewBox: "0 0 16 16",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.6",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: "8", cy: "8", r: "6" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M8 5v3.5M8 11h.01" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-text", role: "alert", children: errorState.short })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MicIcon, { size: 14 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsh-app-center-voice-text", children: !canUseSpeech ? t("voiceUnavailable") : idleLabel })
            ] })
          }
        ),
        isLockedRecording && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-voice-cancel",
            "aria-label": t("voiceCancelLabel"),
            title: t("voiceCancelLabel"),
            onClick: (e) => {
              e.stopPropagation();
              cancelRecording();
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(CloseIcon, { size: 11 })
          }
        )
      ]
    }
  );
}

// src/client/IdeaComposer.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var MIN_TEXTAREA_HEIGHT = 52;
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
  skipSelfVerify,
  onSkipSelfVerifyChange,
  selectedModel,
  onModelChange,
  onChange,
  onSubmit
}) {
  const textareaRef = (0, import_react7.useRef)(null);
  const switchLabelId = (0, import_react7.useId)();
  (0, import_react7.useEffect)(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextHeight = Math.min(MAX_TEXTAREA_HEIGHT, Math.max(MIN_TEXTAREA_HEIGHT, el.scrollHeight));
    el.style.height = `${nextHeight}px`;
  }, [value]);
  const handleVoiceTranscript = (0, import_react7.useCallback)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
    "form",
    {
      className: "dsh-app-center-composer dsh-app-center-composer-hero",
      "data-composer-card": "",
      onSubmit: handleFormSubmit,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsh-app-center-composer-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
              if (e.nativeEvent.isComposing) return;
              if (e.key === "Enter" && (!e.shiftKey || e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                if (canSubmit) onSubmit();
              }
            }
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-composer-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsh-app-center-composer-tools", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-switch-field", title: t("skipSelfVerifyHint"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                role: "switch",
                "aria-checked": !skipSelfVerify,
                "aria-labelledby": switchLabelId,
                className: "dsh-app-center-switch",
                disabled: submitting,
                onClick: () => onSkipSelfVerifyChange(!skipSelfVerify),
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsh-app-center-switch-thumb", "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "span",
              {
                id: switchLabelId,
                className: "dsh-app-center-switch-label",
                onClick: () => {
                  if (!submitting) onSkipSelfVerifyChange(!skipSelfVerify);
                },
                children: t("skipSelfVerifyLabel")
              }
            )
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsh-app-center-composer-trailing", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              ModelSelector,
              {
                ctx,
                t,
                value: selectedModel,
                disabled: submitting,
                onChange: onModelChange
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              VoiceHoldButton,
              {
                ctx,
                t,
                speechAvailable,
                variant: "pill",
                compact: true,
                disabled: submitting,
                onTranscript: handleVoiceTranscript
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "submit",
                className: "dsh-app-center-composer-send",
                disabled: !canSubmit,
                "aria-busy": submitting || void 0,
                "aria-label": submitting ? submittingLabel : submitLabel,
                title: submitting ? submittingLabel : submitLabel,
                children: submitting ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(QuietSpinner, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ArrowUpIcon, { size: 16 })
              }
            )
          ] })
        ] })
      ]
    }
  );
}

// src/client/PermissionBanner.tsx
var import_react8 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
function PermissionBanner({ t, approvals, onResolve }) {
  const [busyId, setBusyId] = (0, import_react8.useState)(null);
  if (approvals.length === 0) return null;
  const handleDecision = async (approvalId, decision) => {
    setBusyId(approvalId);
    try {
      await onResolve(approvalId, decision);
    } finally {
      setBusyId(null);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    "div",
    {
      className: "dsh-app-center-approval-stack",
      role: "region",
      "aria-label": t("approvalBannerTitle"),
      children: approvals.map((req) => {
        const busy = busyId === req.approvalId;
        const capLabel = t(`cap_${req.capability}`);
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "div",
          {
            className: "dsh-app-center-tray dsh-app-center-approval-tray",
            role: "alert",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-tray-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-approval-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ShieldAlertIcon, { size: 15, className: "dsh-app-center-approval-icon" }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("approvalBannerTitle") }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: [
                    capLabel,
                    " \xB7 ",
                    t("approvalHighRisk")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-pill", children: formatText(t, "approvalFromApp", { name: req.appName || req.appId }) })
                ] }),
                approvals.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: formatText(t, "approvalPendingCount", { count: approvals.length }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-approval-inner", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "dsh-app-center-approval-body", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsh-app-center-approval-summary", children: req.summary || req.action }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-app-center-approval-actions", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-danger dsh-app-center-button-sm",
                      disabled: busy,
                      onClick: () => void handleDecision(req.approvalId, "deny"),
                      children: t("approvalDeny")
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                      disabled: busy,
                      onClick: () => void handleDecision(req.approvalId, "allow_always"),
                      children: t("approvalAllowAlways")
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
var import_jsx_runtime10 = require("react/jsx-runtime");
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
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-float", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-float-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-title", children: t("starterVoiceName") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-kbd", children: "\u2325 Space" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-float-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-dot", "data-tone": "accent" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "dsh-app-center-mini-wave", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { height: "6px", opacity: 0.5 } }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { height: "13px" } }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { height: "8px", opacity: 0.78 } }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { height: "11px" } }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { height: "5px", opacity: 0.5 } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-muted", children: t("starterVoicePreviewHint") })
      ] })
    ] }) });
  }
  if (kind === "menubar") {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-stage dsh-app-center-mini-stage-menubar", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-menubar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-tray-mark" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-num", children: "09:00" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-popover-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-popover", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-popover-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-title", children: t("starterMorningPreviewTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-play", children: t("starterMorningPreviewPlay") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-skel", style: { width: "84%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-skel", style: { width: "62%" } })
      ] }) })
    ] });
  }
  if (kind === "window") {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-window", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-winbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-traffic" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-winmeta dsh-app-center-num", children: t("starterTidyPreviewStatus") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-winbody", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-winrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-dot", "data-tone": "success" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "62%" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-winrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-dot", "data-tone": "accent" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "78%" } })
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-mini-timer", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-timer-digits dsh-app-center-num", children: "24:58" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-timer-caption", children: t("starterPomoPreviewCaption") }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-timer-track", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-mini-timer-fill" }) })
  ] }) });
}
function StarterPreviewGrid({ t, onSelectIdea }) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-starter-section", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-quick-label", children: t("starterSectionHeading") }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-starter-grid", children: STARTERS.map((starter) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-preview-card",
        onClick: () => onSelectIdea(t(starter.promptKey)),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(MiniaturePreview, { kind: starter.kind, t }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-preview-foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-app-center-preview-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-app-center-preview-name", children: t(starter.nameKey) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-app-center-preview-form dsh-app-center-num", children: t(starter.formKey) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-app-center-preview-desc", children: t(starter.descKey) })
          ] })
        ]
      },
      starter.id
    )) })
  ] });
}

// src/client/AppList.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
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
  builtins,
  busyBuiltinId,
  activeBuilds,
  loading,
  speechAvailable,
  pendingApprovals,
  notice,
  onOpenSettings,
  onOpenInstallModal,
  onStartCreate,
  onInstantCreate,
  onResumeBuild,
  onOpenDetail,
  onOpenSidebarApp,
  onLaunchApp,
  onQuitApp,
  onEditApp,
  onIterateApp,
  onInstallBuiltin,
  onOpenSmartApp,
  onResolveApproval
}) {
  const [search, setSearch] = (0, import_react9.useState)("");
  const [busyAppId, setBusyAppId] = (0, import_react9.useState)(null);
  const [instantIdea, setInstantIdea] = (0, import_react9.useState)("");
  const [instantStarting, setInstantStarting] = (0, import_react9.useState)(false);
  const [skipSelfVerify, setSkipSelfVerify] = (0, import_react9.useState)(() => {
    try {
      const saved = window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY);
      return saved !== "true";
    } catch {
      return true;
    }
  });
  const [selectedModel, setSelectedModel] = (0, import_react9.useState)(null);
  const handleToggleSkipSelfVerify = (nextSkip) => {
    setSkipSelfVerify(nextSkip);
    try {
      window.localStorage?.setItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY, String(!nextSkip));
    } catch {
    }
  };
  const filteredApps = (0, import_react9.useMemo)(() => {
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
  const handleOpenSidebar = (event, app) => {
    event.stopPropagation();
    onOpenSidebarApp(app);
  };
  const handleEdit = (event, app) => {
    event.stopPropagation();
    onEditApp(app);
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
      await onInstantCreate(trimmed, { skipSelfVerify, model: selectedModel });
    } finally {
      setInstantStarting(false);
    }
  };
  const hasApps = apps.length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-topbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "h1",
          {
            id: headingId,
            ref: headingRef,
            tabIndex: -1,
            className: "dsh-app-center-title",
            children: t("title")
          }
        ),
        hasApps && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-title-count dsh-app-center-num", children: apps.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        hasApps && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-search", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SearchIcon, { size: 13, className: "dsh-app-center-search-icon" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
          search.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-search-clear",
              "aria-label": t("searchEmptyClear"),
              title: t("searchEmptyClear"),
              onClick: () => setSearch(""),
              children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CloseIcon, { size: 12 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: onOpenInstallModal,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DownloadIcon, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("installApp") })
            ]
          }
        ),
        hasApps && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
            onClick: () => onStartCreate(),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(PlusIcon, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("newApp") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon",
            "aria-label": t("settingsTitle"),
            title: t("settingsTitle"),
            onClick: onOpenSettings,
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(GearIcon, { size: 15 })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: hasApps ? "dsh-app-center-container" : "dsh-app-center-container-narrow", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        PermissionBanner,
        {
          t,
          approvals: pendingApprovals,
          onResolve: onResolveApproval
        }
      ),
      activeBuilds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-active-builds", role: "region", "aria-live": "polite", children: activeBuilds.map((build) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-active-build-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-active-build-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "span",
            {
              className: "dsh-app-center-dot",
              "data-state": build.running ? "active" : "warn",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-active-build-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-active-build-name", children: build.appName || t("studioDraftFallback") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "span",
              {
                className: "dsh-app-center-pill",
                "data-tone": build.phase === "question" || build.phase === "approval" ? "warn" : "business",
                children: build.phase === "question" ? t("activeBuildPhaseQuestion") : build.phase === "approval" ? t("activeBuildPhaseApproval") : build.phase === "subagent" ? t("activeBuildPhaseSubagent") : build.phase === "tool" ? t("activeBuildPhaseTool") : build.phase === "thinking" ? t("activeBuildPhaseThinking") : t("activeBuildRunning")
              }
            ),
            (build.detail || build.initialPrompt || build.title) && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-app-center-active-build-meta", children: build.detail || build.initialPrompt || build.title })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
            onClick: () => onResumeBuild(build),
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("activeBuildReturn") })
          }
        )
      ] }) }, build.sessionId)) }),
      loading && !hasApps ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-loading-state", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(QuietSpinner, { size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("loadingApps") })
      ] }) : !hasApps ? (
        /* Empty State = Instant Studio + Built-in Recommended Apps + Tactile Desktop Previews */
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-instant-studio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-instant-hero", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "dsh-app-center-instant-heading", children: t("emptyStudioHeading") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-instant-sub", children: t("emptyStudioSubtitle") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
              skipSelfVerify,
              onSkipSelfVerifyChange: handleToggleSkipSelfVerify,
              selectedModel,
              onModelChange: setSelectedModel,
              onChange: setInstantIdea,
              onSubmit: () => void handleInstantSubmit()
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            BuiltinAppsSection,
            {
              t,
              builtins,
              installedApps: apps,
              busyId: busyBuiltinId,
              onInstall: onInstallBuiltin,
              onOpenApp: onOpenSmartApp
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(StarterPreviewGrid, { t, onSelectIdea: (idea) => onStartCreate(idea) })
        ] })
      ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-library-stack", children: [
        filteredApps.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-search-empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: t("searchEmptyTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
              onClick: () => setSearch(""),
              children: t("searchEmptyClear")
            }
          )
        ] }) : (
          /* Populated State = 2-Column Shadow-Ring App Library */
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-app-grid", children: filteredApps.map((app) => {
            const iconUrl = resolveAppIconUrl(app);
            const aiCaps = DISPLAY_AI_CAPABILITIES2.filter((key) => Boolean(app.capabilities?.[key]));
            const mode = app.displayMode ?? "app";
            const canSidebar = app.hasMainView !== false && (mode === "sidebar" || mode === "both");
            const canStandalone = mode === "app" || mode === "both";
            const modeShort = t(`displayModeShort_${mode}`);
            const formLabel = t(`formFactor_${app.formFactor || "window"}`);
            const metaLine = app.primaryShortcut ? `${modeShort} \xB7 ${app.primaryShortcut}` : mode === "sidebar" ? modeShort : `${modeShort} \xB7 ${formLabel}`;
            const isBusy = busyAppId === app.id;
            const visibleCaps = aiCaps.slice(0, 4);
            const extraCapCount = aiCaps.length - visibleCaps.length;
            return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
              "article",
              {
                className: "dsh-app-center-app-card",
                onClick: () => onOpenDetail(app.id),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-app-card-top", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-squircle", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AppFallbackIcon, { size: 20 }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-app-info", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-app-name-row", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "dsh-app-center-app-name", title: app.name, children: app.name }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-app-center-form-meta dsh-app-center-num", children: metaLine })
                    ] }),
                    canSidebar ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                        disabled: isBusy,
                        onClick: (e) => handleOpenSidebar(e, app),
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LayoutSidebarIcon, { size: 12 }),
                          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("openApp") })
                        ]
                      }
                    ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                        disabled: isBusy,
                        "aria-busy": isBusy || void 0,
                        onClick: (e) => void handleLaunch(e, app),
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(PlayIcon, { size: 11 }),
                          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: isBusy ? t("openingApp") : app.running ? t("focusApp") : t("openApp") })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "dsh-app-center-app-desc", title: app.description, children: app.description || t("noDescription") }),
                  visibleCaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
                    visibleCaps.map((cap) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-chip",
                        "data-risk": HIGH_RISK_CAPABILITIES.includes(cap) ? "high" : void 0,
                        children: t(`cap_${cap}`)
                      },
                      cap
                    )),
                    extraCapCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsh-app-center-chip dsh-app-center-num", children: [
                      "+",
                      extraCapCount
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-app-foot", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "dsh-app-center-status-inline", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                        "span",
                        {
                          className: "dsh-app-center-dot",
                          "data-state": app.running ? "active" : mode === "sidebar" || app.bundleInstalled ? "online" : "idle",
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: app.running ? t("runningBadge") : mode === "sidebar" ? t("displayModeShort_sidebar") : app.bundleInstalled ? t("packagedBadge") : t("draftBadge") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-app-center-app-foot-actions", children: [
                      mode === "both" && canStandalone && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                          disabled: isBusy,
                          title: t("openStandaloneApp"),
                          onClick: (e) => void handleLaunch(e, app),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AppWindowIcon, { size: 12 }),
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("openStandaloneShort") })
                          ]
                        }
                      ),
                      app.running && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                          disabled: isBusy,
                          onClick: (e) => void handleQuit(e, app),
                          children: t("quitApp")
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon",
                          disabled: isBusy,
                          "aria-label": t("editAppAction"),
                          title: t("editAppAction"),
                          onClick: (e) => handleEdit(e, app),
                          children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(EditIcon, { size: 13 })
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
        ),
        !search.trim() && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          BuiltinAppsSection,
          {
            t,
            builtins,
            installedApps: apps,
            busyId: busyBuiltinId,
            onInstall: onInstallBuiltin,
            onOpenApp: onOpenSmartApp
          }
        )
      ] })
    ] }) })
  ] });
}

// src/client/CreateStudio.tsx
var import_react23 = require("react");

// packages/dsh-app-ui/src/AgentOutputView.tsx
var import_react15 = require("react");

// packages/dsh-app-ui/src/dsh-process.ts
var import_react10 = __toESM(require("react"), 1);
function activityOf(toolName) {
  const name = String(toolName ?? "").trim().toLowerCase();
  if (!name) return "tools";
  if (name === "read_image") return "readImage";
  if (name === "read" || name === "read_file") return "read";
  if (name === "grep" || name === "glob" || name.endsWith("_inspect")) return "search";
  if (name === "write" || name === "write_file") return "write";
  if (name === "edit" || name === "edit_file" || name === "apply_patch") return "edit";
  if (name === "bash" || name === "pwsh" || name === "exec_command" || name === "write_stdin" || name.startsWith("terminal_")) {
    return "commands";
  }
  if (name === "run_code") return "code";
  if (name === "web_search") return "webSearch";
  if (name === "web_fetch") return "webFetch";
  if (name === "subagent" || name.startsWith("subagent_")) return "subagents";
  if (name === "todo_write" || name === "create_goal" || name === "update_goal" || name === "get_goal") {
    return "plan";
  }
  if (name === "ask_user_question" || name === "request_user_input") return "questions";
  return "tools";
}
function truncateDetail(text, maxLen = 64) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}\u2026` : clean;
}
function shortenPath(rawPath) {
  const normalized = rawPath.trim().replace(/^\/Users\/[^/]+\//, "~/");
  if (normalized.length <= 56) return normalized;
  const parts = normalized.split("/").filter(Boolean);
  if (parts.length <= 3) return truncateDetail(normalized, 56);
  return `\u2026/${parts.slice(-3).join("/")}`;
}
function shortenUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  try {
    const u = new URL(trimmed);
    const path = u.pathname && u.pathname !== "/" ? u.pathname : "";
    return truncateDetail(`${u.host}${path}`, 56);
  } catch {
    return truncateDetail(trimmed, 56);
  }
}
function parseMaybeJsonObject(raw) {
  if (!raw) return null;
  if (typeof raw === "object" && !Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return parsed;
        }
      } catch {
        return null;
      }
    }
  }
  return null;
}
function pickString(rec, keys) {
  for (const k of keys) {
    const val = rec[k];
    if (typeof val === "string" && val.trim()) return val.trim();
  }
  return void 0;
}
function pickRawString(rec, keys) {
  for (const k of keys) {
    const val = rec[k];
    if (typeof val === "string" && val.trim()) return val.replace(/\r\n/g, "\n");
  }
  return void 0;
}
function unescapeJsonFragment(raw) {
  return raw.replace(/\\n/g, "\n").replace(/\\r/g, "\r").replace(/\\t/g, "	").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}
function extractPartialJsonStringField(rawJson, keys) {
  const trimmed = rawJson.trim();
  if (!trimmed.startsWith("{")) return void 0;
  for (const key of keys) {
    const re = new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`);
    const match = re.exec(trimmed);
    if (match && match[1]) {
      const unescaped = unescapeJsonFragment(match[1]);
      if (unescaped.trim()) return unescaped;
    }
  }
  return void 0;
}
function looksLikeRawJsonObject(str) {
  const t = str.trim();
  return t.startsWith("{") && (t.endsWith("}") || /"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t));
}
function parsePtcRunCodePayload(trace) {
  const rawInput = typeof trace.input === "string" ? trace.input : "";
  const rawSummary = typeof trace.summary === "string" ? trace.summary.trim() : "";
  const inputObj = parseMaybeJsonObject(rawInput);
  const summaryObj = looksLikeRawJsonObject(rawSummary) ? parseMaybeJsonObject(rawSummary) : null;
  let code = (typeof trace.code === "string" && trace.code.trim() ? trace.code.replace(/\r\n/g, "\n") : "") || (inputObj ? pickRawString(inputObj, ["code", "script", "source"]) ?? "" : "") || (summaryObj ? pickRawString(summaryObj, ["code", "script", "source"]) ?? "" : "");
  if (!code && rawInput.trim().startsWith("{")) {
    code = extractPartialJsonStringField(rawInput, ["code", "script", "source"]) ?? "";
  }
  if (!code && rawInput.trim() && !looksLikeRawJsonObject(rawInput)) {
    code = rawInput.replace(/\r\n/g, "\n");
  }
  let description = (inputObj ? pickString(inputObj, ["description", "title", "label", "summary"]) ?? "" : "") || (summaryObj ? pickString(summaryObj, ["description", "title", "label", "summary"]) ?? "" : "");
  if (!description && rawSummary && !looksLikeRawJsonObject(rawSummary)) {
    description = rawSummary;
  }
  if (!description && rawInput.trim().startsWith("{")) {
    const partialDesc = extractPartialJsonStringField(rawInput, ["description", "title", "label", "summary"]);
    if (partialDesc) description = partialDesc.trim();
  }
  return {
    description: description.trim(),
    code,
    rawInput
  };
}
function liveToolDetail(toolName, inputOrSummary) {
  if (inputOrSummary === void 0 || inputOrSummary === null) return void 0;
  const activity = activityOf(toolName);
  const obj = parseMaybeJsonObject(inputOrSummary);
  if (obj) {
    if (activity === "read" || activity === "readImage" || activity === "write" || activity === "edit") {
      const p = pickString(obj, ["file_path", "filePath", "path", "target_file", "filename", "file"]);
      if (p) return shortenPath(p);
    }
    if (activity === "search") {
      const q = pickString(obj, ["pattern", "query", "glob", "path", "dir", "directory"]);
      if (q) return truncateDetail(q);
    }
    if (activity === "commands") {
      const cmd = pickString(obj, ["command", "cmd", "script", "chars", "input"]);
      if (cmd) return truncateDetail(cmd);
    }
    if (activity === "code") {
      const desc = pickString(obj, ["description", "title", "label", "summary"]);
      if (desc) return truncateDetail(desc);
      const code = pickString(obj, ["code", "script", "source"]);
      if (code) {
        const firstLine = code.split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith("#") && !l.startsWith("//") && !l.startsWith("/*"));
        if (firstLine) return truncateDetail(firstLine);
      }
    }
    if (activity === "webSearch") {
      const q = pickString(obj, ["query", "q", "search_term"]);
      if (q) return truncateDetail(q);
    }
    if (activity === "webFetch") {
      const u = pickString(obj, ["url", "uri", "href"]);
      if (u) return shortenUrl(u);
    }
    if (activity === "subagents") {
      const t = pickString(obj, ["description", "task", "title", "name", "prompt"]);
      if (t) return truncateDetail(t);
    }
    if (activity === "plan") {
      const t = pickString(obj, ["title", "goal", "summary", "description"]);
      if (t) return truncateDetail(t);
    }
    if (activity === "questions") {
      const q = pickString(obj, ["question", "title", "header", "prompt"]);
      if (q) return truncateDetail(q);
    }
    const fallback = pickString(obj, [
      "file_path",
      "filePath",
      "path",
      "query",
      "pattern",
      "command",
      "cmd",
      "url",
      "description",
      "title",
      "name",
      "summary"
    ]);
    if (fallback) {
      if (fallback.startsWith("http://") || fallback.startsWith("https://")) return shortenUrl(fallback);
      if (fallback.includes("/") && !fallback.includes(" ")) return shortenPath(fallback);
      return truncateDetail(fallback);
    }
    return void 0;
  }
  if (typeof inputOrSummary === "string") {
    const trimmed = inputOrSummary.trim();
    if (!trimmed) return void 0;
    if (activity === "code" && looksLikeRawJsonObject(trimmed)) {
      const ptc = parsePtcRunCodePayload({ name: toolName, input: trimmed });
      if (ptc.description) return truncateDetail(ptc.description);
      if (ptc.code) {
        const firstLine = ptc.code.split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith("#") && !l.startsWith("//") && !l.startsWith("/*"));
        if (firstLine) return truncateDetail(firstLine);
      }
      return void 0;
    }
    if ((activity === "read" || activity === "readImage" || activity === "write" || activity === "edit") && trimmed.includes("/") && !trimmed.includes(" ")) {
      return shortenPath(trimmed);
    }
    if (activity === "webFetch" && (trimmed.startsWith("http://") || trimmed.startsWith("https://"))) {
      return shortenUrl(trimmed);
    }
    return truncateDetail(trimmed);
  }
  return void 0;
}
var DONE_LABELS_ZH = {
  read: "\u5DF2\u8BFB\u53D6\u6587\u4EF6",
  readImage: "\u5DF2\u8BFB\u53D6\u56FE\u7247",
  write: "\u5DF2\u5199\u5165\u6587\u4EF6",
  search: "\u5DF2\u641C\u7D22\u4EE3\u7801",
  edit: "\u4FEE\u6539\u4E86\u6587\u4EF6",
  commands: "\u6267\u884C\u4E86\u547D\u4EE4",
  code: "\u8FD0\u884C\u4E86\u4EE3\u7801",
  webSearch: "\u641C\u7D22\u4E86\u7F51\u9875",
  webFetch: "\u83B7\u53D6\u4E86\u7F51\u9875",
  subagents: "\u534F\u8C03\u4E86\u5B50\u667A\u80FD\u4F53",
  plan: "\u66F4\u65B0\u4E86\u8BA1\u5212",
  questions: "\u5B8C\u6210\u4E86\u63D0\u95EE",
  tools: "\u8C03\u7528\u4E86\u5DE5\u5177",
  context: "\u5DF2\u52A0\u8F7D\u4E0A\u4E0B\u6587",
  thinking: "\u5DF2\u5B8C\u6210\u5206\u6790"
};
var DONE_LABELS_EN = {
  read: "Read files",
  readImage: "Read images",
  write: "Wrote files",
  search: "Searched code",
  edit: "Edited files",
  commands: "Ran commands",
  code: "Ran code",
  webSearch: "Searched the web",
  webFetch: "Fetched web pages",
  subagents: "Coordinated subagents",
  plan: "Updated plan",
  questions: "Asked questions",
  tools: "Used tools",
  context: "Loaded context",
  thinking: "Finished analyzing"
};
function lowerFirst(s) {
  if (!s) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}
function doneActivityTitle(toolNamesOrTraces, locale = "zh") {
  const en2 = locale === "en";
  if (!toolNamesOrTraces || toolNamesOrTraces.length === 0) {
    return en2 ? "Finished analyzing" : "\u5DF2\u5B8C\u6210\u5206\u6790";
  }
  const expandedNames = [];
  for (const item of toolNamesOrTraces) {
    if (typeof item === "string") {
      if (item.trim()) expandedNames.push(item);
    } else if (item && typeof item === "object") {
      if (Array.isArray(item.subCalls) && item.subCalls.length > 0) {
        for (const sc of item.subCalls) {
          if (sc && typeof sc.name === "string" && sc.name.trim()) {
            expandedNames.push(sc.name);
          }
        }
      }
      if (typeof item.name === "string" && item.name.trim()) {
        expandedNames.push(item.name);
      }
    }
  }
  if (expandedNames.length === 0) {
    return en2 ? "Finished analyzing" : "\u5DF2\u5B8C\u6210\u5206\u6790";
  }
  const counts = /* @__PURE__ */ new Map();
  const firstIndex = /* @__PURE__ */ new Map();
  expandedNames.forEach((name, idx) => {
    const cat = activityOf(name);
    counts.set(cat, (counts.get(cat) ?? 0) + 1);
    if (!firstIndex.has(cat)) firstIndex.set(cat, idx);
  });
  const ranked = [...counts.keys()].sort((a, b) => {
    const diff = (counts.get(b) ?? 0) - (counts.get(a) ?? 0);
    if (diff !== 0) return diff;
    return (firstIndex.get(a) ?? 0) - (firstIndex.get(b) ?? 0);
  });
  const top = ranked.slice(0, 3);
  const hasMore = ranked.length > 3;
  if (en2) {
    const labels2 = top.map((c) => DONE_LABELS_EN[c]);
    if (labels2.length === 1) return labels2[0];
    if (labels2.length === 2) return `${labels2[0]} and ${lowerFirst(labels2[1])}`;
    if (hasMore) {
      return `${labels2[0]}, ${lowerFirst(labels2[1])}, ${lowerFirst(labels2[2])}, etc.`;
    }
    return `${labels2[0]}, ${lowerFirst(labels2[1])}, and ${lowerFirst(labels2[2])}`;
  }
  const labels = top.map((c) => DONE_LABELS_ZH[c]);
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) {
    if (labels[0].startsWith("\u5DF2") && labels[1].startsWith("\u5DF2")) {
      return `${labels[0]}\u548C${labels[1].slice(1)}`;
    }
    return `${labels[0]}\u3001${labels[1]}`;
  }
  const joined = labels.join("\u3001");
  return hasMore ? `${joined}\u7B49` : joined;
}
var PREPARING_LABELS_ZH = {
  read: "\u51C6\u5907\u8BFB\u53D6\u6587\u4EF6",
  readImage: "\u51C6\u5907\u8BFB\u53D6\u56FE\u7247",
  search: "\u51C6\u5907\u641C\u7D22\u4EE3\u7801",
  write: "\u51C6\u5907\u5199\u5165\u6587\u4EF6",
  edit: "\u51C6\u5907\u4FEE\u6539\u6587\u4EF6",
  commands: "\u51C6\u5907\u6267\u884C\u547D\u4EE4",
  code: "\u51C6\u5907\u8FD0\u884C\u4EE3\u7801",
  webSearch: "\u51C6\u5907\u8054\u7F51\u641C\u7D22",
  webFetch: "\u51C6\u5907\u83B7\u53D6\u7F51\u9875",
  subagents: "\u51C6\u5907\u534F\u8C03\u5B50\u667A\u80FD\u4F53",
  plan: "\u51C6\u5907\u66F4\u65B0\u8BA1\u5212",
  questions: "\u51C6\u5907\u63D0\u95EE",
  tools: "\u51C6\u5907\u8C03\u7528\u5DE5\u5177",
  context: "\u51C6\u5907\u52A0\u8F7D\u4E0A\u4E0B\u6587",
  thinking: "\u51C6\u5907\u601D\u8003"
};
var PREPARING_LABELS_EN = {
  read: "Preparing to read files",
  readImage: "Preparing to read images",
  search: "Preparing to search code",
  write: "Preparing to write files",
  edit: "Preparing to edit files",
  commands: "Preparing to run command",
  code: "Preparing to run code",
  webSearch: "Preparing web search",
  webFetch: "Preparing to fetch page",
  subagents: "Preparing subagents",
  plan: "Preparing plan",
  questions: "Preparing question",
  tools: "Preparing tool call",
  context: "Preparing context",
  thinking: "Preparing to think"
};
var RUNNING_LABELS_ZH = {
  read: "\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6",
  readImage: "\u6B63\u5728\u8BFB\u53D6\u56FE\u7247",
  search: "\u6B63\u5728\u641C\u7D22\u4EE3\u7801",
  write: "\u6B63\u5728\u5199\u5165\u6587\u4EF6",
  edit: "\u6B63\u5728\u4FEE\u6539\u6587\u4EF6",
  commands: "\u6B63\u5728\u6267\u884C\u547D\u4EE4",
  code: "\u6B63\u5728\u8FD0\u884C\u4EE3\u7801",
  webSearch: "\u6B63\u5728\u8054\u7F51\u641C\u7D22",
  webFetch: "\u6B63\u5728\u83B7\u53D6\u7F51\u9875",
  subagents: "\u6B63\u5728\u534F\u8C03\u5B50\u667A\u80FD\u4F53",
  plan: "\u6B63\u5728\u66F4\u65B0\u8BA1\u5212",
  questions: "\u6B63\u5728\u7B49\u5F85\u56DE\u7B54",
  tools: "\u6B63\u5728\u8C03\u7528\u5DE5\u5177",
  context: "\u6B63\u5728\u52A0\u8F7D\u4E0A\u4E0B\u6587",
  thinking: "\u601D\u8003\u4E2D"
};
var RUNNING_LABELS_EN = {
  read: "Reading files",
  readImage: "Reading image",
  search: "Searching code",
  write: "Writing files",
  edit: "Editing files",
  commands: "Running command",
  code: "Running code",
  webSearch: "Searching web",
  webFetch: "Fetching page",
  subagents: "Coordinating subagents",
  plan: "Updating plan",
  questions: "Waiting for answer",
  tools: "Running tool",
  context: "Loading context",
  thinking: "Thinking"
};
function liveActivityLabel(activity, detail, preparing = false, priorToolNames, locale = "zh") {
  const en2 = locale === "en";
  const cleanDetail = detail ? truncateDetail(detail, 64) : "";
  if (preparing) {
    const base2 = en2 ? PREPARING_LABELS_EN[activity] : PREPARING_LABELS_ZH[activity];
    return cleanDetail ? `${base2} \xB7 ${cleanDetail}` : base2;
  }
  if (activity === "thinking") {
    if (priorToolNames && priorToolNames.length > 0) {
      const done = doneActivityTitle(priorToolNames, locale);
      return en2 ? `${done}, thinking next step` : `${done}\uFF0C\u601D\u8003\u4E0B\u4E00\u6B65`;
    }
    return en2 ? "Thinking" : "\u601D\u8003\u4E2D";
  }
  const base = en2 ? RUNNING_LABELS_EN[activity] : RUNNING_LABELS_ZH[activity];
  return cleanDetail ? `${base} \xB7 ${cleanDetail}` : base;
}
var STEP_ACTION_LABELS_ZH = {
  read: "\u8BFB\u53D6\u6587\u4EF6",
  readImage: "\u8BFB\u53D6\u56FE\u7247",
  search: "\u641C\u7D22\u4EE3\u7801",
  write: "\u5199\u5165\u6587\u4EF6",
  edit: "\u4FEE\u6539\u6587\u4EF6",
  commands: "\u6267\u884C\u547D\u4EE4",
  code: "\u8FD0\u884C\u4EE3\u7801",
  webSearch: "\u8054\u7F51\u641C\u7D22",
  webFetch: "\u83B7\u53D6\u7F51\u9875",
  subagents: "\u534F\u8C03\u5B50\u667A\u80FD\u4F53",
  plan: "\u66F4\u65B0\u8BA1\u5212",
  questions: "\u53D1\u8D77\u63D0\u95EE",
  tools: "\u8C03\u7528\u5DE5\u5177",
  context: "\u4E0A\u4E0B\u6587\u6CE8\u5165",
  thinking: "\u601D\u8003"
};
var STEP_ACTION_LABELS_EN = {
  read: "Read file",
  readImage: "Read image",
  search: "Search code",
  write: "Write file",
  edit: "Edit file",
  commands: "Run command",
  code: "Run code",
  webSearch: "Web search",
  webFetch: "Fetch page",
  subagents: "Subagent",
  plan: "Update plan",
  questions: "Ask user",
  tools: "Tool call",
  context: "Context injection",
  thinking: "Thinking"
};
function humanizeToolAction(toolName, locale = "zh") {
  const act = activityOf(toolName);
  if (act === "tools" && toolName.trim()) {
    return toolName.trim();
  }
  return locale === "en" ? STEP_ACTION_LABELS_EN[act] : STEP_ACTION_LABELS_ZH[act];
}
function formatTurnDuration(durationMs, locale = "zh") {
  if (durationMs === void 0 || durationMs === null || !Number.isFinite(durationMs) || durationMs < 0) {
    return "";
  }
  const en2 = locale === "en";
  if (durationMs < 1e3) {
    return en2 ? "<1s" : "\u4E0D\u5230 1 \u79D2";
  }
  const totalSecs = Math.max(1, Math.round(durationMs / 1e3));
  if (totalSecs < 60) {
    return en2 ? `${totalSecs}s` : `${totalSecs} \u79D2`;
  }
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  if (en2) {
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  }
  return secs > 0 ? `${mins} \u5206 ${secs} \u79D2` : `${mins} \u5206`;
}
function formatTurnHeaderLabel(options) {
  const locale = options.locale ?? "zh";
  const en2 = locale === "en";
  if (options.error) {
    return en2 ? "Failed" : "\u5904\u7406\u5931\u8D25";
  }
  const dur = formatTurnDuration(options.durationMs, locale);
  if (dur) {
    if (en2) return `Completed in ${dur}`;
    return dur.startsWith("\u4E0D\u5230") ? `\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6${dur}` : `\u5DF2\u5B8C\u6210\uFF0C\u7528\u65F6 ${dur}`;
  }
  return en2 ? "Completed" : "\u5DF2\u5B8C\u6210";
}
function shortenHomePath(p) {
  return p.trim().replace(/^\/Users\/[^/]+\//, "~/");
}
function extractInstructionFileTags(content) {
  const found = [];
  const seen = /* @__PURE__ */ new Set();
  const re = /(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi;
  let match;
  while ((match = re.exec(content)) !== null) {
    const normalized = shortenHomePath(match[0]);
    if (!seen.has(normalized)) {
      seen.add(normalized);
      found.push(normalized);
    }
  }
  return found;
}
function classifyContextBlock(rawBody, index, explicitTag) {
  const content = rawBody.trim();
  if (!content) return null;
  const tagLower = (explicitTag ?? "").toLowerCase();
  if (tagLower === "runtime-context") {
    return {
      id: `ctx-${index}-runtime-context`,
      label: "runtime-context",
      tags: ["runtime-context"],
      content
    };
  }
  if (tagLower === "skill-catalog" || tagLower === "available_skills" || tagLower === "skills") {
    return {
      id: `ctx-${index}-skill-catalog`,
      label: "skill-catalog",
      tags: ["skill-catalog"],
      content
    };
  }
  if (tagLower === "time-context") {
    return {
      id: `ctx-${index}-time-context`,
      label: "time-context",
      tags: ["time-context"],
      content
    };
  }
  const instructionTags = extractInstructionFileTags(content);
  if (instructionTags.length > 0) {
    return {
      id: `ctx-${index}-agents`,
      label: instructionTags.join(", "),
      tags: instructionTags,
      content
    };
  }
  const lower = content.toLowerCase();
  if (lower.includes("runtime-context") || lower.includes("runtime context") || lower.includes("working directory") && (lower.includes("platform") || lower.includes("shell") || lower.includes("os")) || lower.includes("operating system") && lower.includes("workspace")) {
    return {
      id: `ctx-${index}-runtime-context`,
      label: "runtime-context",
      tags: ["runtime-context"],
      content
    };
  }
  if (lower.includes("skill-catalog") || lower.includes("available skills") || lower.includes("skill.md")) {
    return {
      id: `ctx-${index}-skill-catalog`,
      label: "skill-catalog",
      tags: ["skill-catalog"],
      content
    };
  }
  if (lower.includes("time-context") || /\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(content)) {
    return {
      id: `ctx-${index}-time-context`,
      label: "time-context",
      tags: ["time-context"],
      content
    };
  }
  const label = explicitTag ? explicitTag.trim() : "system-reminder";
  return {
    id: `ctx-${index}-${label.replace(/[^a-z0-9_-]/gi, "").toLowerCase() || "context"}`,
    label,
    content
  };
}
function extractContextInjectionsFromText(rawText) {
  const text = String(rawText ?? "");
  if (!text) return [];
  const items = [];
  let seq = 0;
  const knownSubTagsRe = /<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  const blockRe = /<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi;
  let match;
  while ((match = blockRe.exec(text)) !== null) {
    const outerTag = match[1].toLowerCase();
    const attrs = match[2] ?? "";
    const inner = (match[3] ?? "").trim();
    if (!inner) continue;
    if (outerTag === "skill_content") {
      const nameMatch = /\bname\s*=\s*["']([^"']+)["']/i.exec(attrs);
      const skillName = nameMatch?.[1]?.trim() || "skill-content";
      items.push({
        id: `ctx-${seq++}-skill`,
        label: skillName,
        tags: [skillName],
        content: inner
      });
      continue;
    }
    let subFound = false;
    knownSubTagsRe.lastIndex = 0;
    let subMatch;
    const consumedRanges = [];
    while ((subMatch = knownSubTagsRe.exec(inner)) !== null) {
      subFound = true;
      consumedRanges.push([subMatch.index, subMatch.index + subMatch[0].length]);
      const subItem = classifyContextBlock(subMatch[2], seq++, subMatch[1]);
      if (subItem) items.push(subItem);
    }
    if (subFound) {
      let remainder = "";
      let cursor = 0;
      for (const [start, end] of consumedRanges) {
        remainder += inner.slice(cursor, start);
        cursor = end;
      }
      remainder += inner.slice(cursor);
      const remItem = classifyContextBlock(remainder, seq++);
      if (remItem) items.push(remItem);
    } else {
      const item = classifyContextBlock(inner, seq++);
      if (item) items.push(item);
    }
  }
  return items;
}
function useStableLiveProcessTitle(desired, active, minHoldMs = 500) {
  const [displayed, setDisplayed] = (0, import_react10.useState)(desired);
  const lastChangedRef = (0, import_react10.useRef)(Date.now());
  const latestDesiredRef = (0, import_react10.useRef)(desired);
  const timerRef = (0, import_react10.useRef)(null);
  latestDesiredRef.current = desired;
  (0, import_react10.useEffect)(() => {
    const clearTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
    if (!active || minHoldMs <= 0) {
      clearTimer();
      if (displayed !== desired) {
        lastChangedRef.current = Date.now();
        setDisplayed(desired);
      }
      return void 0;
    }
    if (desired === displayed) {
      clearTimer();
      return void 0;
    }
    if (!displayed) {
      clearTimer();
      lastChangedRef.current = Date.now();
      setDisplayed(desired);
      return void 0;
    }
    const elapsed = Date.now() - lastChangedRef.current;
    if (elapsed >= minHoldMs) {
      clearTimer();
      lastChangedRef.current = Date.now();
      setDisplayed(desired);
      return void 0;
    }
    clearTimer();
    const waitMs = Math.max(16, minHoldMs - elapsed);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      lastChangedRef.current = Date.now();
      setDisplayed(latestDesiredRef.current);
    }, waitMs);
    return clearTimer;
  }, [desired, active, minHoldMs, displayed]);
  return active ? displayed : desired;
}
function TextShimmer({
  active = false,
  children,
  className,
  as = "span"
}) {
  return import_react10.default.createElement(
    as,
    {
      className: className ? `dui-shimmer ${className}` : "dui-shimmer",
      "data-active": active ? "true" : "false"
    },
    children
  );
}

// packages/dsh-app-ui/src/icons.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function QuietSpinner2({ size = 14, className }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      className: className ? `dui-spinner ${className}` : "dui-spinner",
      "aria-hidden": "true",
      focusable: "false",
      children: rays.map((deg, idx) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "line",
        {
          x1: 8,
          y1: 2.2,
          x2: 8,
          y2: 4.4,
          stroke: "currentColor",
          strokeWidth: 1.25,
          strokeLinecap: "round",
          opacity: Number((0.18 + idx / 11 * 0.82).toFixed(2)),
          transform: `rotate(${deg} 8 8)`
        },
        deg
      ))
    }
  );
}
function ArrowUpIcon2({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z", fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M7.97571 14.5732L8.02421 2.34139", stroke: "currentColor" })
  ] });
}
function ArrowDownIcon({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("g", { transform: "rotate(180 8 8)", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M6.97211 1.94476C7.55785 1.35914 8.50767 1.35919 9.09343 1.94476L13.921 6.77228L13.2138 7.47939L8.38632 2.65187C8.19108 2.45682 7.87443 2.45677 7.67922 2.65187L2.74397 7.58711L2.03687 6.88L6.97211 1.94476Z", fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M7.97571 14.5732L8.02421 2.34139", stroke: "currentColor" })
  ] }) });
}
function StopIcon2({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M12.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V12.5C2.5 13.0523 2.94772 13.5 3.5 13.5H12.5C13.0523 13.5 13.5 13.0523 13.5 12.5V3.5C13.5 2.94772 13.0523 2.5 12.5 2.5Z", fill: "currentColor" }) });
}
function MicIcon2({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("rect", { vectorEffect: "non-scaling-stroke", x: 5, y: 1.5, width: 6, height: 9, rx: 3 }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.35 8.675C3.075 11.3 5.2 13.125 8 13.125C10.8 13.125 12.925 11.3 13.65 8.675M8 13.125V15" })
  ] });
}
function CloseIcon2({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.5 2.5L13.5 13.5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M13.5 2.5L2.5 13.5", stroke: "currentColor" })
  ] });
}
function CheckIcon2({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.25 8.5L5.49732 11.7473C5.90519 12.1552 6.57263 12.1344 6.95426 11.7018L13.75 4", stroke: "currentColor" }) });
}
function ChevronRightIcon2({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "1 1 14 14", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M6 12L9.29289 8.70711C9.68342 8.31658 9.68342 7.68342 9.29289 7.29289L6 4", stroke: "currentColor" }) });
}
function ChevronDownIcon({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "1 1 14 14", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M4 6L7.29289 9.29289C7.68342 9.68342 8.31658 9.68342 8.70711 9.29289L12 6", stroke: "currentColor" }) });
}
function ChevronUpIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "1 1 14 14", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M12 10L8.70711 6.70711C8.31658 6.31658 7.68342 6.31658 7.29289 6.70711L4 10", stroke: "currentColor" }) });
}
function PlusIcon2({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 2V14", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2 8H14", stroke: "currentColor" })
  ] });
}
function HistoryIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { vectorEffect: "non-scaling-stroke", cx: 8, cy: 8, r: 6.5, stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 4V8.5L11 10", stroke: "currentColor" })
  ] });
}
function TrashIcon2({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M1.28149 3.88831H14.7187", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M6.44946 6.98926V11.1238", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M9.55054 6.98926V11.1238", stroke: "currentColor" })
  ] });
}
function PlayIcon2({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M10.3329 7.91346C10.3996 7.95195 10.3996 8.04818 10.3329 8.08667L6.78304 10.1362C6.71638 10.1747 6.63304 10.1266 6.63304 10.0496L6.63304 5.95055C6.63304 5.87357 6.71638 5.82546 6.78304 5.86395L10.3329 7.91346Z", stroke: "currentColor" })
  ] });
}
function BranchIcon({ size = 11, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { vectorEffect: "non-scaling-stroke", cx: 12.4502, cy: 3.3079, r: 1.56962, stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { vectorEffect: "non-scaling-stroke", cx: 12.4502, cy: 12.6921, r: 1.56962, stroke: "currentColor" })
  ] });
}
function BoxSelectIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("rect", { vectorEffect: "non-scaling-stroke", x: 2, y: 2.75, width: 12, height: 10.5, rx: 2, stroke: "currentColor", strokeDasharray: "3 2" }) });
}
function ArrowDrawIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M11.7256 2.77441C12.5538 2.77469 13.2256 3.44616 13.2256 4.27441V10.1416H12.2256V4.27441C12.2256 3.99844 12.0015 3.77469 11.7256 3.77441H5.7207V2.77441H11.7256Z", fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.77441 13.2255L12.3756 3.62427", stroke: "currentColor" })
  ] });
}
function PenDrawIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(EditIcon2, { size, className });
}
function UndoIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M3.25 6.5h6.25a3.5 3.5 0 1 1 0 7H6M5.75 4L3.25 6.5 5.75 9", stroke: "currentColor" }) });
}
function CopyIcon({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("rect", { vectorEffect: "non-scaling-stroke", x: 1.52075, y: 4.07373, width: 10.3932, height: 10.3932, rx: 2, stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M11.9792 1.53296C13.36 1.53296 14.4792 2.65225 14.4792 4.03296V9.42847C14.4792 10.3756 13.9521 11.1987 13.1755 11.6228V10.3298C13.3652 10.0787 13.4792 9.7674 13.4792 9.42847V4.03296C13.4792 3.20453 12.8077 2.53296 11.9792 2.53296H6.58374C6.27966 2.53301 5.99684 2.6235 5.7605 2.77905H4.42358C4.85652 2.03463 5.66056 1.53304 6.58374 1.53296H11.9792Z", fill: "currentColor" })
  ] });
}
function AlertCircleIcon({ size = 13, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 4.29199V9.79199", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 10.708V11.708", stroke: "currentColor" })
  ] });
}
function FileTextIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M4.9375 5.90295H11.0625", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M4.9375 9.02991H8.27841", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V13.2246C13.9996 14.0489 13.3036 14.6738 12.5 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5ZM3.5 2.32617C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H12.5C12.8004 13.6738 12.9996 13.4489 13 13.2246V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5Z", fill: "currentColor" })
  ] });
}
function ImageIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { vectorEffect: "non-scaling-stroke", cx: 8, cy: 8, r: 3, stroke: "currentColor" })
  ] });
}
function SparklesIcon2({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5.875 3C5.875 6.33333 7.54167 8 10.875 8C7.54167 8 5.875 9.66667 5.875 13C5.875 9.66667 4.20833 8 0.875 8C4.20833 8 5.875 6.33333 5.875 3Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M12.375 1.55823C12.375 3.39156 13.2917 4.30823 15.125 4.30823C13.2917 4.30823 12.375 5.22489 12.375 7.05823C12.375 5.22489 11.4583 4.30823 9.625 4.30823C11.4583 4.30823 12.375 3.39156 12.375 1.55823Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M12.375 10.4418C12.375 11.7751 13.0417 12.4418 14.375 12.4418C13.0417 12.4418 12.375 13.1084 12.375 14.4418C12.375 13.1084 11.7083 12.4418 10.375 12.4418C11.7083 12.4418 12.375 11.7751 12.375 10.4418Z", stroke: "currentColor" })
  ] });
}
function SearchIcon2({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M10.2991 10.3933L14.7783 14.8725", stroke: "currentColor" })
  ] });
}
function PinIcon({ size = 12, className, filled = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "path",
      {
        vectorEffect: "non-scaling-stroke",
        d: "M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z",
        fill: filled ? "currentColor" : "none",
        stroke: "currentColor",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z", fill: "currentColor" })
  ] });
}
function PencilIcon({ size = 12, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(EditIcon2, { size, className });
}
function ContextInjectIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5 2.5H3.5C3.23478 2.5 2.98043 2.60536 2.79289 2.79289C2.60536 2.98043 2.5 3.23478 2.5 3.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V3.5C13.5 3.23478 13.3946 2.98043 13.2071 2.79289C13.0196 2.60536 12.7652 2.5 12.5 2.5H11", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 0.5V7.5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5.5 5L8 7.5L10.5 5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5.5 11H10.5", stroke: "currentColor" })
  ] });
}
function ThinkingIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: ".75 .75 14.5 14.5", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M10.2854 5.71481C12.9673 8.39663 14.1182 11.5938 12.8562 12.8559C11.5942 14.1179 8.39706 12.9669 5.71518 10.2851C3.03333 7.60323 1.88236 4.40608 3.14441 3.14403C4.40644 1.882 7.6036 3.03297 10.2854 5.71481Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M10.2854 10.2851C7.6036 12.9669 4.40644 14.1179 3.14441 12.8559C1.88236 11.5938 3.03333 8.39663 5.71518 5.71481C8.39706 3.03297 11.5942 1.882 12.8562 3.14403C14.1182 4.40608 12.9673 7.60323 10.2854 10.2851Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M8.86291 8.0002C8.86291 8.47549 8.47762 8.86087 8.00224 8.86087C7.52694 8.86087 7.1416 8.47549 7.1416 8.0002C7.1416 7.52485 7.52694 7.13953 8.00224 7.13953C8.47762 7.13953 8.86291 7.52485 8.86291 8.0002Z", fill: "currentColor" })
  ] });
}
function TerminalIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2 3L7 8L2 13", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M9 13H14", stroke: "currentColor" })
  ] });
}
function CodeIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M6.27612 1.5L4.52612 14.5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M11.4739 1.5L9.72388 14.5", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.39868 5.5H14.0681", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M1.93188 10.5H13.6013", stroke: "currentColor" })
  ] });
}
function EditIcon2({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8.85596 2.19971H4.19971C3.09514 2.19971 2.19971 3.09514 2.19971 4.19971V11.8003C2.19971 12.9049 3.09514 13.8003 4.19971 13.8003H11.8003C12.9049 13.8003 13.8003 12.9049 13.8003 11.8003V7.89893", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M7.7849 8.23878L13.888 2.13574", stroke: "currentColor" })
  ] });
}
function GlobeIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M7.99986 14.0887C11.3626 14.0887 14.0886 11.3627 14.0886 7.99998C14.0886 4.63727 11.3626 1.91125 7.99986 1.91125C4.63715 1.91125 1.91113 4.63727 1.91113 7.99998C1.91113 11.3627 4.63715 14.0887 7.99986 14.0887Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.34619 8H13.6538", stroke: "currentColor", strokeLinecap: "square" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M7.99976 14.0889C9.23509 14.0889 10.1743 11.3629 10.1743 8.00006C10.1743 4.63739 9.23509 1.91138 7.99976 1.91138", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M7.99973 14.0889C6.76445 14.0889 5.8252 11.3629 5.8252 8.00006C5.8252 4.63739 6.76445 1.91138 7.99973 1.91138", stroke: "currentColor" })
  ] });
}
function MessageSquareIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M5.75 6.69646C5.75 6.29865 5.88196 5.90976 6.12919 5.57899C6.37643 5.24821 6.72783 4.99041 7.13896 4.83817C7.5501 4.68593 8.0025 4.6461 8.43895 4.72371C8.87541 4.80132 9.27632 4.99289 9.59099 5.27419C9.90566 5.55549 10.12 5.91388 10.2068 6.30406C10.2936 6.69423 10.249 7.09866 10.0787 7.4662C9.90843 7.83373 9.62004 8.14787 9.25003 8.36889C9.19476 8.4019 9.13803 8.43262 9.08004 8.46099C8.52566 8.73217 8 9.20817 8 9.82532", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M8 10.7416V11.7416", stroke: "currentColor" })
  ] });
}
function AgentsIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", strokeWidth: 1, strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("rect", { vectorEffect: "non-scaling-stroke", x: 2.6, y: 3.35, width: 7.6, height: 5.4, rx: 1.8, stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M6.4 3.35V1.85", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: 5.05, cy: 6.05, r: 0.65, fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("circle", { cx: 7.75, cy: 6.05, r: 0.65, fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M2.15 13.85C2.15 11.45 4 10.45 6.4 10.45C8.8 10.45 10.65 11.45 10.65 13.85", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M11.95 4.45H12.15C12.9 4.45 13.4 4.95 13.4 5.7V7.5C13.4 8.25 12.9 8.75 12.15 8.75H11.95", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M11.9 10.95C13.05 11.3 13.8 12.2 13.85 13.85", stroke: "currentColor" })
  ] });
}
function PlanIcon({ size = 14, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("svg", { width: size, height: size, viewBox: ".5 0 16 16", fill: "none", strokeWidth: 1, className, "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M4.9375 5.90295H11.0625", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { vectorEffect: "non-scaling-stroke", d: "M4.9375 9.02991H8.27841", stroke: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z", fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z", fill: "currentColor" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("path", { d: "M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z", fill: "currentColor" })
  ] });
}

// packages/dsh-app-ui/src/MarkdownRich.tsx
var import_react11 = __toESM(require("react"), 1);
var import_jsx_runtime13 = require("react/jsx-runtime");
var VISUAL_FENCE_RE = /^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i;
var SAFE_HREF_RE = /^(?:https?:\/\/|mailto:|#|\/(?!\/))/i;
var PAGE_GROUP_RE = /^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i;
function parseFenceMeta(metaRaw) {
  if (!metaRaw) return {};
  const out = {};
  const titleMatch = /title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(metaRaw);
  if (titleMatch) out.title = (titleMatch[1] ?? titleMatch[2] ?? titleMatch[3] ?? "").trim();
  const captionMatch = /caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(metaRaw);
  if (captionMatch) out.caption = (captionMatch[1] ?? captionMatch[2] ?? "").trim();
  const heightMatch = /height\s*=\s*(\d{2,4})/i.exec(metaRaw);
  if (heightMatch) out.height = Number(heightMatch[1]);
  return out;
}
function buildVisualPayload(langSuffix, metaRaw, body, closed) {
  const meta = parseFenceMeta(metaRaw);
  const rawBody = body.trim();
  const normalizedKind = langSuffix ? langSuffix.toLowerCase() : void 0;
  if (!normalizedKind && rawBody.startsWith("{") && rawBody.endsWith("}")) {
    try {
      const parsed = JSON.parse(rawBody);
      const kind = parsed.kind;
      if ((kind === "svg" || kind === "html" || kind === "diagram" || kind === "chart" || kind === "dsh-ui") && typeof parsed.content === "string") {
        return {
          kind,
          title: typeof parsed.title === "string" ? parsed.title : meta.title,
          caption: typeof parsed.caption === "string" ? parsed.caption : meta.caption,
          content: parsed.content,
          aspectRatio: typeof parsed.aspectRatio === "string" ? parsed.aspectRatio : void 0,
          height: typeof parsed.height === "number" ? parsed.height : meta.height,
          rawLanguage: "visual",
          closed
        };
      }
    } catch {
    }
  }
  let title = meta.title;
  let caption = meta.caption;
  if (!title) {
    const commentTitle = /^<!--\s*title:\s*(.+?)\s*-->/i.exec(rawBody);
    if (commentTitle) title = commentTitle[1].trim();
  }
  if (!caption) {
    const commentCap = /<!--\s*caption:\s*(.+?)\s*-->/i.exec(rawBody);
    if (commentCap) caption = commentCap[1].trim();
  }
  const inferredKind = normalizedKind ?? (/<svg[\s>]/i.test(rawBody) ? "svg" : "html");
  return {
    kind: inferredKind,
    ...title ? { title } : {},
    ...caption ? { caption } : {},
    content: rawBody,
    ...meta.height ? { height: meta.height } : {},
    rawLanguage: normalizedKind === "dsh-ui" ? "dsh-ui" : langSuffix ? `visual-${langSuffix.toLowerCase()}` : "visual",
    closed
  };
}
function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}
function isTableSeparator(line) {
  const trimmed = line.trim();
  if (!trimmed.includes("-")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}
function trimBareUrlTrailing(rawUrl) {
  let url = rawUrl;
  let trailing = "";
  while (url.length > 0) {
    const last = url[url.length - 1];
    if (/[.,;:!?'"，。；：！？、]/.test(last)) {
      trailing = last + trailing;
      url = url.slice(0, -1);
      continue;
    }
    if (last === ")") {
      const opens = (url.match(/\(/g) || []).length;
      const closes = (url.match(/\)/g) || []).length;
      if (closes > opens) {
        trailing = last + trailing;
        url = url.slice(0, -1);
        continue;
      }
    }
    if (last === "]") {
      const opens = (url.match(/\[/g) || []).length;
      const closes = (url.match(/\]/g) || []).length;
      if (closes > opens) {
        trailing = last + trailing;
        url = url.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return { url, trailing };
}
function parseRichMarkdown(text) {
  const lines = String(text ?? "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }
    const fenceMatch = /^(`{3,}|~{3,})\s*(.*)$/.exec(trimmed);
    if (fenceMatch) {
      const fence = fenceMatch[1];
      const fenceChar = fence[0];
      const fenceLen = fence.length;
      const info = (fenceMatch[2] ?? "").trim();
      const codeLines = [];
      let closed = false;
      i += 1;
      while (i < lines.length) {
        const cur = (lines[i] ?? "").trim();
        if (cur.startsWith(fenceChar.repeat(fenceLen)) && cur.replace(new RegExp(`\\${fenceChar}`, "g"), "").trim() === "") {
          closed = true;
          i += 1;
          break;
        }
        codeLines.push(lines[i] ?? "");
        i += 1;
      }
      const visualMatch = VISUAL_FENCE_RE.exec(info);
      if (visualMatch) {
        const langSuffix = visualMatch[1] || visualMatch[2];
        const metaRaw = visualMatch[3];
        blocks.push({
          type: "visual",
          payload: buildVisualPayload(langSuffix, metaRaw, codeLines.join("\n"), closed)
        });
      } else {
        blocks.push({
          type: "code",
          lang: info.split(/\s+/)[0] || "",
          code: codeLines.join("\n"),
          closed
        });
      }
      continue;
    }
    if (trimmed.startsWith("$$")) {
      const singleLine = /^\$\$(.+)\$\$$/.exec(trimmed);
      if (singleLine) {
        blocks.push({ type: "math", latex: singleLine[1].trim() });
        i += 1;
        continue;
      }
      const mathLines = [];
      const restFirst = trimmed.slice(2).trim();
      if (restFirst) mathLines.push(restFirst);
      i += 1;
      while (i < lines.length) {
        const cur = (lines[i] ?? "").trim();
        if (cur.endsWith("$$")) {
          const before = cur.slice(0, -2).trim();
          if (before) mathLines.push(before);
          i += 1;
          break;
        }
        mathLines.push(lines[i] ?? "");
        i += 1;
      }
      blocks.push({ type: "math", latex: mathLines.join("\n").trim() });
      continue;
    }
    if (trimmed.startsWith("\\[")) {
      const singleLine = /^\\\[(.+)\\\]$/.exec(trimmed);
      if (singleLine) {
        blocks.push({ type: "math", latex: singleLine[1].trim() });
        i += 1;
        continue;
      }
      const mathLines = [];
      const restFirst = trimmed.slice(2).trim();
      if (restFirst) mathLines.push(restFirst);
      i += 1;
      while (i < lines.length) {
        const cur = (lines[i] ?? "").trim();
        if (cur.endsWith("\\]")) {
          const before = cur.slice(0, -2).trim();
          if (before) mathLines.push(before);
          i += 1;
          break;
        }
        mathLines.push(lines[i] ?? "");
        i += 1;
      }
      blocks.push({ type: "math", latex: mathLines.join("\n").trim() });
      continue;
    }
    if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: Math.min(4, headingMatch[1].length),
        text: headingMatch[2].trim()
      });
      i += 1;
      continue;
    }
    if (/^>\s?/.test(trimmed)) {
      const qLines = [];
      while (i < lines.length && /^>\s?/.test((lines[i] ?? "").trim())) {
        qLines.push((lines[i] ?? "").trim().replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "blockquote", lines: qLines });
      continue;
    }
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? "")) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length) {
        const rowLine = (lines[i] ?? "").trim();
        if (!rowLine || !rowLine.includes("|")) break;
        rows.push(splitTableRow(rowLine));
        i += 1;
      }
      blocks.push({ type: "table", headers, rows });
      continue;
    }
    if (/^\s*[-*•]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i] ?? "")) {
        items.push((lines[i] ?? "").replace(/^\s*[-*•]\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i] ?? "")) {
        items.push((lines[i] ?? "").replace(/^\s*\d+[.)]\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }
    const paraLines = [line];
    i += 1;
    while (i < lines.length) {
      const next = lines[i] ?? "";
      const nextTrimmed = next.trim();
      if (!nextTrimmed || /^(`{3,}|~{3,})/.test(nextTrimmed) || nextTrimmed.startsWith("$$") || nextTrimmed.startsWith("\\[") || /^(#{1,4})\s+/.test(nextTrimmed) || /^>\s?/.test(nextTrimmed) || /^\s*[-*•]\s+/.test(next) || /^\s*\d+[.)]\s+/.test(next) || /^(?:---+|\*\*\*+|___+)$/.test(nextTrimmed)) {
        break;
      }
      paraLines.push(next);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: paraLines.join("\n") });
  }
  return blocks;
}
function parseInlineTokens(text) {
  const tokens = [];
  const pattern = /(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi;
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push({ type: "code", value: raw.slice(1, -1) });
    } else if (raw.startsWith("[[") && raw.endsWith("]]")) {
      const inner = raw.slice(2, -2);
      const pipeIdx = inner.indexOf("|");
      const noteRef = (pipeIdx >= 0 ? inner.slice(0, pipeIdx) : inner).trim();
      const label = (pipeIdx >= 0 ? inner.slice(pipeIdx + 1) : inner).trim();
      if (noteRef) {
        tokens.push({
          type: "citation",
          citation: { kind: "note", raw, noteRef, label: label || noteRef }
        });
      } else {
        tokens.push({ type: "text", value: raw });
      }
    } else if (PAGE_GROUP_RE.test(raw)) {
      const inner = raw.slice(1, -1);
      const parts = inner.split(/\s*[,，、;；]\s*/).filter(Boolean);
      const pages = [];
      for (const part of parts) {
        const numMatch = /(\d+)/.exec(part);
        if (numMatch) pages.push(Number(numMatch[1]));
      }
      if (pages.length === 1) {
        tokens.push({
          type: "citation",
          citation: { kind: "page", raw, page: pages[0], label: `p.${pages[0]}` }
        });
      } else if (pages.length > 1) {
        for (const page of pages) {
          tokens.push({
            type: "citation",
            citation: { kind: "page", raw: `[p.${page}]`, page, label: `p.${page}` }
          });
        }
      } else {
        tokens.push({ type: "text", value: raw });
      }
    } else if (raw.startsWith("[") && raw.includes("](") && raw.endsWith(")")) {
      const splitIdx = raw.indexOf("](");
      const label = raw.slice(1, splitIdx);
      const href = raw.slice(splitIdx + 2, -1).trim();
      if (SAFE_HREF_RE.test(href)) {
        tokens.push({ type: "link", label, href });
      } else {
        tokens.push({ type: "text", value: label });
      }
    } else if (raw.startsWith("\\(") && raw.endsWith("\\)")) {
      const inner = raw.slice(2, -2).trim();
      if (inner) {
        tokens.push({ type: "math", value: inner });
      } else {
        tokens.push({ type: "text", value: raw });
      }
    } else if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push({ type: "bold", value: raw.slice(2, -2) });
    } else if (raw.startsWith("~~") && raw.endsWith("~~")) {
      tokens.push({ type: "strike", value: raw.slice(2, -2) });
    } else if (raw.startsWith("*") && raw.endsWith("*")) {
      tokens.push({ type: "italic", value: raw.slice(1, -1) });
    } else if (raw.startsWith("$") && raw.endsWith("$")) {
      const inner = raw.slice(1, -1);
      if (/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(inner) && !/[\\^_=+\-*/(){}]/.test(inner)) {
        tokens.push({ type: "text", value: raw });
      } else {
        tokens.push({ type: "math", value: inner });
      }
    } else if (/^https?:\/\//i.test(raw)) {
      const { url, trailing } = trimBareUrlTrailing(raw);
      if (url && SAFE_HREF_RE.test(url)) {
        tokens.push({ type: "link", label: url, href: url });
        if (trailing) tokens.push({ type: "text", value: trailing });
      } else {
        tokens.push({ type: "text", value: raw });
      }
    } else {
      tokens.push({ type: "text", value: raw });
    }
    lastIndex = match.index + raw.length;
  }
  if (lastIndex < text.length) {
    tokens.push({ type: "text", value: text.slice(lastIndex) });
  }
  return tokens;
}
function renderWithGlobalKatex(latex, displayMode) {
  const katex = globalThis?.katex;
  if (!katex || typeof katex.renderToString !== "function") return null;
  try {
    const html = katex.renderToString(latex, {
      displayMode,
      throwOnError: true,
      strict: false
    });
    if (typeof html === "string" && html.length > 0 && !html.includes("katex-error")) {
      return html;
    }
    return null;
  } catch {
    return null;
  }
}
function sanitizeFallbackSvg(svg) {
  return svg.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/javascript\s*:/gi, "");
}
function StreamingVisualSkeleton({
  payload,
  locale
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dui-tray dui-visual-skeleton", role: "status", "aria-live": "polite", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-tray-inner dui-visual-skeleton-inner", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-visual-skeleton-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(QuietSpinner2, { size: 13, className: "dui-activity-spinner" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-visual-skeleton-label", children: payload.title ? locale === "en" ? `Generating visual view: ${payload.title}\u2026` : `\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\uFF1A${payload.title}\u2026` : locale === "en" ? "Generating visual view\u2026" : "\u6B63\u5728\u751F\u6210\u53EF\u89C6\u5316\u89C6\u56FE\u2026" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-visual-skeleton-bars", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-skeleton-line", style: { width: "78%" } }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-skeleton-line", style: { width: "54%" } })
    ] })
  ] }) });
}
function DefaultVisualFallback({
  payload,
  locale
}) {
  const [copied, setCopied] = (0, import_react11.useState)(false);
  const safeSvg = (0, import_react11.useMemo)(
    () => payload.kind === "svg" ? sanitizeFallbackSvg(payload.content) : "",
    [payload.kind, payload.content]
  );
  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(payload.content).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      });
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-tray dui-visual-fallback", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-tray-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-visual-fallback-meta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-pill", children: payload.kind.toUpperCase() }),
        payload.title && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-visual-fallback-title", children: payload.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "button",
        {
          type: "button",
          className: "dui-icon-btn",
          "aria-label": locale === "en" ? "Copy source" : "\u590D\u5236\u6E90\u7801",
          title: locale === "en" ? "Copy source" : "\u590D\u5236\u6E90\u7801",
          onClick: handleCopy,
          children: copied ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CheckIcon2, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CopyIcon, { size: 12 })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-tray-inner dui-visual-fallback-body", children: [
      payload.kind === "svg" && /<svg[\s>]/i.test(safeSvg) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "div",
        {
          className: "dui-visual-svg-stage",
          dangerouslySetInnerHTML: { __html: safeSvg }
        }
      ) : payload.kind === "html" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "iframe",
        {
          className: "dui-visual-iframe",
          sandbox: "allow-scripts",
          title: payload.title || "Visual preview",
          style: { height: payload.height ? `${Math.min(640, Math.max(160, payload.height))}px` : "260px" },
          srcDoc: payload.content
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("pre", { className: "dui-md-pre", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("code", { children: payload.content }) }),
      payload.caption && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dui-visual-caption", children: payload.caption })
    ] })
  ] });
}
function CodeBlock({ lang, code, locale }) {
  const [copied, setCopied] = (0, import_react11.useState)(false);
  const copy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(code).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      });
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-md-codewrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dui-md-codebar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-mono dui-md-codelang", children: lang || "code" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
        "button",
        {
          type: "button",
          className: "dui-code-copy",
          "aria-label": locale === "en" ? "Copy code" : "\u590D\u5236\u4EE3\u7801",
          onClick: copy,
          children: [
            copied ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CheckIcon2, { size: 11 }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CopyIcon, { size: 11 }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: copied ? locale === "en" ? "Copied" : "\u5DF2\u590D\u5236" : locale === "en" ? "Copy" : "\u590D\u5236" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("pre", { className: "dui-md-pre", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("code", { children: code }) })
  ] });
}
function MarkdownRich({
  text,
  className,
  locale = "zh",
  streaming = false,
  renderMath,
  renderVisualBlock,
  onCitationClick
}) {
  const blocks = (0, import_react11.useMemo)(() => parseRichMarkdown(text), [text]);
  const renderMathContent = (latex, displayMode) => {
    if (renderMath) {
      try {
        const custom = renderMath(latex, displayMode);
        if (custom !== null && custom !== void 0) return custom;
      } catch {
      }
    } else {
      const katexHtml = renderWithGlobalKatex(latex, displayMode);
      if (katexHtml) {
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "span",
          {
            className: "dui-md-katex",
            dangerouslySetInnerHTML: { __html: katexHtml }
          }
        );
      }
    }
    return displayMode ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("pre", { className: "dui-md-pre", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("code", { children: latex }) }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("code", { className: "dui-md-code", children: latex });
  };
  const renderInline = (source, depth = 0) => {
    const tokens = parseInlineTokens(source);
    return tokens.map((tok, idx) => {
      switch (tok.type) {
        case "text":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_react11.default.Fragment, { children: tok.value }, idx);
        case "code":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("code", { className: "dui-md-code", children: tok.value }, idx);
        case "bold":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("strong", { children: depth < 3 ? renderInline(tok.value, depth + 1) : tok.value }, idx);
        case "italic":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("em", { children: depth < 3 ? renderInline(tok.value, depth + 1) : tok.value }, idx);
        case "strike":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("del", { children: depth < 3 ? renderInline(tok.value, depth + 1) : tok.value }, idx);
        case "math":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dui-md-math-inline", children: renderMathContent(tok.value, false) }, idx);
        case "link":
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "a",
            {
              className: "dui-md-link",
              href: tok.href,
              target: tok.href.startsWith("#") ? void 0 : "_blank",
              rel: "noopener noreferrer",
              children: tok.label
            },
            idx
          );
        case "citation": {
          const cit = tok.citation;
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "button",
            {
              type: "button",
              className: "dui-citation-pill dui-num",
              "data-kind": cit.kind,
              title: cit.kind === "page" ? `${locale === "en" ? "Jump to page" : "\u8DF3\u8F6C\u5230\u7B2C"} ${cit.page}` : cit.noteRef,
              onClick: () => onCitationClick?.(cit),
              children: cit.label
            },
            idx
          );
        }
      }
    });
  };
  let visualIdx = 0;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: className ? `dui-md ${className}` : "dui-md", children: blocks.map((block, idx) => {
    switch (block.type) {
      case "heading": {
        const cls = `dui-md-heading dui-md-h${block.level}`;
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: cls, role: "heading", "aria-level": block.level + 1, children: renderInline(block.text) }, idx);
      }
      case "paragraph":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dui-md-p", children: renderInline(block.text) }, idx);
      case "code":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CodeBlock, { lang: block.lang, code: block.code, locale }, idx);
      case "visual": {
        const curVisualIdx = visualIdx++;
        if (streaming && block.payload.closed === false) {
          return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dui-md-visual", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(StreamingVisualSkeleton, { payload: block.payload, locale }) }, idx);
        }
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dui-md-visual", children: renderVisualBlock ? renderVisualBlock(block.payload, curVisualIdx) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DefaultVisualFallback, { payload: block.payload, locale }) }, idx);
      }
      case "math":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dui-md-math-block", children: renderMathContent(block.latex, true) }, idx);
      case "ul":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ul", { className: "dui-md-list", children: block.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("li", { children: renderInline(item) }, i)) }, idx);
      case "ol":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ol", { className: "dui-md-list", children: block.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("li", { children: renderInline(item) }, i)) }, idx);
      case "blockquote":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dui-md-quote", role: "note", children: block.lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dui-md-p", children: renderInline(line) }, i)) }, idx);
      case "table":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "dui-md-table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("table", { className: "dui-md-table", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tr", { children: block.headers.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: renderInline(h) }, i)) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tbody", { children: block.rows.map((row, rIdx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tr", { children: row.map((cell, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: renderInline(cell) }, cIdx)) }, rIdx)) })
        ] }) }, idx);
      case "hr":
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("hr", { className: "dui-md-hr" }, idx);
    }
  }) });
}

// packages/dsh-app-ui/src/SessionHistoryPanel.tsx
var import_react12 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var GROUP_ORDER = ["pinned", "today", "yesterday", "last7days", "older"];
function toTimestamp(value) {
  if (value === void 0 || value === null || value === "") return null;
  const ts = typeof value === "number" ? value : Date.parse(value);
  return Number.isFinite(ts) ? ts : null;
}
function formatGroupLabel(key, locale) {
  const en2 = locale === "en";
  switch (key) {
    case "pinned":
      return en2 ? "Pinned" : "\u7F6E\u9876";
    case "today":
      return en2 ? "Today" : "\u4ECA\u5929";
    case "yesterday":
      return en2 ? "Yesterday" : "\u6628\u5929";
    case "last7days":
      return en2 ? "Last 7 days" : "\u8FD1 7 \u5929";
    case "older":
      return en2 ? "Older" : "\u66F4\u65E9";
  }
}
function formatSessionTitle(raw, fallback = "\u65B0\u5BF9\u8BDD") {
  let text = String(raw ?? "");
  if (!text.trim()) return fallback;
  text = text.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi, " ").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi, " ").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi, " ").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi, " ").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi, " ");
  const userQ = /(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(text);
  if (userQ && userQ[1].trim()) {
    text = userQ[1];
  }
  text = text.replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g, " ").replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g, " ");
  text = text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/^[#>\s\-*•]+/gm, "").replace(/^\s*\d+[.)]\s+/gm, "").replace(/(\*\*|__|~~|\*|_)/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return fallback;
  if (text.length <= 48) return text;
  return `${text.slice(0, 47).trimEnd()}\u2026`;
}
function formatHistoryRelativeTime(value, locale) {
  const ts = toTimestamp(value);
  if (ts === null) return value ? String(value) : "";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1e3));
  if (diffSec < 45) return locale === "en" ? "Just now" : "\u521A\u521A";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return locale === "en" ? `${mins}m ago` : `${mins} \u5206\u949F\u524D`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return locale === "en" ? `${hours}h ago` : `${hours} \u5C0F\u65F6\u524D`;
  const days = Math.floor(hours / 24);
  if (days === 1) return locale === "en" ? "Yesterday" : "\u6628\u5929";
  if (days < 7) return locale === "en" ? `${days}d ago` : `${days} \u5929\u524D`;
  const d = new Date(ts);
  return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function groupHistorySessions(sessions, options) {
  const locale = options?.locale ?? "zh";
  const now = options?.nowMs ?? Date.now();
  const nowDate = new Date(now);
  const startOfToday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime();
  const startOfYesterday = startOfToday - 864e5;
  const startOfLast7Days = startOfToday - 7 * 864e5;
  const buckets = {
    pinned: [],
    today: [],
    yesterday: [],
    last7days: [],
    older: []
  };
  sessions.forEach((item, idx) => {
    const ts = toTimestamp(item.updatedAt);
    const entry = { item, ts: ts ?? -Infinity, idx };
    if (item.pinned) {
      buckets.pinned.push(entry);
    } else if (ts !== null && ts >= startOfToday) {
      buckets.today.push(entry);
    } else if (ts !== null && ts >= startOfYesterday) {
      buckets.yesterday.push(entry);
    } else if (ts !== null && ts >= startOfLast7Days) {
      buckets.last7days.push(entry);
    } else {
      buckets.older.push(entry);
    }
  });
  const out = [];
  for (const key of GROUP_ORDER) {
    const list = buckets[key];
    if (list.length === 0) continue;
    list.sort((a, b) => {
      if (b.ts !== a.ts) return b.ts - a.ts;
      return a.idx - b.idx;
    });
    out.push({
      key,
      label: formatGroupLabel(key, locale),
      items: list.map((e) => e.item)
    });
  }
  return out;
}
function SessionHistoryPanel({
  sessions,
  activeSessionId,
  locale = "zh",
  scopeFilters,
  activeScopeFilter,
  onScopeFilterChange,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
  onTogglePinSession,
  onClose,
  pageSize = 25,
  nowMs,
  className
}) {
  const en2 = locale === "en";
  const effectivePageSize = Math.max(1, Math.floor(pageSize));
  const [query, setQuery] = (0, import_react12.useState)("");
  const [visibleLimit, setVisibleLimit] = (0, import_react12.useState)(effectivePageSize);
  const [highlightedIdx, setHighlightedIdx] = (0, import_react12.useState)(-1);
  const [renamingId, setRenamingId] = (0, import_react12.useState)(null);
  const [renameDraft, setRenameDraft] = (0, import_react12.useState)("");
  const [confirmDeleteId, setConfirmDeleteId] = (0, import_react12.useState)(null);
  const searchInputRef = (0, import_react12.useRef)(null);
  const renameInputRef = (0, import_react12.useRef)(null);
  const cancelDeleteBtnRef = (0, import_react12.useRef)(null);
  (0, import_react12.useEffect)(() => {
    setVisibleLimit(effectivePageSize);
    setHighlightedIdx(-1);
  }, [query, activeScopeFilter, effectivePageSize]);
  (0, import_react12.useEffect)(() => {
    if (renamingId && renameInputRef.current) {
      renameInputRef.current.focus();
      renameInputRef.current.select();
    }
  }, [renamingId]);
  (0, import_react12.useEffect)(() => {
    if (confirmDeleteId && cancelDeleteBtnRef.current) {
      cancelDeleteBtnRef.current.focus();
    }
  }, [confirmDeleteId]);
  const filteredSessions = (0, import_react12.useMemo)(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((item) => {
      const cleanTitle = formatSessionTitle(item.title, "").toLowerCase();
      const rawTitle = (item.title || "").toLowerCase();
      const preview = (item.preview || "").toLowerCase();
      const scope = (item.scopeLabel || "").toLowerCase();
      return cleanTitle.includes(q) || rawTitle.includes(q) || preview.includes(q) || scope.includes(q);
    });
  }, [sessions, query]);
  const allGroups = (0, import_react12.useMemo)(
    () => groupHistorySessions(filteredSessions, { locale, nowMs }),
    [filteredSessions, locale, nowMs]
  );
  const { visibleGroups, flatVisibleItems, totalMatchedCount, remainingCount } = (0, import_react12.useMemo)(() => {
    const flat = [];
    const vGroups = [];
    let remainingBudget = visibleLimit;
    let totalCount = 0;
    for (const grp of allGroups) {
      totalCount += grp.items.length;
      if (remainingBudget <= 0) continue;
      const slice = grp.items.slice(0, remainingBudget);
      if (slice.length > 0) {
        vGroups.push({
          key: grp.key,
          label: grp.label,
          totalInGroup: grp.items.length,
          items: slice
        });
        flat.push(...slice);
        remainingBudget -= slice.length;
      }
    }
    return {
      visibleGroups: vGroups,
      flatVisibleItems: flat,
      totalMatchedCount: totalCount,
      remainingCount: Math.max(0, totalCount - flat.length)
    };
  }, [allGroups, visibleLimit]);
  const commitRename = (0, import_react12.useCallback)(
    (sessionId) => {
      const next = renameDraft.trim();
      setRenamingId(null);
      if (next && onRenameSession) {
        void onRenameSession(sessionId, next);
      }
    },
    [renameDraft, onRenameSession]
  );
  const startRename = (0, import_react12.useCallback)(
    (item) => {
      setConfirmDeleteId(null);
      setRenamingId(item.id);
      setRenameDraft(formatSessionTitle(item.title, en2 ? "Untitled" : "\u672A\u547D\u540D\u5BF9\u8BDD"));
    },
    [en2]
  );
  const handleKeyDown = (e) => {
    if (renamingId) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setRenamingId(null);
      }
      return;
    }
    if (confirmDeleteId) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setConfirmDeleteId(null);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      if (flatVisibleItems.length === 0) return;
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % flatVisibleItems.length);
    } else if (e.key === "ArrowUp") {
      if (flatVisibleItems.length === 0) return;
      e.preventDefault();
      setHighlightedIdx((prev) => prev <= 0 ? flatVisibleItems.length - 1 : prev - 1);
    } else if (e.key === "Enter" && highlightedIdx >= 0 && highlightedIdx < flatVisibleItems.length) {
      const target = flatVisibleItems[highlightedIdx];
      if (target) {
        e.preventDefault();
        onSelectSession?.(target.id);
        onClose?.();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (query) {
        setQuery("");
      } else {
        onClose?.();
      }
    }
  };
  let runningFlatIndex = 0;
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    "div",
    {
      className: className ? `dui-history-panel ${className}` : "dui-history-panel",
      role: "dialog",
      "aria-label": en2 ? "Conversation history" : "\u5386\u53F2\u5BF9\u8BDD\u5217\u8868",
      onKeyDown: handleKeyDown,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-drawer-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-drawer-head-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-drawer-title", children: en2 ? "History" : "\u5386\u53F2\u5BF9\u8BDD" }),
            sessions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-count dui-num", children: sessions.length })
          ] }),
          onNewSession && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
            "button",
            {
              type: "button",
              className: "dui-btn dui-btn-xs dui-btn-subtle",
              onClick: () => {
                onClose?.();
                onNewSession();
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(PlusIcon2, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: en2 ? "New chat" : "\u65B0\u5EFA\u5BF9\u8BDD" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-controls", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-search-box", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SearchIcon2, { size: 13, className: "dui-history-search-icon" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              "input",
              {
                ref: searchInputRef,
                type: "text",
                className: "dui-history-search-input",
                value: query,
                placeholder: en2 ? "Search conversations\u2026" : "\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD\u2026",
                "aria-label": en2 ? "Search conversations" : "\u641C\u7D22\u5386\u53F2\u5BF9\u8BDD",
                onChange: (e) => setQuery(e.target.value)
              }
            ),
            query && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              "button",
              {
                type: "button",
                className: "dui-icon-btn dui-icon-btn-xs",
                "aria-label": en2 ? "Clear search" : "\u6E05\u9664\u641C\u7D22",
                onClick: () => {
                  setQuery("");
                  searchInputRef.current?.focus();
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CloseIcon2, { size: 11 })
              }
            )
          ] }),
          scopeFilters && scopeFilters.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "div",
            {
              className: "dui-history-scopes",
              role: "tablist",
              "aria-label": en2 ? "Filter by scope" : "\u6309\u8303\u56F4\u7B5B\u9009",
              children: scopeFilters.map((sf) => {
                const active = sf.id === activeScopeFilter;
                return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": active,
                    className: "dui-history-scope-pill",
                    "data-active": active ? "true" : void 0,
                    onClick: () => onScopeFilterChange?.(sf.id),
                    children: sf.label
                  },
                  sf.id
                );
              })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dui-history-list", role: "listbox", "aria-label": en2 ? "Conversations" : "\u5BF9\u8BDD\u5217\u8868", children: sessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dui-history-empty", children: en2 ? "No past conversations yet." : "\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD" }) : totalMatchedCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "dui-history-empty-text", children: en2 ? "No matching conversations." : "\u672A\u627E\u5230\u5339\u914D\u7684\u5BF9\u8BDD" }),
          query && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "button",
            {
              type: "button",
              className: "dui-btn dui-btn-xs dui-btn-subtle",
              onClick: () => {
                setQuery("");
                searchInputRef.current?.focus();
              },
              children: en2 ? "Clear search" : "\u6E05\u9664\u641C\u7D22"
            }
          )
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
          visibleGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-group", "data-group": group.key, children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-group-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-group-label", children: group.label }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-group-count dui-num", children: group.totalInGroup })
            ] }),
            group.items.map((item) => {
              const itemIdx = runningFlatIndex++;
              const isCurrent = item.id === activeSessionId || Boolean(item.active);
              const isHighlighted = itemIdx === highlightedIdx;
              const isRenaming = renamingId === item.id;
              const isConfirmingDelete = confirmDeleteId === item.id;
              const displayTitle = formatSessionTitle(item.title, en2 ? "Untitled" : "\u672A\u547D\u540D\u5BF9\u8BDD");
              const relTime = formatHistoryRelativeTime(item.updatedAt, locale);
              const msgCountLabel = typeof item.messageCount === "number" && item.messageCount > 0 ? en2 ? `${item.messageCount}` : `${item.messageCount} \u6761` : null;
              return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "div",
                {
                  className: "dui-history-item",
                  "data-active": isCurrent ? "true" : void 0,
                  "data-highlighted": isHighlighted ? "true" : void 0,
                  "data-confirming": isConfirmingDelete ? "true" : void 0,
                  role: "option",
                  "aria-selected": isCurrent,
                  onMouseEnter: () => setHighlightedIdx(itemIdx),
                  children: isRenaming ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-rename-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                      "input",
                      {
                        ref: renameInputRef,
                        type: "text",
                        className: "dui-history-rename-input",
                        value: renameDraft,
                        "aria-label": en2 ? "Rename conversation" : "\u91CD\u547D\u540D\u5BF9\u8BDD",
                        onChange: (e) => setRenameDraft(e.target.value),
                        onBlur: () => commitRename(item.id),
                        onKeyDown: (e) => {
                          if (e.nativeEvent.isComposing) return;
                          if (e.key === "Enter") {
                            e.preventDefault();
                            commitRename(item.id);
                          } else if (e.key === "Escape") {
                            e.preventDefault();
                            e.stopPropagation();
                            setRenamingId(null);
                          }
                        }
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dui-icon-btn dui-icon-btn-xs",
                        "aria-label": en2 ? "Save title" : "\u4FDD\u5B58\u6807\u9898",
                        onMouseDown: (e) => e.preventDefault(),
                        onClick: () => commitRename(item.id),
                        children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CheckIcon2, { size: 12 })
                      }
                    )
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
                      "button",
                      {
                        type: "button",
                        className: "dui-history-item-main",
                        onClick: () => {
                          setConfirmDeleteId(null);
                          onSelectSession?.(item.id);
                          onClose?.();
                        },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-item-top", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dui-history-item-title-wrap", children: [
                              item.pinned && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(PinIcon, { size: 11, filled: true, className: "dui-history-pin-badge" }),
                              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-item-title", title: displayTitle, children: displayTitle })
                            ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "dui-history-item-meta dui-num", children: [
                              msgCountLabel && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-item-count", children: msgCountLabel }),
                              relTime && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-item-time", children: relTime })
                            ] })
                          ] }),
                          (item.preview || item.scopeLabel) && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-item-sub", children: [
                            item.scopeLabel && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-item-scope", children: item.scopeLabel }),
                            item.preview && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dui-history-item-preview", children: item.preview })
                          ] })
                        ]
                      }
                    ),
                    isConfirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-delete-confirm", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dui-btn dui-btn-xs dui-btn-danger",
                          onClick: (e) => {
                            e.stopPropagation();
                            setConfirmDeleteId(null);
                            void onDeleteSession?.(item.id);
                          },
                          children: en2 ? "Confirm" : "\u786E\u8BA4"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                        "button",
                        {
                          ref: cancelDeleteBtnRef,
                          type: "button",
                          className: "dui-btn dui-btn-xs dui-btn-subtle",
                          onClick: (e) => {
                            e.stopPropagation();
                            setConfirmDeleteId(null);
                          },
                          children: en2 ? "Cancel" : "\u53D6\u6D88"
                        }
                      )
                    ] }) : (onTogglePinSession || onRenameSession || onDeleteSession) && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dui-history-item-actions", children: [
                      onTogglePinSession && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dui-icon-btn dui-icon-btn-xs",
                          "aria-label": item.pinned ? en2 ? `Unpin ${displayTitle}` : `\u53D6\u6D88\u7F6E\u9876 ${displayTitle}` : en2 ? `Pin ${displayTitle}` : `\u7F6E\u9876 ${displayTitle}`,
                          title: item.pinned ? en2 ? "Unpin" : "\u53D6\u6D88\u7F6E\u9876" : en2 ? "Pin" : "\u7F6E\u9876",
                          onClick: (e) => {
                            e.stopPropagation();
                            void onTogglePinSession(item.id, !item.pinned);
                          },
                          children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(PinIcon, { size: 11, filled: Boolean(item.pinned) })
                        }
                      ),
                      onRenameSession && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dui-icon-btn dui-icon-btn-xs",
                          "aria-label": `${en2 ? "Rename" : "\u91CD\u547D\u540D"} ${displayTitle}`,
                          title: en2 ? "Rename" : "\u91CD\u547D\u540D",
                          onClick: (e) => {
                            e.stopPropagation();
                            startRename(item);
                          },
                          children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(PencilIcon, { size: 11 })
                        }
                      ),
                      onDeleteSession && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dui-icon-btn dui-icon-btn-xs",
                          "aria-label": `${en2 ? "Delete" : "\u5220\u9664"} ${displayTitle}`,
                          title: en2 ? "Delete conversation" : "\u5220\u9664\u6B64\u5BF9\u8BDD",
                          onClick: (e) => {
                            e.stopPropagation();
                            setRenamingId(null);
                            setConfirmDeleteId(item.id);
                          },
                          children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TrashIcon2, { size: 11 })
                        }
                      )
                    ] })
                  ] })
                },
                item.id
              );
            })
          ] }, group.key)),
          remainingCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dui-history-more-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "button",
            {
              type: "button",
              className: "dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num",
              onClick: () => setVisibleLimit((prev) => prev + effectivePageSize),
              children: en2 ? `Load more (${remainingCount} remaining)` : `\u52A0\u8F7D\u66F4\u591A\uFF08\u5269\u4F59 ${remainingCount} \u6761\uFF09`
            }
          ) })
        ] }) })
      ]
    }
  );
}

// packages/dsh-app-ui/src/TimelineView.tsx
var import_react13 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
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
function parseTimelineData(raw) {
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
function measureTimelineTasks(tasks) {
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
function TimelineView({
  timeline,
  running = false,
  title,
  locale = "zh",
  collapsible = false,
  defaultCollapsed = false,
  autoCollapseOnComplete = false,
  suppressEmptyWorkingPill = false,
  className
}) {
  const view = (0, import_react13.useMemo)(() => parseTimelineData(timeline), [timeline]);
  const [collapsedIds, setCollapsedIds] = (0, import_react13.useState)(() => /* @__PURE__ */ new Set());
  const activeTree = (0, import_react13.useMemo)(() => {
    if (!view || view.trees.length === 0) return null;
    if (view.activeTreeId) {
      const match = view.trees.find((tr) => tr.id === view.activeTreeId);
      if (match) return match;
    }
    return view.trees[view.trees.length - 1] ?? null;
  }, [view]);
  const activeTasks = (0, import_react13.useMemo)(
    () => activeTree ? activeTree.tasks.filter((task) => task.status !== "retired") : [],
    [activeTree]
  );
  const measures = (0, import_react13.useMemo)(() => measureTimelineTasks(activeTasks), [activeTasks]);
  const childrenByParent = (0, import_react13.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const task of activeTasks) {
      const list = map.get(task.parent);
      if (list) list.push(task);
      else map.set(task.parent, [task]);
    }
    return map;
  }, [activeTasks]);
  const leafCounts = (0, import_react13.useMemo)(() => {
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
  const isAllDone = activeTasks.length > 0 && (measures.get(null)?.status === "done" || leafCounts.allTotal > 0 && leafCounts.allDone >= leafCounts.allTotal);
  const [outerCollapsed, setOuterCollapsed] = (0, import_react13.useState)(
    () => collapsible && (defaultCollapsed || autoCollapseOnComplete && !running && isAllDone)
  );
  const prevRunningRef = (0, import_react13.useRef)(running);
  const prevAllDoneRef = (0, import_react13.useRef)(isAllDone);
  const userToggledRef = (0, import_react13.useRef)(false);
  (0, import_react13.useEffect)(() => {
    const wasRunning = prevRunningRef.current;
    const wasAllDone = prevAllDoneRef.current;
    prevRunningRef.current = running;
    prevAllDoneRef.current = isAllDone;
    if (!collapsible || !autoCollapseOnComplete) return;
    if (wasRunning && !running) {
      setOuterCollapsed(true);
      return;
    }
    if (!wasRunning && running && !userToggledRef.current) {
      setOuterCollapsed(false);
      return;
    }
    if (!running && !wasAllDone && isAllDone) {
      setOuterCollapsed(true);
    }
  }, [running, isAllDone, collapsible, autoCollapseOnComplete]);
  const handleToggleOuter = (0, import_react13.useCallback)(() => {
    userToggledRef.current = true;
    setOuterCollapsed((v) => !v);
  }, []);
  const toggleCollapse = (0, import_react13.useCallback)((taskId) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  }, []);
  if (!activeTree || activeTasks.length === 0) {
    if (running) {
      if (suppressEmptyWorkingPill) return null;
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-inline-working", role: "status", "aria-live": "polite", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TextShimmer, { active: true, children: locale === "en" ? "Thinking" : "\u601D\u8003\u4E2D" }) });
    }
    return null;
  }
  const rootMeasure = measures.get(null) ?? {
    progress: 0,
    status: running ? "active" : "pending",
    remaining: null,
    parts: { done: 0, active: 0, pending: 1, blocked: 0 }
  };
  const overallPct = Math.round(rootMeasure.progress * 100);
  const shimmerWidth = Math.min(1, rootMeasure.parts.done + rootMeasure.parts.active);
  const topLevel = childrenByParent.get(null) ?? [];
  const loneRoot = topLevel.length === 1 ? topLevel[0] : void 0;
  const shouldUnwrap = loneRoot !== void 0 && (childrenByParent.get(loneRoot.id)?.length ?? 0) > 0 && activeTree.title !== void 0 && loneRoot.title.trim() === activeTree.title.trim();
  const roots = shouldUnwrap ? childrenByParent.get(loneRoot.id) ?? [] : topLevel;
  const headingTitle = title || activeTree.title || (locale === "en" ? "Execution steps" : "\u6267\u884C\u6B65\u9AA4");
  const statusText = (status) => {
    if (locale === "en") {
      if (status === "blocked") return "Blocked";
      if (status === "paused") return "Paused";
      return status;
    }
    if (status === "blocked") return "\u5DF2\u963B\u585E";
    if (status === "paused") return "\u5DF2\u6682\u505C";
    return status;
  };
  const renderGlyph = (status) => {
    if (status === "done") {
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-icon", "data-status": "done", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CheckIcon2, { size: 10 }) });
    }
    if (status === "active") {
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-icon", "data-status": "active", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(QuietSpinner2, { size: 13 }) });
    }
    if (status === "blocked" || status === "paused") {
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-icon", "data-status": status, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-dot", "data-state": status === "blocked" ? "error" : "warn" }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-icon", "data-status": "pending", "aria-hidden": "true" });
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
    const rowInner = /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      renderGlyph(status),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-primary", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "span",
            {
              className: isGroup || status === "active" ? "dui-step-title dui-step-title-strong" : "dui-step-title",
              title: task.title,
              children: task.title
            }
          ),
          isGroup && task.mode === "parallel" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-pill", "data-tone": "accent", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(BranchIcon, { size: 10 }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: locale === "en" ? "Parallel" : "\u5E76\u884C" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-step-meta dui-num", children: [
            !isGroup && (status === "blocked" || status === "paused") && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-pill", "data-tone": status === "blocked" ? "danger" : "warn", children: statusText(status) }),
            isGroup && subCounts && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { children: [
              subCounts.done,
              "/",
              subCounts.total
            ] }),
            isGroup && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-caret", "data-open": !collapsed ? "true" : void 0, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ChevronRightIcon2, { size: 12 }) })
          ] })
        ] }),
        showNote && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-note", title: task.note, children: task.note })
      ] })
    ] });
    const rowEl = isGroup ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      "button",
      {
        type: "button",
        className: "dui-step-row dui-step-row-btn",
        "data-status": status === "active" && depth > 0 ? "active" : status === "blocked" ? "blocked" : void 0,
        "aria-expanded": !collapsed,
        onClick: () => toggleCollapse(task.id),
        children: rowInner
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-step-row", "data-status": status, children: rowInner });
    const renderedKids = kids.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-collapse", "data-open": !collapsed ? "true" : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-collapse-body", children: parallelKids ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-step-parallel-grid", children: kids.map((child, idx) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-lane", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-lane-caption", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(BranchIcon, { size: 10 }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: locale === "en" ? `Branch ${idx + 1}` : `\u5206\u652F ${idx + 1}` })
      ] }),
      renderTask(child, depth + 1, true)
    ] }, child.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-step-children", children: kids.map((child) => renderTask(child, depth + 1, false)) }) }) }) : null;
    if (inParallelLane) {
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
        rowEl,
        renderedKids
      ] }, task.id);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-group", children: [
      rowEl,
      renderedKids
    ] }, task.id);
  };
  const stepsLabel = locale === "en" ? `${leafCounts.allDone}/${leafCounts.allTotal} steps` : `${leafCounts.allDone}/${leafCounts.allTotal} \u6B65`;
  const isCompactCollapsed = collapsible && outerCollapsed;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
    "div",
    {
      className: className ? `dui-step-wrap ${className}` : "dui-step-wrap",
      "data-collapsed": isCompactCollapsed ? "true" : void 0,
      role: "region",
      "aria-label": headingTitle,
      children: isCompactCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
        "button",
        {
          type: "button",
          className: "dui-step-compact-strip",
          "aria-expanded": false,
          onClick: handleToggleOuter,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-step-overview-left", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-caret", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ChevronRightIcon2, { size: 12 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-compact-title", title: headingTitle, children: headingTitle }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-compact-sep", "aria-hidden": "true", children: "\xB7" }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-step-overview-stat dui-num", children: [
                stepsLabel,
                " \xB7 ",
                overallPct,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
              "span",
              {
                className: "dui-progress-track dui-progress-track-inline",
                role: "progressbar",
                "aria-valuemin": 0,
                "aria-valuemax": 100,
                "aria-valuenow": overallPct,
                "aria-label": headingTitle,
                children: PROGRESS_PARTS.map((part) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                  "span",
                  {
                    className: "dui-progress-seg",
                    "data-part": part,
                    style: { width: `${Math.max(0, Math.min(1, rootMeasure.parts[part])) * 100}%` }
                  },
                  part
                ))
              }
            )
          ]
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-overview", children: [
          collapsible ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "button",
            {
              type: "button",
              className: "dui-step-overview-toggle",
              "aria-expanded": true,
              onClick: handleToggleOuter,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-step-overview-left", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-caret", "data-open": "true", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ChevronRightIcon2, { size: 12 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-plan-title", title: headingTitle, children: headingTitle })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-step-overview-stat dui-num", children: [
                  stepsLabel,
                  " \xB7 ",
                  overallPct,
                  "%"
                ] })
              ]
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dui-step-overview-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-step-plan-title", title: headingTitle, children: headingTitle }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dui-step-overview-stat dui-num", children: [
              stepsLabel,
              " \xB7 ",
              overallPct,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "div",
            {
              className: "dui-progress-track",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": overallPct,
              "aria-label": headingTitle,
              children: [
                PROGRESS_PARTS.map((part) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                  "span",
                  {
                    className: "dui-progress-seg",
                    "data-part": part,
                    style: { width: `${Math.max(0, Math.min(1, rootMeasure.parts[part])) * 100}%` }
                  },
                  part
                )),
                (rootMeasure.status === "active" || running) && shimmerWidth > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dui-progress-shimmer", style: { width: `${shimmerWidth * 100}%` } })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-collapse", "data-open": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-collapse-body", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dui-step-list", role: "tree", "aria-label": headingTitle, children: roots.map((root) => renderTask(root, 0, false)) }) }) })
      ] })
    }
  );
}

// packages/dsh-app-ui/src/VoiceButton.tsx
var import_react14 = require("react");

// packages/dsh-app-ui/src/wav.ts
var TARGET_SAMPLE_RATE2 = 16e3;
var MIN_DURATION_SECONDS2 = 0.25;
function downsampleFloat322(input, inputRate, targetRate = TARGET_SAMPLE_RATE2) {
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
function encodePcm16Wav2(samples, sampleRate = TARGET_SAMPLE_RATE2) {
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
function uint8ToBase642(bytes) {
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
function concatFloat322(chunks) {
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
async function startBrowserVoiceRecording(onLevel) {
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
      const merged = concatFloat322(chunks);
      const downsampled = downsampleFloat322(merged, sampleRate, TARGET_SAMPLE_RATE2);
      const durationSeconds = downsampled.length / TARGET_SAMPLE_RATE2;
      if (durationSeconds < MIN_DURATION_SECONDS2) {
        throw new Error("RECORDING_TOO_SHORT");
      }
      const wav = encodePcm16Wav2(downsampled, TARGET_SAMPLE_RATE2);
      return {
        audioBase64: uint8ToBase642(wav),
        durationSeconds,
        byteLength: wav.byteLength
      };
    }
  };
}

// packages/dsh-app-ui/src/VoiceButton.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
var HOLD_THRESHOLD_MS2 = 320;
var ERROR_AUTO_CLEAR_MS2 = 2800;
var BAR_MULTIPLIERS = [0.55, 0.95, 0.72, 1, 0.6];
function getGlobalStt(override) {
  if (override) return override;
  if (typeof globalThis === "undefined") return void 0;
  const g = globalThis;
  return g.DSHApp?.stt;
}
function extractTranscriptText(res) {
  if (!res || typeof res !== "object") return "";
  const rec = res;
  const nested = rec.value && typeof rec.value === "object" ? rec.value : null;
  const text = rec.text ?? rec.transcript ?? nested?.text ?? nested?.transcript ?? "";
  return typeof text === "string" ? text.trim() : "";
}
function VoiceButton({
  onTranscript,
  transcribeAudio,
  sttHelper,
  available,
  disabled = false,
  compact = false,
  iconOnly = false,
  mode = "hybrid",
  locale = "zh",
  className
}) {
  const [phase, setPhase] = (0, import_react14.useState)("idle");
  const [recordStyle, setRecordStyle] = (0, import_react14.useState)("hold");
  const [level, setLevel] = (0, import_react14.useState)(0);
  const [elapsedSec, setElapsedSec] = (0, import_react14.useState)(0);
  const [errorState, setErrorState] = (0, import_react14.useState)(null);
  const handleRef = (0, import_react14.useRef)(null);
  const phaseRef = (0, import_react14.useRef)("idle");
  const recordStyleRef = (0, import_react14.useRef)("hold");
  const pressStartedAtRef = (0, import_react14.useRef)(0);
  const recStartedAtRef = (0, import_react14.useRef)(0);
  const releasedDuringStartRef = (0, import_react14.useRef)("none");
  const timerRef = (0, import_react14.useRef)(null);
  const levelTimerRef = (0, import_react14.useRef)(null);
  const errorTimerRef = (0, import_react14.useRef)(null);
  phaseRef.current = phase;
  recordStyleRef.current = recordStyle;
  const resolvedStt = getGlobalStt(sttHelper);
  const hasHelperMic = Boolean(resolvedStt?.recordStart && resolvedStt?.recordStop);
  const hasSdkStartRecording = Boolean(resolvedStt?.startRecording);
  const hasBrowserFallback = typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia) && Boolean(transcribeAudio || resolvedStt?.transcribe);
  const canUseSpeech = available !== void 0 ? available : hasHelperMic || hasSdkStartRecording || hasBrowserFallback;
  const clearTimers = (0, import_react14.useCallback)(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (levelTimerRef.current !== null) {
      window.clearInterval(levelTimerRef.current);
      levelTimerRef.current = null;
    }
  }, []);
  const clearErrorTimer = (0, import_react14.useCallback)(() => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
  }, []);
  const showInlineError = (0, import_react14.useCallback)(
    (short, detail) => {
      clearErrorTimer();
      setErrorState({ short, detail: detail || short });
      setPhase("error");
      errorTimerRef.current = window.setTimeout(() => {
        setErrorState(null);
        setPhase((cur) => cur === "error" ? "idle" : cur);
      }, ERROR_AUTO_CLEAR_MS2);
    },
    [clearErrorTimer]
  );
  (0, import_react14.useEffect)(() => {
    return () => {
      clearTimers();
      clearErrorTimer();
      void handleRef.current?.cancel().catch(() => {
      });
      handleRef.current = null;
    };
  }, [clearTimers, clearErrorTimer]);
  const startUnifiedRecording = (0, import_react14.useCallback)(async () => {
    const stt = getGlobalStt(sttHelper);
    if (stt?.recordStart && stt?.recordStop) {
      const startRes = await stt.recordStart();
      if (startRes && startRes.ok === false) {
        throw new Error("HELPER_MIC_START_FAILED");
      }
      if (stt.recordLevel) {
        levelTimerRef.current = window.setInterval(() => {
          void stt.recordLevel?.().then((lv) => {
            if (lv && typeof lv.level === "number") {
              setLevel(Math.max(0, Math.min(1, lv.level)));
            }
          }).catch(() => {
          });
        }, 100);
      }
      return {
        stop: async () => {
          const res = await stt.recordStop({ transcribe: !transcribeAudio });
          const directText = extractTranscriptText(res);
          if (directText) return directText;
          if (res?.wavBase64 && transcribeAudio) {
            return (await transcribeAudio(res.wavBase64)).trim();
          }
          if (res?.wavBase64 && stt.transcribe) {
            return extractTranscriptText(await stt.transcribe({ wavBase64: res.wavBase64 }));
          }
          if (res?.durationMs !== void 0 && res.durationMs < 250) {
            throw new Error("RECORDING_TOO_SHORT");
          }
          return "";
        },
        cancel: async () => {
          await stt.recordCancel?.().catch(() => {
          });
        }
      };
    }
    if (stt?.startRecording && !transcribeAudio) {
      const sdkHandle = await stt.startRecording({
        onLevel: (rms) => setLevel(Math.max(0, Math.min(1, rms)))
      });
      return {
        stop: async () => extractTranscriptText(await sdkHandle.stop()),
        cancel: async () => {
          await sdkHandle.cancel().catch(() => {
          });
        }
      };
    }
    const browserRec = await startBrowserVoiceRecording((rms) => {
      setLevel(rms);
    });
    return {
      stop: async () => {
        const wav = await browserRec.stop();
        if (transcribeAudio) {
          return (await transcribeAudio(wav.audioBase64)).trim();
        }
        if (stt?.transcribe) {
          return extractTranscriptText(await stt.transcribe({ wavBase64: wav.audioBase64 }));
        }
        throw new Error("SPEECH_UNAVAILABLE");
      },
      cancel: async () => {
        browserRec.cancel();
      }
    };
  }, [sttHelper, transcribeAudio]);
  const finishRecording = (0, import_react14.useCallback)(async () => {
    clearTimers();
    const handle = handleRef.current;
    handleRef.current = null;
    if (!handle) {
      setPhase("idle");
      setElapsedSec(0);
      setLevel(0);
      return;
    }
    setPhase("transcribing");
    setLevel(0);
    try {
      const text = (await handle.stop()).trim();
      if (!text) {
        showInlineError(locale === "en" ? "No speech detected" : "\u672A\u8BC6\u522B\u5230\u8BED\u97F3");
      } else {
        setErrorState(null);
        setPhase("idle");
        onTranscript(text);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === "RECORDING_TOO_SHORT") {
        showInlineError(locale === "en" ? "Too short" : "\u8BF4\u8BDD\u65F6\u95F4\u8FC7\u77ED");
      } else if (msg === "SPEECH_UNAVAILABLE") {
        showInlineError(locale === "en" ? "Voice unavailable" : "\u8BED\u97F3\u4E0D\u53EF\u7528");
      } else {
        showInlineError(locale === "en" ? "Transcription failed" : "\u8BED\u97F3\u8BC6\u522B\u5931\u8D25", msg);
      }
    } finally {
      setElapsedSec(0);
    }
  }, [clearTimers, locale, onTranscript, showInlineError]);
  const cancelRecording = (0, import_react14.useCallback)(() => {
    clearTimers();
    clearErrorTimer();
    if (phaseRef.current === "starting") {
      releasedDuringStartRef.current = "cancel";
    }
    const handle = handleRef.current;
    handleRef.current = null;
    if (handle) {
      void handle.cancel().catch(() => {
      });
    }
    setErrorState(null);
    setPhase("idle");
    setLevel(0);
    setElapsedSec(0);
  }, [clearErrorTimer, clearTimers]);
  const beginRecording = (0, import_react14.useCallback)(
    async (initialStyle) => {
      if (disabled || !canUseSpeech) return;
      if (phaseRef.current !== "idle" && phaseRef.current !== "error") return;
      clearErrorTimer();
      setErrorState(null);
      setLevel(0);
      setElapsedSec(0);
      setRecordStyle(initialStyle);
      recordStyleRef.current = initialStyle;
      releasedDuringStartRef.current = "none";
      pressStartedAtRef.current = Date.now();
      setPhase("starting");
      try {
        const handle = await startUnifiedRecording();
        const pendingAction = releasedDuringStartRef.current;
        releasedDuringStartRef.current = "none";
        if (pendingAction === "cancel") {
          clearTimers();
          await handle.cancel().catch(() => {
          });
          setPhase("idle");
          return;
        }
        handleRef.current = handle;
        recStartedAtRef.current = Date.now();
        if (pendingAction === "finish") {
          await finishRecording();
          return;
        }
        if (pendingAction === "lock") {
          setRecordStyle("locked");
          recordStyleRef.current = "locked";
        }
        setPhase("recording");
        timerRef.current = window.setInterval(() => {
          setElapsedSec((Date.now() - recStartedAtRef.current) / 1e3);
        }, 100);
      } catch (err) {
        clearTimers();
        releasedDuringStartRef.current = "none";
        const msg = err instanceof Error ? err.message : String(err);
        if (/Permission|NotAllowed|denied/i.test(msg)) {
          showInlineError(locale === "en" ? "Mic denied" : "\u9EA6\u514B\u98CE\u65E0\u6743\u9650", msg);
        } else {
          showInlineError(locale === "en" ? "Mic unavailable" : "\u9EA6\u514B\u98CE\u4E0D\u53EF\u7528", msg);
        }
      }
    },
    [canUseSpeech, clearErrorTimer, clearTimers, disabled, finishRecording, locale, showInlineError, startUnifiedRecording]
  );
  (0, import_react14.useEffect)(() => {
    if (phase !== "recording" || recordStyle !== "locked") return void 0;
    const onGlobalKey = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        cancelRecording();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [phase, recordStyle, cancelRecording]);
  const handlePointerDown = (0, import_react14.useCallback)(
    (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      event.preventDefault();
      if (disabled || !canUseSpeech || phaseRef.current === "transcribing") return;
      if (phaseRef.current === "recording" && recordStyleRef.current === "locked") {
        void finishRecording();
        return;
      }
      if (phaseRef.current === "starting" && recordStyleRef.current === "locked") {
        cancelRecording();
        return;
      }
      if (mode === "toggle") {
        void beginRecording("locked");
        return;
      }
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
      }
      void beginRecording("hold");
    },
    [beginRecording, cancelRecording, canUseSpeech, disabled, finishRecording, mode]
  );
  const handlePointerUp = (0, import_react14.useCallback)(
    (event) => {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
      }
      if (mode === "toggle" || recordStyleRef.current === "locked") return;
      const heldMs = Date.now() - pressStartedAtRef.current;
      if (phaseRef.current === "starting") {
        if (mode === "hybrid" && heldMs < HOLD_THRESHOLD_MS2) {
          releasedDuringStartRef.current = "lock";
          setRecordStyle("locked");
          recordStyleRef.current = "locked";
        } else {
          releasedDuringStartRef.current = "cancel";
        }
        return;
      }
      if (phaseRef.current === "recording") {
        if (mode === "hybrid" && heldMs < HOLD_THRESHOLD_MS2) {
          setRecordStyle("locked");
          recordStyleRef.current = "locked";
        } else {
          void finishRecording();
        }
      }
    },
    [finishRecording, mode]
  );
  const handleKeyDown = (0, import_react14.useCallback)(
    (event) => {
      if (event.key === "Escape" && (phaseRef.current === "recording" || phaseRef.current === "starting")) {
        event.preventDefault();
        cancelRecording();
        return;
      }
      if ((event.key === " " || event.key === "Enter") && !event.repeat) {
        event.preventDefault();
        if (phaseRef.current === "recording") {
          void finishRecording();
        } else if (phaseRef.current === "idle" || phaseRef.current === "error") {
          void beginRecording(mode === "hold" ? "hold" : "locked");
        }
      }
    },
    [beginRecording, cancelRecording, finishRecording, mode]
  );
  const handleKeyUp = (0, import_react14.useCallback)(
    (event) => {
      if (mode === "hold" && (event.key === " " || event.key === "Enter")) {
        event.preventDefault();
        if (phaseRef.current === "recording") {
          void finishRecording();
        }
      }
    },
    [finishRecording, mode]
  );
  const isLocked = phase === "recording" && recordStyle === "locked";
  const isHold = phase === "recording" && recordStyle === "hold";
  const capsuleState = !canUseSpeech ? "unavailable" : phase === "recording" ? isLocked ? "recording-locked" : "recording" : phase;
  const idleLabel = locale === "en" ? mode === "hold" ? "Hold to speak" : mode === "toggle" ? "Voice" : "Tap or hold" : mode === "hold" ? "\u6309\u4F4F\u8BF4\u8BDD" : mode === "toggle" ? "\u70B9\u51FB\u8BF4\u8BDD" : "\u6309\u4F4F/\u70B9\u6309\u8BF4\u8BDD";
  const tooltip = !canUseSpeech ? locale === "en" ? "Voice input unavailable" : "\u8BED\u97F3\u8F93\u5165\u6682\u4E0D\u53EF\u7528" : phase === "error" && errorState ? errorState.detail : isLocked ? locale === "en" ? "Click to finish (Esc cancels)" : "\u70B9\u51FB\u5B8C\u6210\uFF08Esc \u53D6\u6D88\uFF09" : isHold ? locale === "en" ? "Release to transcribe" : "\u677E\u5F00\u5B8C\u6210\u8BC6\u522B" : locale === "en" ? "Hold to speak or tap to lock recording" : "\u6309\u4F4F\u8BF4\u8BDD\u677E\u5F00\u5B8C\u6210\uFF0C\u6216\u8F7B\u70B9\u5F00\u542F\u8FDE\u7EED\u5F55\u97F3";
  const rootClasses = [
    "dui-voice-capsule",
    compact ? "dui-voice-capsule-compact" : "",
    iconOnly && phase === "idle" ? "dui-voice-capsule-icon" : "",
    className || ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: rootClasses, "data-state": capsuleState, title: tooltip, children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "button",
      {
        type: "button",
        className: "dui-voice-main",
        disabled: disabled || !canUseSpeech || phase === "transcribing",
        "aria-label": tooltip,
        "aria-pressed": phase === "recording",
        onPointerDown: handlePointerDown,
        onPointerUp: handlePointerUp,
        onPointerCancel: () => {
          if (recordStyleRef.current !== "locked") cancelRecording();
        },
        onKeyDown: handleKeyDown,
        onKeyUp: handleKeyUp,
        children: phase === "starting" || phase === "transcribing" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(QuietSpinner2, { size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-text", children: phase === "starting" ? locale === "en" ? "Starting\u2026" : "\u51C6\u5907\u4E2D\u2026" : locale === "en" ? "Transcribing\u2026" : "\u8BC6\u522B\u4E2D\u2026" })
        ] }) : phase === "recording" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          isLocked ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-stop-dot", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(StopIcon2, { size: 8 }) }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-rec-dot", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-bars", "aria-hidden": "true", children: BAR_MULTIPLIERS.map((mult, idx) => {
            const px = Math.round(4 + Math.min(1, level * mult + 0.14) * 10);
            return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-bar", style: { height: `${px}px` } }, idx);
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "dui-voice-timer dui-num", children: [
            elapsedSec.toFixed(1),
            "s"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-hint", children: isLocked ? locale === "en" ? "Done" : "\u70B9\u51FB\u5B8C\u6210" : locale === "en" ? "Release" : "\u677E\u5F00\u5B8C\u6210" })
        ] }) : phase === "error" && errorState ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(AlertCircleIcon, { size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-text", role: "alert", children: errorState.short })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(MicIcon2, { size: 14 }),
          !iconOnly && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dui-voice-text", children: !canUseSpeech ? locale === "en" ? "No mic" : "\u8BED\u97F3\u4E0D\u53EF\u7528" : idleLabel })
        ] })
      }
    ),
    isLocked && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "button",
      {
        type: "button",
        className: "dui-voice-cancel",
        "aria-label": locale === "en" ? "Cancel recording" : "\u53D6\u6D88\u5F55\u97F3",
        title: locale === "en" ? "Cancel recording" : "\u53D6\u6D88\u5F55\u97F3",
        onClick: (e) => {
          e.stopPropagation();
          cancelRecording();
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CloseIcon2, { size: 11 })
      }
    )
  ] });
}

// packages/dsh-app-ui/src/AgentOutputView.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
function stripSystemReminders(text, options) {
  let out = String(text ?? "");
  if (!out) return "";
  out = out.replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi, "").replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi, "").replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi, "").replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi, "").replace(/<system-reminder\b[^>]*>[\s\S]*$/gi, "").replace(/<skill_content\b[^>]*>[\s\S]*$/gi, "").replace(/<command-message\b[^>]*>[\s\S]*$/gi, "").replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi, "");
  if (options?.unwrapUserWrapper !== false) {
    const match = /(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(out);
    if (match && match[1].trim().length > 0) {
      out = match[1];
    }
  }
  return out.replace(/\n{3,}/g, "\n\n").trim();
}
function stringifyStructuredField(value) {
  if (value === void 0 || value === null || value === "") return void 0;
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}
function normalizeToolStatus(raw, isError) {
  if (isError) return "error";
  const s = typeof raw === "string" ? raw.toLowerCase().trim() : "";
  if (s === "running" || s === "pending" || s === "in_progress" || s === "executing") return "running";
  if (s === "error" || s === "failed" || s === "rejected") return "error";
  return "done";
}
function deriveToolSummary(name, inputObj) {
  return liveToolDetail(name, inputObj);
}
function isRawJsonSummary(text) {
  if (!text) return false;
  const t = text.trim();
  return t.startsWith("{") && (t.endsWith("}") || /"(?:code|description|script|source)"\s*:/.test(t));
}
function normalizeSubCallRecord(raw, fallbackId) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const s = raw;
  const name = typeof s.name === "string" && s.name.trim() || typeof s.toolName === "string" && s.toolName.trim() || typeof s.tool === "string" && s.tool.trim() || "tool";
  const id = typeof s.id === "string" && s.id || typeof s.callId === "string" && s.callId || typeof s.toolCallId === "string" && s.toolCallId || fallbackId;
  const rawInput = s.input ?? s.args ?? s.arguments;
  const rawOutput = s.output ?? s.result ?? s.content ?? s.error;
  const durationRaw = s.durationMs ?? s.duration_ms ?? s.elapsedMs;
  const durationMs = typeof durationRaw === "number" && Number.isFinite(durationRaw) && durationRaw >= 0 ? durationRaw : void 0;
  const inputStr = rawInput !== void 0 ? stringifyStructuredField(rawInput) : void 0;
  const outputStr = rawOutput !== void 0 ? stringifyStructuredField(rawOutput) : void 0;
  const summary = typeof s.summary === "string" && s.summary.trim() || deriveToolSummary(name, rawInput);
  return {
    id,
    name,
    ...summary ? { summary } : {},
    ...inputStr !== void 0 ? { input: inputStr } : {},
    ...outputStr !== void 0 ? { output: outputStr } : {},
    status: normalizeToolStatus(s.status, Boolean(s.isError ?? s.is_error ?? s.error)),
    ...durationMs !== void 0 ? { durationMs } : {}
  };
}
function normalizeSubCallList(raw, parentId) {
  if (!Array.isArray(raw) || raw.length === 0) return void 0;
  const out = [];
  raw.forEach((item, idx) => {
    const sc = normalizeSubCallRecord(item, `${parentId}-sub-${idx}`);
    if (sc) out.push(sc);
  });
  return out.length > 0 ? out : void 0;
}
function mergeSubCallLists(existing, incoming) {
  if (!existing || existing.length === 0) return incoming;
  if (!incoming || incoming.length === 0) return existing;
  const byId = /* @__PURE__ */ new Map();
  const merged = [];
  for (const item of existing) {
    const copy = { ...item };
    byId.set(copy.id, copy);
    merged.push(copy);
  }
  for (const item of incoming) {
    const cur = byId.get(item.id);
    if (!cur) {
      const copy = { ...item };
      byId.set(copy.id, copy);
      merged.push(copy);
    } else {
      if (cur.name === "tool" && item.name && item.name !== "tool") cur.name = item.name;
      if (!cur.summary && item.summary) cur.summary = item.summary;
      if (!cur.input && item.input) cur.input = item.input;
      if (item.output && !cur.output) cur.output = item.output;
      if (cur.durationMs === void 0 && item.durationMs !== void 0) cur.durationMs = item.durationMs;
      if (item.status === "error") cur.status = "error";
      else if (cur.status !== "error" && item.status === "done") cur.status = "done";
    }
  }
  return merged;
}
function normalizeToolRecord(raw, fallbackId) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const t = raw;
  const fnObj = t.function && typeof t.function === "object" && !Array.isArray(t.function) ? t.function : null;
  const name = typeof t.name === "string" && t.name.trim() || typeof t.toolName === "string" && t.toolName.trim() || typeof fnObj?.name === "string" && fnObj.name.trim() || "tool";
  const id = typeof t.id === "string" && t.id || typeof t.callId === "string" && t.callId || typeof t.toolCallId === "string" && t.toolCallId || typeof t.tool_call_id === "string" && t.tool_call_id || fallbackId;
  const rawInput = t.input ?? t.args ?? t.arguments ?? fnObj?.arguments;
  const rawOutput = t.output ?? t.result ?? t.content ?? t.error;
  const durationRaw = t.durationMs ?? t.duration_ms ?? t.elapsedMs;
  const durationMs = typeof durationRaw === "number" && Number.isFinite(durationRaw) && durationRaw >= 0 ? durationRaw : void 0;
  const inputStr = rawInput !== void 0 ? stringifyStructuredField(rawInput) : void 0;
  const outputStr = rawOutput !== void 0 ? stringifyStructuredField(rawOutput) : void 0;
  const explicitCode = typeof t.code === "string" && t.code.trim().length > 0 ? t.code.replace(/\r\n/g, "\n") : void 0;
  const rawSummary = typeof t.summary === "string" && t.summary.trim() ? t.summary.trim() : void 0;
  const subCalls = normalizeSubCallList(t.subCalls ?? t.sub_calls ?? t.ptcSubCalls ?? t.children, id);
  let code = explicitCode;
  let summary = rawSummary && !isRawJsonSummary(rawSummary) ? rawSummary : void 0;
  if (activityOf(name) === "code") {
    const ptc = parsePtcRunCodePayload({
      name,
      summary: rawSummary,
      input: inputStr,
      code: explicitCode
    });
    if (!code && ptc.code) code = ptc.code;
    if (!summary && ptc.description) summary = ptc.description;
  }
  if (!summary) {
    summary = deriveToolSummary(name, rawInput);
  }
  return {
    id,
    name,
    ...summary ? { summary } : {},
    status: normalizeToolStatus(t.status, Boolean(t.isError ?? t.is_error ?? t.error)),
    ...durationMs !== void 0 ? { durationMs } : {},
    ...inputStr !== void 0 ? { input: inputStr } : {},
    ...outputStr !== void 0 ? { output: outputStr } : {},
    ...code !== void 0 ? { code } : {},
    ...subCalls ? { subCalls } : {}
  };
}
function mergeToolTraceInPlace(existing, incoming) {
  if ((existing.name === "tool" || !existing.name) && incoming.name && incoming.name !== "tool") {
    existing.name = incoming.name;
  }
  if ((!existing.summary || isRawJsonSummary(existing.summary)) && incoming.summary && !isRawJsonSummary(incoming.summary)) {
    existing.summary = incoming.summary;
  }
  if (!existing.input && incoming.input) existing.input = incoming.input;
  if (!existing.output && incoming.output) existing.output = incoming.output;
  if (!existing.code && incoming.code) existing.code = incoming.code;
  if (existing.durationMs === void 0 && incoming.durationMs !== void 0) {
    existing.durationMs = incoming.durationMs;
  }
  if (incoming.status === "error") {
    existing.status = "error";
  } else if (existing.status !== "error" && incoming.status === "done") {
    existing.status = "done";
  }
  const mergedSubs = mergeSubCallLists(existing.subCalls, incoming.subCalls);
  if (mergedSubs && mergedSubs.length > 0) {
    existing.subCalls = mergedSubs;
  }
  if (activityOf(existing.name) === "code") {
    const ptc = parsePtcRunCodePayload(existing);
    if (!existing.code && ptc.code) existing.code = ptc.code;
    if ((!existing.summary || isRawJsonSummary(existing.summary)) && ptc.description) {
      existing.summary = ptc.description;
    }
  }
}
function normalizeContextInjectionList(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return [];
  const out = [];
  raw.forEach((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return;
    const rec = item;
    const content = typeof rec.content === "string" ? rec.content.trim() : "";
    const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : "";
    if (!content && !label) return;
    const tags = Array.isArray(rec.tags) ? rec.tags.filter((t) => typeof t === "string" && t.trim().length > 0) : void 0;
    out.push({
      id: typeof rec.id === "string" && rec.id || `ctx-rec-${idx}`,
      label: label || (tags?.[0] ?? "context"),
      ...tags && tags.length > 0 ? { tags } : {},
      content
    });
  });
  return out;
}
function mergeContextInjections(existing, incoming) {
  if (incoming.length === 0) return existing;
  const seen = new Set(existing.map((c) => `${c.label}::${c.content}`));
  const next = [...existing];
  for (const item of incoming) {
    const key = `${item.label}::${item.content}`;
    if (!seen.has(key)) {
      seen.add(key);
      next.push(item);
    }
  }
  return next;
}
function normalizeVisualList(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return void 0;
  const out = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const v = item;
    const kind = v.kind;
    if ((kind === "svg" || kind === "html" || kind === "diagram" || kind === "chart" || kind === "dsh-ui") && typeof v.content === "string") {
      out.push({
        kind,
        content: v.content,
        ...typeof v.title === "string" ? { title: v.title } : {},
        ...typeof v.caption === "string" ? { caption: v.caption } : {},
        ...typeof v.aspectRatio === "string" ? { aspectRatio: v.aspectRatio } : {},
        ...typeof v.height === "number" ? { height: v.height } : {},
        ...typeof v.rawLanguage === "string" ? { rawLanguage: v.rawLanguage } : {},
        ...typeof v.closed === "boolean" ? { closed: v.closed } : {}
      });
    }
  }
  return out.length > 0 ? out : void 0;
}
function normalizeAgentSessionMessages(records) {
  const result = [];
  const toolIndexById = /* @__PURE__ */ new Map();
  let pendingContextInjections = [];
  records.forEach((rec, idx) => {
    if (!rec || typeof rec !== "object") return;
    const rawRole = typeof rec.role === "string" ? rec.role.toLowerCase().trim() : "";
    const isMeta = Boolean(rec.isMeta ?? rec.is_meta ?? rec.meta);
    if (rawRole === "tool" || rawRole === "tool_result") {
      const callId = typeof rec.toolCallId === "string" && rec.toolCallId || typeof rec.tool_call_id === "string" && rec.tool_call_id || typeof rec.tool_use_id === "string" && rec.tool_use_id || typeof rec.callId === "string" && rec.callId || "";
      const matched = callId ? toolIndexById.get(callId) : void 0;
      if (matched) {
        const outputStr = stringifyStructuredField(rec.output ?? rec.content ?? rec.result ?? rec.text);
        if (outputStr) matched.output = outputStr;
        if (rec.isError || rec.is_error || rec.error) matched.status = "error";
        else if (matched.status === "running") matched.status = "done";
        const dur = rec.durationMs ?? rec.duration_ms;
        if (typeof dur === "number" && Number.isFinite(dur) && dur >= 0) matched.durationMs = dur;
        const extraSubs = normalizeSubCallList(
          rec.subCalls ?? rec.sub_calls ?? rec.ptcSubCalls,
          matched.id
        );
        if (extraSubs) {
          matched.subCalls = mergeSubCallLists(matched.subCalls, extraSubs);
        }
      }
      return;
    }
    if (rawRole !== "user" && rawRole !== "assistant" && rawRole !== "system") return;
    const textParts = [];
    const reasoningParts = [];
    const seenReasoning = /* @__PURE__ */ new Set();
    const tools = [];
    const msgToolById = /* @__PURE__ */ new Map();
    const pushReasoning = (raw) => {
      const trimmed = raw.trim();
      if (!trimmed || seenReasoning.has(trimmed)) return;
      seenReasoning.add(trimmed);
      reasoningParts.push(trimmed);
    };
    const upsertTool = (normalized) => {
      const existing = msgToolById.get(normalized.id);
      if (existing) {
        mergeToolTraceInPlace(existing, normalized);
      } else {
        tools.push(normalized);
        msgToolById.set(normalized.id, normalized);
        toolIndexById.set(normalized.id, normalized);
      }
    };
    const topReasoningDurRaw = rec.reasoningDurationMs ?? rec.reasoning_duration_ms;
    let reasoningDurationMs = typeof topReasoningDurRaw === "number" && Number.isFinite(topReasoningDurRaw) && topReasoningDurRaw >= 0 ? topReasoningDurRaw : void 0;
    const topText = typeof rec.text === "string" ? rec.text : "";
    const hasTopText = topText.trim().length > 0;
    if (hasTopText) {
      textParts.push(topText);
    }
    if (typeof rec.content === "string") {
      if (!hasTopText && rec.content.length > 0) {
        textParts.push(rec.content);
      }
    } else if (Array.isArray(rec.content)) {
      rec.content.forEach((part, pIdx) => {
        if (typeof part === "string") {
          if (!hasTopText && part.length > 0) textParts.push(part);
          return;
        }
        if (!part || typeof part !== "object") return;
        const block = part;
        const bType = typeof block.type === "string" ? block.type.toLowerCase() : "";
        if (bType === "text" || bType === "output_text" || bType === "input_text") {
          if (!hasTopText && typeof block.text === "string" && block.text.length > 0) {
            textParts.push(block.text);
          }
        } else if (bType === "thinking" || bType === "reasoning") {
          const rText = typeof block.thinking === "string" && block.thinking || typeof block.reasoning === "string" && block.reasoning || typeof block.text === "string" && block.text || "";
          if (rText) pushReasoning(rText);
          const rDur = block.durationMs ?? block.duration_ms;
          if (reasoningDurationMs === void 0 && typeof rDur === "number" && Number.isFinite(rDur) && rDur >= 0) {
            reasoningDurationMs = rDur;
          }
        } else if (bType === "tool_use" || bType === "tool-call" || bType === "tool_call") {
          const normalized = normalizeToolRecord(block, `tool-${idx}-${pIdx}`);
          if (normalized) upsertTool(normalized);
        } else if (bType === "tool_result" || bType === "tool-result") {
          const callId = typeof block.tool_use_id === "string" && block.tool_use_id || typeof block.toolCallId === "string" && block.toolCallId || typeof block.tool_call_id === "string" && block.tool_call_id || "";
          const target = callId ? toolIndexById.get(callId) : void 0;
          if (target) {
            const outStr = stringifyStructuredField(block.output ?? block.content ?? block.result);
            if (outStr) target.output = outStr;
            if (block.is_error || block.isError) target.status = "error";
            else if (target.status === "running") target.status = "done";
            const dur = block.durationMs ?? block.duration_ms;
            if (typeof dur === "number" && Number.isFinite(dur) && dur >= 0) {
              target.durationMs = dur;
            }
            const extraSubs = normalizeSubCallList(
              block.subCalls ?? block.sub_calls ?? block.ptcSubCalls,
              target.id
            );
            if (extraSubs) {
              target.subCalls = mergeSubCallLists(target.subCalls, extraSubs);
            }
          }
        }
      });
    }
    const topReasoning = typeof rec.reasoning === "string" && rec.reasoning || typeof rec.thinking === "string" && rec.thinking || typeof rec.reasoning_content === "string" && rec.reasoning_content || typeof rec.reasoningContent === "string" && rec.reasoningContent || "";
    if (topReasoning.trim()) {
      const joinedExisting = reasoningParts.join("\n\n").trim();
      if (topReasoning.trim() !== joinedExisting) {
        pushReasoning(topReasoning);
      }
    }
    const rawToolsList = rec.tools ?? rec.toolCalls ?? rec.tool_calls;
    if (Array.isArray(rawToolsList)) {
      rawToolsList.forEach((rawTool, tIdx) => {
        const normalized = normalizeToolRecord(rawTool, `tool-${idx}-t${tIdx}`);
        if (normalized) upsertTool(normalized);
      });
    }
    const joinedRawText = textParts.join("\n");
    const explicitInjections = normalizeContextInjectionList(rec.contextInjections ?? rec.context_injections);
    const extractedInjections = extractContextInjectionsFromText(joinedRawText);
    const combinedInjections = mergeContextInjections(explicitInjections, extractedInjections);
    const cleanText = stripSystemReminders(joinedRawText, {
      unwrapUserWrapper: rawRole === "user"
    });
    const reasoning = reasoningParts.join("\n\n").trim() || void 0;
    const timeline = rec.timeline ?? rec.todoTimeline;
    const visuals = normalizeVisualList(rec.visuals);
    const error = typeof rec.error === "string" && rec.error.trim() ? rec.error.trim() : void 0;
    const streaming = Boolean(rec.streaming);
    const turnDurationRaw = rec.turnDurationMs ?? rec.turn_duration_ms;
    const turnDurationMs = typeof turnDurationRaw === "number" && Number.isFinite(turnDurationRaw) && turnDurationRaw >= 0 ? turnDurationRaw : void 0;
    const durationRaw = rec.durationMs ?? rec.duration_ms ?? rec.elapsedMs;
    const durationMs = typeof durationRaw === "number" && Number.isFinite(durationRaw) && durationRaw >= 0 ? durationRaw : void 0;
    if (rawRole === "user" || rawRole === "system") {
      if (combinedInjections.length > 0) {
        pendingContextInjections = mergeContextInjections(pendingContextInjections, combinedInjections);
      }
      if (isMeta || !cleanText) return;
    } else {
      const turnInjections = mergeContextInjections(pendingContextInjections, combinedInjections);
      pendingContextInjections = [];
      if (!cleanText && !reasoning && tools.length === 0 && turnInjections.length === 0 && !timeline && (!visuals || visuals.length === 0) && !error && !streaming) {
        return;
      }
      const createdRaw2 = rec.createdAt ?? rec.created_at ?? rec.timestamp;
      const createdAt2 = typeof createdRaw2 === "string" || typeof createdRaw2 === "number" ? createdRaw2 : void 0;
      const id2 = typeof rec.id === "string" && rec.id || typeof rec.messageId === "string" && rec.messageId || `msg-${idx}`;
      result.push({
        id: id2,
        role: "assistant",
        text: cleanText,
        ...createdAt2 !== void 0 ? { createdAt: createdAt2 } : {},
        ...streaming ? { streaming: true } : {},
        ...tools.length > 0 ? { tools } : {},
        ...turnInjections.length > 0 ? { contextInjections: turnInjections } : {},
        ...durationMs !== void 0 ? { durationMs } : {},
        ...turnDurationMs !== void 0 ? { turnDurationMs } : {},
        ...reasoningDurationMs !== void 0 ? { reasoningDurationMs } : {},
        ...timeline !== void 0 && timeline !== null ? { timeline } : {},
        ...visuals ? { visuals } : {},
        ...error ? { error } : {},
        ...reasoning ? { reasoning } : {},
        ...isMeta ? { isMeta: true } : {}
      });
      return;
    }
    const createdRaw = rec.createdAt ?? rec.created_at ?? rec.timestamp;
    const createdAt = typeof createdRaw === "string" || typeof createdRaw === "number" ? createdRaw : void 0;
    const id = typeof rec.id === "string" && rec.id || typeof rec.messageId === "string" && rec.messageId || `msg-${idx}`;
    result.push({
      id,
      role: rawRole,
      text: cleanText,
      ...createdAt !== void 0 ? { createdAt } : {},
      ...isMeta ? { isMeta: true } : {}
    });
  });
  return result;
}
function groupChatTurns(messages) {
  const entries = [];
  let assistantBuf = [];
  let pendingContextInjections = [];
  const flushAssistant = () => {
    if (assistantBuf.length === 0) return;
    const batch = assistantBuf;
    assistantBuf = [];
    const cleanedTexts = batch.map(
      (m) => stripSystemReminders(m.text, { unwrapUserWrapper: false })
    );
    const turnStreaming = batch.some((m) => Boolean(m.streaming));
    let lastNonEmptyTextIdx = -1;
    for (let i = cleanedTexts.length - 1; i >= 0; i -= 1) {
      if (cleanedTexts[i].length > 0) {
        lastNonEmptyTextIdx = i;
        break;
      }
    }
    const hasToolsAfterLastText = lastNonEmptyTextIdx >= 0 && batch.slice(lastNonEmptyTextIdx + 1).some((m) => Boolean(m.tools && m.tools.length > 0));
    const finalTextIdx = turnStreaming && hasToolsAfterLastText ? -1 : lastNonEmptyTextIdx;
    const workSteps = [];
    let turnTimeline = void 0;
    let turnError = void 0;
    let turnCreatedAt = void 0;
    let explicitTurnDurationMs = void 0;
    let firstTs = void 0;
    let lastTs = void 0;
    let msgDurationSum = 0;
    let msgDurationCount = 0;
    let toolDurationSum = 0;
    let hasToolDuration = false;
    const seenVisualKeys = /* @__PURE__ */ new Set();
    const finalVisuals = [];
    const seenContextKeys = /* @__PURE__ */ new Set();
    const pushContextItem = (item, keyPrefix, index) => {
      const dedupeKey = `${item.label}::${item.content}`;
      if (seenContextKeys.has(dedupeKey)) return;
      seenContextKeys.add(dedupeKey);
      workSteps.push({
        id: `${keyPrefix}:ctx:${item.id || index}`,
        kind: "context",
        item
      });
    };
    if (pendingContextInjections.length > 0) {
      pendingContextInjections.forEach((item, cIdx) => {
        pushContextItem(item, batch[0].id, cIdx);
      });
      pendingContextInjections = [];
    }
    const addVisuals = (list) => {
      if (!list) return;
      for (const vis of list) {
        const key = `${vis.kind}::${vis.title ?? ""}::${vis.content}`;
        if (!seenVisualKeys.has(key)) {
          seenVisualKeys.add(key);
          finalVisuals.push(vis);
        }
      }
    };
    batch.forEach((msg, idx) => {
      if (msg.createdAt !== void 0) {
        turnCreatedAt = msg.createdAt;
        const parsedTs = typeof msg.createdAt === "number" ? msg.createdAt : Date.parse(msg.createdAt);
        if (Number.isFinite(parsedTs)) {
          if (firstTs === void 0 || parsedTs < firstTs) firstTs = parsedTs;
          if (lastTs === void 0 || parsedTs > lastTs) lastTs = parsedTs;
        }
      }
      if (msg.timeline !== void 0 && msg.timeline !== null) turnTimeline = msg.timeline;
      if (msg.error) turnError = msg.error;
      if (typeof msg.turnDurationMs === "number" && Number.isFinite(msg.turnDurationMs) && msg.turnDurationMs >= 0) {
        explicitTurnDurationMs = explicitTurnDurationMs === void 0 ? msg.turnDurationMs : Math.max(explicitTurnDurationMs, msg.turnDurationMs);
      }
      if (typeof msg.durationMs === "number" && Number.isFinite(msg.durationMs) && msg.durationMs >= 0) {
        msgDurationSum += msg.durationMs;
        msgDurationCount += 1;
      }
      if (msg.contextInjections && msg.contextInjections.length > 0) {
        msg.contextInjections.forEach((item, cIdx) => {
          pushContextItem(item, msg.id, cIdx);
        });
      }
      const inlineInjections = extractContextInjectionsFromText(msg.text);
      if (inlineInjections.length > 0) {
        inlineInjections.forEach((item, cIdx) => {
          pushContextItem(item, `${msg.id}:inline`, cIdx);
        });
      }
      const cleanReasoning = msg.reasoning ? stripSystemReminders(msg.reasoning, { unwrapUserWrapper: false }) : "";
      if (cleanReasoning) {
        const hasToolsInMsg = Boolean(msg.tools && msg.tools.length > 0);
        workSteps.push({
          id: `${msg.id}:reasoning`,
          kind: "reasoning",
          text: cleanReasoning,
          streaming: Boolean(msg.streaming && !cleanedTexts[idx] && !hasToolsInMsg),
          ...typeof msg.reasoningDurationMs === "number" && Number.isFinite(msg.reasoningDurationMs) && msg.reasoningDurationMs >= 0 ? { durationMs: msg.reasoningDurationMs } : {}
        });
      }
      const cleanText = cleanedTexts[idx];
      if (cleanText && idx !== finalTextIdx) {
        workSteps.push({
          id: `${msg.id}:thought`,
          kind: "thought",
          text: cleanText,
          createdAt: msg.createdAt
        });
      }
      if (msg.tools && msg.tools.length > 0) {
        msg.tools.forEach((trace, tIdx) => {
          if (typeof trace.durationMs === "number" && Number.isFinite(trace.durationMs) && trace.durationMs >= 0) {
            toolDurationSum += trace.durationMs;
            hasToolDuration = true;
          }
          workSteps.push({
            id: `${msg.id}:tool:${trace.id || tIdx}`,
            kind: "tool",
            trace
          });
        });
      }
      if (idx === finalTextIdx) {
        addVisuals(msg.visuals);
      }
    });
    batch.forEach((msg, idx) => {
      if (idx !== finalTextIdx) addVisuals(msg.visuals);
    });
    const finalText = finalTextIdx >= 0 ? cleanedTexts[finalTextIdx] : "";
    const timestampSpanMs = firstTs !== void 0 && lastTs !== void 0 && lastTs > firstTs ? lastTs - firstTs : void 0;
    const turnDurationMs = explicitTurnDurationMs !== void 0 ? explicitTurnDurationMs : timestampSpanMs !== void 0 ? timestampSpanMs : msgDurationCount > 0 ? msgDurationSum : hasToolDuration ? toolDurationSum : void 0;
    if (!finalText && workSteps.length === 0 && turnTimeline === void 0 && finalVisuals.length === 0 && !turnError && !turnStreaming) {
      return;
    }
    entries.push({
      kind: "assistant-turn",
      id: batch[0].id,
      streaming: turnStreaming,
      ...turnError ? { error: turnError } : {},
      ...turnCreatedAt !== void 0 ? { createdAt: turnCreatedAt } : {},
      ...turnDurationMs !== void 0 ? { durationMs: turnDurationMs } : {},
      workSteps,
      ...turnTimeline !== void 0 ? { timeline: turnTimeline } : {},
      finalText,
      finalVisuals,
      messages: batch
    });
  };
  for (const msg of messages) {
    if (msg.role === "user") {
      const extracted = mergeContextInjections(
        msg.contextInjections ? [...msg.contextInjections] : [],
        extractContextInjectionsFromText(msg.text)
      );
      if (extracted.length > 0) {
        pendingContextInjections = mergeContextInjections(pendingContextInjections, extracted);
      }
      const clean = stripSystemReminders(msg.text, { unwrapUserWrapper: true });
      if (msg.isMeta || !clean) continue;
      flushAssistant();
      entries.push({ kind: "user", id: msg.id, message: msg, text: clean });
    } else if (msg.role === "system") {
      const extracted = mergeContextInjections(
        msg.contextInjections ? [...msg.contextInjections] : [],
        extractContextInjectionsFromText(msg.text)
      );
      if (extracted.length > 0) {
        pendingContextInjections = mergeContextInjections(pendingContextInjections, extracted);
      }
      const clean = stripSystemReminders(msg.text, { unwrapUserWrapper: false });
      if (msg.isMeta || !clean) continue;
      flushAssistant();
      entries.push({ kind: "system", id: msg.id, message: msg, text: clean });
    } else {
      assistantBuf.push(msg);
    }
  }
  flushAssistant();
  return entries;
}
function isToolTraceActive(trace) {
  if (trace.status === "running") return true;
  return Boolean(trace.subCalls?.some((sc) => sc.status === "running"));
}
function resolveActiveToolLiveActivity(activeTool, completedTools, locale) {
  const act = activityOf(activeTool.name);
  if (act === "code") {
    const ptc = parsePtcRunCodePayload(activeTool);
    const runningSub = activeTool.subCalls ? [...activeTool.subCalls].reverse().find((sc) => sc.status === "running") : void 0;
    if (runningSub) {
      const subAct = activityOf(runningSub.name);
      const detail3 = ptc.description || liveToolDetail(runningSub.name, runningSub.summary ?? runningSub.input);
      return {
        label: liveActivityLabel(subAct, detail3, false, completedTools, locale),
        activityKind: subAct
      };
    }
    const detail2 = ptc.description || liveToolDetail(activeTool.name, activeTool.summary ?? activeTool.input);
    return {
      label: liveActivityLabel("code", detail2, false, completedTools, locale),
      activityKind: "code"
    };
  }
  const detail = liveToolDetail(activeTool.name, activeTool.summary ?? activeTool.input);
  return {
    label: liveActivityLabel(act, detail, false, completedTools, locale),
    activityKind: act
  };
}
function formatElapsedMmSs(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function resolveLiveActivityInfo(activity, priorToolNames, locale) {
  if (!activity) {
    return {
      label: liveActivityLabel("thinking", void 0, false, priorToolNames, locale),
      activityKind: "thinking",
      showSubagentPill: false
    };
  }
  const subCount = Math.max(0, Number(activity.activeSubagents) || 0);
  const rawDetail = activity.detail?.trim() || void 0;
  if (activity.phase === "tool" && activity.toolName) {
    const actKind = activityOf(activity.toolName);
    const detail = liveToolDetail(activity.toolName, rawDetail) ?? rawDetail;
    return {
      label: liveActivityLabel(actKind, detail, false, priorToolNames, locale),
      activityKind: actKind,
      showSubagentPill: actKind !== "subagents" && subCount > 0
    };
  }
  if (activity.phase === "subagent" || subCount > 0) {
    const detail = rawDetail || (subCount > 0 ? locale === "en" ? `${subCount} active` : `${subCount} \u4E2A\u5E76\u884C` : void 0);
    return {
      label: liveActivityLabel("subagents", detail, false, priorToolNames, locale),
      activityKind: "subagents",
      showSubagentPill: false
    };
  }
  return {
    label: liveActivityLabel("thinking", void 0, false, priorToolNames, locale),
    activityKind: "thinking",
    showSubagentPill: false
  };
}
function formatDurationBadge(ms) {
  return ms >= 1e3 ? `${(ms / 1e3).toFixed(1)}s` : `${Math.round(ms)}ms`;
}
function ActivityStepIcon({ activity, size = 14 }) {
  switch (activity) {
    case "context":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ContextInjectIcon, { size });
    case "thinking":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ThinkingIcon, { size });
    case "read":
    case "readImage":
    case "webFetch":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(FileTextIcon, { size });
    case "search":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SearchIcon2, { size });
    case "write":
    case "edit":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(EditIcon2, { size });
    case "commands":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TerminalIcon, { size });
    case "code":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CodeIcon, { size });
    case "webSearch":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(GlobeIcon, { size });
    case "subagents":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(AgentsIcon, { size });
    case "plan":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PlanIcon, { size });
    case "questions":
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(MessageSquareIcon, { size });
    default:
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SparklesIcon2, { size });
  }
}
function formatPrettyPayload(raw) {
  const trimmed = raw.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}") || trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      return JSON.stringify(JSON.parse(trimmed), null, 2);
    } catch {
      return raw;
    }
  }
  return raw;
}
function PtcCodeBlock({ code, locale }) {
  const [copied, setCopied] = (0, import_react15.useState)(false);
  const en2 = locale === "en";
  const handleCopy = () => {
    const clip = typeof navigator !== "undefined" ? navigator.clipboard : void 0;
    if (clip && typeof clip.writeText === "function") {
      void clip.writeText(code).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      });
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-md-codewrap dui-l4-code", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-md-codebar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-md-codelang dui-mono", children: "TypeScript" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "button",
        {
          type: "button",
          className: "dui-code-copy",
          "aria-label": en2 ? "Copy code" : "\u590D\u5236\u4EE3\u7801",
          onClick: handleCopy,
          children: [
            copied ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CheckIcon2, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CopyIcon, { size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: copied ? en2 ? "Copied" : "\u5DF2\u590D\u5236" : en2 ? "Copy" : "\u590D\u5236" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-md-pre dui-l4-code-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: code }) })
  ] });
}
function PtcSubCallRow({ subCall, locale }) {
  const [open, setOpen] = (0, import_react15.useState)(subCall.status === "error");
  const en2 = locale === "en";
  const act = activityOf(subCall.name);
  const actionLabel = humanizeToolAction(subCall.name, locale);
  const detail = liveToolDetail(subCall.name, subCall.summary ?? subCall.input) ?? "";
  const hasDetail = Boolean(subCall.input || subCall.output);
  const isRunning = subCall.status === "running";
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
    "div",
    {
      className: "dui-l4-subcall",
      "data-status": subCall.status || "done",
      "data-open": open ? "true" : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "button",
          {
            type: "button",
            className: "dui-l4-subcall-row",
            disabled: !hasDetail,
            "aria-expanded": hasDetail ? open : void 0,
            onClick: () => hasDetail && setOpen((v) => !v),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                "span",
                {
                  className: "dui-l4-subcall-icon",
                  "data-expandable": hasDetail ? "true" : void 0,
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-subcall-icon-default", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ActivityStepIcon, { activity: act, size: 13 }) }),
                    hasDetail && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-subcall-icon-chevron", children: open ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronUpIcon, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronDownIcon, { size: 12 }) })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-subcall-copy", children: isRunning ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TextShimmer, { active: true, className: "dui-l3-shimmer", children: detail ? `${actionLabel} \xB7 ${detail}` : actionLabel }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-subcall-primary", children: actionLabel }),
                detail && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-sep", "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-subcall-detail", title: detail, children: detail })
                ] })
              ] }) }),
              (subCall.status === "error" || subCall.durationMs !== void 0) && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dui-l3-meta dui-num", children: [
                subCall.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-dot", "data-state": "error", "aria-label": en2 ? "Error" : "\u5931\u8D25" }),
                subCall.durationMs !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-dur", children: formatDurationBadge(subCall.durationMs) })
              ] })
            ]
          }
        ),
        hasDetail && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-collapse", "data-open": open ? "true" : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-collapse-body", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-subcall-body", children: [
          subCall.input && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? "Input" : "\u8F93\u5165" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: formatPrettyPayload(subCall.input) }) })
          ] }),
          subCall.output && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? "Output" : "\u8F93\u51FA" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: subCall.output }) })
          ] })
        ] }) }) })
      ]
    }
  );
}
function ProcessStepRow({
  step,
  locale,
  renderMath,
  renderVisualBlock,
  onCitationClick
}) {
  const defaultOpen = step.kind === "tool" && step.trace.status === "error";
  const [open, setOpen] = (0, import_react15.useState)(defaultOpen);
  const en2 = locale === "en";
  let iconNode;
  let titlePrimary = "";
  let titleDetail = "";
  let shimmerActive = false;
  let statusAttr = void 0;
  let durationMs = void 0;
  let hasDetail = false;
  const isPtcCode = step.kind === "tool" && activityOf(step.trace.name) === "code";
  const ptc = isPtcCode ? parsePtcRunCodePayload(step.trace) : null;
  const subCalls = step.kind === "tool" && step.trace.subCalls ? step.trace.subCalls : [];
  const hasRunningSubCall = subCalls.some((sc) => sc.status === "running");
  if (step.kind === "context") {
    iconNode = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ContextInjectIcon, { size: 14 });
    titlePrimary = en2 ? "Context injection" : "\u4E0A\u4E0B\u6587\u6CE8\u5165";
    titleDetail = step.item.label;
    hasDetail = Boolean(step.item.content || step.item.tags && step.item.tags.length > 0);
  } else if (step.kind === "reasoning") {
    const liveThinking = Boolean(step.streaming);
    iconNode = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      ThinkingIcon,
      {
        size: 14,
        className: liveThinking ? "dui-thinking-pulse" : void 0
      }
    );
    titlePrimary = liveThinking ? en2 ? "Thinking" : "\u601D\u8003\u4E2D" : en2 ? "Thinking" : "\u601D\u8003";
    shimmerActive = liveThinking;
    durationMs = step.durationMs;
    hasDetail = step.text.trim().length > 0;
  } else if (step.kind === "thought") {
    iconNode = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(MessageSquareIcon, { size: 14 });
    titlePrimary = en2 ? "Intermediate analysis" : "\u4E2D\u95F4\u5206\u6790";
    const compact = step.text.replace(/\s+/g, " ").trim();
    titleDetail = compact.length > 56 ? `${compact.slice(0, 55)}\u2026` : compact;
    hasDetail = step.text.trim().length > 0;
  } else if (isPtcCode && ptc) {
    iconNode = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ActivityStepIcon, { activity: "code", size: 14 });
    titlePrimary = humanizeToolAction(step.trace.name, locale);
    titleDetail = ptc.description || liveToolDetail(step.trace.name, step.trace.summary ?? step.trace.input) || "";
    shimmerActive = step.trace.status === "running" || hasRunningSubCall;
    statusAttr = step.trace.status || "done";
    durationMs = step.trace.durationMs;
    hasDetail = Boolean(ptc.code || step.trace.input || step.trace.output || subCalls.length > 0);
  } else {
    const act = activityOf(step.trace.name);
    iconNode = /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ActivityStepIcon, { activity: act, size: 14 });
    titlePrimary = humanizeToolAction(step.trace.name, locale);
    titleDetail = liveToolDetail(step.trace.name, step.trace.summary ?? step.trace.input) ?? "";
    shimmerActive = step.trace.status === "running";
    statusAttr = step.trace.status || "done";
    durationMs = step.trace.durationMs;
    hasDetail = Boolean(step.trace.input || step.trace.output);
  }
  const subCallPillLabel = subCalls.length === 1 ? subCalls[0].name : subCalls.length > 1 ? en2 ? `${subCalls.length} calls` : `${subCalls.length} \u6B21\u8C03\u7528` : "";
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
    "div",
    {
      className: "dui-l3-step",
      "data-kind": step.kind,
      "data-ptc": isPtcCode ? "true" : void 0,
      "data-status": statusAttr,
      "data-open": open ? "true" : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "button",
          {
            type: "button",
            className: "dui-l3-row",
            disabled: !hasDetail,
            "aria-expanded": hasDetail ? open : void 0,
            onClick: () => hasDetail && setOpen((v) => !v),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dui-l3-icon-slot", "data-expandable": hasDetail ? "true" : void 0, "aria-hidden": "true", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-icon-default", children: iconNode }),
                hasDetail && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-icon-chevron", children: open ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronUpIcon, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronDownIcon, { size: 13 }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-copy", children: shimmerActive ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TextShimmer, { active: true, className: "dui-l3-shimmer", children: titleDetail ? `${titlePrimary} \xB7 ${titleDetail}` : titlePrimary }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-primary", children: titlePrimary }),
                titleDetail && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-sep", "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-detail", title: titleDetail, children: titleDetail })
                ] })
              ] }) }),
              (subCallPillLabel || statusAttr === "error" || durationMs !== void 0) && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dui-l3-meta dui-num", children: [
                subCallPillLabel && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                  "span",
                  {
                    className: "dui-pill dui-l3-subcalls-pill",
                    "data-running": hasRunningSubCall ? "true" : void 0,
                    children: hasRunningSubCall ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TextShimmer, { active: true, children: subCallPillLabel }) : subCallPillLabel
                  }
                ),
                statusAttr === "error" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-dot", "data-state": "error", "aria-label": en2 ? "Error" : "\u5931\u8D25" }),
                durationMs !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l3-dur", children: formatDurationBadge(durationMs) })
              ] })
            ]
          }
        ),
        hasDetail && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-collapse", "data-open": open ? "true" : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-collapse-body", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-well", "data-kind": step.kind, "data-ptc": isPtcCode ? "true" : void 0, children: [
          step.kind === "context" && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
            step.item.tags && step.item.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-tags", children: step.item.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "dui-l4-tag", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-tag-name", children: tag }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l4-tag-status", children: en2 ? "loaded" : "\u5DF2\u8F7D\u5165" })
            ] }, tag)) }),
            step.item.content && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: step.item.content })
          ] }),
          step.kind === "reasoning" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-reasoning-prose", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            MarkdownRich,
            {
              text: step.text,
              locale,
              streaming: Boolean(step.streaming),
              renderMath,
              renderVisualBlock,
              onCitationClick
            }
          ) }),
          step.kind === "thought" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            MarkdownRich,
            {
              text: step.text,
              locale,
              renderMath,
              renderVisualBlock,
              onCitationClick
            }
          ),
          step.kind === "tool" && isPtcCode && ptc && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-ptc", children: [
            typeof step.trace.durationMs === "number" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-tool-meta dui-num", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-pill", children: en2 ? `Duration ${formatDurationBadge(step.trace.durationMs)}` : `\u8017\u65F6 ${formatDurationBadge(step.trace.durationMs)}` }) }),
            ptc.code ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PtcCodeBlock, { code: ptc.code, locale }) : step.trace.input ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? "Input" : "\u8F93\u5165" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: step.trace.input }) })
            ] }) : null,
            subCalls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? `Sub-calls (${subCalls.length})` : `\u5DE5\u5177\u8C03\u7528 (${subCalls.length})` }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-subcalls", children: subCalls.map((sc) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PtcSubCallRow, { subCall: sc, locale }, sc.id)) })
            ] }),
            step.trace.output && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? "Output" : "\u8F93\u51FA" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: step.trace.output }) })
            ] })
          ] }),
          step.kind === "tool" && !isPtcCode && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-tool", children: [
            typeof step.trace.durationMs === "number" && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-tool-meta dui-num", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-pill", children: en2 ? `Duration ${formatDurationBadge(step.trace.durationMs)}` : `\u8017\u65F6 ${formatDurationBadge(step.trace.durationMs)}` }) }),
            step.trace.input && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? "Input" : "\u8F93\u5165" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: formatPrettyPayload(step.trace.input) }) })
            ] }),
            step.trace.output && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l4-section", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l4-section-label", children: en2 ? "Output" : "\u8F93\u51FA" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("pre", { className: "dui-l4-pre", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("code", { children: step.trace.output }) })
            ] })
          ] })
        ] }) }) })
      ]
    }
  );
}
function ProcessStageGroup({
  steps,
  live,
  desiredLiveTitle,
  liveActivityKind = "thinking",
  subagentCount = 0,
  elapsedSec = 0,
  recentAction,
  defaultOpen,
  locale,
  renderMath,
  renderVisualBlock,
  onCitationClick
}) {
  const [open, setOpen] = (0, import_react15.useState)(defaultOpen);
  (0, import_react15.useEffect)(() => {
    if (defaultOpen) setOpen(true);
  }, [defaultOpen]);
  const toolTraces = (0, import_react15.useMemo)(
    () => steps.filter((s) => s.kind === "tool").map((s) => s.trace),
    [steps]
  );
  const settledTitle = (0, import_react15.useMemo)(() => doneActivityTitle(toolTraces, locale), [toolTraces, locale]);
  const fallbackLive = (0, import_react15.useMemo)(
    () => liveActivityLabel("thinking", void 0, false, toolTraces, locale),
    [toolTraces, locale]
  );
  const stableLiveTitle = useStableLiveProcessTitle(desiredLiveTitle || fallbackLive, live, 500);
  const canExpand = steps.length > 0;
  const isExpanded = canExpand && open;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
    "div",
    {
      className: "dui-l2-group",
      "data-live": live ? "true" : void 0,
      "data-open": isExpanded ? "true" : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "button",
          {
            type: "button",
            className: "dui-l2-toggle",
            disabled: !canExpand,
            "aria-expanded": canExpand ? isExpanded : void 0,
            onClick: () => canExpand && setOpen((v) => !v),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "span",
                {
                  className: "dui-l2-icon-slot",
                  "data-live-swap": live && canExpand ? "true" : void 0,
                  "aria-hidden": "true",
                  children: live ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l2-icon-live", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ActivityStepIcon, { activity: liveActivityKind, size: 14 }) }),
                    canExpand && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l2-icon-hover", children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronUpIcon, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronDownIcon, { size: 13 }) })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l2-chevron", children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronUpIcon, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronDownIcon, { size: 13 }) })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l2-title-wrap", children: live ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TextShimmer, { active: true, className: "dui-l2-shimmer", children: stableLiveTitle }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l2-label", children: settledTitle }) }),
              live && subagentCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-pill dui-num", "data-tone": "accent", children: locale === "en" ? `${subagentCount} subagents` : `${subagentCount} \u4E2A\u5B50\u4EE3\u7406` }),
              live && elapsedSec > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l2-timer dui-num", children: formatElapsedMmSs(elapsedSec) })
            ]
          }
        ),
        live && recentAction && steps.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l2-recent", title: recentAction, children: locale === "en" ? `Recent: ${recentAction}` : `\u6700\u8FD1\u6B65\u9AA4\uFF1A${recentAction}` }),
        isExpanded && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l3-list", children: steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          ProcessStepRow,
          {
            step,
            locale,
            renderMath,
            renderVisualBlock,
            onCitationClick
          },
          step.id
        )) })
      ]
    }
  );
}
function LiveProcessPlaceholder({
  liveActivity,
  elapsedSec,
  locale
}) {
  const liveInfo = resolveLiveActivityInfo(liveActivity, [], locale);
  const subCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0);
  const lastRecentAction = liveActivity?.recentActions && liveActivity.recentActions.length > 0 ? liveActivity.recentActions[liveActivity.recentActions.length - 1] : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l1-turn-process", "data-live": "true", "data-open": "true", role: "status", "aria-live": "polite", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    ProcessStageGroup,
    {
      steps: [],
      live: true,
      desiredLiveTitle: liveInfo.label,
      liveActivityKind: liveInfo.activityKind,
      subagentCount: liveInfo.showSubagentPill ? subCount : 0,
      elapsedSec,
      recentAction: lastRecentAction,
      defaultOpen: false,
      locale
    }
  ) });
}
function AssistantTurnView({
  turn,
  locale,
  foldCompletedTurns,
  collapsedReplyMode,
  timelineAutoCollapse,
  liveActivity,
  elapsedSec,
  renderMath,
  renderVisualBlock,
  onCitationClick
}) {
  const [l1Open, setL1Open] = (0, import_react15.useState)(() => turn.streaming || !foldCompletedTurns);
  (0, import_react15.useEffect)(() => {
    if (turn.streaming) {
      setL1Open(true);
    } else {
      setL1Open(!foldCompletedTurns);
    }
  }, [foldCompletedTurns, turn.streaming]);
  const hasSteps = turn.workSteps.length > 0;
  const liveMeta = (0, import_react15.useMemo)(() => {
    if (!turn.streaming) return null;
    const completedTools = [];
    let activeTool = null;
    for (const step of turn.workSteps) {
      if (step.kind === "tool") {
        if (isToolTraceActive(step.trace)) activeTool = step.trace;
        else completedTools.push(step.trace);
      }
    }
    if (activeTool) {
      const resolved = resolveActiveToolLiveActivity(activeTool, completedTools, locale);
      return {
        label: resolved.label,
        activityKind: resolved.activityKind,
        showSubagentPill: false
      };
    }
    const completedToolNames = [];
    for (const t of completedTools) {
      if (t.subCalls && t.subCalls.length > 0) {
        for (const sc of t.subCalls) completedToolNames.push(sc.name);
      }
      completedToolNames.push(t.name);
    }
    return resolveLiveActivityInfo(liveActivity, completedToolNames, locale);
  }, [turn.streaming, turn.workSteps, liveActivity, locale]);
  const turnHeaderLabel = (0, import_react15.useMemo)(
    () => formatTurnHeaderLabel({
      durationMs: turn.durationMs,
      error: turn.error,
      locale
    }),
    [turn.durationMs, turn.error, locale]
  );
  const subCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0);
  const externalThoughts = !l1Open && !turn.streaming && collapsedReplyMode === "all" ? turn.workSteps.filter(
    (s) => s.kind === "thought"
  ) : [];
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-ai-turn", "data-streaming": turn.streaming ? "true" : void 0, children: [
    turn.streaming ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "div",
      {
        className: "dui-l1-turn-process",
        "data-live": "true",
        "data-open": "true",
        role: "status",
        "aria-live": "polite",
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          ProcessStageGroup,
          {
            steps: turn.workSteps,
            live: true,
            desiredLiveTitle: liveMeta?.label,
            liveActivityKind: liveMeta?.activityKind ?? "thinking",
            subagentCount: liveMeta?.showSubagentPill ? subCount : 0,
            elapsedSec,
            defaultOpen: !foldCompletedTurns,
            locale,
            renderMath,
            renderVisualBlock,
            onCitationClick
          }
        )
      }
    ) : hasSteps ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-l1-turn-process", "data-open": l1Open ? "true" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "button",
        {
          type: "button",
          className: "dui-l1-toggle",
          "aria-expanded": l1Open,
          onClick: () => setL1Open((v) => !v),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l1-label dui-num", children: turnHeaderLabel }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-l1-chevron", "aria-hidden": "true", children: l1Open ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronUpIcon, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronDownIcon, { size: 13 }) })
          ]
        }
      ),
      l1Open && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-l1-body", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        ProcessStageGroup,
        {
          steps: turn.workSteps,
          live: false,
          defaultOpen: true,
          locale,
          renderMath,
          renderVisualBlock,
          onCitationClick
        }
      ) })
    ] }) : null,
    externalThoughts.map((thought) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-step-thought-inline", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      MarkdownRich,
      {
        text: thought.text,
        locale,
        renderMath,
        renderVisualBlock,
        onCitationClick
      }
    ) }, thought.id)),
    turn.timeline !== void 0 && turn.timeline !== null && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      TimelineView,
      {
        timeline: turn.timeline,
        running: turn.streaming,
        locale,
        collapsible: true,
        autoCollapseOnComplete: timelineAutoCollapse,
        defaultCollapsed: timelineAutoCollapse && !turn.streaming,
        suppressEmptyWorkingPill: true
      }
    ),
    turn.finalText.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-turn-final", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      MarkdownRich,
      {
        text: turn.finalText,
        locale,
        streaming: turn.streaming,
        renderMath,
        renderVisualBlock,
        onCitationClick
      }
    ) }),
    turn.finalVisuals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-turn-visuals", children: turn.finalVisuals.map(
      (vis, idx) => renderVisualBlock ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-md-visual", children: renderVisualBlock(vis, idx) }, idx) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        MarkdownRich,
        {
          text: `\`\`\`${vis.kind === "dsh-ui" ? "dsh-ui" : `visual-${vis.kind}`}
${vis.content}
\`\`\``,
          locale,
          streaming: turn.streaming
        },
        idx
      )
    ) }),
    turn.error && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dui-notice", "data-kind": "error", role: "alert", children: turn.error })
  ] });
}
var DOCKED_MIN_HEIGHT = 36;
var DOCKED_MAX_HEIGHT = 148;
function AgentOutputView({
  mode,
  locale = "zh",
  compactMode = false,
  className,
  stepDisplayMode = "concise",
  foldCompletedTurns,
  collapsedReplyMode = "final-only",
  timelineAutoCollapse = true,
  showHeader,
  threadTitle,
  scopeLabel,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
  onTogglePinSession,
  historyScopeFilters,
  activeHistoryScopeFilter,
  onHistoryScopeFilterChange,
  headerActions,
  messages,
  emptyTitle,
  emptyDescription,
  emptyState,
  quickPrompts,
  renderMath,
  renderVisualBlock,
  onCitationClick,
  appName,
  initialPrompt,
  lastAssistantText,
  fallbackNarrative,
  liveActivity,
  timeline,
  customTimelineNode,
  approvalNode,
  askNode,
  isCompleted = false,
  launching = false,
  onLaunchBuiltApp,
  onOpenAppDetail,
  completionTitle,
  completionDescription,
  isRunning = false,
  elapsedSec = 0,
  lastError = null,
  notice = null,
  contextChips,
  onRemoveContextChip,
  showComposer = true,
  inputValue,
  defaultInputValue = "",
  onInputChange,
  onSend,
  onStop,
  sending = false,
  stopping = false,
  placeholder,
  showVoice = true,
  voiceProps,
  composerLeading,
  composerTrailing
}) {
  const effectiveMode = mode ?? (Array.isArray(messages) ? "chat" : "build");
  const effectiveFoldCompleted = foldCompletedTurns !== void 0 ? foldCompletedTurns : stepDisplayMode !== "detailed";
  const [internalInput, setInternalInput] = (0, import_react15.useState)(defaultInputValue);
  const isControlledInput = inputValue !== void 0;
  const draft = isControlledInput ? inputValue : internalInput;
  const [historyOpen, setHistoryOpen] = (0, import_react15.useState)(false);
  const [userScrolledUp, setUserScrolledUp] = (0, import_react15.useState)(false);
  const textareaRef = (0, import_react15.useRef)(null);
  const scrollerRef = (0, import_react15.useRef)(null);
  const historyMenuRef = (0, import_react15.useRef)(null);
  const hadAskRef = (0, import_react15.useRef)(false);
  const setDraft = (0, import_react15.useCallback)(
    (next) => {
      if (!isControlledInput) setInternalInput(next);
      onInputChange?.(next);
    },
    [isControlledInput, onInputChange]
  );
  const scrollToBottom = (0, import_react15.useCallback)((smooth = false) => {
    const el = scrollerRef.current;
    if (!el) return;
    if (smooth && typeof el.scrollTo === "function") {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    } else {
      el.scrollTop = el.scrollHeight;
    }
    setUserScrolledUp(false);
  }, []);
  (0, import_react15.useEffect)(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextH = Math.min(DOCKED_MAX_HEIGHT, Math.max(DOCKED_MIN_HEIGHT, el.scrollHeight));
    el.style.height = `${nextH}px`;
  }, [draft]);
  (0, import_react15.useEffect)(() => {
    const hasAsk = Boolean(askNode);
    if (hasAsk && !hadAskRef.current) {
      window.requestAnimationFrame(() => scrollToBottom(false));
    }
    hadAskRef.current = hasAsk;
  }, [askNode, scrollToBottom]);
  const hasUnifiedMessages = Array.isArray(messages) && messages.length > 0;
  const groupedEntries = (0, import_react15.useMemo)(
    () => hasUnifiedMessages ? groupChatTurns(messages) : [],
    [hasUnifiedMessages, messages]
  );
  const msgTailKey = (0, import_react15.useMemo)(() => {
    if (hasUnifiedMessages && messages) {
      const last = messages[messages.length - 1];
      return `${messages.length}:${last?.id ?? ""}:${last?.text.length ?? 0}:${last?.tools?.length ?? 0}:${isRunning}:${isCompleted}`;
    }
    return `${(lastAssistantText ?? "").length}:${isRunning}:${isCompleted}`;
  }, [hasUnifiedMessages, messages, lastAssistantText, isRunning, isCompleted]);
  (0, import_react15.useEffect)(() => {
    if (!userScrolledUp) {
      window.requestAnimationFrame(() => {
        const el = scrollerRef.current;
        if (el) el.scrollTop = el.scrollHeight;
      });
    }
  }, [msgTailKey, userScrolledUp]);
  (0, import_react15.useEffect)(() => {
    if (!historyOpen) return void 0;
    const onPointerDown = (ev) => {
      if (historyMenuRef.current && !historyMenuRef.current.contains(ev.target)) {
        setHistoryOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [historyOpen]);
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setUserScrolledUp(distanceFromBottom > 72);
  };
  const shouldShowHeader = showHeader !== void 0 ? showHeader : Boolean(
    threadTitle || scopeLabel || sessions && sessions.length > 0 || onNewSession || onSelectSession || headerActions
  );
  const activeSession = (0, import_react15.useMemo)(
    () => sessions?.find((s) => s.id === activeSessionId || s.active),
    [sessions, activeSessionId]
  );
  const fallbackTitle = effectiveMode === "build" ? appName || (locale === "en" ? "Build session" : "\u6784\u5EFA\u4F1A\u8BDD") : locale === "en" ? "New conversation" : "\u65B0\u5BF9\u8BDD";
  const resolvedTitle = formatSessionTitle(
    threadTitle || activeSession?.title || "",
    fallbackTitle
  );
  const showLiveActivityBar = isRunning && !askNode && !approvalNode;
  const trimmedAssistant = stripSystemReminders(lastAssistantText ?? "", {
    unwrapUserWrapper: false
  });
  const cleanInitialPrompt = initialPrompt ? stripSystemReminders(initialPrompt, { unwrapUserWrapper: true }) : "";
  const canSend = !sending && draft.trim().length > 0 && Boolean(onSend);
  const submitDraft = (e) => {
    e?.preventDefault();
    if (!canSend || !onSend) return;
    const text = draft.trim();
    if (!isControlledInput) setInternalInput("");
    setUserScrolledUp(false);
    void onSend(text);
  };
  const appendVoice = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const cur = draft.trim();
    setDraft(cur ? `${cur} ${clean}` : clean);
    textareaRef.current?.focus();
  };
  const lastEntry = groupedEntries.length > 0 ? groupedEntries[groupedEntries.length - 1] : null;
  const lastEntryIsStreamingTurn = lastEntry !== null && lastEntry.kind === "assistant-turn" && lastEntry.streaming;
  const renderCompletionCard = () => {
    if (!isCompleted || !onLaunchBuiltApp) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-tray", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-tray-inner dui-completion-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-completion-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-completion-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CheckIcon2, { size: 15 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-completion-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { className: "dui-completion-title", children: completionTitle || appName || (locale === "en" ? "Ready to launch" : "\u6784\u5EFA\u5B8C\u6210") }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dui-completion-desc", children: completionDescription || (locale === "en" ? "Your app is built and ready to open." : "\u5E94\u7528\u5DF2\u5B8C\u6210\u6784\u5EFA\uFF0C\u53EF\u4EE5\u7ACB\u5373\u6253\u5F00\u4F53\u9A8C\u3002") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-completion-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
          "button",
          {
            type: "button",
            className: "dui-btn dui-btn-primary",
            disabled: launching,
            onClick: onLaunchBuiltApp,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PlayIcon2, { size: 11 }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: launching ? locale === "en" ? "Opening\u2026" : "\u6B63\u5728\u6253\u5F00\u2026" : locale === "en" ? "Open app" : "\u7ACB\u5373\u6253\u5F00" })
            ]
          }
        ),
        onOpenAppDetail && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "button",
          {
            type: "button",
            className: "dui-btn dui-btn-subtle",
            onClick: onOpenAppDetail,
            children: locale === "en" ? "Details" : "\u67E5\u770B\u8BE6\u60C5"
          }
        )
      ] })
    ] }) });
  };
  const renderTopLevelTimeline = () => {
    if (customTimelineNode) return customTimelineNode;
    if (timeline !== void 0 && timeline !== null) {
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        TimelineView,
        {
          timeline,
          running: isRunning,
          locale,
          collapsible: timelineAutoCollapse,
          autoCollapseOnComplete: timelineAutoCollapse,
          defaultCollapsed: timelineAutoCollapse && !isRunning,
          suppressEmptyWorkingPill: true
        }
      );
    }
    return null;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
    "div",
    {
      className: [
        "dui-root",
        "dui-agent-view",
        compactMode ? "dui-agent-view-compact" : "",
        className || ""
      ].filter(Boolean).join(" "),
      "data-mode": effectiveMode,
      children: [
        shouldShowHeader && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("header", { className: "dui-agent-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-agent-header-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-agent-thread-title", title: resolvedTitle, children: resolvedTitle }),
            scopeLabel && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-pill dui-scope-pill", title: scopeLabel, children: scopeLabel })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-agent-header-right", children: [
            headerActions,
            (sessions !== void 0 || onSelectSession) && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { ref: historyMenuRef, className: "dui-history-anchor", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger",
                  "aria-haspopup": "dialog",
                  "aria-expanded": historyOpen,
                  onClick: () => setHistoryOpen((v) => !v),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(HistoryIcon, { size: 13 }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: locale === "en" ? "History" : "\u5386\u53F2\u5BF9\u8BDD" }),
                    sessions && sessions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-history-count dui-num", children: sessions.length }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChevronDownIcon, { size: 11 })
                  ]
                }
              ),
              historyOpen && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-history-drawer", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                SessionHistoryPanel,
                {
                  sessions: sessions ?? [],
                  activeSessionId,
                  locale,
                  scopeFilters: historyScopeFilters,
                  activeScopeFilter: activeHistoryScopeFilter,
                  onScopeFilterChange: onHistoryScopeFilterChange,
                  onSelectSession,
                  onNewSession,
                  onDeleteSession,
                  onRenameSession,
                  onTogglePinSession,
                  onClose: () => setHistoryOpen(false)
                }
              ) })
            ] }),
            onNewSession && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "button",
              {
                type: "button",
                className: "dui-icon-btn dui-icon-btn-sm",
                "aria-label": locale === "en" ? "New conversation" : "\u65B0\u5EFA\u5BF9\u8BDD",
                title: locale === "en" ? "New conversation" : "\u65B0\u5EFA\u5BF9\u8BDD",
                onClick: onNewSession,
                children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PlusIcon2, { size: 14 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-stream-stage", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { ref: scrollerRef, className: "dui-stream-scroll", onScroll: handleScroll, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-stream", children: [
            lastError && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dui-notice", "data-kind": "error", role: "alert", children: lastError }),
            notice && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "p",
              {
                className: "dui-notice",
                "data-kind": notice.kind,
                role: notice.kind === "error" ? "alert" : "status",
                children: notice.text
              }
            ),
            hasUnifiedMessages ? (
              /* Unified 4-Layer Multi-Turn Stream (shared by BOTH chat & build / quick-edit!) */
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-chat-messages", children: [
                groupedEntries.map((entry, idx) => {
                  if (entry.kind === "user") {
                    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-user-row", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-user-bubble", children: entry.text }) }, entry.id);
                  }
                  if (entry.kind === "system") {
                    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-system-note", role: "note", children: entry.text }, entry.id);
                  }
                  const isTailTurn = idx === groupedEntries.length - 1;
                  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    AssistantTurnView,
                    {
                      turn: entry,
                      locale,
                      foldCompletedTurns: effectiveFoldCompleted,
                      collapsedReplyMode,
                      timelineAutoCollapse,
                      liveActivity: isTailTurn ? liveActivity : void 0,
                      elapsedSec: isTailTurn ? elapsedSec : void 0,
                      renderMath,
                      renderVisualBlock,
                      onCitationClick
                    },
                    entry.id
                  );
                }),
                showLiveActivityBar && !lastEntryIsStreamingTurn && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                  LiveProcessPlaceholder,
                  {
                    liveActivity,
                    elapsedSec,
                    locale
                  }
                ),
                approvalNode,
                askNode ? askNode : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  renderTopLevelTimeline(),
                  renderCompletionCard()
                ] })
              ] })
            ) : effectiveMode === "build" ? (
              /* Initial Build Stream before first polled messages arrive (uses exact same 4-layer DSH primitives) */
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                cleanInitialPrompt && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-user-row", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-user-bubble", children: cleanInitialPrompt }) }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-ai-block", children: [
                  showLiveActivityBar && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                    LiveProcessPlaceholder,
                    {
                      liveActivity,
                      elapsedSec,
                      locale
                    }
                  ),
                  approvalNode,
                  askNode ? askNode : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                    renderTopLevelTimeline(),
                    trimmedAssistant ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "div",
                      {
                        className: "dui-latest-text",
                        role: "region",
                        "aria-label": locale === "en" ? "Latest reply" : "\u6700\u65B0\u56DE\u590D",
                        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                          MarkdownRich,
                          {
                            text: trimmedAssistant,
                            locale,
                            streaming: isRunning,
                            renderMath,
                            renderVisualBlock,
                            onCitationClick
                          }
                        )
                      }
                    ) : fallbackNarrative ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dui-ai-prose", children: fallbackNarrative }) : null,
                    renderCompletionCard()
                  ] })
                ] })
              ] })
            ) : isRunning ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-chat-messages", children: [
              showLiveActivityBar && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                LiveProcessPlaceholder,
                {
                  liveActivity,
                  elapsedSec,
                  locale
                }
              ),
              renderTopLevelTimeline(),
              approvalNode,
              askNode
            ] }) : emptyState ? emptyState : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-chat-empty", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-chat-empty-badge", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SparklesIcon2, { size: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dui-chat-empty-title", children: emptyTitle || (locale === "en" ? "Ask anything" : "\u5F00\u59CB\u5BF9\u8BDD") }),
              emptyDescription && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "dui-chat-empty-desc", children: emptyDescription }),
              quickPrompts && quickPrompts.length > 0 && onSend && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-quick-prompts", children: quickPrompts.map((qp) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  className: "dui-quick-prompt-btn",
                  onClick: () => void onSend(qp.prompt),
                  children: qp.label
                },
                qp.id
              )) })
            ] })
          ] }) }),
          userScrolledUp && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              type: "button",
              className: "dui-scroll-bottom-btn",
              "aria-label": locale === "en" ? "Scroll to bottom" : "\u56DE\u5230\u5E95\u90E8",
              onClick: () => scrollToBottom(true),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ArrowDownIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: locale === "en" ? "Latest" : "\u56DE\u5230\u5E95\u90E8" })
              ]
            }
          )
        ] }),
        showComposer && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-composer-dock", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("form", { className: "dui-composer-card", "data-composer-card": "", onSubmit: submitDraft, children: [
          contextChips && contextChips.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "div",
            {
              className: "dui-context-bar",
              role: "list",
              "aria-label": locale === "en" ? "Attached context" : "\u4E0A\u4E0B\u6587\u5F15\u7528",
              children: contextChips.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                "span",
                {
                  className: "dui-context-chip",
                  "data-kind": chip.kind || "text",
                  role: "listitem",
                  title: chip.preview || chip.label,
                  children: [
                    chip.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("img", { className: "dui-context-chip-thumb", src: chip.imageUrl, alt: "" }) : chip.kind === "image" || chip.kind === "region" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ImageIcon, { size: 12, className: "dui-context-chip-icon" }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(FileTextIcon, { size: 12, className: "dui-context-chip-icon" }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-context-chip-label", children: chip.label }),
                    chip.meta && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dui-context-chip-meta dui-num", children: chip.meta }),
                    onRemoveContextChip && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dui-context-chip-remove",
                        "aria-label": `${locale === "en" ? "Remove" : "\u79FB\u9664"} ${chip.label}`,
                        onClick: () => onRemoveContextChip(chip.id),
                        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CloseIcon2, { size: 10 })
                      }
                    )
                  ]
                },
                chip.id
              ))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-composer-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "textarea",
            {
              ref: textareaRef,
              rows: 1,
              className: "dui-composer-textarea",
              value: draft,
              disabled: sending,
              placeholder: placeholder || (effectiveMode === "build" ? locale === "en" ? "Add follow-up instructions\u2026" : "\u8865\u5145\u8981\u6C42\u6216\u8C03\u6574\u65B9\u5411\u2026" : locale === "en" ? "Ask a question\u2026 (Enter to send)" : "\u8F93\u5165\u95EE\u9898\u2026\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09"),
              onChange: (e) => setDraft(e.target.value),
              onKeyDown: (e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (canSend) submitDraft();
                }
              }
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-composer-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "dui-composer-tools", children: composerLeading }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "dui-composer-trailing", children: [
              composerTrailing,
              showVoice && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                VoiceButton,
                {
                  compact: true,
                  locale,
                  disabled: sending,
                  ...voiceProps,
                  onTranscript: appendVoice
                }
              ),
              isRunning && canSend && onStop && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  className: "dui-composer-stop-secondary",
                  disabled: stopping,
                  "aria-label": locale === "en" ? "Stop" : "\u505C\u6B62\u751F\u6210",
                  title: locale === "en" ? "Stop" : "\u505C\u6B62\u751F\u6210",
                  onClick: onStop,
                  children: stopping ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(QuietSpinner2, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(StopIcon2, { size: 11 })
                }
              ),
              isRunning && !canSend && onStop ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "button",
                  className: "dui-composer-send dui-composer-send-stop",
                  disabled: stopping,
                  "aria-label": locale === "en" ? "Stop" : "\u505C\u6B62\u751F\u6210",
                  title: locale === "en" ? "Stop" : "\u505C\u6B62\u751F\u6210",
                  onClick: onStop,
                  children: stopping ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(QuietSpinner2, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(StopIcon2, { size: 12 })
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                "button",
                {
                  type: "submit",
                  className: "dui-composer-send",
                  disabled: !canSend,
                  "aria-busy": sending || void 0,
                  "aria-label": locale === "en" ? "Send" : "\u53D1\u9001",
                  title: locale === "en" ? "Send (Enter)" : "\u53D1\u9001 (Enter)",
                  children: sending ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(QuietSpinner2, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ArrowUpIcon2, { size: 16 })
                }
              )
            ] })
          ] })
        ] }) })
      ]
    }
  );
}

// packages/dsh-app-ui/src/CompactChatDock.tsx
var import_react16 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var MIN_TEXTAREA_H = 34;
var DEFAULT_MAX_TEXTAREA_H = 128;
function CompactChatDock({
  value,
  defaultValue = "",
  onChange,
  onSubmit,
  onStop,
  placeholder,
  isRunning = false,
  submitting = false,
  stopping = false,
  disabled = false,
  autoFocus = false,
  maxInputHeight = DEFAULT_MAX_TEXTAREA_H,
  showVoice = true,
  voiceProps,
  leading,
  trailingExtra,
  footerLeft,
  footerRight,
  contextChips,
  onRemoveContextChip,
  error,
  response,
  responsePlacement = "below",
  elevated = true,
  locale = "zh",
  className,
  onCitationClick,
  renderMath,
  renderVisualBlock
}) {
  const [internalValue, setInternalValue] = (0, import_react16.useState)(defaultValue);
  const isControlled = value !== void 0;
  const text = isControlled ? value : internalValue;
  const textareaRef = (0, import_react16.useRef)(null);
  const setText = (next) => {
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };
  (0, import_react16.useEffect)(() => {
    if (autoFocus) {
      textareaRef.current?.focus();
    }
  }, [autoFocus]);
  (0, import_react16.useEffect)(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextH = Math.min(maxInputHeight, Math.max(MIN_TEXTAREA_H, el.scrollHeight));
    el.style.height = `${nextH}px`;
  }, [text, maxInputHeight]);
  const trimmed = text.trim();
  const canSubmit = !disabled && !submitting && trimmed.length > 0;
  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!canSubmit) return;
    void onSubmit(trimmed);
  };
  const handleVoiceTranscript = (transcript) => {
    const t = transcript.trim();
    if (!t) return;
    const cur = text.trim();
    setText(cur ? `${cur} ${t}` : t);
    textareaRef.current?.focus();
  };
  const hasResponse = Boolean(response && response.status !== "idle");
  const showFooter = Boolean(footerLeft || footerRight);
  const responseCard = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-collapse", "data-open": hasResponse ? "true" : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-collapse-body", children: hasResponse && response && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    "div",
    {
      className: "dui-dock-response",
      "data-status": response.status,
      "data-placement": responsePlacement,
      role: response.status === "error" ? "alert" : "status",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dui-dock-response-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dui-dock-response-title-row", children: [
            response.status === "streaming" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(QuietSpinner2, { size: 12 }),
            response.status === "confirm" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dui-dock-status-icon", "data-tone": "success", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(CheckIcon2, { size: 11 }) }),
            response.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dui-dock-status-icon", "data-tone": "danger", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(AlertCircleIcon, { size: 12 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dui-dock-response-title", children: response.title || (response.status === "streaming" ? locale === "en" ? "Thinking\u2026" : "\u6B63\u5728\u56DE\u590D\u2026" : response.status === "confirm" ? locale === "en" ? "Saved" : "\u5DF2\u5B8C\u6210" : response.status === "error" ? locale === "en" ? "Something went wrong" : "\u6267\u884C\u5931\u8D25" : locale === "en" ? "Reply" : "\u56DE\u590D") })
          ] }),
          response.onDismiss && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
            "button",
            {
              type: "button",
              className: "dui-icon-btn dui-icon-btn-xs",
              "aria-label": locale === "en" ? "Dismiss" : "\u6536\u8D77",
              onClick: response.onDismiss,
              children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(CloseIcon2, { size: 12 })
            }
          )
        ] }),
        response.text && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-dock-response-body", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          MarkdownRich,
          {
            text: response.text,
            locale,
            onCitationClick,
            renderMath,
            renderVisualBlock
          }
        ) }),
        response.detail && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "dui-dock-response-detail", children: response.detail }),
        response.actions && response.actions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-dock-response-actions", children: response.actions.map((act) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          "button",
          {
            type: "button",
            disabled: act.disabled,
            className: act.primary ? "dui-btn dui-btn-sm dui-btn-primary" : act.danger ? "dui-btn dui-btn-sm dui-btn-danger" : "dui-btn dui-btn-sm dui-btn-subtle",
            onClick: act.onClick,
            children: act.label
          },
          act.id
        )) })
      ]
    }
  ) }) });
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    "div",
    {
      className: [
        "dui-root",
        "dui-compact-dock",
        elevated ? "dui-compact-dock-elevated" : "",
        className || ""
      ].filter(Boolean).join(" "),
      children: [
        responsePlacement === "above" && responseCard,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("form", { className: "dui-dock-shell", onSubmit: handleSubmit, children: [
          contextChips && contextChips.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-context-bar dui-context-bar-compact", role: "list", "aria-label": locale === "en" ? "Attached context" : "\u5DF2\u9644\u52A0\u5185\u5BB9", children: contextChips.map((chip) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "dui-context-chip", role: "listitem", title: chip.preview || chip.label, children: [
            chip.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("img", { className: "dui-context-chip-thumb", src: chip.imageUrl, alt: "" }) : chip.kind === "image" || chip.kind === "region" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(ImageIcon, { size: 12, className: "dui-context-chip-icon" }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(FileTextIcon, { size: 12, className: "dui-context-chip-icon" }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "dui-context-chip-label", children: chip.label }),
            onRemoveContextChip && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "button",
              {
                type: "button",
                className: "dui-context-chip-remove",
                "aria-label": `${locale === "en" ? "Remove" : "\u79FB\u9664"} ${chip.label}`,
                onClick: () => onRemoveContextChip(chip.id),
                children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(CloseIcon2, { size: 10 })
              }
            )
          ] }, chip.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dui-dock-input-row", children: [
            leading && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-dock-leading", children: leading }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
              "textarea",
              {
                ref: textareaRef,
                rows: 1,
                className: "dui-dock-textarea",
                value: text,
                disabled: disabled || submitting,
                placeholder: placeholder || (locale === "en" ? "Type a message or tap voice\u2026" : "\u8F93\u5165\u60F3\u6CD5\uFF0C\u6216\u70B9\u6309/\u6309\u4F4F\u9EA6\u514B\u98CE\u8BF4\u8BDD\u2026"),
                onChange: (e) => setText(e.target.value),
                onKeyDown: (e) => {
                  if (e.nativeEvent.isComposing) return;
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (canSubmit) handleSubmit();
                  }
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dui-dock-trailing", children: [
              trailingExtra,
              showVoice && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                VoiceButton,
                {
                  compact: true,
                  locale,
                  disabled: disabled || submitting,
                  ...voiceProps,
                  onTranscript: handleVoiceTranscript
                }
              ),
              isRunning && canSubmit && onStop && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "button",
                {
                  type: "button",
                  className: "dui-composer-stop-secondary",
                  disabled: stopping,
                  "aria-label": locale === "en" ? "Stop" : "\u505C\u6B62",
                  title: locale === "en" ? "Stop" : "\u505C\u6B62",
                  onClick: onStop,
                  children: stopping ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(QuietSpinner2, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(StopIcon2, { size: 10 })
                }
              ),
              isRunning && !canSubmit && onStop ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "button",
                {
                  type: "button",
                  className: "dui-composer-send dui-composer-send-stop",
                  disabled: stopping,
                  "aria-label": locale === "en" ? "Stop" : "\u505C\u6B62\u751F\u6210",
                  title: locale === "en" ? "Stop" : "\u505C\u6B62\u751F\u6210",
                  onClick: onStop,
                  children: stopping ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(QuietSpinner2, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(StopIcon2, { size: 11 })
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "button",
                {
                  type: "submit",
                  className: "dui-composer-send",
                  disabled: !canSubmit,
                  "aria-busy": submitting || void 0,
                  "aria-label": locale === "en" ? "Send" : "\u53D1\u9001",
                  title: locale === "en" ? "Send (Enter)" : "\u53D1\u9001 (Enter)",
                  children: submitting ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(QuietSpinner2, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(ArrowUpIcon2, { size: 15 })
                }
              )
            ] })
          ] }),
          showFooter && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "dui-dock-footer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-dock-footer-left", children: footerLeft }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "dui-dock-footer-right", children: footerRight })
          ] }),
          error && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "dui-dock-error", role: "alert", children: error })
        ] }),
        responsePlacement === "below" && responseCard
      ]
    }
  );
}

// packages/dsh-app-ui/src/QuickEditOverlay.tsx
var import_react17 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
function defaultCollectDomHint(rect) {
  if (typeof document === "undefined" || typeof document.elementsFromPoint !== "function") {
    return "";
  }
  const cx = Math.round(rect.x + rect.w / 2);
  const cy = Math.round(rect.y + rect.h / 2);
  const els = document.elementsFromPoint(cx, cy);
  for (const el of els) {
    if (!el) continue;
    if (el.closest?.(".dui-quick-edit")) continue;
    const tag = el.tagName.toLowerCase();
    if (tag === "html" || tag === "body") continue;
    const id = el.id ? `#${el.id}` : "";
    const cls = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "";
    const text = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    return `${tag}${id}${cls}${text ? ` ("${text}")` : ""}`;
  }
  return "";
}
function computeAnnotationRegion(annotations, viewportWidth, viewportHeight) {
  const vw = Math.max(1, viewportWidth);
  const vh = Math.max(1, viewportHeight);
  const boxes = annotations.filter(
    (s) => s.type === "box"
  );
  if (boxes.length > 0) {
    const b = boxes[boxes.length - 1];
    return {
      anchorRect: { x: b.x, y: b.y, w: b.w, h: b.h },
      region: {
        x: Number((b.x / vw).toFixed(3)),
        y: Number((b.y / vh).toFixed(3)),
        w: Number((b.w / vw).toFixed(3)),
        h: Number((b.h / vh).toFixed(3)),
        viewportWidth: vw,
        viewportHeight: vh
      }
    };
  }
  const arrows = annotations.filter(
    (s) => s.type === "arrow"
  );
  if (arrows.length > 0) {
    const a = arrows[arrows.length - 1];
    const minX = Math.min(a.x1, a.x2);
    const minY = Math.min(a.y1, a.y2);
    const w = Math.max(8, Math.abs(a.x2 - a.x1));
    const h = Math.max(8, Math.abs(a.y2 - a.y1));
    return {
      anchorRect: { x: a.x2 - 4, y: a.y2 - 4, w: 8, h: 8 },
      region: {
        x: Number((minX / vw).toFixed(3)),
        y: Number((minY / vh).toFixed(3)),
        w: Number((w / vw).toFixed(3)),
        h: Number((h / vh).toFixed(3)),
        viewportWidth: vw,
        viewportHeight: vh
      }
    };
  }
  const pens = annotations.filter(
    (s) => s.type === "pen" && s.points.length > 0
  );
  if (pens.length > 0) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const p of pens) {
      for (const pt of p.points) {
        if (pt.x < minX) minX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y > maxY) maxY = pt.y;
      }
    }
    if (Number.isFinite(minX) && Number.isFinite(minY)) {
      const w = Math.max(12, maxX - minX);
      const h = Math.max(12, maxY - minY);
      return {
        anchorRect: { x: minX, y: minY, w, h },
        region: {
          x: Number((minX / vw).toFixed(3)),
          y: Number((minY / vh).toFixed(3)),
          w: Number((w / vw).toFixed(3)),
          h: Number((h / vh).toFixed(3)),
          viewportWidth: vw,
          viewportHeight: vh
        }
      };
    }
  }
  return {};
}
var FALLBACK_PALETTE = {
  boxStroke: "hsl(221 76% 58%)",
  markStroke: "hsl(354 68% 53%)"
};
function readCanvasColor(el, varName, fallback) {
  if (!el || typeof window === "undefined" || typeof window.getComputedStyle !== "function") {
    return fallback;
  }
  const raw = window.getComputedStyle(el).getPropertyValue(varName).trim();
  if (raw && !raw.includes("var(") && !raw.includes("color-mix(")) {
    return raw;
  }
  try {
    const probe = document.createElement("span");
    probe.style.color = `var(${varName})`;
    probe.style.display = "none";
    el.appendChild(probe);
    const computed = window.getComputedStyle(probe).color.trim();
    el.removeChild(probe);
    if (computed) return computed;
  } catch {
  }
  return fallback;
}
function resolveCanvasPalette(el) {
  return {
    boxStroke: readCanvasColor(el, "--dui-accent", FALLBACK_PALETTE.boxStroke),
    markStroke: readCanvasColor(el, "--dui-danger", FALLBACK_PALETTE.markStroke)
  };
}
function paintAnnotations(ctx, strokes, drawing, palette = FALLBACK_PALETTE) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const all = drawing ? [...strokes, drawing] : [...strokes];
  for (const s of all) {
    if (s.type === "box") {
      ctx.save();
      ctx.fillStyle = palette.boxStroke;
      ctx.globalAlpha = 0.14;
      ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.restore();
      ctx.strokeStyle = palette.boxStroke;
      ctx.lineWidth = 2.25;
      ctx.strokeRect(s.x, s.y, s.w, s.h);
    } else if (s.type === "arrow") {
      const dx = s.x2 - s.x1;
      const dy = s.y2 - s.y1;
      const len = Math.hypot(dx, dy);
      if (len > 4) {
        const angle = Math.atan2(dy, dx);
        const headLen = Math.min(18, Math.max(11, len * 0.24));
        ctx.strokeStyle = palette.markStroke;
        ctx.fillStyle = palette.markStroke;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(
          s.x2 - Math.cos(angle) * (headLen * 0.55),
          s.y2 - Math.sin(angle) * (headLen * 0.55)
        );
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(s.x2, s.y2);
        ctx.lineTo(
          s.x2 - headLen * Math.cos(angle - Math.PI / 6.5),
          s.y2 - headLen * Math.sin(angle - Math.PI / 6.5)
        );
        ctx.lineTo(
          s.x2 - headLen * Math.cos(angle + Math.PI / 6.5),
          s.y2 - headLen * Math.sin(angle + Math.PI / 6.5)
        );
        ctx.closePath();
        ctx.fill();
      }
    } else if (s.type === "pen" && s.points.length > 1) {
      ctx.strokeStyle = palette.markStroke;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i += 1) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}
function QuickEditOverlay({
  open,
  screenshotDataUrl,
  defaultSkipSelfVerify = true,
  submitting = false,
  error = null,
  position = "fixed",
  locale = "zh",
  voiceProps,
  captureDomHint,
  onClose,
  onSubmit,
  className
}) {
  const [tool, setTool] = (0, import_react17.useState)("box");
  const [strokes, setStrokes] = (0, import_react17.useState)([]);
  const [instruction, setInstruction] = (0, import_react17.useState)("");
  const [skipSelfVerify, setSkipSelfVerify] = (0, import_react17.useState)(defaultSkipSelfVerify);
  const [localError, setLocalError] = (0, import_react17.useState)(null);
  const overlayRef = (0, import_react17.useRef)(null);
  const canvasRef = (0, import_react17.useRef)(null);
  const drawingRef = (0, import_react17.useRef)(null);
  const strokesRef = (0, import_react17.useRef)([]);
  strokesRef.current = strokes;
  const redraw = (0, import_react17.useCallback)(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    paintAnnotations(ctx, strokesRef.current, drawingRef.current, resolveCanvasPalette(overlayRef.current));
  }, []);
  const syncCanvasSize = (0, import_react17.useCallback)(() => {
    const canvas = canvasRef.current;
    const host = overlayRef.current;
    if (!canvas || !host) return;
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    redraw();
  }, [redraw]);
  (0, import_react17.useEffect)(() => {
    const g = typeof globalThis !== "undefined" ? globalThis : void 0;
    if (!open) return void 0;
    setStrokes([]);
    setInstruction("");
    setLocalError(null);
    setSkipSelfVerify(defaultSkipSelfVerify);
    drawingRef.current = null;
    void g?.DSHApp?.window?.setMovable?.(false).catch(() => {
    });
    return () => {
      void g?.DSHApp?.window?.setMovable?.(true).catch(() => {
      });
    };
  }, [open, defaultSkipSelfVerify]);
  (0, import_react17.useEffect)(() => {
    if (!open) return void 0;
    syncCanvasSize();
    const host = overlayRef.current;
    let ro = null;
    if (host && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => syncCanvasSize());
      ro.observe(host);
    } else {
      window.addEventListener("resize", syncCanvasSize);
    }
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncCanvasSize);
    };
  }, [open, syncCanvasSize]);
  (0, import_react17.useEffect)(() => {
    if (open) redraw();
  }, [open, strokes, redraw]);
  (0, import_react17.useEffect)(() => {
    if (!open) return void 0;
    const onKeyDown = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        onClose();
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "z") {
        const tag = (document.activeElement?.tagName || "").toLowerCase();
        if (tag !== "textarea" && tag !== "input") {
          ev.preventDefault();
          setStrokes((prev) => prev.slice(0, -1));
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  const getLocalPoint = (ev) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
  };
  const handlePointerDown = (ev) => {
    if (ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    try {
      ev.currentTarget.setPointerCapture(ev.pointerId);
    } catch {
    }
    const { x, y } = getLocalPoint(ev);
    if (tool === "box") {
      drawingRef.current = { type: "box", startX: x, startY: y, x, y, w: 0, h: 0 };
    } else if (tool === "arrow") {
      drawingRef.current = { type: "arrow", x1: x, y1: y, x2: x, y2: y };
    } else {
      drawingRef.current = { type: "pen", points: [{ x, y }] };
    }
    redraw();
  };
  const handlePointerMove = (ev) => {
    const cur = drawingRef.current;
    if (!cur) return;
    ev.preventDefault();
    const { x, y } = getLocalPoint(ev);
    if (cur.type === "box") {
      cur.x = Math.min(cur.startX, x);
      cur.y = Math.min(cur.startY, y);
      cur.w = Math.abs(x - cur.startX);
      cur.h = Math.abs(y - cur.startY);
    } else if (cur.type === "arrow") {
      cur.x2 = x;
      cur.y2 = y;
    } else {
      cur.points.push({ x, y });
    }
    redraw();
  };
  const finishStroke = () => {
    const cur = drawingRef.current;
    if (!cur) return;
    drawingRef.current = null;
    if (cur.type === "box" && (cur.w > 6 || cur.h > 6)) {
      setStrokes((prev) => [...prev, { type: "box", x: cur.x, y: cur.y, w: cur.w, h: cur.h }]);
    } else if (cur.type === "arrow" && Math.hypot(cur.x2 - cur.x1, cur.y2 - cur.y1) > 10) {
      setStrokes((prev) => [...prev, { type: "arrow", x1: cur.x1, y1: cur.y1, x2: cur.x2, y2: cur.y2 }]);
    } else if (cur.type === "pen" && cur.points.length > 2) {
      setStrokes((prev) => [...prev, { type: "pen", points: cur.points }]);
    } else {
      redraw();
    }
  };
  const compositeScreenshot = async (baseDataUrl, annotations, vw, vh) => {
    if (!baseDataUrl && annotations.length === 0) return void 0;
    if (!baseDataUrl) return void 0;
    if (annotations.length === 0) return baseDataUrl;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const out = document.createElement("canvas");
    out.width = Math.round(vw * dpr);
    out.height = Math.round(vh * dpr);
    const ctx = out.getContext("2d");
    if (!ctx) return baseDataUrl;
    ctx.scale(dpr, dpr);
    await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, vw, vh);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = baseDataUrl;
    });
    paintAnnotations(ctx, annotations, null, resolveCanvasPalette(overlayRef.current));
    return out.toDataURL("image/png");
  };
  const handleDockSubmit = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setLocalError(
        locale === "en" ? "Describe what you want to change first." : "\u8BF7\u5148\u8F93\u5165\u6216\u8BF4\u51FA\u60F3\u600E\u4E48\u4FEE\u6539"
      );
      return;
    }
    setLocalError(null);
    const rect = overlayRef.current?.getBoundingClientRect();
    const vw = Math.max(1, Math.round(rect?.width || window.innerWidth || 1));
    const vh = Math.max(1, Math.round(rect?.height || window.innerHeight || 1));
    const currentStrokes = [...strokesRef.current];
    const { region, anchorRect } = computeAnnotationRegion(currentStrokes, vw, vh);
    const domHint = anchorRect ? captureDomHint ? captureDomHint(anchorRect) : defaultCollectDomHint(anchorRect) : void 0;
    const composited = await compositeScreenshot(screenshotDataUrl, currentStrokes, vw, vh);
    await onSubmit({
      instruction: trimmed,
      ...composited ? { screenshotDataUrl: composited } : {},
      annotations: currentStrokes,
      ...region ? { region } : {},
      ...domHint ? { domHint } : {},
      hasAnnotations: currentStrokes.length > 0,
      skipSelfVerify
    });
  };
  const tools = [
    {
      id: "box",
      label: locale === "en" ? "Box" : "\u6846\u9009",
      title: locale === "en" ? "Highlight rectangular area" : "\u77E9\u5F62\u6846\u9009\u533A\u57DF",
      icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(BoxSelectIcon, { size: 14 })
    },
    {
      id: "arrow",
      label: locale === "en" ? "Arrow" : "\u7BAD\u5934",
      title: locale === "en" ? "Point with an arrow" : "\u7BAD\u5934\u6307\u5411\u6807\u6CE8",
      icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(ArrowDrawIcon, { size: 14 })
    },
    {
      id: "pen",
      label: locale === "en" ? "Pen" : "\u753B\u7B14",
      title: locale === "en" ? "Freehand annotation" : "\u753B\u7B14\u81EA\u7531\u6279\u6CE8",
      icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(PenDrawIcon, { size: 14 })
    }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
    "div",
    {
      ref: overlayRef,
      className: ["dui-root", "dui-quick-edit", className || ""].filter(Boolean).join(" "),
      "data-position": position,
      "data-dsh-no-drag": "",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": locale === "en" ? "Quick visual edit overlay" : "\u5708\u9009\u6279\u6CE8\u5FEB\u6377\u4FEE\u6539",
      children: [
        screenshotDataUrl && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          "img",
          {
            className: "dui-qe-backdrop-img",
            src: screenshotDataUrl,
            alt: "",
            draggable: false
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          "canvas",
          {
            ref: canvasRef,
            className: "dui-qe-canvas",
            "data-dsh-no-drag": "",
            onMouseDown: (e) => {
              e.preventDefault();
              e.stopPropagation();
            },
            onPointerDown: handlePointerDown,
            onPointerMove: handlePointerMove,
            onPointerUp: finishStroke,
            onPointerCancel: finishStroke
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "dui-qe-toolbar", "data-dsh-no-drag": "", role: "toolbar", "aria-label": locale === "en" ? "Annotation tools" : "\u6279\u6CE8\u5DE5\u5177", children: [
          tools.map((item) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
            "button",
            {
              type: "button",
              className: "dui-qe-tool-btn",
              "data-active": tool === item.id ? "true" : void 0,
              "aria-pressed": tool === item.id,
              title: item.title,
              onClick: () => setTool(item.id),
              children: [
                item.icon,
                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: item.label })
              ]
            },
            item.id
          )),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "dui-qe-sep", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "button",
            {
              type: "button",
              className: "dui-qe-tool-btn dui-qe-tool-icon",
              disabled: strokes.length === 0,
              title: locale === "en" ? "Undo (\u2318Z)" : "\u64A4\u9500 (\u2318Z)",
              "aria-label": locale === "en" ? "Undo" : "\u64A4\u9500",
              onClick: () => setStrokes((prev) => prev.slice(0, -1)),
              children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(UndoIcon, { size: 14 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "button",
            {
              type: "button",
              className: "dui-qe-tool-btn dui-qe-tool-icon",
              disabled: strokes.length === 0,
              title: locale === "en" ? "Clear annotations" : "\u6E05\u7A7A\u6807\u6CE8",
              "aria-label": locale === "en" ? "Clear annotations" : "\u6E05\u7A7A\u6807\u6CE8",
              onClick: () => setStrokes([]),
              children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(TrashIcon2, { size: 14 })
            }
          ),
          strokes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "dui-pill dui-num", "aria-live": "polite", children: strokes.length }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "dui-qe-sep", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "button",
            {
              type: "button",
              className: "dui-qe-tool-btn dui-qe-tool-icon",
              title: locale === "en" ? "Close (Esc)" : "\u5173\u95ED (Esc)",
              "aria-label": locale === "en" ? "Close" : "\u5173\u95ED",
              onClick: onClose,
              children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(CloseIcon2, { size: 14 })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "dui-qe-dock-wrap", "data-dsh-no-drag": "", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          CompactChatDock,
          {
            value: instruction,
            onChange: setInstruction,
            onSubmit: handleDockSubmit,
            submitting,
            autoFocus: true,
            elevated: true,
            locale,
            voiceProps,
            error: error || localError,
            placeholder: locale === "en" ? "Annotate above, then type or speak what to change\u2026" : "\u6846\u9009\u6216\u6807\u6CE8\u540E\uFF0C\u8F93\u5165\u6216\u6309\u4F4F\u9EA6\u514B\u98CE\u8BF4\u51FA\u60F3\u600E\u4E48\u6539\u2026",
            footerLeft: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
              "label",
              {
                className: "dui-switch-field",
                title: locale === "en" ? "Skip automated post-edit verification for faster turnaround" : "\u5F00\u542F\u540E\u8DF3\u8FC7\u8017\u65F6\u7684\u81EA\u52A8\u6821\u9A8C\uFF0C\u7531\u4F60\u76F4\u63A5\u9A8C\u6536\u7ED3\u679C",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                    "button",
                    {
                      type: "button",
                      role: "switch",
                      className: "dui-switch",
                      "aria-checked": skipSelfVerify,
                      "aria-label": locale === "en" ? "Skip auto-verify" : "\u8DF3\u8FC7\u81EA\u52A8\u6821\u9A8C",
                      onClick: () => setSkipSelfVerify((v) => !v),
                      children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "dui-switch-thumb", "aria-hidden": "true" })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: locale === "en" ? "Skip auto-verify" : "\u8DF3\u8FC7\u81EA\u52A8\u6821\u9A8C" })
                ]
              }
            ),
            footerRight: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "dui-qe-hint", children: locale === "en" ? "Enter Submit \xB7 Esc Close" : "Enter \u63D0\u4EA4 \xB7 Esc \u53D6\u6D88" })
          }
        ) })
      ]
    }
  );
}

// packages/dsh-app-ui/src/ResizableLayout.tsx
var import_react18 = require("react");
var import_jsx_runtime20 = require("react/jsx-runtime");
function clampWidth(value, minWidth, maxWidth) {
  const safeMin = Math.max(0, Math.min(minWidth, maxWidth));
  const safeMax = Math.max(safeMin, maxWidth);
  if (!Number.isFinite(value)) return safeMin;
  return Math.round(Math.min(safeMax, Math.max(safeMin, value)));
}
function readStoredWidth(storageKey, defaultWidth, minWidth, maxWidth) {
  if (!storageKey || typeof window === "undefined") {
    return clampWidth(defaultWidth, minWidth, maxWidth);
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        return clampWidth(parsed, minWidth, maxWidth);
      }
    }
  } catch {
  }
  return clampWidth(defaultWidth, minWidth, maxWidth);
}
function writeStoredWidth(storageKey, width) {
  if (!storageKey || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, String(Math.round(width)));
  } catch {
  }
}
function useResizableWidth({
  storageKey,
  defaultWidth,
  minWidth,
  maxWidth,
  side,
  step = 16,
  onResize,
  onResizeEnd
}) {
  const [width, setWidthState] = (0, import_react18.useState)(
    () => readStoredWidth(storageKey, defaultWidth, minWidth, maxWidth)
  );
  const [isDragging, setIsDragging] = (0, import_react18.useState)(false);
  const latestOnResize = (0, import_react18.useRef)(onResize);
  latestOnResize.current = onResize;
  const latestOnResizeEnd = (0, import_react18.useRef)(onResizeEnd);
  latestOnResizeEnd.current = onResizeEnd;
  (0, import_react18.useEffect)(() => {
    setWidthState((prev) => clampWidth(prev, minWidth, maxWidth));
  }, [minWidth, maxWidth]);
  const setWidth = (0, import_react18.useCallback)(
    (next) => {
      const clamped = clampWidth(next, minWidth, maxWidth);
      setWidthState(clamped);
      latestOnResize.current?.(clamped);
    },
    [minWidth, maxWidth]
  );
  const commitWidth = (0, import_react18.useCallback)(
    (finalWidth) => {
      const clamped = clampWidth(finalWidth, minWidth, maxWidth);
      writeStoredWidth(storageKey, clamped);
      latestOnResizeEnd.current?.(clamped);
    },
    [storageKey, minWidth, maxWidth]
  );
  const resetWidth = (0, import_react18.useCallback)(() => {
    const clamped = clampWidth(defaultWidth, minWidth, maxWidth);
    setWidthState(clamped);
    writeStoredWidth(storageKey, clamped);
    latestOnResize.current?.(clamped);
    latestOnResizeEnd.current?.(clamped);
  }, [defaultWidth, minWidth, maxWidth, storageKey]);
  const handleProps = {
    side,
    currentWidth: width,
    defaultWidth,
    minWidth,
    maxWidth,
    step,
    isDragging,
    onWidthChange: setWidth,
    onWidthCommit: commitWidth,
    onReset: resetWidth,
    onDraggingChange: setIsDragging
  };
  return {
    width,
    setWidth,
    resetWidth,
    isDragging,
    handleProps
  };
}
function ResizeHandle({
  side,
  currentWidth,
  defaultWidth,
  minWidth,
  maxWidth,
  step = 16,
  label,
  className,
  isDragging: controlledDragging,
  onWidthChange,
  onWidthCommit,
  onReset,
  onDraggingChange
}) {
  const [internalDragging, setInternalDragging] = (0, import_react18.useState)(false);
  const dragging = controlledDragging ?? internalDragging;
  const widthRef = (0, import_react18.useRef)(currentWidth);
  widthRef.current = currentWidth;
  const setDragging = (0, import_react18.useCallback)(
    (next) => {
      setInternalDragging(next);
      onDraggingChange?.(next);
    },
    [onDraggingChange]
  );
  const handlePointerDown = (0, import_react18.useCallback)(
    (ev) => {
      if (ev.button !== 0 && ev.pointerType === "mouse") return;
      ev.preventDefault();
      ev.stopPropagation();
      const startX = ev.clientX;
      const startWidth = widthRef.current;
      let latestWidth = startWidth;
      setDragging(true);
      const onPointerMove = (moveEv) => {
        moveEv.preventDefault();
        const delta = moveEv.clientX - startX;
        const rawNext = side === "left" ? startWidth + delta : startWidth - delta;
        const clamped = clampWidth(rawNext, minWidth, maxWidth);
        if (clamped !== latestWidth) {
          latestWidth = clamped;
          onWidthChange(clamped);
        }
      };
      const finishDrag = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", finishDrag);
        window.removeEventListener("pointercancel", finishDrag);
        setDragging(false);
        onWidthCommit?.(latestWidth);
      };
      window.addEventListener("pointermove", onPointerMove, { passive: false });
      window.addEventListener("pointerup", finishDrag);
      window.addEventListener("pointercancel", finishDrag);
    },
    [side, minWidth, maxWidth, onWidthChange, onWidthCommit, setDragging]
  );
  const handleDoubleClick = (0, import_react18.useCallback)(
    (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (onReset) {
        onReset();
      } else {
        const clamped = clampWidth(defaultWidth, minWidth, maxWidth);
        onWidthChange(clamped);
        onWidthCommit?.(clamped);
      }
    },
    [defaultWidth, minWidth, maxWidth, onReset, onWidthChange, onWidthCommit]
  );
  const handleKeyDown = (0, import_react18.useCallback)(
    (ev) => {
      const deltaStep = ev.shiftKey ? step * 3 : step;
      let next = null;
      if (ev.key === "ArrowLeft") {
        next = side === "left" ? widthRef.current - deltaStep : widthRef.current + deltaStep;
      } else if (ev.key === "ArrowRight") {
        next = side === "left" ? widthRef.current + deltaStep : widthRef.current - deltaStep;
      } else if (ev.key === "Home") {
        next = minWidth;
      } else if (ev.key === "End") {
        next = maxWidth;
      } else if (ev.key === "Enter" || ev.key === "0") {
        next = defaultWidth;
      }
      if (next !== null) {
        ev.preventDefault();
        const clamped = clampWidth(next, minWidth, maxWidth);
        onWidthChange(clamped);
        onWidthCommit?.(clamped);
      }
    },
    [side, step, minWidth, maxWidth, defaultWidth, onWidthChange, onWidthCommit]
  );
  const ariaLabel = label || (side === "left" ? "\u8C03\u6574\u5DE6\u4FA7\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09" : "\u8C03\u6574\u53F3\u4FA7\u680F\u5BBD\u5EA6\uFF08\u53CC\u51FB\u91CD\u7F6E\uFF09");
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      "div",
      {
        role: "separator",
        "aria-orientation": "vertical",
        "aria-label": ariaLabel,
        "aria-valuemin": minWidth,
        "aria-valuemax": maxWidth,
        "aria-valuenow": Math.round(currentWidth),
        tabIndex: 0,
        title: ariaLabel,
        className: ["dui-resize-handle", className || ""].filter(Boolean).join(" "),
        "data-side": side,
        "data-dragging": dragging ? "true" : void 0,
        onPointerDown: handlePointerDown,
        onDoubleClick: handleDoubleClick,
        onKeyDown: handleKeyDown
      }
    ),
    dragging && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dui-resize-shield", "aria-hidden": "true" })
  ] });
}
function ResizablePanel({
  side,
  width: controlledWidth,
  defaultWidth = 320,
  minWidth = 220,
  maxWidth = 640,
  storageKey,
  collapsed = false,
  step = 16,
  handleLabel,
  onWidthChange,
  onResizeEnd,
  className,
  style,
  children
}) {
  const { width: internalWidth, setWidth, resetWidth, isDragging, handleProps } = useResizableWidth({
    storageKey,
    defaultWidth,
    minWidth,
    maxWidth,
    side,
    step,
    onResize: onWidthChange,
    onResizeEnd
  });
  const activeWidth = controlledWidth !== void 0 ? clampWidth(controlledWidth, minWidth, maxWidth) : internalWidth;
  const handleWidthChange = (0, import_react18.useCallback)(
    (next) => {
      if (controlledWidth !== void 0) {
        onWidthChange?.(clampWidth(next, minWidth, maxWidth));
      } else {
        setWidth(next);
      }
    },
    [controlledWidth, minWidth, maxWidth, onWidthChange, setWidth]
  );
  const handleReset = (0, import_react18.useCallback)(() => {
    if (controlledWidth !== void 0) {
      const clamped = clampWidth(defaultWidth, minWidth, maxWidth);
      onWidthChange?.(clamped);
      onResizeEnd?.(clamped);
    } else {
      resetWidth();
    }
  }, [controlledWidth, defaultWidth, minWidth, maxWidth, onWidthChange, onResizeEnd, resetWidth]);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
    "aside",
    {
      className: ["dui-root", "dui-resizable-panel", className || ""].filter(Boolean).join(" "),
      "data-side": side,
      "data-collapsed": collapsed ? "true" : void 0,
      "data-dragging": isDragging ? "true" : void 0,
      style: {
        ...style,
        width: collapsed ? 0 : `${activeWidth}px`
      },
      children: [
        side === "right" && !collapsed && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          ResizeHandle,
          {
            ...handleProps,
            currentWidth: activeWidth,
            label: handleLabel,
            onWidthChange: handleWidthChange,
            onReset: handleReset
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "dui-resizable-panel-content", children }),
        side === "left" && !collapsed && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          ResizeHandle,
          {
            ...handleProps,
            currentWidth: activeWidth,
            label: handleLabel,
            onWidthChange: handleWidthChange,
            onReset: handleReset
          }
        )
      ]
    }
  );
}

// src/client/BuildStreamView.tsx
var import_react20 = require("react");

// src/client/TimelineView.tsx
var import_react19 = require("react");
var import_jsx_runtime21 = require("react/jsx-runtime");
var NOOP_SUBSCRIBE2 = () => () => {
};
var EMPTY_SNAPSHOT = () => void 0;
function useSessionTimelineProjection(ctx, sessionId, fallbackTimeline) {
  const sessions = getClientService(ctx, "sessions");
  const list = sessions?.list;
  const listSnapshot = (0, import_react19.useSyncExternalStore)(
    (0, import_react19.useCallback)((listener) => list ? list.subscribe(listener) : () => {
    }, [list]),
    (0, import_react19.useCallback)(() => list ? list.getSnapshot() : void 0, [list])
  );
  const face = (0, import_react19.useMemo)(() => {
    try {
      return sessions?.binding?.(sessionId)?.session.projections.faceOf("timeline");
    } catch {
      return void 0;
    }
  }, [sessions, sessionId, listSnapshot]);
  const liveRaw = (0, import_react19.useSyncExternalStore)(
    (0, import_react19.useCallback)((listener) => face ? face.subscribe(listener) : NOOP_SUBSCRIBE2(), [face]),
    (0, import_react19.useCallback)(() => face ? face.getSnapshot() : EMPTY_SNAPSHOT(), [face])
  );
  const publishedRaw = listSnapshot?.projectionsBySession?.[sessionId]?.values?.timeline;
  const liveRunning = listSnapshot?.byId?.[sessionId]?.running;
  const raw = liveRaw ?? publishedRaw ?? fallbackTimeline;
  return { raw, liveRunning };
}
function TimelineView2({
  ctx,
  t,
  sessionId,
  running,
  fallbackTimeline,
  suppressEmptyWorkingPill = false,
  collapsible = false,
  defaultCollapsed = false,
  autoCollapseOnComplete = false,
  className
}) {
  const { raw, liveRunning } = useSessionTimelineProjection(ctx, sessionId, fallbackTimeline);
  const effectiveRunning = liveRunning ?? running;
  const locale = (0, import_react19.useMemo)(
    () => t("cancel") === "Cancel" ? "en" : "zh",
    [t]
  );
  const parsed = (0, import_react19.useMemo)(() => parseTimelineData(raw), [raw]);
  const activeTree = (0, import_react19.useMemo)(() => {
    if (!parsed || parsed.trees.length === 0) return null;
    if (parsed.activeTreeId) {
      const match = parsed.trees.find((tr) => tr.id === parsed.activeTreeId);
      if (match) return match;
    }
    return parsed.trees[parsed.trees.length - 1] ?? null;
  }, [parsed]);
  const hasActiveTasks = (0, import_react19.useMemo)(
    () => Boolean(activeTree && activeTree.tasks.some((task) => task.status !== "retired")),
    [activeTree]
  );
  if (!hasActiveTasks && !effectiveRunning) {
    if (suppressEmptyWorkingPill) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "dsh-app-center-idle-note", children: t("timelineIdleEmptyDesc") });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
    TimelineView,
    {
      timeline: parsed ?? raw,
      running: effectiveRunning,
      title: activeTree?.title ? void 0 : t("timelineTitle"),
      locale,
      collapsible,
      defaultCollapsed,
      autoCollapseOnComplete,
      suppressEmptyWorkingPill,
      className
    }
  );
}

// src/client/BuildStreamView.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
function toDuiLiveActivity(activity) {
  if (!activity) return null;
  const phase = activity.phase === "tool" || activity.phase === "subagent" ? activity.phase : "thinking";
  return {
    phase,
    toolName: activity.toolName,
    detail: activity.detail,
    activeSubagents: activity.activeSubagents,
    recentActions: activity.recentActions
  };
}
function resolvePolledMessages(normalized, isRunning, optimistic) {
  if (optimistic && normalized.length < optimistic.minCount) {
    if (isRunning) {
      return {
        messages: [
          ...normalized,
          { id: optimistic.id, role: "user", text: optimistic.text }
        ],
        nextOptimistic: optimistic
      };
    }
    return {
      messages: normalized.length > 0 ? normalized : [{ id: optimistic.id, role: "user", text: optimistic.text }],
      nextOptimistic: null
    };
  }
  if (isRunning && normalized.length > 0) {
    const lastIdx = normalized.length - 1;
    const last = normalized[lastIdx];
    if (last.role === "assistant" && !last.streaming) {
      const next = normalized.slice();
      next[lastIdx] = { ...last, streaming: true };
      return { messages: next, nextOptimistic: null };
    }
  }
  return { messages: normalized, nextOptimistic: null };
}
function BuildStreamView({
  ctx,
  t,
  sessionId,
  appName,
  initialPrompt,
  isRunning,
  isCompleted,
  elapsedSec,
  lastError,
  notice,
  messages,
  lastAssistantText,
  fallbackNarrative,
  liveActivity,
  fallbackTimeline,
  approvalNode,
  askNode,
  compactMode = false,
  steerText,
  sendingSteer,
  stopping,
  speechAvailable = false,
  transcribeAudioOverride,
  onSteerChange,
  onSendSteer,
  onStop,
  selectedModel,
  onModelChange,
  loadCatalogOverride,
  selectModelOverride,
  launching = false,
  onLaunchBuiltApp,
  onOpenAppDetail
}) {
  const locale = (0, import_react20.useMemo)(
    () => t("cancel") === "Cancel" ? "en" : "zh",
    [t]
  );
  const showLiveActivityBar = isRunning && !askNode && !approvalNode;
  const trimmedAssistant = (lastAssistantText ?? "").trim();
  const appendVoice = (text) => {
    const trimmed = steerText.trim();
    onSteerChange(trimmed ? `${trimmed} ${text}` : text);
  };
  const customTimelineNode = ctx ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    TimelineView2,
    {
      ctx,
      t,
      sessionId,
      running: isRunning,
      fallbackTimeline,
      suppressEmptyWorkingPill: showLiveActivityBar || Boolean(trimmedAssistant),
      collapsible: true,
      defaultCollapsed: isCompleted && !isRunning,
      autoCollapseOnComplete: true
    }
  ) : fallbackTimeline !== void 0 && fallbackTimeline !== null ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    TimelineView2,
    {
      ctx: {},
      t,
      sessionId,
      running: isRunning,
      fallbackTimeline,
      suppressEmptyWorkingPill: true,
      collapsible: true,
      defaultCollapsed: isCompleted && !isRunning,
      autoCollapseOnComplete: true
    }
  ) : null;
  const composerTrailing = /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
      ModelSelector,
      {
        ctx,
        t,
        sessionId,
        value: selectedModel,
        compact: true,
        disabled: sendingSteer,
        onChange: onModelChange,
        loadCatalogOverride,
        selectModelOverride
      }
    ),
    (ctx || transcribeAudioOverride) && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
      VoiceHoldButton,
      {
        ctx,
        t,
        speechAvailable,
        variant: "pill",
        compact: true,
        disabled: sendingSteer,
        transcribeAudioOverride,
        onTranscript: appendVoice
      }
    )
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "div",
    {
      className: compactMode ? "dsh-app-center-build-container dsh-app-center-build-container-compact" : "dsh-app-center-build-container",
      children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        AgentOutputView,
        {
          mode: "build",
          locale,
          compactMode,
          stepDisplayMode: "concise",
          collapsedReplyMode: "final-only",
          timelineAutoCollapse: true,
          showHeader: false,
          appName,
          initialPrompt,
          messages,
          lastAssistantText,
          fallbackNarrative,
          liveActivity: toDuiLiveActivity(liveActivity),
          customTimelineNode,
          approvalNode,
          askNode,
          isRunning,
          isCompleted,
          elapsedSec,
          lastError,
          notice,
          launching,
          onLaunchBuiltApp,
          onOpenAppDetail,
          completionTitle: appName || t("studioCompletionTitle"),
          completionDescription: t("studioCompletionDesc"),
          showComposer: true,
          showVoice: false,
          inputValue: steerText,
          onInputChange: onSteerChange,
          onSend: () => onSendSteer(),
          onStop,
          sending: sendingSteer,
          stopping,
          placeholder: t("studioSteerPlaceholder"),
          composerTrailing
        }
      )
    }
  );
}

// src/client/SessionApprovalCard.tsx
var import_react21 = require("react");
var import_jsx_runtime23 = require("react/jsx-runtime");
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
  const [busyOutcome, setBusyOutcome] = (0, import_react21.useState)(null);
  const [errorText, setErrorText] = (0, import_react21.useState)(null);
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
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      "section",
      {
        className: "dsh-app-center-tray dsh-app-center-approval-tray",
        role: "alert",
        "aria-live": "polite",
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-approval-card-inner", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "dsh-app-center-approval-meta-row", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(ShieldAlertIcon, { size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: t("sessionApprovalBadge") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "dsh-app-center-approval-reason", children: t("sessionApprovalRemoteNotice") }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "dsh-app-center-approval-card-foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", {}),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                onClick: onOpenFullSession,
                children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: t("sessionApprovalGoApprove") })
              }
            )
          ] })
        ] })
      }
    );
  }
  const reasonText = resolveApprovalReason(ctx, approval, t);
  const isBusy = busyOutcome !== null;
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "section",
    {
      className: "dsh-app-center-tray dsh-app-center-approval-tray",
      role: "alert",
      "aria-live": "polite",
      children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-approval-card-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "dsh-app-center-approval-meta-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(ShieldAlertIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: t("sessionApprovalBadge") })
            ] }),
            approval.toolName && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-mono", children: approval.toolName })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: onOpenFullSession,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(ExternalLinkIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: t("studioViewFullSession") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "dsh-app-center-approval-reason", children: reasonText }),
        errorText && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", style: { margin: 0 }, children: errorText }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "dsh-app-center-approval-card-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
              disabled: isBusy || !approval.answerable,
              onClick: () => void handleAnswer("rejected"),
              children: [
                busyOutcome === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(QuietSpinner, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: busyOutcome === "rejected" ? t("sessionApprovalResolving") : t("sessionApprovalReject") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
              disabled: isBusy || !approval.answerable,
              onClick: () => void handleAnswer("allowed-once"),
              children: [
                busyOutcome === "allowed-once" && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(QuietSpinner, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: busyOutcome === "allowed-once" ? t("sessionApprovalResolving") : t("sessionApprovalAllowOnce") })
              ]
            }
          )
        ] })
      ] })
    }
  );
}

// src/client/VisualAskCard.tsx
var import_react22 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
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
  const containerRef = (0, import_react22.useRef)(null);
  const [size, setSize] = (0, import_react22.useState)({ width: 0, height: 0 });
  (0, import_react22.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { ref: containerRef, className: viewportClass, "data-mode": fitMode, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
    "div",
    {
      className: "dsh-app-center-visual-frame-box",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-visual-frame-toolbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: title }),
          state?.status === "ready" && state.html && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: (e) => {
                e.stopPropagation();
                onZoom(title, state.html);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ExpandIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: t("askZoomIn") })
              ]
            }
          )
        ] }),
        !state || state.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: t("askLoadingVisual") }) : state.status === "error" || !state.html ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: formatText(t, "askVisualLoadError", { error: state.error ?? "empty" }) }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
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
  loadVisualOverride,
  transcribeAudioOverride,
  onSubmitted
}) {
  const [stepIndex, setStepIndex] = (0, import_react22.useState)(0);
  const [activeTabIdx, setActiveTabIdx] = (0, import_react22.useState)(0);
  const [selections, setSelections] = (0, import_react22.useState)({});
  const [customNotes, setCustomNotes] = (0, import_react22.useState)({});
  const [visualCache, setVisualCache] = (0, import_react22.useState)({});
  const [submitting, setSubmitting] = (0, import_react22.useState)(false);
  const [errorText, setErrorText] = (0, import_react22.useState)(null);
  const [fullscreen, setFullscreen] = (0, import_react22.useState)(null);
  const fsTitleId = (0, import_react22.useId)();
  const fsDialogRef = (0, import_react22.useRef)(null);
  (0, import_react22.useEffect)(() => {
    const dialog = fsDialogRef.current;
    if (!dialog) return;
    if (fullscreen) {
      if (!dialog.open && typeof dialog.showModal === "function") {
        try {
          dialog.showModal();
        } catch {
        }
      }
    } else if (dialog.open && typeof dialog.close === "function") {
      try {
        dialog.close();
      } catch {
      }
    }
  }, [fullscreen]);
  (0, import_react22.useEffect)(() => {
    setStepIndex(0);
    setActiveTabIdx(0);
    setSelections({});
    setCustomNotes({});
    setSubmitting(false);
    setErrorText(null);
    setFullscreen(null);
  }, [ask.key]);
  (0, import_react22.useEffect)(() => {
    setActiveTabIdx(0);
    setFullscreen(null);
  }, [stepIndex]);
  (0, import_react22.useEffect)(() => {
    if (!fullscreen) return void 0;
    const onKey = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        setFullscreen(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);
  const pathsToFetch = (0, import_react22.useMemo)(() => {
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
  (0, import_react22.useEffect)(() => {
    let cancelled = false;
    for (const visualPath of pathsToFetch) {
      setVisualCache((prev) => {
        if (prev[visualPath]) return prev;
        return { ...prev, [visualPath]: { status: "loading" } };
      });
      const loader = loadVisualOverride ? loadVisualOverride(visualPath).then((html) => ({ html })) : ctx ? callAppCenterRpc(ctx, "readVisualFile", {
        sessionId: ask.sessionId,
        ...appId ? { appId } : {},
        visualPath
      }) : Promise.reject(new Error("Visual loader unavailable"));
      void loader.then((res) => {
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
  }, [ctx, ask.sessionId, appId, loadVisualOverride, pathsToFetch]);
  const resolveVisualState = (0, import_react22.useCallback)(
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
  const previewItems = (0, import_react22.useMemo)(() => {
    const items = [];
    if (questionVisualState !== void 0) {
      items.push({
        id: "question-visual",
        title: currentQuestion.header || currentQuestion.question,
        state: questionVisualState
      });
    }
    options.forEach((opt, idx) => {
      const st = optionVisualStates[idx];
      if (st !== void 0) {
        items.push({
          id: `option-${idx}`,
          title: opt.label,
          optionLabel: opt.label,
          optionIndex: idx,
          state: st
        });
      }
    });
    return items;
  }, [currentQuestion.header, currentQuestion.question, options, optionVisualStates, questionVisualState]);
  const openFullscreen = (activeId, mode = "single") => {
    const fallbackId = hasOptionVisuals && previewItems.some((it) => it.id === `option-${activeTabIdx}`) ? `option-${activeTabIdx}` : previewItems[0]?.id;
    const resolvedId = activeId || fallbackId;
    if (!resolvedId) return;
    setFullscreen({ activeId: resolvedId, mode, fitMode: "fit" });
  };
  const handleFullscreenPickOption = (opt, idx) => {
    const targetId = `option-${idx}`;
    if (previewItems.some((it) => it.id === targetId)) {
      setActiveTabIdx(idx);
      setFullscreen((curr) => curr ? { ...curr, activeId: targetId } : null);
    }
    toggleOption(opt.label);
  };
  const renderOptions = () => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
    "div",
    {
      className: hasOptionVisuals ? "dsh-app-center-ask-option-grid" : "dsh-app-center-ask-option-list",
      children: options.map((opt, idx) => {
        const selected = currentSelected.includes(opt.label);
        const optVisual = optionVisualStates[idx];
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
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
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-option-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-ask-option-label", children: opt.label }),
                  opt.description && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "dsh-app-center-ask-option-desc", children: opt.description })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-ask-check",
                    "data-multi": isMulti ? "true" : void 0,
                    "data-selected": selected ? "true" : void 0,
                    "aria-hidden": "true",
                    children: selected && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CheckIcon, { size: 11 })
                  }
                )
              ] }),
              optVisual && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                PrototypeFrame,
                {
                  t,
                  title: opt.label,
                  state: optVisual,
                  onZoom: () => openFullscreen(`option-${idx}`, "single")
                }
              )
            ]
          },
          opt.label
        );
      })
    }
  );
  const effectiveLayout = hasOptionVisuals ? "tabs" : currentQuestion.visualLayout === "split" || questionVisualState !== void 0 ? "split" : "grid";
  const renderTabsView = () => {
    const safeIdx = Math.min(activeTabIdx, Math.max(0, options.length - 1));
    const activeOpt = options[safeIdx];
    const activeVisual = optionVisualStates[safeIdx];
    if (!activeOpt) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-option-list", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-tabstrip", role: "tablist", children: options.map((opt, idx) => {
        const isPicked = currentSelected.includes(opt.label);
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": idx === safeIdx,
            className: "dsh-app-center-tab",
            "data-selected": isPicked ? "true" : void 0,
            onClick: () => {
              setActiveTabIdx(idx);
              if (!isMulti) {
                toggleOption(opt.label);
              }
            },
            children: [
              isMulti && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "span",
                {
                  role: "checkbox",
                  "aria-checked": isPicked,
                  className: "dsh-app-center-ask-check",
                  "data-multi": "true",
                  "data-selected": isPicked ? "true" : void 0,
                  onClick: (ev) => {
                    ev.stopPropagation();
                    setActiveTabIdx(idx);
                    toggleOption(opt.label);
                  },
                  children: isPicked && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CheckIcon, { size: 10 })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: opt.label }),
              !isMulti && isPicked && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CheckIcon, { size: 11 })
            ]
          },
          opt.label
        );
      }) }),
      activeOpt.description && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "dsh-app-center-ask-option-desc", children: activeOpt.description }),
      activeVisual && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        PrototypeFrame,
        {
          t,
          title: activeOpt.label,
          state: activeVisual,
          tall: true,
          onZoom: () => openFullscreen(`option-${safeIdx}`, "single")
        }
      )
    ] });
  };
  const activeFsItem = fullscreen ? previewItems.find((it) => it.id === fullscreen.activeId) ?? previewItems[0] : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "dsh-app-center-ask-section", "aria-live": "polite", children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-meta-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: currentQuestion.header || t("askNeedConfirm") }),
        hasAnyVisual && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-pill", children: t("askVisualBadge") }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-pill", children: isMulti ? t("askMultiSelectHint") : t("askSingleSelectHint") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-nav", children: [
        previewItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: () => openFullscreen(void 0, "single"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ExpandIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: t("askZoomIn") })
            ]
          }
        ),
        comparableItems.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: () => openFullscreen(void 0, "compare"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ExpandIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: t("askCompareAll") })
            ]
          }
        ),
        questions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: formatText(t, "askStepProgress", {
          current: stepIndex + 1,
          total: questions.length
        }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-title-block", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { className: "dsh-app-center-ask-question", children: currentQuestion.question }),
      currentQuestion.detail && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "dsh-app-center-ask-detail", children: currentQuestion.detail })
    ] }),
    previewItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-narrow-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-primary",
          style: { flex: "1 1 auto" },
          onClick: () => openFullscreen(void 0, "single"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ExpandIcon, { size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: t("askOpenFullscreen") })
          ]
        }
      ),
      comparableItems.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-subtle",
          onClick: () => openFullscreen(void 0, "compare"),
          children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: t("askCompareAll") })
        }
      )
    ] }),
    effectiveLayout === "tabs" ? renderTabsView() : effectiveLayout === "split" && questionVisualState ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-split", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        PrototypeFrame,
        {
          t,
          title: currentQuestion.header || t("askZoomTitle"),
          state: questionVisualState,
          tall: true,
          onZoom: () => openFullscreen("question-visual", "single")
        }
      ),
      renderOptions()
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      questionVisualState && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        PrototypeFrame,
        {
          t,
          title: currentQuestion.header || t("askZoomTitle"),
          state: questionVisualState,
          tall: true,
          onZoom: () => openFullscreen("question-visual", "single")
        }
      ),
      options.length > 0 && renderOptions()
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-custom-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "input",
        {
          type: "text",
          className: "dsh-app-center-steer-input",
          value: currentCustom,
          placeholder: t("askCustomPlaceholder"),
          onChange: (e) => updateCustom(e.target.value)
        }
      ),
      (ctx || transcribeAudioOverride) && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        VoiceHoldButton,
        {
          ctx,
          t,
          speechAvailable,
          compact: true,
          disabled: submitting,
          transcribeAudioOverride,
          onTranscript: appendVoiceCustom
        }
      )
    ] }),
    errorText && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: errorText }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-footer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-nav", children: [
        questions.length > 1 && stepIndex > 0 && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle",
            disabled: submitting,
            onClick: () => setStepIndex((i) => Math.max(0, i - 1)),
            children: t("askPrev")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-ask-nav", children: questions.length > 1 && stepIndex < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-primary",
          disabled: !canProceedCurrent,
          onClick: () => setStepIndex((i) => Math.min(questions.length - 1, i + 1)),
          children: t("askNext")
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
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
    fullscreen && activeFsItem && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "dialog",
      {
        ref: fsDialogRef,
        className: "dsh-app-center-fs-overlay",
        "aria-modal": "true",
        "aria-labelledby": fsTitleId,
        onCancel: (ev) => {
          ev.preventDefault();
          setFullscreen(null);
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-fs-header", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-fs-title-group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "warn", children: t("askVisualBadge") }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { id: fsTitleId, className: "dsh-app-center-fs-title", title: currentQuestion.question, children: currentQuestion.question }),
              questions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: [
                stepIndex + 1,
                " / ",
                questions.length
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-dialog-header-actions", children: [
              fullscreen.mode === "compare" && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                  onClick: () => setFullscreen(
                    (curr) => curr ? { ...curr, fitMode: curr.fitMode === "fit" ? "actual" : "fit" } : null
                  ),
                  children: fullscreen.fitMode === "fit" ? t("askCompareActual") : t("askCompareFit")
                }
              ),
              previewItems.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                  onClick: () => setFullscreen(
                    (curr) => curr ? { ...curr, mode: curr.mode === "compare" ? "single" : "compare" } : null
                  ),
                  children: fullscreen.mode === "compare" ? t("askSingleView") : t("askCompareAll")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-icon-button",
                  "aria-label": t("dialogClose"),
                  title: t("dialogClose"),
                  onClick: () => setFullscreen(null),
                  children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CloseIcon, { size: 16 })
                }
              )
            ] })
          ] }),
          fullscreen.mode === "compare" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "div",
            {
              className: comparableItems.length <= 3 ? "dsh-app-center-compare-body dsh-app-center-compare-body-fill" : "dsh-app-center-compare-body",
              children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "div",
                {
                  className: comparableItems.length <= 3 ? "dsh-app-center-compare-grid dsh-app-center-compare-grid-fill" : "dsh-app-center-compare-grid",
                  style: {
                    "--compare-cols": String(Math.max(1, Math.min(comparableItems.length, 3)))
                  },
                  children: comparableItems.map(({ opt, state }) => {
                    const selected = currentSelected.includes(opt.label);
                    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
                      "div",
                      {
                        className: "dsh-app-center-compare-pane",
                        "data-selected": selected ? "true" : void 0,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-compare-head", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-compare-title", title: opt.label, children: opt.label }),
                            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
                              "button",
                              {
                                type: "button",
                                className: selected ? "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm" : "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                                onClick: () => toggleOption(opt.label),
                                children: [
                                  selected && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CheckIcon, { size: 11 }),
                                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: selected ? t("askSelectedOption") : t("askSelectThisOption") })
                                ]
                              }
                            )
                          ] }),
                          !state || state.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: t("askLoadingVisual") }) : state.status === "error" || !state.html ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: formatText(t, "askVisualLoadError", { error: state.error ?? "empty" }) }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                            ScaledPrototypeFrame,
                            {
                              html: state.html,
                              title: opt.label,
                              variant: "compare",
                              fitMode: fullscreen.fitMode
                            }
                          )
                        ]
                      },
                      opt.label
                    );
                  })
                }
              )
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-fs-single", children: [
            options.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-fs-top-strip", role: isMulti ? "group" : "radiogroup", children: options.map((opt, idx) => {
                const selected = currentSelected.includes(opt.label);
                const viewing = activeFsItem.id === `option-${idx}`;
                return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
                  "button",
                  {
                    type: "button",
                    role: isMulti ? "checkbox" : "radio",
                    "aria-checked": selected,
                    className: "dsh-app-center-fs-top-btn",
                    "data-viewing": viewing ? "true" : void 0,
                    "data-selected": selected ? "true" : void 0,
                    onClick: () => handleFullscreenPickOption(opt, idx),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                        "span",
                        {
                          className: "dsh-app-center-ask-check",
                          "data-multi": isMulti ? "true" : void 0,
                          "data-selected": selected ? "true" : void 0,
                          "aria-hidden": "true",
                          children: selected && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CheckIcon, { size: 10 })
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-fs-top-label", children: opt.label }),
                      selected && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-fs-chip", children: t("askSelectedOption") })
                    ]
                  },
                  `fs-top-${opt.label}`
                );
              }) }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("aside", { className: "dsh-app-center-fs-sidebar", "aria-label": t("askOptionsHeading"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-fs-sidebar-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: t("askOptionsHeading") }),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-num", children: options.length })
                ] }),
                currentQuestion.detail && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "dsh-app-center-fs-sidebar-detail", children: currentQuestion.detail }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-fs-option-list", role: isMulti ? "group" : "radiogroup", children: options.map((opt, idx) => {
                  const selected = currentSelected.includes(opt.label);
                  const viewing = activeFsItem.id === `option-${idx}`;
                  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
                    "button",
                    {
                      type: "button",
                      role: isMulti ? "checkbox" : "radio",
                      "aria-checked": selected,
                      className: "dsh-app-center-fs-option-card",
                      "data-viewing": viewing ? "true" : void 0,
                      "data-selected": selected ? "true" : void 0,
                      onClick: () => handleFullscreenPickOption(opt, idx),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-fs-option-top", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                            "span",
                            {
                              className: "dsh-app-center-ask-check",
                              "data-multi": isMulti ? "true" : void 0,
                              "data-selected": selected ? "true" : void 0,
                              "aria-hidden": "true",
                              children: selected && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(CheckIcon, { size: 10 })
                            }
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-fs-option-title", children: opt.label }),
                          selected && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "dsh-app-center-fs-chip", children: t("askSelectedOption") })
                        ] }),
                        opt.description && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "dsh-app-center-fs-option-desc", children: opt.description })
                      ]
                    },
                    `fs-side-${opt.label}`
                  );
                }) })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-fs-stage", children: activeFsItem.state.status === "ready" && activeFsItem.state.html ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
              "iframe",
              {
                className: "dsh-app-center-lightbox-iframe",
                sandbox: "allow-scripts",
                srcDoc: activeFsItem.state.html,
                title: activeFsItem.title
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "dsh-app-center-visual-placeholder", children: activeFsItem.state.status === "error" ? formatText(t, "askVisualLoadError", { error: activeFsItem.state.error ?? "empty" }) : t("askLoadingVisual") }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-fs-footer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-custom-row", style: { flex: "1 1 220px" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "input",
                {
                  type: "text",
                  className: "dsh-app-center-steer-input",
                  value: currentCustom,
                  placeholder: t("askCustomPlaceholder"),
                  onChange: (e) => updateCustom(e.target.value)
                }
              ),
              (ctx || transcribeAudioOverride) && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                VoiceHoldButton,
                {
                  ctx,
                  t,
                  speechAvailable,
                  compact: true,
                  disabled: submitting,
                  transcribeAudioOverride,
                  onTranscript: appendVoiceCustom
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "dsh-app-center-ask-nav", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip",
                  disabled: submitting,
                  onClick: handleLetAiDecide,
                  children: t("askLetAiDecide")
                }
              ),
              questions.length > 1 && stepIndex < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-primary",
                  disabled: !canProceedCurrent,
                  onClick: () => setStepIndex((i) => Math.min(questions.length - 1, i + 1)),
                  children: t("askNext")
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-primary",
                  disabled: submitting || !canProceedCurrent,
                  onClick: () => void handleSubmitAll(),
                  children: submitting ? t("askSubmitting") : t("askSubmit")
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}

// src/client/CreateStudio.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
var DELEGATED_SYMBOL = Symbol("app-center-ask-delegated");
var NOOP_SUBSCRIBE3 = () => () => {
};
var EMPTY_MAP_SNAPSHOT = () => void 0;
function deriveDraftName(idea, fallback) {
  const cleaned = idea.trim().replace(/\s+/g, " ");
  if (!cleaned) return fallback;
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}\u2026` : cleaned;
}
function isPendingApproval(item) {
  return Boolean(
    item && item.kind === "approval" && item.answerable === true && typeof item.answer === "function"
  );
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
  const [idea, setIdea] = (0, import_react23.useState)(initialIdea ?? "");
  const [starting, setStarting] = (0, import_react23.useState)(false);
  const [startError, setStartError] = (0, import_react23.useState)(null);
  const [skipSelfVerify, setSkipSelfVerify] = (0, import_react23.useState)(() => {
    try {
      const saved = window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY);
      return saved !== "true";
    } catch {
      return true;
    }
  });
  const [selectedModel, setSelectedModel] = (0, import_react23.useState)(null);
  const handleToggleSkipSelfVerify = (nextSkip) => {
    setSkipSelfVerify(nextSkip);
    try {
      window.localStorage?.setItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY, String(!nextSkip));
    } catch {
    }
  };
  const [active, setActive] = (0, import_react23.useState)(
    () => initialSessionId && initialAppId ? {
      appId: initialAppId,
      appName: initialAppName || t("studioDraftFallback"),
      sessionId: initialSessionId,
      initialPrompt: initialPrompt || initialIdea || void 0
    } : null
  );
  const [pendingAsk, setPendingAsk] = (0, import_react23.useState)(null);
  const [pollRunning, setPollRunning] = (0, import_react23.useState)(Boolean(initialSessionId));
  const [fallbackTimeline, setFallbackTimeline] = (0, import_react23.useState)(void 0);
  const [lastAssistantText, setLastAssistantText] = (0, import_react23.useState)(void 0);
  const [sessionMessages, setSessionMessages] = (0, import_react23.useState)(() => {
    const seed = (initialPrompt || initialIdea || "").trim();
    return initialSessionId && seed ? [{ id: `studio-init-${initialSessionId}`, role: "user", text: seed }] : [];
  });
  const [pendingInput, setPendingInput] = (0, import_react23.useState)([]);
  const [liveActivity, setLiveActivity] = (0, import_react23.useState)(null);
  const [bundleInstalled, setBundleInstalled] = (0, import_react23.useState)(false);
  const [hadRunningTurn, setHadRunningTurn] = (0, import_react23.useState)(Boolean(initialSessionId));
  const [lastError, setLastError] = (0, import_react23.useState)(null);
  const [elapsedSec, setElapsedSec] = (0, import_react23.useState)(0);
  const [steerText, setSteerText] = (0, import_react23.useState)("");
  const [sendingSteer, setSendingSteer] = (0, import_react23.useState)(false);
  const [stopping, setStopping] = (0, import_react23.useState)(false);
  const [launching, setLaunching] = (0, import_react23.useState)(false);
  const [studioNotice, setStudioNotice] = (0, import_react23.useState)(null);
  const delegatePendingRef = (0, import_react23.useRef)(null);
  const runStartedAtRef = (0, import_react23.useRef)(null);
  const isRunningRef = (0, import_react23.useRef)(Boolean(initialSessionId));
  const optimisticUserRef = (0, import_react23.useRef)(
    initialSessionId && (initialPrompt || initialIdea || "").trim() ? {
      id: `studio-init-${initialSessionId}`,
      text: (initialPrompt || initialIdea || "").trim(),
      minCount: 1
    } : null
  );
  const sessionsService = getClientService(ctx, "sessions");
  const sessionList = sessionsService?.list;
  const listSnapshot = (0, import_react23.useSyncExternalStore)(
    (0, import_react23.useCallback)(
      (listener) => sessionList ? sessionList.subscribe(listener) : NOOP_SUBSCRIBE3(),
      [sessionList]
    ),
    (0, import_react23.useCallback)(() => sessionList ? sessionList.getSnapshot() : void 0, [sessionList])
  );
  const uiSessionService = getClientService(ctx, "uiSession");
  const pendingInteractionsStore = uiSessionService?.pendingInteractions;
  const pendingInteractionsMap = (0, import_react23.useSyncExternalStore)(
    (0, import_react23.useCallback)(
      (listener) => pendingInteractionsStore ? pendingInteractionsStore.subscribe(listener) : NOOP_SUBSCRIBE3(),
      [pendingInteractionsStore]
    ),
    (0, import_react23.useCallback)(
      () => pendingInteractionsStore ? pendingInteractionsStore.getSnapshot() : EMPTY_MAP_SNAPSHOT(),
      [pendingInteractionsStore]
    )
  );
  const activeSessionId = active?.sessionId;
  const embedService = getClientService(ctx, "betterAskUserEmbed");
  const embeddedPending = (0, import_react23.useSyncExternalStore)(
    (0, import_react23.useCallback)(
      (listener) => embedService?.subscribe ? embedService.subscribe(listener) : NOOP_SUBSCRIBE3(),
      [embedService]
    ),
    (0, import_react23.useCallback)(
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
  (0, import_react23.useEffect)(() => {
    if (isRunning) setHadRunningTurn(true);
  }, [isRunning]);
  (0, import_react23.useEffect)(() => {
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
  (0, import_react23.useEffect)(() => {
    if (!studioNotice || studioNotice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setStudioNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [studioNotice]);
  (0, import_react23.useEffect)(() => {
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
          if (typeof status.lastAssistantText === "string" && status.lastAssistantText.trim()) {
            setLastAssistantText(status.lastAssistantText);
          }
          if (Array.isArray(status.messages)) {
            const normalized = normalizeAgentSessionMessages(
              status.messages
            );
            const resolved = resolvePolledMessages(
              normalized,
              statusRunning,
              optimisticUserRef.current
            );
            optimisticUserRef.current = resolved.nextOptimistic;
            setSessionMessages(resolved.messages);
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
  (0, import_react23.useEffect)(() => {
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
          instruction: trimmed,
          skipSelfVerify,
          ...selectedModel ? { model: selectedModel } : {}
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
          mode,
          skipSelfVerify,
          ...selectedModel ? { model: selectedModel } : {}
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
      const optId = `studio-opt-${Date.now()}`;
      optimisticUserRef.current = { id: optId, text: trimmed, minCount: 1 };
      setSessionMessages([{ id: optId, role: "user", text: trimmed, createdAt: Date.now() }]);
      setPollRunning(true);
      setHadRunningTurn(true);
      setBundleInstalled(false);
      setFallbackTimeline(void 0);
      setLastAssistantText(void 0);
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
  const appendSteerTranscript = (0, import_react23.useCallback)((text) => {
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
      const optId = `studio-opt-${Date.now()}`;
      if (!sent) {
        const nextRes = await callAppCenterRpc(ctx, "startIterate", {
          appId: active.appId,
          instruction: text,
          skipSelfVerify,
          ...selectedModel ? { model: selectedModel } : {}
        });
        optimisticUserRef.current = { id: optId, text, minCount: 1 };
        setSessionMessages([{ id: optId, role: "user", text, createdAt: Date.now() }]);
        setActive((prev) => prev ? { ...prev, sessionId: nextRes.sessionId } : prev);
      } else {
        setSessionMessages((prev) => {
          const nextMinCount = prev.length + 1;
          optimisticUserRef.current = { id: optId, text, minCount: nextMinCount };
          return [...prev, { id: optId, role: "user", text, createdAt: Date.now() }];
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
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dsh-app-center-view", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: onBack,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(ArrowLeftIcon, { size: 13 }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: t("backToList") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
          iterateApp ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                onClick: () => onOpenAppDetail(iterateApp.appId),
                children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: iterateApp.appName })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-breadcrumb-current", children: t("iterateTitle") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-breadcrumb-current", children: t("studioTitle") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dsh-app-center-topbar-right", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-topbar-hint", children: isIterateMode ? t("iterateHeaderSubtitle") : t("studioHeaderSubtitle") }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dsh-app-center-instant-studio", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dsh-app-center-instant-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h1", { className: "dsh-app-center-instant-heading", children: iterateApp ? formatText(t, "iterateStudioHeading", { name: iterateApp.appName }) : t("emptyStudioHeading") }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "dsh-app-center-instant-sub", children: isIterateMode ? t("iterateStudioSubtitle") : t("emptyStudioSubtitle") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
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
            skipSelfVerify,
            onSkipSelfVerifyChange: handleToggleSkipSelfVerify,
            selectedModel,
            onModelChange: setSelectedModel,
            onChange: (next) => {
              setIdea(next);
              if (startError) setStartError(null);
            },
            onSubmit: () => void handleStartCreate()
          }
        ),
        startError && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: startError }),
        !isIterateMode && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(StarterPreviewGrid, { t, onSelectIdea: (sample) => setIdea(sample) })
      ] }) })
    ] });
  }
  const isCompleted = !isRunning && !hasAnyAsk && !hasAnyApproval && (bundleInstalled || hadRunningTurn) && !lastError;
  const statusTone2 = hasAnyApproval || hasAnyAsk ? "warn" : lastError ? "error" : isRunning ? "business" : isCompleted ? "success" : void 0;
  const statusDot = hasAnyApproval || hasAnyAsk ? "warn" : lastError ? "error" : isRunning ? "active" : isCompleted ? "done" : "idle";
  const statusLabel = hasAnyApproval ? t("studioStatusWaitingApproval") : hasAnyAsk ? t("studioStatusWaitingAsk") : lastError ? t("studioStatusError") : isRunning ? t("studioStatusWorking") : isCompleted ? t("studioStatusCompleted") : t("studioStatusIdle");
  const narrativeText = hasAnyApproval ? t("studioNarrativeApproval") : hasAnyAsk ? t("studioNarrativeAsk") : isCompleted ? t("studioNarrativeDone") : isRunning ? t("studioNarrativeWorking") : t("studioNarrativeIdle");
  const approvalNode = hasAnyApproval ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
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
  ) : void 0;
  const askNode = hasEmbeddedAsk && embedService?.EmbeddedQuestionPanel ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dsh-app-center-embed-ask", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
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
  ) }) : pendingAsk ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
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
  ) : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dsh-app-center-topbar-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: onBack,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(ArrowLeftIcon, { size: 13 }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: t("backToList") })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-breadcrumb-current", title: active.appName, children: active.appName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": statusTone2, children: [
          isRunning && !hasAnyAsk && !hasAnyApproval && !lastError ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(QuietSpinner, { size: 11 }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dsh-app-center-dot", "data-state": statusDot, "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: statusLabel })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        active.appId && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: () => onOpenAppDetail(active.appId),
            children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: t("studioAppDetail") })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: handleOpenFullSession,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(ExternalLinkIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: t("studioViewFullSession") })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      BuildStreamView,
      {
        ctx,
        t,
        sessionId: active.sessionId,
        appId: active.appId,
        appName: active.appName,
        initialPrompt: active.initialPrompt,
        isRunning,
        isCompleted,
        elapsedSec,
        lastError,
        notice: studioNotice,
        messages: sessionMessages,
        lastAssistantText,
        fallbackNarrative: narrativeText,
        liveActivity,
        fallbackTimeline,
        approvalNode,
        askNode,
        steerText,
        sendingSteer,
        stopping,
        speechAvailable,
        onSteerChange: setSteerText,
        onSendSteer: (e) => void handleSendSteer(e),
        onStop: () => void handleStop(),
        selectedModel,
        onModelChange: setSelectedModel,
        launching,
        onLaunchBuiltApp: () => void handleLaunchBuiltApp(),
        onOpenAppDetail: active.appId ? () => onOpenAppDetail(active.appId) : void 0
      }
    )
  ] });
}

// src/client/InstallAppModal.tsx
var import_react24 = require("react");
var import_jsx_runtime26 = require("react/jsx-runtime");
var DISPLAY_AI_CAPABILITIES3 = [
  "agent",
  "stt",
  "tts",
  "cua",
  "schedule",
  "mcp",
  "skills"
];
var SOURCE_TABS = [
  { id: "github", labelKey: "installTabGithub" },
  { id: "npm", labelKey: "installTabNpm" },
  { id: "archive", labelKey: "installTabArchive" },
  { id: "local", labelKey: "installTabLocal" }
];
function InstallAppModal({
  ctx,
  t,
  open,
  onClose,
  onInstalled,
  onOpenInstalledApp
}) {
  const dialogRef = (0, import_react24.useRef)(null);
  const titleId = (0, import_react24.useId)();
  const [sourceType, setSourceType] = (0, import_react24.useState)("github");
  const [location, setLocation] = (0, import_react24.useState)("");
  const [refInput, setRefInput] = (0, import_react24.useState)("");
  const [subpathInput, setSubpathInput] = (0, import_react24.useState)("");
  const [inspecting, setInspecting] = (0, import_react24.useState)(false);
  const [pickingPath, setPickingPath] = (0, import_react24.useState)(false);
  const [confirming, setConfirming] = (0, import_react24.useState)(false);
  const [error, setError] = (0, import_react24.useState)(null);
  const [preview, setPreview] = (0, import_react24.useState)(null);
  const [selectedIndex, setSelectedIndex] = (0, import_react24.useState)(0);
  const [displayMode, setDisplayMode] = (0, import_react24.useState)("sidebar");
  const [customName, setCustomName] = (0, import_react24.useState)("");
  const [overwrite, setOverwrite] = (0, import_react24.useState)(false);
  const [installedApp, setInstalledApp] = (0, import_react24.useState)(null);
  const cancelActiveStaging = (0, import_react24.useCallback)(
    (stagingId) => {
      if (!stagingId) return;
      void callAppCenterRpc(ctx, "cancelInstallStaging", { stagingId }).catch(() => {
      });
    },
    [ctx]
  );
  const resetModal = (0, import_react24.useCallback)(() => {
    setError(null);
    setPreview(null);
    setSelectedIndex(0);
    setDisplayMode("sidebar");
    setCustomName("");
    setOverwrite(false);
    setInstalledApp(null);
    setInspecting(false);
    setConfirming(false);
  }, []);
  const handleClose = (0, import_react24.useCallback)(() => {
    if (preview && !installedApp) {
      cancelActiveStaging(preview.stagingId);
    }
    resetModal();
    onClose();
  }, [preview, installedApp, cancelActiveStaging, resetModal, onClose]);
  (0, import_react24.useEffect)(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);
  const activeCandidate = preview?.candidates[selectedIndex] ?? preview?.candidates[0];
  (0, import_react24.useEffect)(() => {
    if (!activeCandidate) return;
    setDisplayMode(activeCandidate.hasMainView ? activeCandidate.suggestedDisplayMode || "sidebar" : "app");
    setCustomName(activeCandidate.name);
    setOverwrite(Boolean(activeCandidate.alreadyInstalled));
  }, [activeCandidate]);
  const handlePickLocal = async (kind) => {
    if (pickingPath) return;
    setPickingPath(true);
    setError(null);
    try {
      const res = await callAppCenterRpc(ctx, "pickLocalInstallPath", { kind });
      if (res.path) {
        setLocation(res.path);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setPickingPath(false);
    }
  };
  const handleInspect = async (event) => {
    event.preventDefault();
    const trimmed = location.trim();
    if (!trimmed) {
      setError(t("installLocationRequired"));
      return;
    }
    if (inspecting) return;
    setInspecting(true);
    setError(null);
    try {
      const res = await callAppCenterRpc(ctx, "inspectInstallSource", {
        sourceType,
        location: trimmed,
        ...sourceType === "github" && refInput.trim() ? { ref: refInput.trim() } : {},
        ...sourceType === "github" && subpathInput.trim() ? { subpath: subpathInput.trim() } : {}
      });
      if (!Array.isArray(res.candidates) || res.candidates.length === 0) {
        cancelActiveStaging(res.stagingId);
        setError(formatText(t, "installInspectError", { error: "No valid app.json found" }));
        return;
      }
      setPreview(res);
      setSelectedIndex(0);
      const first = res.candidates[0];
      if (first) {
        setDisplayMode(first.hasMainView ? first.suggestedDisplayMode || "sidebar" : "app");
        setCustomName(first.name);
        setOverwrite(Boolean(first.alreadyInstalled));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(formatText(t, "installInspectError", { error: msg }));
    } finally {
      setInspecting(false);
    }
  };
  const handleConfirm = async () => {
    if (!preview || !activeCandidate || confirming) return;
    setConfirming(true);
    setError(null);
    try {
      const res = await callAppCenterRpc(ctx, "confirmInstallApp", {
        stagingId: preview.stagingId,
        candidateIndex: activeCandidate.index,
        name: customName.trim() || activeCandidate.name,
        displayMode: activeCandidate.hasMainView ? displayMode : "app",
        overwrite
      });
      setInstalledApp(res.app);
      await onInstalled(res.app);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(formatText(t, "installConfirmError", { error: msg }));
    } finally {
      setConfirming(false);
    }
  };
  const handleChangeSourceTab = (next) => {
    if (next === sourceType) return;
    setSourceType(next);
    setLocation("");
    setRefInput("");
    setSubpathInput("");
    setError(null);
  };
  const handleBackToSource = () => {
    if (preview) {
      cancelActiveStaging(preview.stagingId);
    }
    setPreview(null);
    setError(null);
  };
  if (!open) return null;
  const candidateIconUrl = activeCandidate ? resolveAppIconUrl(activeCandidate) : null;
  const candidateCaps = activeCandidate ? DISPLAY_AI_CAPABILITIES3.filter((key) => Boolean(activeCandidate.capabilities?.[key])) : [];
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
    "dialog",
    {
      ref: dialogRef,
      className: "dsh-app-center-dialog dsh-app-center-dialog-wide",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      onCancel: (event) => {
        event.preventDefault();
        handleClose();
      },
      onClick: (event) => {
        if (event.target === event.currentTarget) handleClose();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-dialog-content", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-dialog-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h2", { id: titleId, className: "dsh-app-center-dialog-title", children: t("installModalTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-icon-button",
              "aria-label": t("dialogClose"),
              title: t("dialogClose"),
              onClick: handleClose,
              children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(CloseIcon, { size: 16 })
            }
          )
        ] }),
        error && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "dsh-app-center-notice dsh-app-center-modal-notice", "data-kind": "error", role: "alert", children: error }),
        installedApp ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-install-done", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-completion-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(CheckIcon, { size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-install-done-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { className: "dsh-app-center-completion-title", children: formatText(t, "installSuccessTitle", { name: installedApp.name }) }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "dsh-app-center-completion-desc", children: t("installSuccessDesc") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-dialog-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle",
                onClick: handleClose,
                children: t("dialogClose")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-primary",
                onClick: () => {
                  const target = installedApp;
                  handleClose();
                  onOpenInstalledApp(target);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(PlayIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t("installOpenNow") })
                ]
              }
            )
          ] })
        ] }) : !preview ? (
          /* Step 1: Source selection & input */
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("form", { className: "dsh-app-center-modal-form", onSubmit: (e) => void handleInspect(e), children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-tabstrip", role: "tablist", children: SOURCE_TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": sourceType === tab.id,
                className: "dsh-app-center-tab",
                onClick: () => handleChangeSourceTab(tab.id),
                children: [
                  tab.id === "npm" && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(PackageIcon, { size: 13 }),
                  tab.id === "archive" && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ArchiveIcon, { size: 13 }),
                  tab.id === "local" && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(FolderIcon, { size: 13 }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t(tab.labelKey) })
                ]
              },
              tab.id
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-field-group", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-input-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "dsh-app-center-text-input",
                    value: location,
                    placeholder: sourceType === "github" ? t("installGithubPlaceholder") : sourceType === "npm" ? t("installNpmPlaceholder") : sourceType === "archive" ? t("installArchivePlaceholder") : t("installLocalPlaceholder"),
                    disabled: inspecting,
                    autoFocus: true,
                    onChange: (e) => {
                      setLocation(e.target.value);
                      if (error) setError(null);
                    }
                  }
                ),
                (sourceType === "archive" || sourceType === "local") && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-subtle",
                    disabled: pickingPath || inspecting,
                    onClick: () => void handlePickLocal(sourceType === "archive" ? "archive" : "directory"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(FolderIcon, { size: 13 }),
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: sourceType === "archive" ? t("installBrowseFile") : t("installBrowseFolder") })
                    ]
                  }
                )
              ] }),
              sourceType === "github" && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-field-grid-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("label", { className: "dsh-app-center-field", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-field-label", children: t("installGithubRefLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                    "input",
                    {
                      type: "text",
                      className: "dsh-app-center-text-input",
                      value: refInput,
                      placeholder: t("installGithubRefPlaceholder"),
                      disabled: inspecting,
                      onChange: (e) => setRefInput(e.target.value)
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("label", { className: "dsh-app-center-field", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-field-label", children: t("installGithubSubpathLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                    "input",
                    {
                      type: "text",
                      className: "dsh-app-center-text-input",
                      value: subpathInput,
                      placeholder: t("installGithubSubpathPlaceholder"),
                      disabled: inspecting,
                      onChange: (e) => setSubpathInput(e.target.value)
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-dialog-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle",
                  disabled: inspecting,
                  onClick: handleClose,
                  children: t("cancel")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                "button",
                {
                  type: "submit",
                  className: "dsh-app-center-button dsh-app-center-button-primary",
                  disabled: inspecting || location.trim().length === 0,
                  "aria-busy": inspecting || void 0,
                  children: [
                    inspecting && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(QuietSpinner, { size: 13 }),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: inspecting ? t("installInspecting") : t("installInspectAction") })
                  ]
                }
              )
            ] })
          ] })
        ) : (
          /* Step 2: Candidate preview & display mode configuration */
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-modal-form", children: [
            preview.candidates.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-field-label", children: t("installCandidatesTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-candidate-list", role: "radiogroup", children: preview.candidates.map((cand, idx) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                "button",
                {
                  type: "button",
                  role: "radio",
                  "aria-checked": selectedIndex === idx,
                  className: "dsh-app-center-candidate-option",
                  "data-selected": selectedIndex === idx ? "true" : void 0,
                  onClick: () => setSelectedIndex(idx),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-candidate-option-name", children: cand.name }),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "dsh-app-center-mono dsh-app-center-num", children: [
                      "v",
                      cand.version
                    ] })
                  ]
                },
                `${cand.id}:${idx}`
              )) })
            ] }),
            activeCandidate && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-install-preview-card", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-app-card-top", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-squircle", "aria-hidden": "true", children: candidateIconUrl ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("img", { src: candidateIconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(AppFallbackIcon, { size: 21 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-app-info", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-app-name-row", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-app-name", children: activeCandidate.name }),
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: [
                        "v",
                        activeCandidate.version
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-pill", children: t(`installSourceKind_${activeCandidate.source.kind}`) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "dsh-app-center-app-desc", children: activeCandidate.description || t("noDescription") })
                  ] })
                ] }),
                candidateCaps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-chip-row", children: candidateCaps.map((cap) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                  "span",
                  {
                    className: "dsh-app-center-chip",
                    "data-risk": HIGH_RISK_CAPABILITIES.includes(cap) ? "high" : void 0,
                    children: t(`cap_${cap}`)
                  },
                  cap
                )) })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-field-label", children: t("displayModeLabel") }),
                !activeCandidate.hasMainView && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "dsh-app-center-field-hint", children: t("displayModeNoMainViewHint") }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "dsh-app-center-display-grid", role: "radiogroup", "aria-label": t("displayModeLabel"), children: [
                  { mode: "sidebar", icon: LayoutSidebarIcon },
                  { mode: "app", icon: AppWindowIcon },
                  { mode: "both", icon: LayersIcon }
                ].map(({ mode: itemMode, icon: IconComp }) => {
                  const disabledOption = !activeCandidate.hasMainView && itemMode !== "app";
                  const selected = displayMode === itemMode;
                  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                    "button",
                    {
                      type: "button",
                      role: "radio",
                      "aria-checked": selected,
                      disabled: disabledOption || confirming,
                      className: "dsh-app-center-display-card",
                      "data-selected": selected ? "true" : void 0,
                      onClick: () => setDisplayMode(itemMode),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(IconComp, { size: 15 }),
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-display-card-title", children: t(`displayMode_${itemMode}`) })
                      ]
                    },
                    itemMode
                  );
                }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("label", { className: "dsh-app-center-field", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "dsh-app-center-field-label", children: t("installCustomNameLabel") }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "dsh-app-center-text-input",
                    value: customName,
                    placeholder: t("installCustomNamePlaceholder"),
                    disabled: confirming,
                    onChange: (e) => setCustomName(e.target.value)
                  }
                )
              ] }),
              activeCandidate.alreadyInstalled && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("label", { className: "dsh-app-center-checkbox-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                  "input",
                  {
                    type: "checkbox",
                    checked: overwrite,
                    disabled: confirming,
                    onChange: (e) => setOverwrite(e.target.checked)
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t("installOverwriteLabel") })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-dialog-actions dsh-app-center-dialog-actions-split", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-ghost",
                  disabled: confirming,
                  onClick: handleBackToSource,
                  children: t("installBackToSource")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "dsh-app-center-dialog-actions-group", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-subtle",
                    disabled: confirming,
                    onClick: handleClose,
                    children: t("cancel")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-primary",
                    disabled: confirming || Boolean(activeCandidate?.alreadyInstalled) && !overwrite,
                    "aria-busy": confirming || void 0,
                    onClick: () => void handleConfirm(),
                    children: [
                      confirming && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(QuietSpinner, { size: 13 }),
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: confirming ? t("installConfirming") : t("installConfirmAction") })
                    ]
                  }
                )
              ] })
            ] })
          ] })
        )
      ] })
    }
  );
}

// src/client/Onboarding.tsx
var import_react25 = require("react");
var import_jsx_runtime27 = require("react/jsx-runtime");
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
function ScopeSegment({
  value,
  ariaLabel,
  t,
  disabled,
  onChange
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-mode-switch", role: "group", "aria-label": ariaLabel, children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-mode-option",
        "aria-pressed": value === "app-center-only",
        disabled,
        onClick: () => onChange("app-center-only"),
        children: t("scopeAppCenterOnly")
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      "button",
      {
        type: "button",
        className: "dsh-app-center-mode-option",
        "aria-pressed": value === "all",
        disabled,
        onClick: () => onChange("all"),
        children: t("scopeAllSessions")
      }
    )
  ] });
}
function BetterPtcVisualDemo({ t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-demo-stage", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-compare", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-track", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-track-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ptc-name", children: t("pluginScopePtcStandardLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "error", children: t("pluginScopePtcStandardResult") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ptc-seg dsh-app-center-ptc-seg-run", style: { width: "28%" }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopePtcStandardStep1") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ptc-seg dsh-app-center-ptc-seg-timeout", style: { width: "54%" }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-num", children: t("pluginScopePtcStandardStep2") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ptc-seg dsh-app-center-ptc-seg-abort", style: { width: "18%" }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-num", children: "60s \xD7" }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-track dsh-app-center-ptc-track-better", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-track-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ptc-name", children: t("pluginScopePtcBetterLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "success", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(CheckIcon, { size: 11 }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopePtcBetterResult") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ptc-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ptc-seg dsh-app-center-ptc-seg-run", style: { width: "26%" }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopePtcBetterStep1") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "dsh-app-center-ptc-seg dsh-app-center-ptc-seg-paused", style: { width: "48%" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(PauseIcon, { size: 10 }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-num", children: t("pluginScopePtcBetterStep2") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "dsh-app-center-ptc-seg dsh-app-center-ptc-seg-done", style: { width: "26%" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(CheckIcon, { size: 11 }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-num", children: "12s" })
        ] })
      ] })
    ] })
  ] }) });
}
function BetterAskVisualDemo({ t }) {
  const [activeTab, setActiveTab] = (0, import_react25.useState)("a");
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-demo-stage", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-card", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-head-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("pluginScopeAskPreviewBadge") }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ask-demo-q", children: t("pluginScopeAskPreviewQ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "dsh-app-center-pill dsh-app-center-num", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(PauseIcon, { size: 10 }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopeAskPreviewTimer") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-tabs", role: "tablist", "aria-label": t("pluginScopeAskPreviewBadge"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": activeTab === "a",
          className: "dsh-app-center-ask-demo-tab",
          onClick: () => setActiveTab("a"),
          children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopeAskTabA") })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": activeTab === "b",
          className: "dsh-app-center-ask-demo-tab",
          onClick: () => setActiveTab("b"),
          children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopeAskTabB") })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-ask-demo-wireframe", "aria-live": "polite", children: activeTab === "a" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-split", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-pane-side", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "72%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ask-demo-nav-active" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "64%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "80%" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-pane-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ask-demo-titlebar" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "88%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "68%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ask-demo-caption", children: t("pluginScopeAskPreviewNoteA") })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-grid-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-tile dsh-app-center-ask-demo-tile-accent", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "58%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "86%" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-ask-demo-tile", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "66%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-mini-skel", style: { width: "74%" } })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-ask-demo-caption", children: t("pluginScopeAskPreviewNoteB") })
    ] }) })
  ] }) });
}
function GenuiBundledNotice({ t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-scope-card", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-card-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-card-info", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { className: "dsh-app-center-scope-card-title", children: t("pluginScopeGenuiTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "dsh-app-center-scope-card-desc", children: t("pluginScopeGenuiDesc") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "dsh-app-center-pill", "data-tone": "success", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(CheckIcon, { size: 11 }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("pluginScopeGenuiBadge") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-chip", children: t("pluginScopeGenuiTagCharts") }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-chip", children: t("pluginScopeGenuiTagMermaid") }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-chip", children: t("pluginScopeGenuiTag3d") })
    ] })
  ] }) });
}
function Onboarding({
  t,
  headingId,
  initialMode,
  initialScopes,
  isUpgrade = false,
  canCancel = false,
  submitting = false,
  error = null,
  onCancel,
  onComplete
}) {
  const [step, setStep] = (0, import_react25.useState)(1);
  const [selectedMode, setSelectedMode] = (0, import_react25.useState)(initialMode ?? "ordinary");
  const [scopes, setScopes] = (0, import_react25.useState)({
    betterPtc: initialScopes.betterPtc,
    betterAsk: initialScopes.betterAsk,
    visualChat: initialScopes.visualChat
  });
  const headingRef = (0, import_react25.useRef)(null);
  (0, import_react25.useEffect)(() => {
    if (initialMode) setSelectedMode(initialMode);
  }, [initialMode]);
  (0, import_react25.useEffect)(() => {
    setScopes({
      betterPtc: initialScopes.betterPtc,
      betterAsk: initialScopes.betterAsk,
      visualChat: initialScopes.visualChat
    });
  }, [initialScopes.betterPtc, initialScopes.betterAsk, initialScopes.visualChat]);
  (0, import_react25.useEffect)(() => {
    headingRef.current?.focus();
  }, [step]);
  const handleSubmit = (0, import_react25.useCallback)(
    (event) => {
      event.preventDefault();
      if (submitting) return;
      if (step === 1) {
        setStep(2);
        return;
      }
      void onComplete({ mode: selectedMode, pluginScopes: scopes });
    },
    [step, selectedMode, scopes, submitting, onComplete]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-onboarding dsh-app-center-onboarding-wide", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-stepper-bar", children: [
      canCancel && onCancel ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
          disabled: submitting,
          onClick: onCancel,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(ArrowLeftIcon, { size: 13 }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("onboardingCancelReturn") })
          ]
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-stepper-spacer", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("ol", { className: "dsh-app-center-stepper", "aria-label": formatText(t, "onboardingStepProgress", { step, total: 2 }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-stepper-item",
            "data-state": step === 1 ? "active" : "done",
            disabled: submitting,
            onClick: () => setStep(1),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-stepper-index dsh-app-center-num", children: step > 1 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(CheckIcon, { size: 11 }) : "1" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("onboardingStep1Label") })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { className: "dsh-app-center-stepper-line", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-stepper-item",
            "data-state": step === 2 ? "active" : "pending",
            disabled: submitting,
            onClick: () => setStep(2),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-stepper-index dsh-app-center-num", children: "2" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: t("onboardingStep2Label") })
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-stepper-meta dsh-app-center-num", children: formatText(t, "onboardingStepProgress", { step, total: 2 }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-onboarding-hero", children: [
      isUpgrade && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-onboarding-badge-row", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "business", children: t("onboardingUpdateBadge") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "h1",
        {
          id: headingId,
          ref: headingRef,
          tabIndex: -1,
          className: "dsh-app-center-onboarding-title",
          children: step === 1 ? t("onboardingStep1Title") : t("onboardingStep2Title")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "dsh-app-center-onboarding-subtitle", children: step === 1 ? t("onboardingStep1Subtitle") : t("onboardingStep2Subtitle") })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: error }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("form", { onSubmit: handleSubmit, "aria-labelledby": headingId, children: [
      step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("fieldset", { className: "dsh-app-center-choices", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("legend", { className: "dsh-app-center-sr-only", children: t("modeLabel") }),
        MODE_OPTIONS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
          "label",
          {
            className: "dsh-app-center-choice",
            "data-selected": selectedMode === option.value ? "true" : void 0,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "dsh-app-center-choice-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-choice-title", children: t(option.label) }),
                /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                  "input",
                  {
                    type: "radio",
                    className: "dsh-app-center-choice-radio",
                    name: MODE_RADIO_NAME,
                    value: option.value,
                    checked: selectedMode === option.value,
                    onChange: () => setSelectedMode(option.value)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-choice-hint", children: t(option.hint) }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dsh-app-center-choice-description", children: t(option.description) })
            ]
          },
          option.value
        ))
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-scope-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-card-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-card-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { className: "dsh-app-center-scope-card-title", children: t("pluginScopePtcTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "dsh-app-center-scope-card-desc", children: t("pluginScopePtcDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              ScopeSegment,
              {
                value: scopes.betterPtc,
                ariaLabel: t("pluginScopePtcTitle"),
                t,
                disabled: submitting,
                onChange: (next) => setScopes((prev) => ({ ...prev, betterPtc: next }))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(BetterPtcVisualDemo, { t })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-tray-inner dsh-app-center-scope-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-card-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-scope-card-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { className: "dsh-app-center-scope-card-title", children: t("pluginScopeAskTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "dsh-app-center-scope-card-desc", children: t("pluginScopeAskDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              ScopeSegment,
              {
                value: scopes.betterAsk,
                ariaLabel: t("pluginScopeAskTitle"),
                t,
                disabled: submitting,
                onChange: (next) => setScopes((prev) => ({ ...prev, betterAsk: next }))
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(BetterAskVisualDemo, { t })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(GenuiBundledNotice, { t })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dsh-app-center-onboarding-actions", children: [
        step === 2 && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-md",
            disabled: submitting,
            onClick: () => setStep(1),
            children: t("onboardingPrev")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
          "button",
          {
            type: "submit",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md",
            disabled: submitting,
            "aria-busy": submitting || void 0,
            children: [
              submitting && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(QuietSpinner, { size: 14 }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: step === 1 ? t("onboardingNext") : submitting ? t("onboardingSaving") : t("onboardingFinish") })
            ]
          }
        )
      ] })
    ] })
  ] });
}

// src/client/SettingsView.tsx
var import_react26 = require("react");
var import_jsx_runtime28 = require("react/jsx-runtime");
function SettingsView({
  ctx,
  t,
  mode,
  apps,
  appModels,
  llmMaxConcurrency,
  llmQueue,
  pluginScopes,
  helper,
  hotkeys,
  voice,
  bridge,
  paths,
  defaultCuaPolicy,
  onBack,
  onOpenTroubleshoot,
  onReopenOnboarding,
  onModeChange,
  onAppModelsUpdated,
  onLlmConcurrencyUpdated,
  onPluginScopesUpdated,
  onHelperUpdated,
  onHotkeysUpdated,
  onVoiceUpdated,
  onDefaultCuaPolicyUpdated
}) {
  const [syncingVoice, setSyncingVoice] = (0, import_react26.useState)(false);
  const [savingPolicy, setSavingPolicy] = (0, import_react26.useState)(false);
  const [savingModelRole, setSavingModelRole] = (0, import_react26.useState)(null);
  const [savingConcurrency, setSavingConcurrency] = (0, import_react26.useState)(false);
  const [concurrencyInput, setConcurrencyInput] = (0, import_react26.useState)(() => String(llmMaxConcurrency));
  const [savingScopeKey, setSavingScopeKey] = (0, import_react26.useState)(null);
  const [helperBusy, setHelperBusy] = (0, import_react26.useState)(false);
  const [hotkeyBusy, setHotkeyBusy] = (0, import_react26.useState)(false);
  const [hotkeyConflicts, setHotkeyConflicts] = (0, import_react26.useState)(
    helper?.hotkeyConflicts ?? []
  );
  const [openingTarget, setOpeningTarget] = (0, import_react26.useState)(null);
  const [notice, setNotice] = (0, import_react26.useState)(null);
  (0, import_react26.useEffect)(() => {
    if (!notice || notice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const refreshHelperAndHotkeys = (0, import_react26.useCallback)(async () => {
    try {
      const [hRes, kRes] = await Promise.all([
        callAppCenterRpc(ctx, "getHelperStatus", void 0).catch(() => null),
        callAppCenterRpc(ctx, "listHotkeys", void 0).catch(() => null)
      ]);
      if (hRes) onHelperUpdated(hRes);
      if (kRes) {
        onHotkeysUpdated(kRes.hotkeys);
        setHotkeyConflicts(kRes.conflicts ?? []);
      }
    } catch {
    }
  }, [ctx, onHelperUpdated, onHotkeysUpdated]);
  (0, import_react26.useEffect)(() => {
    void refreshHelperAndHotkeys();
  }, [refreshHelperAndHotkeys]);
  const handleEnsureHelper = async () => {
    if (helperBusy) return;
    setHelperBusy(true);
    setNotice(null);
    try {
      const next = await callAppCenterRpc(ctx, "ensureHelperInstalled", {
        relaunch: Boolean(helper?.running)
      });
      onHelperUpdated(next);
      if (next.hotkeyConflicts) setHotkeyConflicts(next.hotkeyConflicts);
      setNotice({ kind: "status", text: t("helperInstallDone") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "helperInstallError", { error: msg }) });
    } finally {
      setHelperBusy(false);
    }
  };
  const handleSaveHotkey = async (binding) => {
    if (hotkeyBusy) return;
    setHotkeyBusy(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "setHotkey", { binding });
      onHotkeysUpdated(res.hotkeys);
      setHotkeyConflicts(res.conflicts ?? []);
      setNotice({ kind: "status", text: t("hotkeysSaved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "hotkeysError", { error: msg }) });
    } finally {
      setHotkeyBusy(false);
    }
  };
  const handleRemoveHotkey = async (id) => {
    if (hotkeyBusy) return;
    setHotkeyBusy(true);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "removeHotkey", { id });
      onHotkeysUpdated(res.hotkeys);
      setHotkeyConflicts(res.conflicts ?? []);
      setNotice({ kind: "status", text: t("hotkeysRemoved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "hotkeysError", { error: msg }) });
    } finally {
      setHotkeyBusy(false);
    }
  };
  (0, import_react26.useEffect)(() => {
    setConcurrencyInput(String(llmMaxConcurrency));
  }, [llmMaxConcurrency]);
  const commitLlmConcurrency = async (rawNext) => {
    const normalized = normalizeLlmMaxConcurrency(rawNext);
    setConcurrencyInput(String(normalized));
    if (normalized === llmMaxConcurrency || savingConcurrency) return;
    const prevValue = llmMaxConcurrency;
    const prevQueue = llmQueue ?? { active: 0, queued: 0, maxConcurrency: prevValue };
    setSavingConcurrency(true);
    setNotice(null);
    onLlmConcurrencyUpdated({
      llmMaxConcurrency: normalized,
      llmQueue: { ...prevQueue, maxConcurrency: normalized }
    });
    try {
      const res = await callAppCenterRpc(ctx, "setLlmMaxConcurrency", {
        maxConcurrency: normalized
      });
      onLlmConcurrencyUpdated({
        llmMaxConcurrency: res.llmMaxConcurrency,
        llmQueue: res.llmQueue
      });
      setConcurrencyInput(String(res.llmMaxConcurrency));
      setNotice({
        kind: "status",
        text: formatText(t, "settingsLlmConcurrencySaved", { value: res.llmMaxConcurrency })
      });
    } catch (err) {
      onLlmConcurrencyUpdated({ llmMaxConcurrency: prevValue, llmQueue: prevQueue });
      setConcurrencyInput(String(prevValue));
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({
        kind: "error",
        text: formatText(t, "settingsLlmConcurrencySaveError", { error: msg })
      });
    } finally {
      setSavingConcurrency(false);
    }
  };
  const handleChangeAppModel = async (role, next) => {
    if (savingModelRole !== null) return;
    setSavingModelRole(role);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "setAppModels", { [role]: next });
      onAppModelsUpdated(res.appModels);
      setNotice({
        kind: "status",
        text: next === null ? t("settingsModelResetDone") : t("settingsModelSaved")
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "settingsModelSaveError", { error: msg }) });
    } finally {
      setSavingModelRole(null);
    }
  };
  const handleChangePluginScope = async (key, value) => {
    if (pluginScopes[key] === value || savingScopeKey !== null) return;
    setSavingScopeKey(key);
    setNotice(null);
    try {
      const res = await callAppCenterRpc(ctx, "setPluginScopes", {
        pluginScopes: { [key]: value }
      });
      const normalized = {
        betterPtc: res.pluginScopes.betterPtc,
        betterAsk: res.pluginScopes.betterAsk,
        visualChat: res.pluginScopes.visualChat === "app-center-only" ? "app-center-only" : "all"
      };
      onPluginScopesUpdated(normalized);
      dispatchPluginScopesUpdatedEvent(normalized);
      setNotice({ kind: "status", text: t("pluginScopeSaved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "pluginScopeSaveError", { error: msg }) });
    } finally {
      setSavingScopeKey(null);
    }
  };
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
  const micPermLabel = helper?.micPermission === "authorized" ? t("helperPermAuthorized") : helper?.micPermission === "denied" ? t("helperPermDenied") : helper?.micPermission === "notDetermined" ? t("helperPermNotDetermined") : t("helperPermUnknown");
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
          onClick: onBack,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ArrowLeftIcon, { size: 13 }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("backToList") })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h1", { className: "dsh-app-center-breadcrumb-current", style: { margin: 0, fontSize: "inherit" }, children: t("settingsTitle") })
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-container-settings dsh-app-center-settings", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionMode") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-choices", role: "radiogroup", "aria-label": t("settingsSectionMode"), children: ["ordinary", "professional"].map((option) => {
          const selected = mode === option;
          return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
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
                /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { className: "dsh-app-center-choice-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-choice-title", children: t(option === "ordinary" ? "modeOrdinary" : "modeProfessional") }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-radio-dot",
                      "data-selected": selected ? "true" : void 0,
                      "aria-hidden": "true"
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-choice-description", children: t(
                  option === "ordinary" ? "onboardingOrdinaryDescription" : "onboardingProfessionalDescription"
                ) })
              ]
            },
            option
          );
        }) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-group-head", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionAppModels") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "dsh-app-center-settings-group-hint", children: t("settingsAppModelsHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-card dsh-app-center-settings-card-overflow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-title-line", children: [
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-row-title", children: t("settingsPrimaryModelTitle") }),
                !appModels?.configured.primary && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-subtle-tag", children: t("settingsModelDefaultTag") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("settingsPrimaryModelDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-model-controls", children: [
              appModels?.configured.primary && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                  disabled: savingModelRole !== null,
                  onClick: () => void handleChangeAppModel("primary", null),
                  children: t("settingsModelReset")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-model-picker", "data-composer-card": "", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                ModelSelector,
                {
                  ctx,
                  t,
                  value: appModels?.effective.primary ?? null,
                  autoSelectDefault: false,
                  menuPlacement: "down",
                  disabled: savingModelRole !== null,
                  onChange: (next) => handleChangeAppModel("primary", next)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-title-line", children: [
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-row-title", children: t("settingsAuxiliaryModelTitle") }),
                !appModels?.configured.auxiliary && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-subtle-tag", children: t("settingsModelDefaultTag") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("settingsAuxiliaryModelDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-model-controls", children: [
              appModels?.configured.auxiliary && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                  disabled: savingModelRole !== null,
                  onClick: () => void handleChangeAppModel("auxiliary", null),
                  children: t("settingsModelReset")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-model-picker", "data-composer-card": "", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                ModelSelector,
                {
                  ctx,
                  t,
                  value: appModels?.effective.auxiliary ?? null,
                  autoSelectDefault: false,
                  menuPlacement: "down",
                  disabled: savingModelRole !== null,
                  onChange: (next) => handleChangeAppModel("auxiliary", next)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-title-line", children: [
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-row-title", children: t("settingsLlmConcurrencyTitle") }),
                llmMaxConcurrency === DEFAULT_LLM_MAX_CONCURRENCY && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-subtle-tag", children: t("settingsModelDefaultTag") }),
                llmQueue && (llmQueue.active > 0 || llmQueue.queued > 0) && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-pill dsh-app-center-num", "data-tone": "business", children: formatText(t, "settingsLlmConcurrencyQueueStatus", {
                  active: llmQueue.active,
                  queued: llmQueue.queued
                }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("settingsLlmConcurrencyDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-model-controls", children: [
              llmMaxConcurrency !== DEFAULT_LLM_MAX_CONCURRENCY && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
                  disabled: savingConcurrency,
                  onClick: () => void commitLlmConcurrency(DEFAULT_LLM_MAX_CONCURRENCY),
                  children: t("settingsLlmConcurrencyReset")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
                "div",
                {
                  className: "dsh-app-center-stepper-control",
                  role: "group",
                  "aria-label": t("settingsLlmConcurrencyTitle"),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-stepper-btn",
                        "aria-label": t("settingsLlmConcurrencyDecrease"),
                        disabled: savingConcurrency || llmMaxConcurrency <= MIN_LLM_MAX_CONCURRENCY,
                        onClick: () => void commitLlmConcurrency(llmMaxConcurrency - 1),
                        children: "\u2212"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                      "input",
                      {
                        type: "text",
                        inputMode: "numeric",
                        "aria-label": t("settingsLlmConcurrencyTitle"),
                        className: "dsh-app-center-stepper-field dsh-app-center-num",
                        value: concurrencyInput,
                        disabled: savingConcurrency,
                        onChange: (e) => {
                          const digits = e.target.value.replace(/[^\d]/g, "").slice(0, 3);
                          setConcurrencyInput(digits);
                        },
                        onBlur: () => {
                          const parsed = Number.parseInt(concurrencyInput, 10);
                          if (Number.isFinite(parsed)) {
                            void commitLlmConcurrency(parsed);
                          } else {
                            setConcurrencyInput(String(llmMaxConcurrency));
                          }
                        },
                        onKeyDown: (e) => {
                          if (e.key === "Enter") {
                            e.currentTarget.blur();
                          } else if (e.key === "Escape") {
                            setConcurrencyInput(String(llmMaxConcurrency));
                            e.currentTarget.blur();
                          } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            void commitLlmConcurrency(llmMaxConcurrency + 1);
                          } else if (e.key === "ArrowDown") {
                            e.preventDefault();
                            void commitLlmConcurrency(llmMaxConcurrency - 1);
                          }
                        }
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-stepper-btn",
                        "aria-label": t("settingsLlmConcurrencyIncrease"),
                        disabled: savingConcurrency || llmMaxConcurrency >= MAX_LLM_MAX_CONCURRENCY,
                        onClick: () => void commitLlmConcurrency(llmMaxConcurrency + 1),
                        children: "+"
                      }
                    )
                  ]
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionPlugins") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("pluginScopePtcTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("pluginScopePtcDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-mode-switch", role: "group", "aria-label": t("pluginScopePtcTitle"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": pluginScopes.betterPtc === "app-center-only",
                  disabled: savingScopeKey !== null,
                  onClick: () => void handleChangePluginScope("betterPtc", "app-center-only"),
                  children: t("scopeAppCenterOnly")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": pluginScopes.betterPtc === "all",
                  disabled: savingScopeKey !== null,
                  onClick: () => void handleChangePluginScope("betterPtc", "all"),
                  children: t("scopeAllSessions")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("pluginScopeAskTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("pluginScopeAskDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-mode-switch", role: "group", "aria-label": t("pluginScopeAskTitle"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": pluginScopes.betterAsk === "app-center-only",
                  disabled: savingScopeKey !== null,
                  onClick: () => void handleChangePluginScope("betterAsk", "app-center-only"),
                  children: t("scopeAppCenterOnly")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": pluginScopes.betterAsk === "all",
                  disabled: savingScopeKey !== null,
                  onClick: () => void handleChangePluginScope("betterAsk", "all"),
                  children: t("scopeAllSessions")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("pluginScopeGenuiTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("pluginScopeGenuiDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-pill", "data-tone": "success", children: t("pluginScopeGenuiBadge") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsReopenOnboardingTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: t("settingsReopenOnboardingDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                onClick: onReopenOnboarding,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(SparklesIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("settingsReopenOnboardingBtn") })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-group-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionHelper") }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              disabled: helperBusy,
              onClick: () => void refreshHelperAndHotkeys(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(RefreshIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("helperRefreshBtn") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "dsh-app-center-settings-group-hint", children: t("helperSectionDesc") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-title-line", children: [
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "dsh-app-center-settings-row-title", children: t("helperStatusTitle") }),
                /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
                  "span",
                  {
                    className: "dsh-app-center-status-inline dsh-app-center-num",
                    "data-tone": helper?.running ? "success" : "muted",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                        "span",
                        {
                          className: "dsh-app-center-dot",
                          "data-state": helper?.running ? "online" : helper?.installed ? "warn" : "idle",
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: helper?.running && helper.pid ? formatText(t, "helperStatusRunning", { pid: helper.pid }) : helper?.installed ? t("helperStatusInstalledStopped") : t("helperStatusNotInstalled") })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-num", children: helper?.error ? helper.error : formatText(t, "helperStatsSummary", {
                hotkeys: helper?.hotkeys?.length ?? hotkeys.filter((b) => b.enabled).length,
                panels: helper?.floatingPanels?.length ?? 0
              }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "button",
              {
                type: "button",
                className: helper?.running ? "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm" : "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                disabled: helperBusy,
                "aria-busy": helperBusy || void 0,
                onClick: () => void handleEnsureHelper(),
                children: [
                  helperBusy ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ShieldCheckIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: helperBusy ? t("helperInstalling") : helper?.running ? t("helperRestartBtn") : t("helperInstallStartBtn") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-info", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("helperMicLabel") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": helper?.micPermission === "authorized" ? "success" : "muted",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": helper?.micPermission === "authorized" ? "online" : helper?.micPermission === "denied" ? "error" : "idle",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: micPermLabel })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-info", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("helperAccessibilityLabel") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": helper?.accessibilityTrusted ? "success" : "muted",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": helper?.accessibilityTrusted ? "online" : "idle",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: helper?.accessibilityTrusted ? t("helperPermTrusted") : t("helperPermUntrusted") })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionHotkeys") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "dsh-app-center-settings-group-hint", children: t("hotkeysSectionDesc") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
          HotkeyManager,
          {
            t,
            hotkeys,
            conflicts: hotkeyConflicts,
            apps,
            busy: hotkeyBusy,
            onSaveBinding: handleSaveHotkey,
            onRemoveBinding: handleRemoveHotkey
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-group-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionVoice") }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
              disabled: syncingVoice,
              onClick: () => void handleSyncVoice(),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(RefreshIcon, { size: 12 }),
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: syncingVoice ? t("settingsSyncingVoice") : t("settingsSyncVoice") })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsSttTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: sttSub })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": voice?.sttAvailable ? "success" : "muted",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": voice?.sttAvailable ? "online" : "idle",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: voice?.sttAvailable ? t("settingsVoiceReady") : t("settingsVoiceNotReady") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsTtsTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: ttsSub })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": voice?.ttsAvailable ? "success" : "muted",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": voice?.ttsAvailable ? "online" : "idle",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: voice?.ttsAvailable ? t("settingsVoiceReady") : t("settingsVoiceNotReady") })
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "dsh-app-center-settings-label", children: t("settingsSectionStorage") }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsCuaPolicyTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: t("settingsCuaPolicyDesc") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-mode-switch", role: "group", "aria-label": t("settingsCuaPolicyTitle"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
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
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsBridgeTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: bridgeOnline ? t("settingsBridgeReady") : t("settingsBridgeOffline") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
                "span",
                {
                  className: "dsh-app-center-status-inline",
                  "data-tone": bridgeOnline ? "success" : "muted",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-dot",
                        "data-state": bridgeOnline ? "online" : "warn",
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: bridgeOnline ? t("settingsBridgeReady") : t("settingsBridgeOffline") })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                  onClick: onOpenTroubleshoot,
                  children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("settingsOpenTroubleshoot") })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsAppsDirTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-mono", title: paths?.appsDir, children: paths?.appsDir || "~/.dsh/app-center/apps" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                disabled: openingTarget !== null,
                onClick: () => void handleOpenFinder("appsDir"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(FolderIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("settingsOpenInFinder") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "dsh-app-center-settings-row-title", children: t("settingsApplicationsDirTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "div",
                {
                  className: "dsh-app-center-settings-row-desc dsh-app-center-mono",
                  title: paths?.applicationsDir,
                  children: paths?.applicationsDir || "~/Applications"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                disabled: openingTarget !== null,
                onClick: () => void handleOpenFinder("applicationsDir"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(FolderIcon, { size: 12 }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: t("settingsOpenInFinder") })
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

  /* ---- Ambient Shadow Rings (Calm Hairline Production Depth) ---- */
  --ui-shadow-xs: 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card: 0 0 0 1px var(--ui-line-hairline), 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card-hover: 0 0 0 1px var(--ui-line-1), 0 10px 26px -12px color-mix(in srgb, var(--ui-ink-1) 13%, transparent);
  --ui-shadow-composer: 0 4px 18px -6px color-mix(in srgb, var(--ui-ink-1) 7%, transparent), 0 1px 3px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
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
.dsh-app-center-page :is(button, a, [role='button'], [role='radio'], [role='checkbox'], [role='switch'], [role='tab']):focus-visible,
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

/* ---- DSH-Native Composer Card & Sliding Switch (mirrors InputBar.module.css & Switch.module.css) ---- */

.dsh-app-center-instant-studio {
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 764px);
  margin: 20px auto 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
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
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: var(--dsh-composer-card-max-width, 764px);
  margin: 0 auto;
  padding-top: 8px;
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dsw-specific-input-major, var(--ui-bg-base));
  box-shadow: var(--dsw-elevation-soft, var(--ui-shadow-composer));
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
  transition: box-shadow var(--ui-dur) var(--ui-ease);
}

.dsh-app-center-composer:focus-within {
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l3, var(--ui-line-2));
}

.dsh-app-center-composer-scroll {
  max-height: 200px;
  overflow-y: auto;
  margin-right: 4px;
}

.dsh-app-center-textarea {
  display: block;
  width: 100%;
  min-height: 52px;
  max-height: 200px;
  box-sizing: border-box;
  margin: 0;
  padding: 4px 10px 0 14px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font-family: var(--dsw-font-family, inherit);
  font-size: inherit;
  line-height: inherit;
  resize: none;
  overflow-y: auto;
  outline: none;
  caret-color: var(--dsw-alias-state-business-primary);
}

.dsh-app-center-textarea-docked {
  min-height: 36px;
  max-height: 140px;
}

.dsh-app-center-textarea::placeholder {
  color: var(--dsw-alias-label-caption, var(--ui-ink-4));
}

.dsh-app-center-textarea:disabled {
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

.dsh-app-center-composer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 2px 8px 6px 12px;
  min-width: 0;
  container-type: inline-size;
}

.dsh-app-center-composer-tools,
.dsh-app-center-composer-trailing {
  display: flex;
  align-items: center;
  min-width: 0;
}

.dsh-app-center-composer-tools {
  gap: 12px;
}

.dsh-app-center-composer-trailing {
  flex: none;
  margin-left: auto;
  gap: 8px;
}

/* Native DSH-parity Toggle Switch (mirrors ui-primitives Switch.module.css) */
.dsh-app-center-switch-field {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 28px;
  user-select: none;
}

.dsh-app-center-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 32px;
  height: 18px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-border-l3, var(--ui-line-2));
  cursor: pointer;
  transition: background-color 140ms ease;
}

.dsh-app-center-switch[aria-checked='true'] {
  background: var(--dsw-alias-state-business-primary, var(--ui-accent));
}

.dsh-app-center-switch:disabled {
  cursor: default;
  opacity: 0.5;
}

.dsh-app-center-switch-thumb {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--dsw-static-neutral-bluish-00, white);
  box-shadow: var(--ui-shadow-xs);
  transition: transform 140ms var(--ui-ease);
}

.dsh-app-center-switch[aria-checked='false'] .dsh-app-center-switch-thumb {
  background: var(--dsw-alias-switch-thumb, var(--ui-bg-base));
}

.dsh-app-center-switch[aria-checked='true'] .dsh-app-center-switch-thumb {
  transform: translateX(14px);
}

.dsh-app-center-switch-label {
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ink-2);
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-switch-field:hover .dsh-app-center-switch-label {
    color: var(--ui-ink-1);
  }
}

/* Primary 34px circular Send / Stop button (mirrors InputBar.module.css .primary) */
.dsh-app-center-composer-send {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dsw-alias-button-info-fill, var(--ui-accent));
  color: var(--dsw-static-neutral-bluish-00, white);
  cursor: pointer;
  transform: translateY(-2px);
  transition: background-color 100ms ease, opacity 100ms ease;
}

.dsh-app-center-composer-send:disabled {
  opacity: 0.4;
  cursor: default;
}

.dsh-app-center-composer-send-stop {
  background: var(--dsw-alias-button-primary-fill, var(--ui-ink-1));
  color: var(--dsw-alias-label-primary-foreground, var(--ui-on-solid));
}

.dsh-app-center-composer-stop-secondary {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, opacity var(--ui-dur-fast) ease;
}

.dsh-app-center-composer-stop-secondary:disabled {
  opacity: 0.45;
  cursor: default;
}

@media (hover: hover) {
  .dsh-app-center-composer-send:hover:not(:disabled) {
    background: var(--dsw-alias-button-info-hover, var(--ui-accent-hover));
  }
  .dsh-app-center-composer-send-stop:hover:not(:disabled) {
    opacity: 0.88;
  }
  .dsh-app-center-composer-stop-secondary:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-danger) 18%, transparent);
  }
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

.dsh-app-center-squircle-sm {
  width: 38px;
  height: 38px;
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
  gap: 4px;
}

.dsh-app-center-app-foot-actions .dsh-app-center-button-ghost {
  color: var(--ui-ink-3);
}

@media (hover: hover) {
  .dsh-app-center-app-foot-actions .dsh-app-center-button-ghost:hover:not(:disabled) {
    color: var(--ui-ink-1);
  }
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
  font-size: 22px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: -0.024em;
  color: var(--ui-ink-1);
}

.dsh-app-center-detail-meta {
  margin-top: 4px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
}

.dsh-app-center-detail-desc {
  margin: 10px 0 0;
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

/* ---- Unified Self-Contained Dual-Mode Voice Capsule (Hold + Tap, zero external overflow) ---- */

.dsh-app-center-voice-capsule {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  height: 30px;
  max-width: 248px;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--ui-ink-2));
  overflow: hidden;
  user-select: none;
  touch-action: none;
  transition:
    background-color 140ms var(--ui-ease),
    color 140ms var(--ui-ease),
    box-shadow 140ms var(--ui-ease);
}

.dsh-app-center-voice-capsule-compact {
  height: 28px;
}

.dsh-app-center-voice-capsule[data-state='idle'] {
  border-radius: var(--dsw-radius-sm, 8px);
}

@media (hover: hover) {
  .dsh-app-center-voice-capsule[data-state='idle']:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-voice-capsule[data-state='starting'],
.dsh-app-center-voice-capsule[data-state='transcribing'] {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-voice-capsule[data-state='recording'],
.dsh-app-center-voice-capsule[data-state='recording-locked'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-voice-capsule[data-state='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-danger) 28%, transparent);
}

.dsh-app-center-voice-capsule[data-state='unavailable'] {
  color: var(--ui-ink-3);
  opacity: 0.45;
}

.dsh-app-center-voice-main {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 100%;
  min-width: 0;
  padding: 0 9px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  white-space: nowrap;
  cursor: pointer;
}

.dsh-app-center-voice-main:disabled {
  cursor: not-allowed;
}

.dsh-app-center-voice-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-voice-hint {
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.dsh-app-center-voice-rec-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: currentColor;
  animation: dsh-app-center-pulse 1.1s ease-in-out infinite;
}

.dsh-app-center-voice-stop-dot {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--dsw-static-neutral-bluish-00, white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-voice-bars {
  flex: none;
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
  flex: none;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-voice-cancel {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 100%;
  padding: 0 2px 0 0;
  border: 0;
  border-left: 1px solid color-mix(in srgb, var(--ui-accent) 22%, transparent);
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.78;
  transition: opacity 100ms ease, background-color 100ms ease;
}

@media (hover: hover) {
  .dsh-app-center-voice-cancel:hover {
    opacity: 1;
    background: color-mix(in srgb, var(--ui-accent) 14%, transparent);
  }
}

/* ---- DSH-Native Build Stream (mirrors ChatView.module.css & AssistantMarkdown.module.css) ---- */

.dsh-app-center-stream-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px clamp(18px, 4vw, 32px) 20px;
  box-sizing: border-box;
}

.dsh-app-center-stream {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-user-row {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.dsh-app-center-user-bubble {
  max-width: min(525px, 82%);
  padding: 10px 16px;
  border-radius: var(--dsw-radius-xl, 16px);
  background: var(--dsw-specific-bubble, var(--ui-bg-subtle));
  color: var(--ui-ink-1);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(22px + var(--dsh-content-font-delta, 0px));
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-app-center-ai-block {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-ai-prose {
  margin: 0;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
  color: var(--ui-ink-2);
}

/* Subtle DSH-native Running Activity Strip (mirrors ChatView.module.css .running) */
.dsh-app-center-running-strip {
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--dsw-alias-label-deep-diving, var(--ui-ink-2));
}

.dsh-app-center-running-divider {
  width: 100%;
  height: 1px;
  margin: 2px 0 8px;
  background: var(--ui-line-hairline);
  pointer-events: none;
}

.dsh-app-center-running-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-running-left {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-running-label {
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ink-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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

/* DSH-Native Docked Bottom Composer Wrapper */
.dsh-app-center-steer-dock {
  flex: none;
  padding: 6px clamp(16px, 3vw, 28px) 12px;
  background: var(--ui-bg-base);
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
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 12px);
  border: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
  container-type: inline-size;
}

.dsh-app-center-ask-narrow-bar {
  display: none;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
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
  height: 268px;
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

.dsh-app-center-compare-body-fill {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-compare-grid {
  display: grid;
  grid-template-columns: repeat(var(--compare-cols, 2), minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-compare-grid-fill {
  flex: 1;
  min-height: 0;
  height: 100%;
  grid-auto-rows: minmax(0, 1fr);
}

.dsh-app-center-compare-pane {
  display: flex;
  flex-direction: column;
  min-height: 360px;
  border-radius: 12px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
}

.dsh-app-center-compare-grid-fill > .dsh-app-center-compare-pane {
  min-height: 0;
  height: 100%;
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

/* ---- True 100% Fullscreen Visual Ask Workbench via Native <dialog> Top Layer ---- */
.dsh-app-center-fs-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  display: flex;
  flex-direction: column;
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  overflow: hidden;
}

.dsh-app-center-fs-overlay::backdrop {
  background: transparent;
}

.dsh-app-center-fs-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
}

.dsh-app-center-fs-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-fs-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-fs-single {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  background: var(--ui-bg-subtle);
}

.dsh-app-center-fs-top-strip {
  display: none;
}

.dsh-app-center-fs-sidebar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  padding: 12px;
  border-right: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
  overflow-y: auto;
}

.dsh-app-center-fs-sidebar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--ui-ink-2);
  padding: 0 2px;
}

.dsh-app-center-fs-sidebar-detail {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-2);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--ui-line-hairline);
  white-space: pre-wrap;
}

.dsh-app-center-fs-option-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-fs-option-card {
  appearance: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 11px 12px;
  border-radius: 10px;
  border: 1.5px solid var(--ui-line);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  text-align: left;
  font: inherit;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease, box-shadow 140ms ease;
}

.dsh-app-center-fs-option-card:hover {
  border-color: var(--ui-line-strong);
  background: var(--ui-hover);
}

.dsh-app-center-fs-option-card[data-viewing='true'] {
  border-color: color-mix(in srgb, var(--ui-accent) 60%, var(--ui-line-strong));
}

.dsh-app-center-fs-option-card[data-selected='true'] {
  border-color: var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 12%, var(--ui-bg-subtle));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ui-accent) 22%, transparent);
}

.dsh-app-center-fs-option-top {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-fs-option-title {
  flex: 1;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 19px;
  color: var(--ui-ink-1);
  overflow-wrap: anywhere;
}

.dsh-app-center-fs-option-desc {
  margin: 0;
  padding-left: 24px;
  font-size: 12px;
  line-height: 17.5px;
  color: var(--ui-ink-2);
}

.dsh-app-center-fs-chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--dsw-static-neutral-bluish-00, white);
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}

.dsh-app-center-fs-stage {
  display: flex;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-fs-top-btn {
  appearance: none;
  flex: 1 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 9px;
  border: 1.5px solid var(--ui-line);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.dsh-app-center-fs-top-btn[data-viewing='true'] {
  border-color: color-mix(in srgb, var(--ui-accent) 60%, var(--ui-line-strong));
}

.dsh-app-center-fs-top-btn[data-selected='true'] {
  border-color: var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 14%, var(--ui-bg-subtle));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--ui-accent) 26%, transparent);
  font-weight: 600;
}

.dsh-app-center-fs-top-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-fs-footer {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 16px;
  border-top: 1px solid var(--ui-line);
  background: var(--ui-bg-base);
}

@container (max-width: 559px) {
  .dsh-app-center-ask-narrow-bar {
    display: flex;
  }

  .dsh-app-center-visual-frame-box {
    display: none;
  }

  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .dsh-app-center-fs-single {
    display: flex;
    flex-direction: column;
  }

  .dsh-app-center-fs-sidebar {
    display: none;
  }

  .dsh-app-center-fs-top-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    overflow-x: auto;
    flex: none;
    border-bottom: 1px solid var(--ui-line);
    background: var(--ui-bg-base);
  }

  .dsh-app-center-fs-stage {
    flex: 1;
  }

  .dsh-app-center-compare-grid {
    grid-template-columns: 1fr;
  }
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
  padding: 22px 26px 24px;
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

/* ---- Shared Responsive Build View, Frameless Assistant Markdown & Fallback ModelSelector ---- */
.dsh-app-center-build-container {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  container-name: build-view;
}

.dsh-app-center-build-container-compact .dsh-app-center-stream-scroll {
  padding: 14px 14px 12px;
}

.dsh-app-center-build-container-compact .dsh-app-center-stream {
  max-width: 100%;
  gap: 12px;
}

.dsh-app-center-build-container-compact .dsh-app-center-steer-dock {
  padding: 4px 12px 10px;
}

/* Frameless Assistant Markdown (mirrors DSH AssistantMarkdown.module.css) */
.dsh-app-center-latest-text {
  color: var(--ui-ink-1);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: calc(24px + var(--dsh-content-font-delta, 0px));
}

.dsh-app-center-md {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-md-p {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.dsh-app-center-md-heading {
  margin: 4px 0 0;
  font-size: var(--dsh-content-font-size, 14px);
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-md-list {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-md-code {
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
}

.dsh-app-center-md-pre {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md, 10px);
  background: var(--ui-bg-subtle);
  overflow-x: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12.5px;
  line-height: 1.55;
}

/* Fallback ModelSelector (mirrors DSH ModelSelect.module.css ToggleButton + MenuSurface) */
.dsh-app-center-model-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

.dsh-app-center-model-trigger {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  max-width: min(280px, 45cqw);
  height: 28px;
  padding: 0 4px 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--ui-ink-2));
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 100ms ease;
}

.dsh-app-center-model-wrap-compact .dsh-app-center-model-trigger {
  max-width: 180px;
}

.dsh-app-center-model-trigger:hover:not(:disabled) {
  background: var(--ui-bg-hover);
}

.dsh-app-center-model-trigger:disabled {
  color: var(--ui-ink-3);
  cursor: default;
}

.dsh-app-center-model-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-model-effort {
  flex-shrink: 1000;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-caption, var(--ui-ink-3));
}

.dsh-app-center-model-chevron {
  flex: none;
  color: var(--dsw-alias-label-caption, var(--ui-ink-3));
  transition: transform 120ms ease;
}

.dsh-app-center-model-chevron[data-open='true'] {
  transform: rotate(180deg);
}

.dsh-app-center-model-menu {
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  z-index: 60;
  min-width: 240px;
  max-width: min(360px, calc(100vw - 32px));
  max-height: min(340px, calc(100vh - 96px));
  display: flex;
  flex-direction: column;
  padding: 4px;
  border: 0;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--ui-bg-base);
  box-shadow: var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  color: var(--ui-ink-1);
}

.dsh-app-center-model-menu[data-placement='down'] {
  bottom: auto;
  top: calc(100% + 6px);
}

.dsh-app-center-model-row {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 34px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  text-align: left;
}

.dsh-app-center-model-row:hover {
  background: var(--ui-bg-hover);
}

.dsh-app-center-model-row-label {
  flex: 0 0 auto;
  white-space: nowrap;
}

.dsh-app-center-model-row-val {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
  color: var(--ui-ink-3);
}

.dsh-app-center-model-pane-head {
  padding: 2px 4px 5px;
  border-bottom: 1px solid var(--ui-line-hairline);
  margin-bottom: 3px;
}

.dsh-app-center-model-back {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  padding: 2px 4px;
}

.dsh-app-center-model-back:hover {
  color: var(--ui-ink-1);
}

.dsh-app-center-model-search-row {
  padding: 2px 0 3px;
}

.dsh-app-center-model-search {
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border-radius: var(--dsw-radius-md, 8px);
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12px;
  outline: none;
  box-sizing: border-box;
}

.dsh-app-center-model-search::placeholder {
  color: var(--dsw-alias-label-caption, var(--ui-ink-4));
}

.dsh-app-center-model-groups {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-model-group-title {
  padding: 5px 8px 2px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-model-opt {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-height: 34px;
  padding: 5px 7px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  cursor: pointer;
  text-align: left;
}

.dsh-app-center-model-opt:hover:not(:disabled) {
  background: var(--ui-bg-hover);
}

.dsh-app-center-model-opt-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-model-check {
  flex: 0 0 14px;
  display: grid;
  place-items: center;
  color: var(--ui-ink-1);
}

.dsh-app-center-model-status,
.dsh-app-center-model-err {
  padding: 8px;
  font-size: 12px;
  color: var(--ui-ink-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-model-retry {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  padding: 0;
  cursor: pointer;
}

@container build-view (max-width: 520px) {
  .dsh-app-center-stream-scroll {
    padding: 12px 12px 10px;
  }
  .dsh-app-center-stream {
    gap: 12px;
  }
  .dsh-app-center-steer-dock {
    padding: 4px 10px 10px;
  }
  .dsh-app-center-composer-row {
    gap: 8px;
  }
  .dsh-app-center-completion-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}

@container build-view (max-width: 340px) {
  .dsh-app-center-composer-row {
    --dsh-composer-model-text-display: none;
    --dsh-composer-model-icon-display: block;
  }
  .dsh-app-center-hide-mini {
    display: none;
  }
  .dsh-app-center-latest-text {
    font-size: 13px;
    line-height: 21px;
  }
}

@media (max-width: 860px) {
  .dsh-app-center-compare-grid {
    grid-template-columns: 1fr;
  }
}

/* ---- Versioned Visual Onboarding Wizard (Stepper + Better PTC / Better Ask Previews) ---- */

.dsh-app-center-onboarding-wide {
  max-width: 720px;
}

.dsh-app-center-stepper-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-stepper-spacer {
  min-width: 64px;
}

.dsh-app-center-stepper {
  list-style: none;
  margin: 0;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.dsh-app-center-stepper-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

.dsh-app-center-stepper-item[data-state='active'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-stepper-item[data-state='done'] {
  color: var(--ui-ink-1);
}

.dsh-app-center-stepper-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 600;
}

.dsh-app-center-stepper-item[data-state='active'] .dsh-app-center-stepper-index {
  background: var(--ui-accent);
  color: var(--ui-on-solid);
}

.dsh-app-center-stepper-item[data-state='done'] .dsh-app-center-stepper-index {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-stepper-line {
  width: 28px;
  height: 1px;
  background: var(--ui-line-2);
}

.dsh-app-center-stepper-meta {
  min-width: 64px;
  text-align: right;
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-onboarding-badge-row {
  display: flex;
  justify-content: center;
  margin-bottom: 4px;
}

.dsh-app-center-onboarding-actions {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
}

.dsh-app-center-scope-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-scope-card {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-scope-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 16px;
}

.dsh-app-center-scope-card-info {
  flex: 1 1 260px;
  min-width: 0;
}

.dsh-app-center-scope-card-title {
  margin: 0;
  font-size: 14.5px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-scope-card-desc {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-app-center-demo-stage {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 12px 14px;
}

/* Better PTC Timeline Comparison */
.dsh-app-center-ptc-compare {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-ptc-track {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ptc-track-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-ptc-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-ptc-track-better .dsh-app-center-ptc-name {
  color: var(--ui-ink-1);
  font-weight: 600;
}

.dsh-app-center-ptc-bar {
  display: flex;
  align-items: stretch;
  gap: 3px;
  height: 26px;
}

.dsh-app-center-ptc-seg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-ptc-seg-run {
  background: var(--ui-bg-base);
  color: var(--ui-ink-2);
  box-shadow: inset 0 0 0 1px var(--ui-line-1);
}

.dsh-app-center-ptc-seg-timeout {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-ptc-seg-abort {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-ptc-seg-paused {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-ptc-seg-done {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

/* Better Ask Interactive Mini Preview */
.dsh-app-center-ask-demo-card {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-ask-demo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-ask-demo-head-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-ask-demo-q {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-demo-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-ask-demo-tab {
  padding: 4px 10px;
  border: 0;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-ask-demo-tab[aria-selected='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-ask-demo-wireframe {
  border-radius: 8px;
  background: var(--ui-bg-subtle);
  padding: 10px;
}

.dsh-app-center-ask-demo-split {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 8px;
  min-height: 62px;
}

.dsh-app-center-ask-demo-pane-side,
.dsh-app-center-ask-demo-pane-main {
  border-radius: 6px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-demo-nav-active {
  height: 10px;
  width: 86%;
  border-radius: 4px;
  background: var(--ui-accent-soft);
}

.dsh-app-center-ask-demo-titlebar {
  height: 7px;
  width: 44%;
  border-radius: 999px;
  background: var(--ui-line-2);
}

.dsh-app-center-ask-demo-grid-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-ask-demo-tile {
  border-radius: 6px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-demo-tile-accent {
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 4%, var(--ui-bg-base));
}

.dsh-app-center-ask-demo-caption {
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-row-desc-wrap {
  white-space: normal;
}

/* ---- Fused 34px Sidebar Embedded View + In-Place Quick-Edit Drawer ---- */

.dsh-app-center-embed-shell {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-header {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: calc(34px + var(--dsh-frame-top-clearance, 0px));
  min-height: calc(34px + var(--dsh-frame-top-clearance, 0px));
  padding: var(--dsh-frame-top-clearance, 0px) 10px 0 12px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-header-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-embed-header-right {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.dsh-app-center-embed-icon {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 22%;
  overflow: hidden;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-embed-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dsh-app-center-embed-name {
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-embed-icon-btn {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-embed-icon-btn:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-embed-icon-btn[data-active='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-embed-icon-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.dsh-app-center-embed-toast {
  font-size: 11.5px;
  color: var(--ui-ink-2);
  padding: 2px 8px;
  margin-right: 4px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-embed-toast[data-kind='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-embed-workspace {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-body {
  position: relative;
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-drawer {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-drawer-head {
  flex: none;
  height: 36px;
  padding: 0 8px 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-drawer-title-group {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-embed-drawer-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-embed-drawer-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.dsh-app-center-embed-drawer-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.dsh-app-center-embed-iframe {
  flex: 1;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 32px 20px;
  text-align: center;
}

.dsh-app-center-embed-empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-embed-empty-desc {
  margin: 0;
  font-size: 13px;
  color: var(--ui-ink-2);
}

.dsh-app-center-embed-empty-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

/* ---- Library Stack & Built-in Recommended Apps Section ---- */

.dsh-app-center-library-stack {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.dsh-app-center-builtin-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 28px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-section-title {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ui-ink-1);
}

.dsh-app-center-section-sub {
  margin: 3px 0 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
}

.dsh-app-center-builtin-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.dsh-app-center-builtin-card {
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  overflow: hidden;
  transition: box-shadow var(--ui-dur) var(--ui-ease), transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-builtin-card:hover {
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
}

.dsh-app-center-mini-stage-builtin {
  height: 122px;
}

.dsh-app-center-builtin-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 11px;
  padding: 15px 16px 15px;
}

.dsh-app-center-builtin-foot {
  margin-top: auto;
  padding-top: 11px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.dsh-app-center-compact-select {
  height: var(--ui-control-sm-h);
  padding: 0 8px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-compact-select:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-settings-card-overflow {
  overflow: visible;
}

.dsh-app-center-settings-group-hint {
  margin: -2px 2px 2px;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-row-title-line {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-settings-subtle-tag {
  font-size: 11px;
  line-height: 16px;
  color: var(--ui-ink-3);
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-settings-model-controls {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.dsh-app-center-settings-model-picker {
  display: inline-flex;
  align-items: center;
  padding: 1px 4px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
}

/* Compact Numeric Stepper (Global API Max Concurrency) */
.dsh-app-center-stepper-control {
  display: inline-flex;
  align-items: center;
  height: var(--ui-control-h);
  padding: 2px;
  box-sizing: border-box;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  transition: background-color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-stepper-control:focus-within {
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-stepper-btn {
  appearance: none;
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 14px;
  line-height: 1;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-stepper-btn:hover:not(:disabled) {
    background: var(--ui-bg-base);
    color: var(--ui-ink-1);
    box-shadow: var(--ui-shadow-xs);
  }
}

.dsh-app-center-stepper-btn:disabled {
  opacity: 0.36;
  cursor: not-allowed;
}

.dsh-app-center-stepper-field {
  width: 40px;
  height: 26px;
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  outline: none;
}

.dsh-app-center-stepper-field:disabled {
  color: var(--ui-ink-3);
  cursor: not-allowed;
}

/* Miniature Previews for Built-in Apps */
.dsh-app-center-mini-builtin-doc {
  width: 248px;
  max-width: 100%;
  height: 86px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: grid;
  grid-template-columns: 68px minmax(0, 1fr);
  overflow: hidden;
}

.dsh-app-center-mini-builtin-doc-side {
  padding: 9px 8px;
  border-right: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-builtin-nav-active {
  height: 9px;
  width: 88%;
  border-radius: 4px;
  background: var(--ui-accent-soft);
}

.dsh-app-center-mini-builtin-doc-main {
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.dsh-app-center-mini-builtin-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-builtin-paper {
  width: 248px;
  max-width: 100%;
  height: 86px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  overflow: hidden;
}

.dsh-app-center-mini-builtin-paper-page {
  height: 100%;
  box-sizing: border-box;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-mini-builtin-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dsh-app-center-mini-builtin-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-builtin-hl {
  height: 7px;
  width: 86%;
  border-radius: 3px;
  background: var(--ui-accent-soft);
}

/* ---- Install & Edit Modals ---- */

.dsh-app-center-dialog-wide {
  width: min(560px, calc(100vw - 32px));
}

.dsh-app-center-modal-notice {
  margin: 14px 0 0;
}

.dsh-app-center-modal-form {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-field-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-app-center-field-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-field-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

.dsh-app-center-field-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.dsh-app-center-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-text-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: background-color var(--ui-dur-fast) ease, border-color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease;
}

.dsh-app-center-text-input:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-text-input::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-install-preview-card {
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-candidate-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-candidate-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.dsh-app-center-candidate-option[data-selected='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent-soft);
  font-weight: 500;
}

.dsh-app-center-candidate-option-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-display-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-display-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  padding: 11px 12px;
  border-radius: var(--ui-radius-md);
  border: 0;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow var(--ui-dur-fast) ease, background-color var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-display-card:hover:not(:disabled):not([data-selected='true']) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-display-card[data-selected='true'] {
  background: color-mix(in srgb, var(--ui-accent) 6%, var(--ui-bg-base));
  box-shadow: inset 0 0 0 1.5px var(--ui-accent), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
}

.dsh-app-center-display-card:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.dsh-app-center-display-card-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-display-card-desc {
  font-size: 11px;
  line-height: 15px;
  color: var(--ui-ink-3);
}

.dsh-app-center-dialog-actions-split {
  justify-content: space-between;
}

.dsh-app-center-dialog-actions-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-install-done {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dsh-app-center-install-done-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* Edit Modal Icon Picker */
.dsh-app-center-edit-top {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.dsh-app-center-edit-fields {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-icon-picker-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-tone-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.dsh-app-center-tone-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 2px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
}

.dsh-app-center-tone-btn[data-selected='true'] {
  border-color: var(--ui-accent);
}

.dsh-app-center-tone-img {
  width: 16px;
  height: 16px;
  display: block;
}

.dsh-app-center-template-grid {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 6px;
}

.dsh-app-center-template-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3px;
  border-radius: 10px;
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
}

.dsh-app-center-template-btn[data-selected='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent-soft);
}

.dsh-app-center-template-btn img {
  width: 34px;
  height: 34px;
  border-radius: 22%;
  display: block;
}

.dsh-app-center-upload-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  border-radius: var(--ui-radius-md);
  border: 1px dashed var(--ui-line-3);
  background: var(--ui-bg-subtle);
  text-align: center;
}

.dsh-app-center-update-banner {
  margin-bottom: 18px;
}

/* ---- Centralized Global Hotkeys Manager ---- */

.dsh-app-center-detail-hotkeys {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-hotkey-empty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 14px 16px;
}

.dsh-app-center-hotkey-empty-text {
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-hotkey-controls {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-app-center-hotkey-recorder {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  min-width: 92px;
  justify-content: center;
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) ease, box-shadow var(--ui-dur-fast) ease, color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-hotkey-recorder:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    box-shadow: inset 0 0 0 1px var(--ui-line-1);
  }
}

.dsh-app-center-hotkey-recorder[data-recording='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-hotkey-add-bar {
  padding: 8px 12px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  justify-content: flex-start;
}

/* ---- Unified @deepseek-ai/dsh-app-ui (.dui-*) Mapped Purely to DSH Host Tokens ---- */

.dsh-app-center-page .dui-root {
  --dui-font-sans: var(--dsw-font-family, inherit);
  --dui-font-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  --dui-base-size: var(--ui-base-size);
  --dui-base-leading: var(--ui-base-leading);
  --dui-control-h: var(--ui-control-h);
  --dui-control-sm-h: var(--ui-control-sm-h);
  --dui-radius-xs: var(--ui-radius-xs);
  --dui-radius-sm: var(--ui-radius-sm);
  --dui-radius-md: var(--ui-radius-md);
  --dui-radius-lg: var(--ui-radius-lg);
  --dui-radius-xl: var(--ui-radius-xl);
  --dui-tray-pad: 4px;
  --dui-dur-fast: var(--ui-dur-fast);
  --dui-dur: var(--ui-dur);
  --dui-dur-collapse: var(--ui-dur-collapse);
  --dui-ease: var(--ui-ease);
  --dui-bg-canvas: var(--ui-bg-canvas);
  --dui-bg-base: var(--ui-bg-base);
  --dui-bg-subtle: var(--ui-bg-subtle);
  --dui-bg-muted: var(--ui-bg-muted);
  --dui-bg-hover: var(--ui-bg-hover);
  --dui-bg-selected: var(--ui-bg-selected);
  --dui-bg-bubble: var(--dsw-specific-bubble, var(--ui-bg-subtle));
  --dui-bg-composer: var(--dsw-specific-input-major, var(--ui-bg-base));
  --dui-ink-1: var(--ui-ink-1);
  --dui-ink-2: var(--ui-ink-2);
  --dui-ink-3: var(--ui-ink-3);
  --dui-ink-4: var(--ui-ink-4);
  --dui-border: var(--ui-line-hairline);
  --dui-line-hairline: var(--ui-line-hairline);
  --dui-line-1: var(--ui-line-1);
  --dui-line-2: var(--ui-line-2);
  --dui-accent: var(--ui-accent);
  --dui-accent-hover: var(--ui-accent-hover);
  --dui-accent-soft: var(--ui-accent-soft);
  --dui-accent-ring: var(--ui-accent-ring);
  --dui-on-solid: var(--ui-on-solid);
  --dui-success: var(--ui-success);
  --dui-success-soft: var(--ui-success-soft);
  --dui-warn: var(--ui-warn);
  --dui-warn-soft: var(--ui-warn-soft);
  --dui-danger: var(--ui-danger);
  --dui-danger-soft: var(--ui-danger-soft);
  --dui-shadow-xs: var(--ui-shadow-xs);
  --dui-shadow-card: var(--ui-shadow-card);
  --dui-shadow-popover: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  --dui-shadow-float: 0 0 0 1px var(--ui-line-1), var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  --dui-shadow-composer: var(--dsw-elevation-soft, var(--ui-shadow-composer));
  --dui-shadow-composer-focus: var(--ui-shadow-composer-focus);
  box-sizing: border-box;
  color: var(--dui-ink-1);
  font-size: var(--dui-base-size);
  line-height: var(--dui-base-leading);
}

.dsh-app-center-page .dui-root *,
.dsh-app-center-page .dui-root *::before,
.dsh-app-center-page .dui-root *::after {
  box-sizing: border-box;
}

.dsh-app-center-page .dui-num { font-variant-numeric: tabular-nums; }
.dsh-app-center-page .dui-mono { font-family: var(--dui-font-mono); font-size: 12px; }
.dsh-app-center-page .dui-spinner { flex: none; animation: dsh-app-center-spin 960ms linear infinite; }

.dsh-app-center-page .dui-tray {
  padding: var(--dui-tray-pad);
  border-radius: var(--dui-radius-xl);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
}
.dsh-app-center-page .dui-tray-inner {
  border-radius: var(--dui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-card);
}

.dsh-app-center-page .dui-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: var(--dui-control-h);
  padding: 0 12px;
  border-radius: var(--dui-radius-sm);
  border: 0;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-btn-sm { height: var(--dui-control-sm-h); padding: 0 10px; font-size: 12px; }
.dsh-app-center-page .dui-btn-primary { background: var(--dui-accent); color: var(--dui-on-solid); }
.dsh-app-center-page .dui-btn-primary:hover:not(:disabled) { background: var(--dui-accent-hover); }
.dsh-app-center-page .dui-btn-subtle { background: var(--dui-bg-subtle); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-btn-ghost { background: transparent; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-btn-danger { background: var(--dui-danger-soft); color: var(--dui-danger); }
.dsh-app-center-page .dui-btn:disabled { opacity: 0.44; cursor: not-allowed; }

.dsh-app-center-page .dui-icon-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dui-radius-sm);
  background: transparent;
  color: var(--dui-ink-2);
  cursor: pointer;
}
.dsh-app-center-page .dui-icon-btn-xs { width: 22px; height: 22px; }

.dsh-app-center-page .dui-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
}
.dsh-app-center-page .dui-pill[data-tone='accent'] { background: var(--dui-accent-soft); color: var(--dui-accent); }
.dsh-app-center-page .dui-pill[data-tone='warn'] { background: var(--dui-warn-soft); color: var(--dui-warn); }
.dsh-app-center-page .dui-pill[data-tone='danger'] { background: var(--dui-danger-soft); color: var(--dui-danger); }

.dsh-app-center-page .dui-collapse {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--dui-dur-collapse) var(--dui-ease);
}
.dsh-app-center-page .dui-collapse[data-open='true'] { grid-template-rows: 1fr; }
.dsh-app-center-page .dui-collapse-body { overflow: hidden; min-height: 0; }

.dsh-app-center-page .dui-notice {
  margin: 0;
  padding: 9px 12px;
  border-radius: var(--dui-radius-md);
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-size: 12.5px;
}
.dsh-app-center-page .dui-notice[data-kind='error'] { background: var(--dui-danger-soft); color: var(--dui-danger); }

.dsh-app-center-page .dui-agent-view {
  container-type: inline-size;
  flex: 1;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
  overflow: hidden;
}
.dsh-app-center-page .dui-agent-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 44px;
  padding: 6px 14px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-base);
}
.dsh-app-center-page .dui-agent-header-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-agent-thread-title { font-size: 13.5px; font-weight: 600; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-scope-pill { max-width: 160px; overflow: hidden; text-overflow: ellipsis; }
.dsh-app-center-page .dui-agent-header-right { display: flex; align-items: center; gap: 4px; flex: none; }

/* Unified History Switcher & Panel (.dui-history-*) */
.dsh-app-center-page .dui-history-anchor { position: relative; }
.dsh-app-center-page .dui-history-trigger { gap: 5px; }
.dsh-app-center-page .dui-history-count { font-size: 11px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-drawer {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 40;
  width: min(340px, calc(100vw - 24px));
  max-height: min(460px, 72vh);
  display: flex;
  flex-direction: column;
  border-radius: var(--dui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  overflow: hidden;
}
.dsh-app-center-page .dui-history-panel {
  display: flex;
  flex-direction: column;
  min-height: 0;
  max-height: inherit;
  height: 100%;
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-history-drawer-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
.dsh-app-center-page .dui-history-drawer-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-history-drawer-title { font-size: 12.5px; font-weight: 600; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-history-controls {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-base);
}
.dsh-app-center-page .dui-history-search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 8px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  transition: box-shadow var(--dui-dur-fast) var(--dui-ease), background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-history-search-box:focus-within {
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-accent), 0 0 0 3px var(--dui-accent-soft);
}
.dsh-app-center-page .dui-history-search-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-search-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
.dsh-app-center-page .dui-history-search-input::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-history-scopes { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
.dsh-app-center-page .dui-history-scope-pill {
  appearance: none;
  border: 0;
  height: 24px;
  padding: 0 9px;
  border-radius: 6px;
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-history-scope-pill:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-history-scope-pill[data-active='true'] { background: var(--dui-bg-selected); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-history-list { flex: 1; min-height: 0; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-history-group { display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-history-group-head { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 2px; font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-group-count { font-size: 11px; color: var(--dui-ink-4); }
.dsh-app-center-page .dui-history-empty { padding: 22px 12px; text-align: center; font-size: 12.5px; color: var(--dui-ink-3); display: flex; flex-direction: column; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-history-empty-text { margin: 0; }
.dsh-app-center-page .dui-history-item { display: flex; align-items: center; gap: 4px; border-radius: var(--dui-radius-sm); transition: background-color var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-history-item:hover,
.dsh-app-center-page .dui-history-item[data-highlighted='true'] { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-history-item[data-active='true'] { background: var(--dui-bg-selected); }
.dsh-app-center-page .dui-history-item-main {
  flex: 1;
  min-width: 0;
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  padding: 7px 8px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font: inherit;
}
.dsh-app-center-page .dui-history-item-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-app-center-page .dui-history-item-title-wrap { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-history-pin-badge { flex: none; color: var(--dui-accent); }
.dsh-app-center-page .dui-history-item-title { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-history-item[data-active='true'] .dui-history-item-title { font-weight: 600; }
.dsh-app-center-page .dui-history-item-meta { flex: none; display: inline-flex; align-items: center; gap: 5px; }
.dsh-app-center-page .dui-history-item-count { font-size: 10.5px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-item-time { flex: none; font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-item-sub { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-history-item-scope { flex: none; font-size: 11px; color: var(--dui-ink-3); background: var(--dui-bg-subtle); padding: 0 5px; border-radius: 4px; }
.dsh-app-center-page .dui-history-item-preview { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-history-item-actions { flex: none; display: inline-flex; align-items: center; gap: 2px; margin-right: 4px; opacity: 0; transition: opacity var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-history-item:hover .dui-history-item-actions,
.dsh-app-center-page .dui-history-item:focus-within .dui-history-item-actions,
.dsh-app-center-page .dui-history-item[data-active='true'] .dui-history-item-actions,
.dsh-app-center-page .dui-history-item[data-highlighted='true'] .dui-history-item-actions { opacity: 1; }
.dsh-app-center-page .dui-history-rename-row { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; padding: 4px 6px; }
.dsh-app-center-page .dui-history-rename-input {
  flex: 1;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-accent), 0 0 0 2.5px var(--dui-accent-soft);
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
  outline: none;
}
.dsh-app-center-page .dui-history-delete-confirm { flex: none; display: inline-flex; align-items: center; gap: 4px; padding-right: 6px; }
.dsh-app-center-page .dui-history-more-wrap { padding: 4px 2px 2px; }
.dsh-app-center-page .dui-history-more-btn { width: 100%; justify-content: center; }

.dsh-app-center-page .dui-stream-stage {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.dsh-app-center-page .dui-stream-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px clamp(14px, 3vw, 28px) 20px;
}
.dsh-app-center-page .dui-stream {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.dsh-app-center-page .dui-chat-messages { display: flex; flex-direction: column; gap: 18px; }
.dsh-app-center-page .dui-user-row { display: flex; justify-content: flex-end; }
.dsh-app-center-page .dui-user-bubble {
  max-width: min(525px, 82%);
  padding: 10px 15px;
  border-radius: 16px;
  background: var(--dui-bg-bubble);
  color: var(--dui-ink-1);
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 22px;
  white-space: pre-wrap;
  word-break: break-word;
}
.dsh-app-center-page .dui-ai-block,
.dsh-app-center-page .dui-ai-turn { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.dsh-app-center-page .dui-ai-prose { margin: 0; font-size: var(--dsh-content-font-size, 14px); line-height: 24px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-system-note { align-self: center; padding: 4px 10px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); font-size: 12px; }
.dsh-app-center-page .dui-chat-empty { padding: 36px 16px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; }
.dsh-app-center-page .dui-chat-empty-badge { width: 36px; height: 36px; border-radius: 10px; background: var(--dui-bg-subtle); color: var(--dui-ink-2); display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-chat-empty-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-chat-empty-desc { margin: 0; max-width: 360px; font-size: 12.5px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-quick-prompts { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 6px; }
.dsh-app-center-page .dui-quick-prompt-btn {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: 6px 12px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-quick-prompt-btn:hover { background: var(--dui-bg-muted); color: var(--dui-ink-1); }

.dsh-app-center-page .dui-scroll-bottom-btn {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 15;
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border: 0;
  border-radius: 999px;
  background: var(--dui-bg-base);
  color: var(--dui-ink-2);
  box-shadow: var(--dui-shadow-popover);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.dsh-app-center-page .dui-running-strip { display: flex; flex-direction: column; gap: 5px; padding-top: 4px; }
.dsh-app-center-page .dui-running-divider { height: 1px; background: var(--dui-line-hairline); }
.dsh-app-center-page .dui-running-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.dsh-app-center-page .dui-running-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-activity-spinner { color: var(--dui-accent); }
.dsh-app-center-page .dui-running-label { font-size: 13px; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-activity-timer { flex: none; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-activity-recent { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-inline-working {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 26px;
  padding: 2px 0;
  color: var(--dui-ink-3);
  font-size: 13px;
  align-self: flex-start;
}

/* Exact DSH TextShimmer Loading Sweep (.dui-shimmer) */
@keyframes dui-shimmer-sweep {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
.dsh-app-center-page .dui-shimmer {
  display: inline-block;
  color: var(--dui-ink-2);
}
.dsh-app-center-page .dui-shimmer[data-active='true'] {
  color: transparent;
  background-image: linear-gradient(
    90deg,
    var(--dui-ink-3) 0%,
    var(--dui-ink-3) 34%,
    var(--dui-ink-1) 50%,
    var(--dui-ink-3) 66%,
    var(--dui-ink-3) 100%
  );
  background-size: 240% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: dui-shimmer-sweep 1.85s linear infinite;
}

/* DSH Native 4-Layer Agent Process Hierarchy (.dui-l1-* .. .dui-l4-*) */
.dsh-app-center-page .dui-l1-turn-process { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-l1-toggle {
  appearance: none;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 24px;
  padding: 2px 0;
  border: 0;
  border-radius: var(--dui-radius-xs);
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l1-toggle:hover { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l1-label { white-space: nowrap; }
.dsh-app-center-page .dui-l1-chevron { display: inline-flex; align-items: center; justify-content: center; color: inherit; }
.dsh-app-center-page .dui-l1-body {
  margin-top: 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-page .dui-l2-group { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-l1-body .dui-l2-group { padding-left: 4px; }
.dsh-app-center-page .dui-l2-toggle {
  appearance: none;
  align-self: flex-start;
  max-width: 100%;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 26px;
  padding: 2px 0;
  border: 0;
  border-radius: var(--dui-radius-xs);
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l2-toggle:hover:not(:disabled) { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l2-toggle:disabled { cursor: default; }
.dsh-app-center-page .dui-l2-icon-slot { width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-l2-chevron,
.dsh-app-center-page .dui-l2-icon-live,
.dsh-app-center-page .dui-l2-icon-hover { display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l2-icon-slot[data-live-swap='true'] .dui-l2-icon-hover { display: none; }
.dsh-app-center-page .dui-l2-toggle:hover:not(:disabled) .dui-l2-icon-slot[data-live-swap='true'] .dui-l2-icon-live { display: none; }
.dsh-app-center-page .dui-l2-toggle:hover:not(:disabled) .dui-l2-icon-slot[data-live-swap='true'] .dui-l2-icon-hover { display: inline-flex; }
.dsh-app-center-page .dui-l2-title-wrap { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l2-label,
.dsh-app-center-page .dui-l2-shimmer { font-size: 13px; line-height: 20px; }
.dsh-app-center-page .dui-l2-timer { flex: none; margin-left: 4px; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l2-recent { padding-left: 22px; margin-top: 2px; font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.dsh-app-center-page .dui-l3-list { padding-left: 18px; margin-top: 4px; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-l3-step { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-l3-row {
  appearance: none;
  width: 100%;
  min-height: 28px;
  padding: 3px 6px 3px 2px;
  border: 0;
  border-radius: var(--dui-radius-xs);
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12.5px;
  line-height: 19px;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease), background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) { color: var(--dui-ink-1); background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-l3-row:disabled { cursor: default; }
.dsh-app-center-page .dui-l3-icon-slot { width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-l3-icon-default { display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l3-icon-chevron { display: none; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-default,
.dsh-app-center-page .dui-l3-step[data-open='true'] .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-default { display: none; }
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-chevron,
.dsh-app-center-page .dui-l3-step[data-open='true'] .dui-l3-icon-slot[data-expandable='true'] .dui-l3-icon-chevron { display: inline-flex; }
.dsh-app-center-page .dui-l3-copy { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; overflow: hidden; }
.dsh-app-center-page .dui-l3-primary { flex: none; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l3-row:hover:not(:disabled) .dui-l3-primary,
.dsh-app-center-page .dui-l3-step[data-open='true'] .dui-l3-primary { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l3-sep { flex: none; color: var(--dui-ink-4); }
.dsh-app-center-page .dui-l3-detail { min-width: 0; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l3-shimmer { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l3-meta { display: inline-flex; align-items: center; gap: 6px; flex: none; margin-left: auto; }
.dsh-app-center-page .dui-l3-dur { font-size: 11.5px; color: var(--dui-ink-3); }
@keyframes dui-thinking-breath {
  0%, 100% { opacity: 0.48; }
  50% { opacity: 1; }
}
.dsh-app-center-page .dui-thinking-pulse { animation: dui-thinking-breath 1.8s var(--dui-ease) infinite; }
.dsh-app-center-page .dui-l3-subcalls-pill { height: 18px; padding: 0 6px; font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l3-subcalls-pill[data-running='true'] { background: var(--dui-bg-muted); }

.dsh-app-center-page .dui-l4-well {
  margin: 4px 0 8px 20px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--dui-bg-subtle);
  max-height: 280px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-app-center-page .dui-l4-well[data-ptc='true'] { max-height: 420px; }
.dsh-app-center-page .dui-l4-tags { display: flex; flex-wrap: wrap; gap: 10px; padding-bottom: 6px; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-l4-tag { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-tag-name { font-family: var(--dui-font-mono); font-size: 11.5px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-tag-status { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-l4-pre { margin: 0; font-family: var(--dui-font-mono); font-size: 12px; line-height: 18px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-l4-prose { font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-l4-reasoning-prose { font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-reasoning-prose .dui-md { gap: 7px; font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-reasoning-prose .dui-md-heading { margin-top: 4px; font-size: 13px; line-height: 19px; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l4-reasoning-prose .dui-md-code { font-size: 11.5px; background: var(--dui-bg-muted); }
.dsh-app-center-page .dui-l4-tool,
.dsh-app-center-page .dui-l4-ptc { display: flex; flex-direction: column; gap: 10px; }
.dsh-app-center-page .dui-l4-code { background: var(--dui-bg-base); }
.dsh-app-center-page .dui-l4-code-pre { padding: 9px 11px; font-size: 11.5px; line-height: 17.5px; }
.dsh-app-center-page .dui-l4-subcalls { display: flex; flex-direction: column; gap: 3px; }
.dsh-app-center-page .dui-l4-subcall {
  display: flex;
  flex-direction: column;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  overflow: hidden;
}
.dsh-app-center-page .dui-l4-subcall-row {
  appearance: none;
  width: 100%;
  min-height: 26px;
  padding: 4px 8px;
  border: 0;
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: color var(--dui-dur-fast) var(--dui-ease), background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) { color: var(--dui-ink-1); background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-l4-subcall-row:disabled { cursor: default; }
.dsh-app-center-page .dui-l4-subcall-icon { width: 14px; height: 14px; display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-l4-subcall-icon-default { display: inline-flex; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l4-subcall-icon-chevron { display: none; align-items: center; justify-content: center; }
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-default,
.dsh-app-center-page .dui-l4-subcall[data-open='true'] .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-default { display: none; }
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-chevron,
.dsh-app-center-page .dui-l4-subcall[data-open='true'] .dui-l4-subcall-icon[data-expandable='true'] .dui-l4-subcall-icon-chevron { display: inline-flex; }
.dsh-app-center-page .dui-l4-subcall-copy { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; overflow: hidden; }
.dsh-app-center-page .dui-l4-subcall-primary { flex: none; font-weight: 500; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-l4-subcall-row:hover:not(:disabled) .dui-l4-subcall-primary,
.dsh-app-center-page .dui-l4-subcall[data-open='true'] .dui-l4-subcall-primary { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-l4-subcall-detail { min-width: 0; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-l4-subcall-body {
  padding: 8px 10px;
  border-top: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-app-center-page .dui-l4-tool-meta { display: flex; align-items: center; gap: 6px; }
.dsh-app-center-page .dui-l4-section { display: flex; flex-direction: column; gap: 4px; }
.dsh-app-center-page .dui-l4-section-label { font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }

/* Work Steps, Reasoning, Tool Trace & Turn Final */
.dsh-app-center-page .dui-work-steps { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-work-summary {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 32px;
  padding: 5px 10px;
  border: 0;
  border-radius: var(--dui-radius-md);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
}
.dsh-app-center-page .dui-work-summary:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-work-summary-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-work-summary-icon { display: inline-flex; align-items: center; justify-content: center; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-work-summary-label { font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-work-summary-right { display: inline-flex; align-items: center; gap: 7px; flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-work-steps-list { display: flex; flex-direction: column; gap: 6px; padding: 6px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); }
.dsh-app-center-page .dui-work-steps-list .dui-tool-card { background: var(--dui-bg-base); }
.dsh-app-center-page .dui-reasoning-card { border-radius: var(--dui-radius-sm); background: var(--dui-bg-base); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; }
.dsh-app-center-page .dui-reasoning-head { appearance: none; width: 100%; border: 0; background: transparent; color: var(--dui-ink-2); padding: 6px 9px; display: flex; align-items: center; justify-content: space-between; gap: 8px; font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.dsh-app-center-page .dui-reasoning-head:hover { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-reasoning-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-reasoning-label { flex: none; font-weight: 500; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-reasoning-preview { color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-reasoning-body { padding: 8px 10px; border-top: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-reasoning-text { margin: 0; font-size: 12.5px; line-height: 19px; color: var(--dui-ink-2); white-space: pre-wrap; word-break: break-word; }
.dsh-app-center-page .dui-step-thought { padding: 8px 10px; border-radius: var(--dui-radius-sm); background: var(--dui-bg-base); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-step-thought-head { display: flex; align-items: center; gap: 6px; }
.dsh-app-center-page .dui-turn-final { min-width: 0; }
.dsh-app-center-page .dui-tool-list { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-tool-card { border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; }
.dsh-app-center-page .dui-tool-head { width: 100%; appearance: none; border: 0; background: transparent; color: inherit; padding: 7px 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px; font: inherit; cursor: pointer; text-align: left; }
.dsh-app-center-page .dui-tool-head:disabled { cursor: default; }
.dsh-app-center-page .dui-tool-head-left { display: flex; align-items: center; gap: 7px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-tool-icon { width: 20px; height: 20px; border-radius: 6px; background: var(--dui-bg-base); color: var(--dui-ink-2); display: inline-flex; align-items: center; justify-content: center; flex: none; }
.dsh-app-center-page .dui-tool-name { font-weight: 500; color: var(--dui-ink-1); flex: none; }
.dsh-app-center-page .dui-tool-summary { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-tool-head-right { display: flex; align-items: center; gap: 7px; flex: none; }
.dsh-app-center-page .dui-tool-dur { font-size: 11.5px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-tool-body { padding: 0 10px 10px; display: flex; flex-direction: column; gap: 8px; border-top: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-tool-section-label { margin: 8px 0 4px; font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }

.dsh-app-center-page .dui-completion-inner {
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.dsh-app-center-page .dui-completion-left { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; }
.dsh-app-center-page .dui-completion-icon {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--dui-success-soft);
  color: var(--dui-success);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}
.dsh-app-center-page .dui-completion-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-completion-desc { margin: 2px 0 0; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-completion-actions { display: flex; align-items: center; gap: 8px; }

.dsh-app-center-page .dui-md { display: flex; flex-direction: column; gap: 9px; font-size: var(--dsh-content-font-size, 14px); line-height: 23px; color: var(--dui-ink-1); word-break: break-word; }
.dsh-app-center-page .dui-md-p { margin: 0; white-space: pre-wrap; }
.dsh-app-center-page .dui-md-heading { margin: 4px 0 0; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-md-list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 4px; }
.dsh-app-center-page .dui-md-code { font-family: var(--dui-font-mono); font-size: 12px; padding: 1px 5px; border-radius: 5px; background: var(--dui-bg-subtle); }
.dsh-app-center-page .dui-md-codewrap { border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; }
.dsh-app-center-page .dui-md-codebar { display: flex; align-items: center; justify-content: space-between; padding: 5px 10px; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-codelang { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-code-copy { appearance: none; border: 0; background: transparent; color: var(--dui-ink-3); font: inherit; font-size: 11.5px; display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 5px; cursor: pointer; }
.dsh-app-center-page .dui-md-pre { margin: 0; padding: 10px 12px; overflow-x: auto; font-family: var(--dui-font-mono); font-size: 12px; line-height: 18px; }
.dsh-app-center-page .dui-md-quote { padding: 9px 12px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); color: var(--dui-ink-2); }
.dsh-app-center-page .dui-md-link { color: var(--dui-accent); text-decoration: none; }
.dsh-app-center-page .dui-md-hr { border: 0; height: 1px; background: var(--dui-line-hairline); margin: 4px 0; }
.dsh-app-center-page .dui-md-table-wrap { overflow-x: auto; border-radius: var(--dui-radius-md); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.dsh-app-center-page .dui-md-table th,
.dsh-app-center-page .dui-md-table td { padding: 7px 10px; text-align: left; border-bottom: 1px solid var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-table th { background: var(--dui-bg-subtle); font-weight: 600; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-md-h1 { font-size: 16.5px; line-height: 24px; }
.dsh-app-center-page .dui-md-h2 { font-size: 15px; line-height: 22px; }
.dsh-app-center-page .dui-md-h3 { font-size: 14px; line-height: 20px; }
.dsh-app-center-page .dui-md-h4 { font-size: 13.5px; line-height: 20px; }
.dsh-app-center-page .dui-md-math-block { overflow-x: auto; padding: 8px 12px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); text-align: center; }
.dsh-app-center-page .dui-md-math-inline { display: inline-block; vertical-align: baseline; }
.dsh-app-center-page .dui-md-katex { display: inline-block; max-width: 100%; }
.dsh-app-center-page .dui-visual-skeleton-inner { padding: 12px 14px; display: flex; flex-direction: column; gap: 10px; }
.dsh-app-center-page .dui-visual-skeleton-row { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-visual-skeleton-label { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-visual-skeleton-bars { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-skeleton-line { display: block; height: 8px; border-radius: 999px; background: var(--dui-bg-muted); }
.dsh-app-center-page .dui-citation-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  margin: 0 2px;
  border: 0;
  border-radius: 5px;
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  vertical-align: 1px;
  cursor: pointer;
}
.dsh-app-center-page .dui-visual-fallback-meta { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-app-center-page .dui-visual-fallback-title { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-visual-fallback-body { padding: 12px; overflow: hidden; }
.dsh-app-center-page .dui-visual-svg-stage { display: flex; justify-content: center; overflow-x: auto; }
.dsh-app-center-page .dui-visual-svg-stage svg { max-width: 100%; height: auto; }
.dsh-app-center-page .dui-visual-iframe { width: 100%; border: 0; border-radius: var(--dui-radius-sm); background: var(--dui-bg-base); }
.dsh-app-center-page .dui-visual-caption { margin: 8px 0 0; font-size: 12px; color: var(--dui-ink-3); text-align: center; }
.dsh-app-center-page .dui-context-bar { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 10px 4px; }
.dsh-app-center-page .dui-context-bar-compact { padding: 4px 2px 6px; }
.dsh-app-center-page .dui-context-chip { display: inline-flex; align-items: center; gap: 5px; max-width: 220px; height: 26px; padding: 0 6px 0 8px; border-radius: 7px; background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); font-size: 12px; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-context-chip-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-context-chip-thumb { width: 16px; height: 16px; border-radius: 3px; object-fit: cover; flex: none; }
.dsh-app-center-page .dui-context-chip-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-context-chip-meta { flex: none; font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-context-chip-remove { appearance: none; border: 0; width: 16px; height: 16px; padding: 0; border-radius: 4px; background: transparent; color: var(--dui-ink-3); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex: none; }
.dsh-app-center-page .dui-context-chip-remove:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }

.dsh-app-center-page .dui-step-wrap { display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-step-compact-strip {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 28px;
  padding: 5px 2px;
  border: 0;
  border-top: 1px solid var(--dui-line-hairline);
  border-bottom: 1px solid var(--dui-line-hairline);
  border-radius: 0;
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-step-compact-strip:hover { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-step-compact-title { font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-compact-sep { color: var(--dui-ink-4); flex: none; }
.dsh-app-center-page .dui-step-overview { display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-step-overview-top,
.dsh-app-center-page .dui-step-overview-toggle { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--dui-ink-3); border: 0; background: transparent; padding: 2px 0; font: inherit; cursor: pointer; }
.dsh-app-center-page .dui-step-overview-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-step-overview-stat { flex: none; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-step-plan-title { font-weight: 500; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-progress-track { position: relative; height: 4px; border-radius: 999px; background: var(--dui-bg-subtle); display: flex; overflow: hidden; }
.dsh-app-center-page .dui-progress-track-inline { width: 56px; flex: none; }
.dsh-app-center-page .dui-progress-seg { height: 100%; transition: width var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-progress-seg[data-part='done'] { background: var(--dui-success); }
.dsh-app-center-page .dui-progress-seg[data-part='active'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-progress-seg[data-part='blocked'] { background: var(--dui-danger); }
.dsh-app-center-page .dui-progress-shimmer { position: absolute; inset: 0 auto 0 0; background: linear-gradient(90deg, transparent, var(--dui-accent-soft), transparent); pointer-events: none; }
.dsh-app-center-page .dui-dot { width: 6px; height: 6px; border-radius: 999px; background: var(--dui-ink-4); display: inline-block; flex: none; }
.dsh-app-center-page .dui-dot[data-state='ok'] { background: var(--dui-success); }
.dsh-app-center-page .dui-dot[data-state='accent'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-dot[data-state='warn'] { background: var(--dui-warn); }
.dsh-app-center-page .dui-dot[data-state='error'] { background: var(--dui-danger); }
.dsh-app-center-page .dui-step-list,
.dsh-app-center-page .dui-step-group { display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-row { display: flex; align-items: flex-start; gap: 8px; padding: 6px 8px; border-radius: var(--dui-radius-sm); }
.dsh-app-center-page .dui-step-row-btn { width: 100%; appearance: none; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.dsh-app-center-page .dui-step-row[data-status='active'] { background: var(--dui-accent-soft); }
.dsh-app-center-page .dui-step-icon { width: 17px; height: 17px; margin-top: 1px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-step-icon[data-status='done'] { background: var(--dui-success-soft); color: var(--dui-success); }
.dsh-app-center-page .dui-step-icon[data-status='active'] { color: var(--dui-accent); }
.dsh-app-center-page .dui-step-icon[data-status='pending']::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1.4px solid var(--dui-line-2);
}
.dsh-app-center-page .dui-step-content { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-primary { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-step-title { font-size: 13px; color: var(--dui-ink-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-title-strong { font-weight: 500; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-step-meta { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--dui-ink-3); flex: none; }
.dsh-app-center-page .dui-step-note { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-step-caret { display: inline-flex; align-items: center; transition: transform var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-step-caret[data-open='true'] { transform: rotate(90deg); }
.dsh-app-center-page .dui-step-children { padding-left: 20px; display: flex; flex-direction: column; gap: 2px; }
.dsh-app-center-page .dui-step-parallel-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; padding: 4px 0 4px 20px; }
.dsh-app-center-page .dui-step-lane { padding: 6px; border-radius: var(--dui-radius-sm); background: var(--dui-bg-subtle); }
.dsh-app-center-page .dui-step-lane-caption { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: var(--dui-ink-3); margin-bottom: 4px; padding: 0 4px; }

.dsh-app-center-page .dui-composer-dock { flex: none; padding: 6px clamp(12px, 3vw, 24px) 12px; background: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-card {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dui-bg-composer);
  box-shadow: var(--dui-shadow-composer);
  transition: box-shadow var(--dui-dur) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-card:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-composer-scroll { padding: 8px 12px 4px; }
.dsh-app-center-page .dui-composer-textarea {
  width: 100%;
  min-height: 36px;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 22px;
  padding: 0;
}
.dsh-app-center-page .dui-composer-textarea::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-composer-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 8px 7px 12px; }
.dsh-app-center-page .dui-composer-tools,
.dsh-app-center-page .dui-composer-trailing { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-composer-send {
  appearance: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-accent);
  color: var(--dui-on-solid);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
}
.dsh-app-center-page .dui-composer-send:disabled { opacity: 0.36; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-send-stop { background: var(--dui-ink-1); color: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-stop-secondary {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
}

/* Unified VoiceButton (.dui-voice-*) */
.dsh-app-center-page .dui-voice-capsule {
  display: inline-flex;
  align-items: center;
  height: 28px;
  max-width: 220px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  overflow: hidden;
  flex: none;
}
.dsh-app-center-page .dui-voice-capsule[data-state='recording'],
.dsh-app-center-page .dui-voice-capsule[data-state='recording-locked'] {
  border-radius: 999px;
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  box-shadow: inset 0 0 0 1px var(--dui-accent-ring);
}
.dsh-app-center-page .dui-voice-capsule[data-state='error'] {
  border-radius: 999px;
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
}
.dsh-app-center-page .dui-voice-main {
  appearance: none;
  border: 0;
  height: 100%;
  padding: 0 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.dsh-app-center-page .dui-voice-cancel {
  appearance: none;
  border: 0;
  width: 22px;
  height: 100%;
  padding: 0;
  background: transparent;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.dsh-app-center-page .dui-voice-rec-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.dsh-app-center-page .dui-voice-bars { display: inline-flex; align-items: center; gap: 2px; height: 14px; }
.dsh-app-center-page .dui-voice-bar { width: 2px; border-radius: 999px; background: currentColor; }

/* CompactChatDock (.dui-compact-dock / .dui-dock-*) */
.dsh-app-center-page .dui-compact-dock { width: 100%; display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-dock-shell {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 15px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-float);
}
.dsh-app-center-page .dui-dock-shell:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-dock-input-row { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-dock-textarea {
  flex: 1;
  min-width: 0;
  min-height: 34px;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 13.5px;
  line-height: 20px;
  padding: 7px 2px;
}
.dsh-app-center-page .dui-dock-textarea::placeholder { color: var(--dui-ink-4); }
.dsh-app-center-page .dui-dock-trailing { display: flex; align-items: center; gap: 6px; flex: none; }
.dsh-app-center-page .dui-dock-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 2px 0;
  border-top: 1px solid var(--dui-line-hairline);
}
.dsh-app-center-page .dui-dock-footer-left,
.dsh-app-center-page .dui-dock-footer-right { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-dock-error { margin: 0; font-size: 12px; color: var(--dui-danger); }

.dsh-app-center-page .dui-switch-field { display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: var(--dui-ink-2); cursor: pointer; user-select: none; }
.dsh-app-center-page .dui-switch {
  appearance: none;
  position: relative;
  width: 30px;
  height: 17px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--dui-line-2);
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-switch[aria-checked='true'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-switch-thumb {
  display: block;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--dui-on-solid);
  transition: transform var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-switch[aria-checked='true'] .dui-switch-thumb { transform: translateX(13px); }

/* Cross-Mode QuickEditOverlay (.dui-quick-edit / .dui-qe-*) */
.dsh-app-center-page .dui-quick-edit {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: color-mix(in srgb, var(--dui-ink-1) 14%, transparent);
  user-select: none;
  -webkit-user-select: none;
  overflow: hidden;
}
.dsh-app-center-page .dui-quick-edit[data-position='absolute'] { position: absolute; }
.dsh-app-center-page .dui-qe-backdrop-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
.dsh-app-center-page .dui-qe-canvas { position: absolute; inset: 0; cursor: crosshair; touch-action: none; }
.dsh-app-center-page .dui-qe-toolbar {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px 6px;
  border-radius: 12px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-float);
}
.dsh-app-center-page .dui-qe-tool-btn {
  appearance: none;
  border: 0;
  height: 28px;
  padding: 0 9px;
  border-radius: 7px;
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-qe-tool-btn:hover:not(:disabled) { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-qe-tool-btn:disabled { opacity: 0.36; cursor: not-allowed; }
.dsh-app-center-page .dui-qe-tool-btn[data-active='true'] { background: var(--dui-accent); color: var(--dui-on-solid); }
.dsh-app-center-page .dui-qe-tool-icon { width: 28px; padding: 0; }
.dsh-app-center-page .dui-qe-sep { width: 1px; height: 15px; background: var(--dui-line-1); margin: 0 3px; }
.dsh-app-center-page .dui-qe-dock-wrap {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  width: min(580px, calc(100% - 28px));
}
.dsh-app-center-page .dui-qe-hint { font-size: 11.5px; color: var(--dui-ink-3); white-space: nowrap; }

/* Resizable Split Panels & Drag Handles (.dui-resizable-* / .dui-resize-*) */
.dsh-app-center-page .dui-resizable-panel {
  position: relative;
  flex: 0 0 auto;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: visible;
  transition: width var(--dui-dur) var(--dui-ease);
}

.dsh-app-center-page .dui-resizable-panel[data-dragging='true'] {
  transition: none;
  user-select: none;
  -webkit-user-select: none;
}

.dsh-app-center-page .dui-resizable-panel[data-collapsed='true'] {
  overflow: hidden;
  pointer-events: none;
}

.dsh-app-center-page .dui-resizable-panel-content {
  flex: 1;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-page .dui-resize-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 8px;
  z-index: 30;
  cursor: col-resize;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background: transparent;
}

.dsh-app-center-page .dui-resize-handle[data-side='left'] { right: -4px; }
.dsh-app-center-page .dui-resize-handle[data-side='right'] { left: -4px; }

.dsh-app-center-page .dui-resize-handle::after {
  content: '';
  width: 1px;
  height: 100%;
  background: var(--dui-border);
  transition: background-color var(--dui-dur-fast) var(--dui-ease), width var(--dui-dur-fast) var(--dui-ease);
}

.dsh-app-center-page .dui-resize-handle:hover::after,
.dsh-app-center-page .dui-resize-handle:focus-visible::after,
.dsh-app-center-page .dui-resize-handle[data-dragging='true']::after {
  width: 2px;
  background: var(--dui-accent);
}

.dsh-app-center-page .dui-resize-handle:focus-visible { outline: none; }

.dsh-app-center-page .dui-resize-shield {
  position: fixed;
  inset: 0;
  z-index: 9999;
  cursor: col-resize;
  background: transparent;
  user-select: none;
  -webkit-user-select: none;
}

@media (max-width: 760px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-starter-grid,
  .dsh-app-center-builtin-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid,
  .dsh-app-center-display-grid,
  .dsh-app-center-field-grid-2 {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-template-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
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
  .dsh-app-center-page .dui-shimmer[data-active='true'] {
    background-image: none;
    color: var(--dui-ink-2);
    -webkit-text-fill-color: currentColor;
  }
}
`;

// src/client/TroubleshootView.tsx
var import_react27 = require("react");
var import_jsx_runtime29 = require("react/jsx-runtime");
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
  const [report, setReport] = (0, import_react27.useState)(null);
  const [checking, setChecking] = (0, import_react27.useState)(true);
  const [fixing, setFixing] = (0, import_react27.useState)(false);
  const [showTechDetails, setShowTechDetails] = (0, import_react27.useState)(false);
  const [notice, setNotice] = (0, import_react27.useState)(null);
  const runCheck = (0, import_react27.useCallback)(async () => {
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
  (0, import_react27.useEffect)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-view", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("header", { className: "dsh-app-center-topbar", "data-window-drag": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-topbar-left", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("nav", { className: "dsh-app-center-breadcrumb", "aria-label": "Breadcrumb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
            onClick: onBack,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(ArrowLeftIcon, { size: 13 }),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: t("backToList") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "dsh-app-center-breadcrumb-sep", "aria-hidden": "true", children: "/" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h1", { className: "dsh-app-center-breadcrumb-current", style: { margin: 0, fontSize: "inherit" }, children: t("troubleshootTitle") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-topbar-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            disabled: checking || fixing,
            onClick: () => void runCheck(),
            children: [
              checking ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(RefreshIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: checking ? t("troubleshootChecking") : t("troubleshootRecheck") })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
            disabled: checking || fixing || !report,
            onClick: () => void handleAutoFix(),
            children: [
              fixing ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(CheckIcon, { size: 12 }),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: fixing ? t("troubleshootFixing") : t("troubleshootAutoFixAll") })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-container-settings dsh-app-center-settings", children: [
      notice && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        "p",
        {
          className: "dsh-app-center-notice",
          "data-kind": notice.kind,
          role: notice.kind === "error" ? "alert" : "status",
          children: notice.text
        }
      ),
      initialError && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-tray-inner", style: { padding: "14px 16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-chip-row", style: { marginBottom: "6px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(ShieldAlertIcon, { size: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("strong", { children: t("troubleshootIncomingTitle") }),
          fromAppId && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "dsh-app-center-pill", children: fromAppId })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { style: { margin: 0, fontSize: "12.5px", opacity: 0.85 }, children: initialError })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "dsh-app-center-settings-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-settings-group-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { className: "dsh-app-center-settings-label", children: report ? report.overall === "ok" ? t("troubleshootOverallOk") : t("troubleshootOverallAttention") : t("troubleshootChecking") }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm",
              onClick: () => setShowTechDetails((prev) => !prev),
              children: showTechDetails ? t("troubleshootHideDetails") : t("troubleshootShowDetails")
            }
          )
        ] }),
        checking && !report ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-loading-state", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(QuietSpinner, { size: 16 }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: t("troubleshootChecking") })
        ] }) : report ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-settings-card", children: report.checks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-settings-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-settings-row-info", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-settings-row-title", children: item.title }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-settings-row-desc", children: item.summary }),
            showTechDetails && item.detail && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-mono", style: { marginTop: "4px" }, children: item.detail })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "dsh-app-center-chip-row", children: [
            item.status !== "ok" && item.fixable && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                disabled: fixing,
                onClick: () => void handleAutoFix([item.id]),
                children: t("troubleshootFixOne")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
              "span",
              {
                className: "dsh-app-center-status-inline",
                "data-tone": statusTone(item.status),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
                    "span",
                    {
                      className: "dsh-app-center-dot",
                      "data-state": item.status === "ok" ? "online" : "warn",
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: item.status === "ok" ? t("troubleshootStatusOk") : item.status === "warn" ? t("troubleshootStatusWarn") : t("troubleshootStatusError") })
                ]
              }
            )
          ] })
        ] }, item.id)) }) : null,
        report && !hasFixableIssue && report.overall === "ok" && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "dsh-app-center-settings-row-desc", style: { marginTop: "8px" }, children: t("troubleshootAllGoodHint") })
      ] })
    ] }) })
  ] });
}

// src/client/AppCenterPage.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
function deriveDraftName2(idea, fallback) {
  const cleaned = idea.trim().replace(/\s+/g, " ");
  if (!cleaned) return fallback;
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}\u2026` : cleaned;
}
function AppCenterPage({ ctx, t, askInterceptor }) {
  const [mode, setMode] = (0, import_react28.useState)(readStoredMode);
  const [onboardingCompletedVersion, setOnboardingCompletedVersion] = (0, import_react28.useState)(
    readStoredOnboardingVersion
  );
  const [currentOnboardingVersion, setCurrentOnboardingVersion] = (0, import_react28.useState)(
    CURRENT_ONBOARDING_VERSION
  );
  const [reopenedOnboarding, setReopenedOnboarding] = (0, import_react28.useState)(false);
  const [onboardingSubmitting, setOnboardingSubmitting] = (0, import_react28.useState)(false);
  const [onboardingError, setOnboardingError] = (0, import_react28.useState)(null);
  const [pluginScopes, setPluginScopes] = (0, import_react28.useState)(DEFAULT_PLUGIN_SCOPES);
  const [appModels, setAppModels] = (0, import_react28.useState)(null);
  const [llmMaxConcurrency, setLlmMaxConcurrency] = (0, import_react28.useState)(DEFAULT_LLM_MAX_CONCURRENCY);
  const [llmQueue, setLlmQueue] = (0, import_react28.useState)(null);
  const [helper, setHelper] = (0, import_react28.useState)(null);
  const [hotkeys, setHotkeys] = (0, import_react28.useState)([]);
  const [view, setView] = (0, import_react28.useState)({ kind: "list" });
  const [apps, setApps] = (0, import_react28.useState)([]);
  const [builtins, setBuiltins] = (0, import_react28.useState)([]);
  const [busyBuiltinId, setBusyBuiltinId] = (0, import_react28.useState)(null);
  const [installModalOpen, setInstallModalOpen] = (0, import_react28.useState)(false);
  const [editingApp, setEditingApp] = (0, import_react28.useState)(null);
  const [activeBuilds, setActiveBuilds] = (0, import_react28.useState)([]);
  const [bridge, setBridge] = (0, import_react28.useState)(null);
  const [voice, setVoice] = (0, import_react28.useState)(null);
  const [paths, setPaths] = (0, import_react28.useState)(null);
  const [defaultCuaPolicy, setDefaultCuaPolicy] = (0, import_react28.useState)("ask");
  const [pendingApprovals, setPendingApprovals] = (0, import_react28.useState)([]);
  const [speechAvailable, setSpeechAvailable] = (0, import_react28.useState)(false);
  const [loading, setLoading] = (0, import_react28.useState)(true);
  const [notice, setNotice] = (0, import_react28.useState)(null);
  const headingRef = (0, import_react28.useRef)(null);
  const focusHeadingRef = (0, import_react28.useRef)(false);
  const headingId = (0, import_react28.useId)();
  const applyIncomingNav = (0, import_react28.useCallback)(
    (incomingNav, appList) => {
      if (!incomingNav || typeof incomingNav.view !== "string") return;
      void callAppCenterRpc(ctx, "consumePendingNav", void 0).catch(() => {
      });
      if (incomingNav.view === "troubleshoot") {
        setView({
          kind: "troubleshoot",
          initialError: incomingNav.error,
          fromAppId: incomingNav.appId
        });
      } else if (incomingNav.view === "create" && incomingNav.sessionId && incomingNav.appId) {
        const matched = appList.find((a) => a.id === incomingNav.appId);
        setView({
          kind: "create",
          appId: incomingNav.appId,
          appName: matched?.name || incomingNav.appId,
          sessionId: incomingNav.sessionId
        });
      } else if (incomingNav.view === "detail" && incomingNav.appId) {
        setView({ kind: "detail", appId: incomingNav.appId });
      }
    },
    [ctx]
  );
  const refreshState = (0, import_react28.useCallback)(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const state = await callAppCenterRpc(ctx, "getState", void 0);
      const nextApps = Array.isArray(state.apps) ? state.apps : [];
      setApps(nextApps);
      dispatchAppsUpdatedEvent(nextApps);
      if (Array.isArray(state.builtinApps)) {
        setBuiltins(state.builtinApps);
      }
      setActiveBuilds(Array.isArray(state.activeBuilds) ? state.activeBuilds : []);
      setBridge(state.bridge ?? null);
      setVoice(state.voice ?? null);
      setPaths(state.paths ?? null);
      if (state.defaultCuaPolicy === "ask" || state.defaultCuaPolicy === "deny") {
        setDefaultCuaPolicy(state.defaultCuaPolicy);
      }
      setPendingApprovals(Array.isArray(state.pendingApprovals) ? state.pendingApprovals : []);
      setSpeechAvailable(Boolean(state.speechAvailable));
      const nextScopes = normalizePluginScopes(state.pluginScopes);
      setPluginScopes(nextScopes);
      dispatchPluginScopesUpdatedEvent(nextScopes);
      if (state.appModels) {
        setAppModels(state.appModels);
      }
      if (typeof state.llmMaxConcurrency === "number") {
        setLlmMaxConcurrency(normalizeLlmMaxConcurrency(state.llmMaxConcurrency));
      }
      if (state.llmQueue) {
        setLlmQueue(state.llmQueue);
      }
      if (state.helper) {
        setHelper(state.helper);
      }
      if (Array.isArray(state.hotkeys)) {
        setHotkeys(state.hotkeys);
      }
      const hostCurrentVer = typeof state.currentOnboardingVersion === "number" && state.currentOnboardingVersion > 0 ? state.currentOnboardingVersion : CURRENT_ONBOARDING_VERSION;
      setCurrentOnboardingVersion(hostCurrentVer);
      const hostCompletedVer = typeof state.onboardingCompletedVersion === "number" && state.onboardingCompletedVersion >= 0 ? state.onboardingCompletedVersion : 0;
      const localCompletedVer = readStoredOnboardingVersion();
      if (hostCompletedVer > 0) {
        if (localCompletedVer !== hostCompletedVer) {
          writeStoredOnboardingVersion(hostCompletedVer);
        }
        setOnboardingCompletedVersion(hostCompletedVer);
      } else if (hostCompletedVer === 0 && localCompletedVer > 0 && state.onboardingCompletedVersion === 0) {
        writeStoredOnboardingVersion(0);
        setOnboardingCompletedVersion(0);
      }
      applyIncomingNav(state.pendingNav, nextApps);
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
  }, [ctx, applyIncomingNav]);
  (0, import_react28.useEffect)(() => {
    void refreshState(false);
  }, [refreshState]);
  (0, import_react28.useEffect)(() => {
    const queued = consumePendingClientNav();
    if (queued) {
      applyIncomingNav(queued, apps);
    }
  }, [applyIncomingNav]);
  (0, import_react28.useEffect)(() => {
    if (typeof window === "undefined") return void 0;
    const onPendingNav = (ev) => {
      consumePendingClientNav();
      const detail = ev.detail;
      if (detail) {
        applyIncomingNav(detail, apps);
      }
    };
    window.addEventListener("dsh-app-center:pending-nav", onPendingNav);
    return () => window.removeEventListener("dsh-app-center:pending-nav", onPendingNav);
  }, [applyIncomingNav, apps]);
  const needsOnboarding = reopenedOnboarding || mode === null || onboardingCompletedVersion < currentOnboardingVersion;
  (0, import_react28.useEffect)(() => {
    if (needsOnboarding || view.kind !== "list") return void 0;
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
  }, [needsOnboarding, view.kind, refreshState]);
  (0, import_react28.useEffect)(() => {
    if (!notice || notice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [notice]);
  (0, import_react28.useEffect)(() => {
    if (!needsOnboarding && focusHeadingRef.current && headingRef.current !== null) {
      focusHeadingRef.current = false;
      headingRef.current.focus();
    }
  }, [needsOnboarding]);
  const chooseMode = (0, import_react28.useCallback)((next) => {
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
  const handleCompleteOnboarding = (0, import_react28.useCallback)(
    async (payload) => {
      setOnboardingSubmitting(true);
      setOnboardingError(null);
      try {
        const res = await callAppCenterRpc(ctx, "completeOnboarding", {
          version: currentOnboardingVersion,
          mode: payload.mode,
          pluginScopes: payload.pluginScopes
        });
        const normalizedScopes = normalizePluginScopes(res.pluginScopes);
        writeStoredMode(res.mode);
        writeStoredOnboardingVersion(res.onboardingCompletedVersion);
        setMode(res.mode);
        setOnboardingCompletedVersion(res.onboardingCompletedVersion);
        setPluginScopes(normalizedScopes);
        dispatchPluginScopesUpdatedEvent(normalizedScopes);
        setReopenedOnboarding(false);
        focusHeadingRef.current = true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setOnboardingError(formatText(t, "onboardingSaveError", { error: msg }));
      } finally {
        setOnboardingSubmitting(false);
      }
    },
    [ctx, currentOnboardingVersion, t]
  );
  const handleInstantCreate = (0, import_react28.useCallback)(async (idea, opts) => {
    if (mode === null) return;
    try {
      const result = await callAppCenterRpc(ctx, "startCreate", {
        idea,
        mode,
        skipSelfVerify: opts?.skipSelfVerify ?? true,
        ...opts?.model ? { model: opts.model } : {}
      });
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
  const handleResumeBuild = (0, import_react28.useCallback)((build) => {
    setView({
      kind: "create",
      appId: build.appId,
      appName: build.appName,
      sessionId: build.sessionId,
      initialPrompt: build.initialPrompt || build.title
    });
  }, []);
  const handleOpenBuildSession = (0, import_react28.useCallback)(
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
  const handleLaunchApp = (0, import_react28.useCallback)(async (app) => {
    try {
      await callAppCenterRpc(ctx, "launchApp", { appId: app.id });
      setNotice({ kind: "status", text: formatText(t, "launchSuccess", { name: app.name }) });
      void refreshState(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "launchError", { error: msg }) });
    }
  }, [ctx, t, refreshState]);
  const handleOpenSidebarApp = (0, import_react28.useCallback)(
    (app) => {
      const ok = selectDshPanel(ctx, sidebarPanelIdForApp(app.id));
      if (!ok) {
        dispatchAppsUpdatedEvent(apps);
        window.setTimeout(() => {
          selectDshPanel(ctx, sidebarPanelIdForApp(app.id));
        }, 60);
      }
    },
    [ctx, apps]
  );
  const handleOpenSmartApp = (0, import_react28.useCallback)(
    (app) => {
      if (app.hasMainView !== false && (app.displayMode === "sidebar" || app.displayMode === "both")) {
        handleOpenSidebarApp(app);
      } else {
        void handleLaunchApp(app);
      }
    },
    [handleOpenSidebarApp, handleLaunchApp]
  );
  const handleQuitApp = (0, import_react28.useCallback)(async (app) => {
    try {
      await callAppCenterRpc(ctx, "quitApp", { appId: app.id });
      setNotice({ kind: "status", text: formatText(t, "quitSuccess", { name: app.name }) });
      void refreshState(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "quitError", { error: msg }) });
    }
  }, [ctx, t, refreshState]);
  const handleIterateApp = (0, import_react28.useCallback)((app) => {
    setView({
      kind: "create",
      iterateApp: { appId: app.id, appName: app.name }
    });
  }, []);
  const handleInstallBuiltin = (0, import_react28.useCallback)(
    async (builtin, displayMode, overwrite = false) => {
      if (busyBuiltinId !== null) return;
      setBusyBuiltinId(builtin.id);
      setNotice(null);
      try {
        const res = await callAppCenterRpc(ctx, "installBuiltinApp", {
          builtinId: builtin.id,
          displayMode,
          overwrite
        });
        setNotice({
          kind: "status",
          text: formatText(t, overwrite ? "builtinUpdateSuccess" : "builtinInstallSuccess", {
            name: res.app.name
          })
        });
        await refreshState(true);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setNotice({ kind: "error", text: formatText(t, "builtinInstallError", { error: msg }) });
      } finally {
        setBusyBuiltinId(null);
      }
    },
    [ctx, busyBuiltinId, t, refreshState]
  );
  const handleResolveApproval = (0, import_react28.useCallback)(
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
  if (needsOnboarding) {
    const isUpgrade = !reopenedOnboarding && (mode !== null || onboardingCompletedVersion > 0 && onboardingCompletedVersion < currentOnboardingVersion);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
      "section",
      {
        className: "dsh-app-center-page",
        "data-app-center": "onboarding",
        "aria-labelledby": onboardingHeadingId,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("style", { children: CSS }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "dsh-app-center-scroll dsh-app-center-scroll-onboarding", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
            Onboarding,
            {
              t,
              headingId: onboardingHeadingId,
              initialMode: mode,
              initialScopes: pluginScopes,
              isUpgrade,
              canCancel: reopenedOnboarding,
              submitting: onboardingSubmitting,
              error: onboardingError,
              onCancel: () => {
                setOnboardingError(null);
                setReopenedOnboarding(false);
              },
              onComplete: handleCompleteOnboarding
            }
          ) })
        ]
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
    "section",
    {
      className: "dsh-app-center-page",
      "data-app-center": view.kind,
      "aria-labelledby": view.kind === "list" ? headingId : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("style", { children: CSS }),
        view.kind === "list" && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          AppList,
          {
            ctx,
            t,
            headingId,
            headingRef,
            apps,
            builtins,
            busyBuiltinId,
            activeBuilds,
            loading,
            speechAvailable,
            pendingApprovals,
            notice,
            onOpenSettings: () => {
              setView({ kind: "settings" });
              void refreshState(true);
            },
            onOpenInstallModal: () => setInstallModalOpen(true),
            onStartCreate: (initialIdea) => setView({ kind: "create", initialIdea }),
            onInstantCreate: handleInstantCreate,
            onResumeBuild: handleResumeBuild,
            onOpenDetail: (appId) => setView({ kind: "detail", appId }),
            onOpenSidebarApp: handleOpenSidebarApp,
            onLaunchApp: handleLaunchApp,
            onQuitApp: handleQuitApp,
            onEditApp: (target) => setEditingApp(target),
            onIterateApp: handleIterateApp,
            onInstallBuiltin: handleInstallBuiltin,
            onOpenSmartApp: handleOpenSmartApp,
            onResolveApproval: handleResolveApproval
          }
        ),
        view.kind === "settings" && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          SettingsView,
          {
            ctx,
            t,
            mode: mode ?? "ordinary",
            apps,
            appModels,
            llmMaxConcurrency,
            llmQueue,
            pluginScopes,
            helper,
            hotkeys,
            voice,
            bridge,
            paths,
            defaultCuaPolicy,
            onBack: () => {
              setView({ kind: "list" });
              void refreshState(true);
            },
            onOpenTroubleshoot: () => setView({ kind: "troubleshoot" }),
            onReopenOnboarding: () => {
              setOnboardingError(null);
              setReopenedOnboarding(true);
            },
            onModeChange: chooseMode,
            onAppModelsUpdated: (next) => setAppModels(next),
            onLlmConcurrencyUpdated: (next) => {
              setLlmMaxConcurrency(next.llmMaxConcurrency);
              setLlmQueue(next.llmQueue);
            },
            onPluginScopesUpdated: (next) => setPluginScopes(next),
            onHelperUpdated: (next) => setHelper(next),
            onHotkeysUpdated: (next) => setHotkeys(next),
            onVoiceUpdated: (nextVoice) => {
              setVoice(nextVoice);
              setSpeechAvailable(nextVoice.sttAvailable);
            },
            onDefaultCuaPolicyUpdated: (nextPolicy) => setDefaultCuaPolicy(nextPolicy)
          }
        ),
        view.kind === "troubleshoot" && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
        view.kind === "detail" && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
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
            onAppUpdated: async () => {
              await refreshState(true);
            },
            onOpenSidebarApp: handleOpenSidebarApp,
            onRequestIterate: (appId, appName) => {
              setView({ kind: "create", iterateApp: { appId, appName } });
            },
            onOpenBuildSession: handleOpenBuildSession
          }
        ),
        view.kind === "create" && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          CreateStudio,
          {
            ctx,
            t,
            mode: mode ?? "ordinary",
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
        ),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          InstallAppModal,
          {
            ctx,
            t,
            open: installModalOpen,
            onClose: () => setInstallModalOpen(false),
            onInstalled: async () => {
              await refreshState(true);
            },
            onOpenInstalledApp: (installed) => {
              handleOpenSmartApp(installed);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          EditAppModal,
          {
            ctx,
            t,
            app: editingApp,
            open: editingApp !== null,
            onClose: () => setEditingApp(null),
            onSaved: async (updated) => {
              setNotice({
                kind: "status",
                text: formatText(t, "editSaveSuccess", { name: updated.name })
              });
              await refreshState(true);
            }
          }
        )
      ]
    }
  );
}

// src/client/EmbeddedAppView.tsx
var import_react29 = require("react");
var import_jsx_runtime31 = require("react/jsx-runtime");
function detectCurrentDshTheme() {
  if (typeof document === "undefined") return "light";
  const root = document.documentElement;
  const attr = (root.dataset.theme || root.getAttribute("data-color-scheme") || root.getAttribute("data-mode") || "").toLowerCase();
  if (attr.includes("dark")) return "dark";
  if (attr.includes("light")) return "light";
  if (root.classList.contains("dark") || root.classList.contains("theme-dark")) return "dark";
  if (root.classList.contains("light") || root.classList.contains("theme-light")) return "light";
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}
function buildQuickEditInstruction(payload) {
  const parts = [payload.instruction.trim()];
  if (payload.hasAnnotations) {
    const meta = [`annotations=${payload.annotations.length}`];
    if (payload.region) {
      meta.push(
        `region=(x:${payload.region.x}, y:${payload.region.y}, w:${payload.region.w}, h:${payload.region.h} in ${payload.region.viewportWidth}x${payload.region.viewportHeight})`
      );
    }
    if (payload.domHint) {
      meta.push(`target=${payload.domHint}`);
    }
    parts.push(`[Visual annotation context: ${meta.join("; ")}]`);
  }
  return parts.join("\n\n");
}
function EmbeddedAppView({ ctx, t, app, onAppUpdated }) {
  const iframeRef = (0, import_react29.useRef)(null);
  const [reloadNonce, setReloadNonce] = (0, import_react29.useState)(0);
  const [launchingStandalone, setLaunchingStandalone] = (0, import_react29.useState)(false);
  const [openingFloating, setOpeningFloating] = (0, import_react29.useState)(false);
  const [hasFloatingRuntime, setHasFloatingRuntime] = (0, import_react29.useState)(
    app.formFactor === "floating"
  );
  const [notice, setNotice] = (0, import_react29.useState)(null);
  const [quickEditOpen, setQuickEditOpen] = (0, import_react29.useState)(false);
  const [quickEditSubmitting, setQuickEditSubmitting] = (0, import_react29.useState)(false);
  const [quickEditError, setQuickEditError] = (0, import_react29.useState)(null);
  const [drawerSessionId, setDrawerSessionId] = (0, import_react29.useState)(null);
  const [drawerPrompt, setDrawerPrompt] = (0, import_react29.useState)("");
  const [drawerMessages, setDrawerMessages] = (0, import_react29.useState)([]);
  const [drawerRunning, setDrawerRunning] = (0, import_react29.useState)(false);
  const [drawerHadRun, setDrawerHadRun] = (0, import_react29.useState)(false);
  const [drawerElapsedSec, setDrawerElapsedSec] = (0, import_react29.useState)(0);
  const [drawerAssistantText, setDrawerAssistantText] = (0, import_react29.useState)(void 0);
  const [drawerTimeline, setDrawerTimeline] = (0, import_react29.useState)(void 0);
  const [drawerActivity, setDrawerActivity] = (0, import_react29.useState)(null);
  const [drawerError, setDrawerError] = (0, import_react29.useState)(null);
  const [drawerSteerText, setDrawerSteerText] = (0, import_react29.useState)("");
  const [drawerSendingSteer, setDrawerSendingSteer] = (0, import_react29.useState)(false);
  const [drawerStopping, setDrawerStopping] = (0, import_react29.useState)(false);
  const drawerStartedAtRef = (0, import_react29.useRef)(null);
  const prevDrawerRunningRef = (0, import_react29.useRef)(false);
  const drawerOptimisticRef = (0, import_react29.useRef)(null);
  const locale = (0, import_react29.useMemo)(
    () => t("cancel") === "Cancel" ? "en" : "zh",
    [t]
  );
  (0, import_react29.useEffect)(() => {
    let cancelled = false;
    setHasFloatingRuntime(app.formFactor === "floating");
    void callAppCenterRpc(ctx, "getApp", { appId: app.id }).then((detail) => {
      if (cancelled) return;
      const fl = detail.manifest?.runtime?.floating;
      setHasFloatingRuntime(Boolean(fl?.enabled || fl?.entry || app.formFactor === "floating"));
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [ctx, app.id, app.formFactor]);
  const postThemeToIframe = (0, import_react29.useCallback)(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    const theme = detectCurrentDshTheme();
    try {
      win.postMessage({ type: "dsh-theme", theme }, "*");
    } catch {
    }
  }, []);
  (0, import_react29.useEffect)(() => {
    if (typeof document === "undefined") return void 0;
    const observer = new MutationObserver(() => {
      postThemeToIframe();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-color-scheme", "data-mode", "class", "style"]
    });
    const mql = typeof window !== "undefined" ? window.matchMedia?.("(prefers-color-scheme: dark)") : void 0;
    const onMediaChange = () => postThemeToIframe();
    mql?.addEventListener?.("change", onMediaChange);
    return () => {
      observer.disconnect();
      mql?.removeEventListener?.("change", onMediaChange);
    };
  }, [postThemeToIframe]);
  (0, import_react29.useEffect)(() => {
    if (!notice || notice.kind !== "status") return void 0;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);
  (0, import_react29.useEffect)(() => {
    if (!drawerSessionId || !drawerRunning) {
      drawerStartedAtRef.current = null;
      return void 0;
    }
    if (drawerStartedAtRef.current === null) {
      drawerStartedAtRef.current = Date.now();
    }
    const id = window.setInterval(() => {
      if (drawerStartedAtRef.current !== null) {
        setDrawerElapsedSec(Math.max(0, Math.floor((Date.now() - drawerStartedAtRef.current) / 1e3)));
      }
    }, 1e3);
    return () => window.clearInterval(id);
  }, [drawerSessionId, drawerRunning]);
  (0, import_react29.useEffect)(() => {
    if (!drawerSessionId) return void 0;
    let disposed = false;
    let timer;
    const poll = async () => {
      if (disposed) return;
      let nextRunning = drawerRunning;
      if (typeof document === "undefined" || !document.hidden) {
        try {
          const st = await callAppCenterRpc(ctx, "getCreationPromptStatus", {
            sessionId: drawerSessionId
          });
          if (disposed) return;
          nextRunning = Boolean(st.running);
          setDrawerRunning(nextRunning);
          if (nextRunning) setDrawerHadRun(true);
          if (st.timeline !== void 0 && st.timeline !== null) {
            setDrawerTimeline(st.timeline);
          }
          if (typeof st.lastAssistantText === "string" && st.lastAssistantText.trim()) {
            setDrawerAssistantText(st.lastAssistantText);
          }
          if (Array.isArray(st.messages)) {
            const normalized = normalizeAgentSessionMessages(
              st.messages
            );
            const resolved = resolvePolledMessages(
              normalized,
              nextRunning,
              drawerOptimisticRef.current
            );
            drawerOptimisticRef.current = resolved.nextOptimistic;
            setDrawerMessages(resolved.messages);
          }
          setDrawerActivity(st.liveActivity ?? null);
          setDrawerError(st.lastError ?? null);
          if (prevDrawerRunningRef.current && !nextRunning && !st.lastError) {
            setReloadNonce((n) => n + 1);
            setNotice({ kind: "status", text: t("embeddedQuickEditDoneReloaded") });
          }
          prevDrawerRunningRef.current = nextRunning;
        } catch {
        }
      }
      if (!disposed) {
        timer = window.setTimeout(() => {
          void poll();
        }, nextRunning ? 1200 : 3500);
      }
    };
    void poll();
    return () => {
      disposed = true;
      if (timer !== void 0) window.clearTimeout(timer);
    };
  }, [ctx, drawerSessionId, t]);
  const handleOpenFloating = async () => {
    if (openingFloating) return;
    setOpeningFloating(true);
    setNotice(null);
    try {
      await callAppCenterRpc(ctx, "openAppFloating", { appId: app.id });
      setNotice({ kind: "status", text: t("embeddedFloatingOpened") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "embeddedFloatingError", { error: msg }) });
    } finally {
      setOpeningFloating(false);
    }
  };
  const handleOpenStandalone = async () => {
    if (launchingStandalone) return;
    setLaunchingStandalone(true);
    setNotice(null);
    try {
      if (app.displayMode === "sidebar") {
        const updated = await callAppCenterRpc(ctx, "updateAppMeta", {
          appId: app.id,
          displayMode: "both"
        });
        onAppUpdated?.(updated.app);
        const listRes = await callAppCenterRpc(ctx, "listApps", void 0);
        dispatchAppsUpdatedEvent(listRes.apps);
      }
      await callAppCenterRpc(ctx, "launchApp", { appId: app.id });
      setNotice({ kind: "status", text: formatText(t, "launchSuccess", { name: app.name }) });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setNotice({ kind: "error", text: formatText(t, "launchError", { error: msg }) });
    } finally {
      setLaunchingStandalone(false);
    }
  };
  const handleOpenSettings = () => {
    navigateToAppCenterView(ctx, {
      view: "detail",
      appId: app.id,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const handleOpenTroubleshoot = () => {
    navigateToAppCenterView(ctx, {
      view: "troubleshoot",
      appId: app.id,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const handleQuickEditSubmit = async (payload) => {
    if (quickEditSubmitting) return;
    setQuickEditSubmitting(true);
    setQuickEditError(null);
    try {
      const fullInstruction = buildQuickEditInstruction(payload);
      const res = await callAppCenterRpc(ctx, "startIterate", {
        appId: app.id,
        instruction: fullInstruction,
        skipSelfVerify: payload.skipSelfVerify
      });
      const cleanPrompt = payload.instruction.trim();
      const optId = `qe-opt-${Date.now()}`;
      setQuickEditOpen(false);
      setDrawerSessionId(res.sessionId);
      setDrawerPrompt(cleanPrompt);
      if (cleanPrompt) {
        drawerOptimisticRef.current = { id: optId, text: cleanPrompt, minCount: 1 };
        setDrawerMessages([{ id: optId, role: "user", text: cleanPrompt, createdAt: Date.now() }]);
      } else {
        drawerOptimisticRef.current = null;
        setDrawerMessages([]);
      }
      setDrawerRunning(true);
      setDrawerHadRun(true);
      prevDrawerRunningRef.current = true;
      drawerStartedAtRef.current = Date.now();
      setDrawerElapsedSec(0);
      setDrawerAssistantText(void 0);
      setDrawerTimeline(void 0);
      setDrawerActivity(null);
      setDrawerError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setQuickEditError(formatText(t, "iterateStartError", { error: msg }));
    } finally {
      setQuickEditSubmitting(false);
    }
  };
  const handleDrawerSendSteer = async (text) => {
    const cleanText = text.trim();
    if (!drawerSessionId || !cleanText || drawerSendingSteer) return;
    setDrawerSendingSteer(true);
    try {
      const sent = await steerDshSession(ctx, drawerSessionId, cleanText);
      const optId = `qe-opt-${Date.now()}`;
      if (!sent) {
        const nextRes = await callAppCenterRpc(ctx, "startIterate", {
          appId: app.id,
          instruction: cleanText,
          skipSelfVerify: true
        });
        drawerOptimisticRef.current = { id: optId, text: cleanText, minCount: 1 };
        setDrawerMessages([{ id: optId, role: "user", text: cleanText, createdAt: Date.now() }]);
        setDrawerSessionId(nextRes.sessionId);
      } else {
        setDrawerMessages((prev) => {
          const nextMinCount = prev.length + 1;
          drawerOptimisticRef.current = { id: optId, text: cleanText, minCount: nextMinCount };
          return [...prev, { id: optId, role: "user", text: cleanText, createdAt: Date.now() }];
        });
      }
      setDrawerSteerText("");
      setDrawerRunning(true);
      setDrawerHadRun(true);
      prevDrawerRunningRef.current = true;
      drawerStartedAtRef.current = Date.now();
      setDrawerElapsedSec(0);
    } catch (err) {
      setDrawerError(err instanceof Error ? err.message : String(err));
    } finally {
      setDrawerSendingSteer(false);
    }
  };
  const handleDrawerStop = async () => {
    if (!drawerSessionId || drawerStopping) return;
    setDrawerStopping(true);
    try {
      await cancelDshSession(ctx, drawerSessionId);
      setDrawerRunning(false);
      prevDrawerRunningRef.current = false;
    } catch {
    } finally {
      setDrawerStopping(false);
    }
  };
  const handlePopoutDrawer = () => {
    if (!drawerSessionId) return;
    navigateToAppCenterView(ctx, {
      view: "create",
      appId: app.id,
      sessionId: drawerSessionId,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const transcribeOverride = (0, import_react29.useCallback)(
    (wavBase64) => transcribeAudioBase64(ctx, wavBase64),
    [ctx]
  );
  const iconUrl = resolveAppIconUrl(app);
  const iframeSrc = app.embedUrl ? `${app.embedUrl}${app.embedUrl.includes("?") ? "&" : "?"}_r=${reloadNonce}` : null;
  const drawerCompleted = !drawerRunning && drawerHadRun && !drawerError;
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
    "section",
    {
      className: "dsh-app-center-page dsh-app-center-embed-shell",
      "data-app-center": "embedded",
      "aria-label": app.name,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("style", { children: CSS }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("header", { className: "dsh-app-center-embed-header", "data-window-drag": "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-header-left", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "dsh-app-center-embed-icon", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(AppFallbackIcon, { size: 12 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "dsh-app-center-embed-name", title: app.name, children: app.name })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-header-right", children: [
            notice && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "span",
              {
                className: "dsh-app-center-embed-toast",
                "data-kind": notice.kind,
                role: notice.kind === "error" ? "alert" : "status",
                children: notice.text
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-embed-icon-btn",
                "data-active": quickEditOpen || Boolean(drawerSessionId) ? "true" : void 0,
                "aria-label": t("embeddedQuickEdit"),
                title: t("embeddedQuickEdit"),
                onClick: () => {
                  setQuickEditError(null);
                  setQuickEditOpen((prev) => !prev);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(WandIcon, { size: 13 })
              }
            ),
            hasFloatingRuntime && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-embed-icon-btn",
                disabled: openingFloating,
                "aria-label": t("embeddedFloatingOpen"),
                title: t("embeddedFloatingOpen"),
                onClick: () => void handleOpenFloating(),
                children: openingFloating ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(FloatingPanelIcon, { size: 13 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-embed-icon-btn",
                "aria-label": t("embeddedReload"),
                title: t("embeddedReload"),
                onClick: () => setReloadNonce((n) => n + 1),
                children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(RefreshIcon, { size: 13 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-embed-icon-btn",
                disabled: launchingStandalone,
                "aria-busy": launchingStandalone || void 0,
                "aria-label": app.displayMode === "both" ? t("openStandaloneApp") : t("switchToBothAndOpen"),
                title: app.displayMode === "both" ? t("openStandaloneApp") : t("switchToBothAndOpen"),
                onClick: () => void handleOpenStandalone(),
                children: launchingStandalone ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(AppWindowIcon, { size: 13 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-app-center-embed-icon-btn",
                "aria-label": t("embeddedSettings"),
                title: t("embeddedSettings"),
                onClick: handleOpenSettings,
                children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(SlidersIcon, { size: 13 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-workspace", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-body", children: [
            iframeSrc ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "iframe",
              {
                ref: iframeRef,
                className: "dsh-app-center-embed-iframe",
                src: iframeSrc,
                title: app.name,
                sandbox: "allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups",
                onLoad: postThemeToIframe
              },
              `${app.id}:${reloadNonce}`
            ) : /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-empty", children: [
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h2", { className: "dsh-app-center-embed-empty-title", children: t("embeddedUnavailableTitle") }),
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "dsh-app-center-embed-empty-desc", children: t("embeddedUnavailableDesc") }),
              /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-empty-actions", children: [
                /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                    onClick: () => setReloadNonce((n) => n + 1),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(RefreshIcon, { size: 13 }),
                      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: t("refresh") })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
                    onClick: handleOpenTroubleshoot,
                    children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: t("embeddedOpenTroubleshoot") })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              QuickEditOverlay,
              {
                open: quickEditOpen,
                position: "absolute",
                locale,
                defaultSkipSelfVerify: true,
                submitting: quickEditSubmitting,
                error: quickEditError,
                voiceProps: {
                  available: true,
                  transcribeAudio: transcribeOverride
                },
                onClose: () => setQuickEditOpen(false),
                onSubmit: handleQuickEditSubmit
              }
            )
          ] }),
          drawerSessionId && /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
            ResizablePanel,
            {
              side: "right",
              defaultWidth: 400,
              minWidth: 300,
              maxWidth: 720,
              storageKey: "dsh-app-center.quickEditWidth",
              className: "dsh-app-center-embed-drawer",
              handleLabel: t("embeddedQuickEditResizeHandle"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-drawer-head", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-drawer-title-group", children: [
                    drawerRunning ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(QuietSpinner, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                      "span",
                      {
                        className: "dsh-app-center-dot",
                        "data-state": drawerError ? "error" : drawerCompleted ? "done" : "idle",
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "dsh-app-center-embed-drawer-title", children: t("embeddedQuickEditDrawerTitle") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dsh-app-center-embed-drawer-actions", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-embed-icon-btn",
                        "aria-label": t("embeddedQuickEditPopout"),
                        title: t("embeddedQuickEditPopout"),
                        onClick: handlePopoutDrawer,
                        children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ExternalLinkIcon, { size: 13 })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-app-center-embed-icon-btn",
                        "aria-label": t("dialogClose"),
                        title: t("dialogClose"),
                        onClick: () => {
                          setDrawerSessionId(null);
                          setDrawerMessages([]);
                          drawerOptimisticRef.current = null;
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(CloseIcon, { size: 13 })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dsh-app-center-embed-drawer-body", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                  AgentOutputView,
                  {
                    mode: "build",
                    locale,
                    compactMode: true,
                    stepDisplayMode: "concise",
                    collapsedReplyMode: "final-only",
                    timelineAutoCollapse: true,
                    showHeader: false,
                    appName: app.name,
                    initialPrompt: drawerPrompt,
                    messages: drawerMessages,
                    lastAssistantText: drawerAssistantText,
                    fallbackNarrative: drawerCompleted ? t("studioNarrativeDone") : drawerRunning ? t("studioNarrativeWorking") : t("studioNarrativeIdle"),
                    liveActivity: drawerActivity ? {
                      phase: drawerActivity.phase === "tool" || drawerActivity.phase === "subagent" ? drawerActivity.phase : "thinking",
                      toolName: drawerActivity.toolName,
                      detail: drawerActivity.detail,
                      activeSubagents: drawerActivity.activeSubagents,
                      recentActions: drawerActivity.recentActions
                    } : null,
                    timeline: drawerTimeline,
                    isRunning: drawerRunning,
                    isCompleted: drawerCompleted,
                    elapsedSec: drawerElapsedSec,
                    lastError: drawerError,
                    showComposer: true,
                    inputValue: drawerSteerText,
                    onInputChange: setDrawerSteerText,
                    onSend: (text) => void handleDrawerSendSteer(text),
                    onStop: () => void handleDrawerStop(),
                    sending: drawerSendingSteer,
                    stopping: drawerStopping,
                    placeholder: t("studioSteerPlaceholder"),
                    voiceProps: {
                      available: true,
                      transcribeAudio: transcribeOverride
                    }
                  }
                ) })
              ]
            }
          )
        ] })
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
function createAskInterceptor(ctx, shouldUseBetterAsk) {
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
    },
    shouldUseBetterAsk(sessionId, request) {
      if (shouldUseBetterAsk) {
        return shouldUseBetterAsk(sessionId, request);
      }
      return true;
    }
  };
}
function isSidebarEligible(app) {
  return app.hasMainView !== false && (app.displayMode === "sidebar" || app.displayMode === "both");
}
function renderDynamicSidebarIcon(getApp) {
  return function DynamicAppSidebarIcon(props) {
    const edge = props?.size == null ? 18 : props.size;
    const app = getApp();
    const iconUrl = resolveAppIconUrl(app);
    if (!iconUrl) {
      return import_react30.default.createElement(AppFallbackIcon, { size: edge });
    }
    return import_react30.default.createElement(
      "span",
      {
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: `${edge}px`,
          height: `${edge}px`,
          borderRadius: "22%",
          overflow: "hidden",
          flex: "none"
        },
        "aria-hidden": "true"
      },
      import_react30.default.createElement("img", {
        src: iconUrl,
        alt: "",
        style: {
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block"
        }
      })
    );
  };
}
function apply(ctx) {
  if (typeof document === "undefined" || document.documentElement.dataset.platform !== "darwin") {
    return;
  }
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "app-center: dictionaries");
  const t = ctx.locale.bind(NS);
  let currentScopes = { ...DEFAULT_PLUGIN_SCOPES };
  const knownAppCenterSessionIds = /* @__PURE__ */ new Set();
  const scopeListeners = /* @__PURE__ */ new Set();
  const HIDDEN_SESSIONS_STYLE_ID = "dsh-app-center-hidden-sessions";
  let lastHiddenKey = "";
  const applyHiddenSessionCss = (sessionIds) => {
    if (typeof document === "undefined" || !document.head) return;
    const safeIds = sessionIds.filter((id) => typeof id === "string" && /^[a-zA-Z0-9._:-]+$/.test(id)).slice(0, 500);
    const nextKey = safeIds.join(",");
    if (nextKey === lastHiddenKey) return;
    lastHiddenKey = nextKey;
    let styleEl = document.getElementById(HIDDEN_SESSIONS_STYLE_ID);
    if (safeIds.length === 0) {
      styleEl?.remove();
      return;
    }
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = HIDDEN_SESSIONS_STYLE_ID;
      document.head.appendChild(styleEl);
    }
    const selectors = safeIds.flatMap((id) => [
      `aside [data-session-id="${id}"]`,
      `nav [data-session-id="${id}"]`,
      `[data-sidebar] [data-session-id="${id}"]`,
      `[class*="sidebar"] [data-session-id="${id}"]`,
      `[class*="Sidebar"] [data-session-id="${id}"]`,
      `[class*="session-list"] [data-session-id="${id}"]`,
      `[class*="SessionList"] [data-session-id="${id}"]`
    ]);
    styleEl.textContent = `${selectors.join(",\n")} { display: none !important; }`;
  };
  const refreshHiddenSessions = async () => {
    try {
      const res = await callAppCenterRpc(ctx, "listHiddenSessionIds", void 0);
      if (Array.isArray(res?.sessionIds)) {
        applyHiddenSessionCss(res.sessionIds);
      }
    } catch {
    }
  };
  ctx.effect(() => {
    return () => {
      if (typeof document !== "undefined") {
        document.getElementById(HIDDEN_SESSIONS_STYLE_ID)?.remove();
      }
    };
  }, "app-center: hidden sessions sidebar filter cleanup");
  const notifyScopeChanged = () => {
    for (const listener of scopeListeners) {
      try {
        listener();
      } catch {
      }
    }
    const betterAskScopeSvc = getClientService(
      ctx,
      "betterAskUserScope"
    );
    try {
      betterAskScopeSvc?.refresh?.();
    } catch {
    }
  };
  const updatePluginScopes = (next) => {
    const normalized = normalizePluginScopes(next);
    if (normalized.betterPtc === currentScopes.betterPtc && normalized.betterAsk === currentScopes.betterAsk && normalized.visualChat === currentScopes.visualChat) {
      return;
    }
    currentScopes = normalized;
    notifyScopeChanged();
  };
  let askInterceptorRef = null;
  const isBetterAskInScope = (sessionId, request) => {
    if (currentScopes.betterAsk === "all") return true;
    if (askInterceptorRef?.claims(sessionId)) return true;
    if (knownAppCenterSessionIds.has(sessionId)) return true;
    if (request && typeof request === "object") {
      const rec = request;
      if (rec.better !== void 0 && rec.better !== null) return true;
    }
    return false;
  };
  const askInterceptor = createAskInterceptor(ctx, isBetterAskInScope);
  askInterceptorRef = askInterceptor;
  const betterAskScopeProvider = {
    shouldHandle: isBetterAskInScope,
    isSessionInScope: isBetterAskInScope,
    subscribe(listener) {
      scopeListeners.add(listener);
      return () => {
        scopeListeners.delete(listener);
      };
    }
  };
  ctx.effect(() => {
    const dispose = ctx.reflect?.provide?.("appCenterAskInterceptor", askInterceptor) ?? ctx.provide?.("appCenterAskInterceptor", askInterceptor);
    return () => {
      if (typeof dispose === "function") dispose();
    };
  }, "app-center: ask interceptor");
  ctx.effect(() => {
    const dispose = ctx.reflect?.provide?.("betterAskScope", betterAskScopeProvider) ?? ctx.provide?.("betterAskScope", betterAskScopeProvider);
    return () => {
      if (typeof dispose === "function") dispose();
    };
  }, "app-center: better ask scope");
  const latestAppsById = /* @__PURE__ */ new Map();
  const appStoreListeners = /* @__PURE__ */ new Set();
  const emitAppsStore = () => {
    for (const fn of appStoreListeners) {
      try {
        fn();
      } catch {
      }
    }
  };
  const subscribeAppsStore = (listener) => {
    appStoreListeners.add(listener);
    return () => {
      appStoreListeners.delete(listener);
    };
  };
  const dynamicSlots = /* @__PURE__ */ new Map();
  const disposeSlotEntry = (entry) => {
    try {
      entry.disposeSidebar();
    } catch {
    }
    try {
      entry.disposeMain();
    } catch {
    }
  };
  const registerSidebarSlotForApp = (appId, order) => {
    const panelId = sidebarPanelIdForApp(appId);
    const IconComp = renderDynamicSidebarIcon(() => latestAppsById.get(appId));
    return ctx.slots.inject(
      "sidebar.panellist",
      () => ctx.slots.register(
        {
          name: "sidebar.panellist",
          id: panelId,
          order,
          label: () => latestAppsById.get(appId)?.name ?? appId,
          locale: NS
        },
        IconComp
      )
    );
  };
  const registerMainSlotForApp = (appId) => {
    const panelId = sidebarPanelIdForApp(appId);
    function EmbeddedPanel(props) {
      const currentApp = (0, import_react30.useSyncExternalStore)(
        subscribeAppsStore,
        () => latestAppsById.get(appId)
      );
      if (!currentApp) return null;
      return import_react30.default.createElement(EmbeddedAppView, {
        ctx,
        t: props?.t ?? t,
        app: currentApp,
        onAppUpdated: (updated) => {
          latestAppsById.set(updated.id, updated);
          emitAppsStore();
        }
      });
    }
    return ctx.slots.inject(
      "main",
      () => ctx.slots.register(
        {
          name: "main",
          key: panelId,
          locale: NS
        },
        EmbeddedPanel
      )
    );
  };
  const syncSidebarApps = (apps) => {
    const eligible = apps.filter(isSidebarEligible);
    const eligibleIds = new Set(eligible.map((a) => a.id));
    for (const [id, entry] of dynamicSlots.entries()) {
      if (!eligibleIds.has(id)) {
        disposeSlotEntry(entry);
        dynamicSlots.delete(id);
        latestAppsById.delete(id);
      }
    }
    eligible.forEach((app, idx) => {
      latestAppsById.set(app.id, app);
      const order = 30 + idx;
      const sidebarSignature = `${order}|${app.name}|${app.iconDataUrl ?? ""}|${app.iconSvg ?? ""}`;
      const existing = dynamicSlots.get(app.id);
      if (!existing) {
        const disposeSidebar = registerSidebarSlotForApp(app.id, order);
        const disposeMain = registerMainSlotForApp(app.id);
        dynamicSlots.set(app.id, { sidebarSignature, disposeSidebar, disposeMain });
      } else if (existing.sidebarSignature !== sidebarSignature) {
        try {
          existing.disposeSidebar();
        } catch {
        }
        existing.disposeSidebar = registerSidebarSlotForApp(app.id, order);
        existing.sidebarSignature = sidebarSignature;
      }
    });
    emitAppsStore();
  };
  ctx.effect(() => {
    return () => {
      for (const entry of dynamicSlots.values()) {
        disposeSlotEntry(entry);
      }
      dynamicSlots.clear();
      latestAppsById.clear();
    };
  }, "app-center: dynamic sidebar slots");
  ctx.effect(() => {
    if (typeof window === "undefined") return void 0;
    const onAppsUpdated = (ev) => {
      const detail = ev.detail;
      if (Array.isArray(detail?.apps)) {
        syncSidebarApps(detail.apps);
      }
      void refreshHiddenSessions();
    };
    const onScopesUpdated = (ev) => {
      const detail = ev.detail;
      if (detail?.pluginScopes) {
        updatePluginScopes(detail.pluginScopes);
      }
    };
    window.addEventListener(APPS_UPDATED_EVENT, onAppsUpdated);
    window.addEventListener(PLUGIN_SCOPES_UPDATED_EVENT, onScopesUpdated);
    return () => {
      window.removeEventListener(APPS_UPDATED_EVENT, onAppsUpdated);
      window.removeEventListener(PLUGIN_SCOPES_UPDATED_EVENT, onScopesUpdated);
    };
  }, "app-center: live sidebar & scope sync listeners");
  const hydrateInitialState = async () => {
    try {
      const state = await callAppCenterRpc(ctx, "getState", void 0);
      if (Array.isArray(state.apps)) {
        syncSidebarApps(state.apps);
      }
      if (Array.isArray(state.activeBuilds)) {
        for (const b of state.activeBuilds) {
          if (b.sessionId) knownAppCenterSessionIds.add(b.sessionId);
        }
      }
      if (state.pluginScopes) {
        updatePluginScopes(state.pluginScopes);
      }
      await refreshHiddenSessions();
    } catch {
    }
  };
  ctx.effect(() => {
    let disposed = false;
    const run = async () => {
      if (disposed) return;
      await hydrateInitialState();
    };
    void run();
    const retryTimer = typeof window !== "undefined" ? window.setTimeout(() => {
      if (!disposed && dynamicSlots.size === 0) void run();
    }, 1800) : void 0;
    return () => {
      disposed = true;
      if (retryTimer !== void 0) window.clearTimeout(retryTimer);
    };
  }, "app-center: initial sidebar & scope hydration");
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
  let layoutService = null;
  if (typeof ctx.inject === "function") {
    ctx.inject(["remote"], (remoteCtx) => {
      remoteCtx.effect(() => attachRemoteWaterfall(remoteCtx), "app-center: visual ask waterfall");
    });
    ctx.inject(["remote.session"], (sessionRemoteCtx) => {
      const sessionRemote = getClientService(sessionRemoteCtx, "remote.session");
      if (sessionRemote !== void 0) {
        sessionRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, "session", sessionRemote),
          "app-center: session remote capture"
        );
      }
    });
    ctx.inject(["remote.speech"], (speechRemoteCtx) => {
      const speechRemote = getClientService(speechRemoteCtx, "remote.speech");
      if (speechRemote !== void 0) {
        speechRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, "speech", speechRemote),
          "app-center: speech remote capture"
        );
      }
    });
    ctx.inject(["layout"], (layoutCtx) => {
      const svc = getClientService(layoutCtx, "layout");
      if (svc) {
        layoutCtx.effect(() => {
          layoutService = svc;
          const disposeReg = registerInjectedLayoutService(ctx, svc);
          return () => {
            disposeReg();
            if (layoutService === svc) layoutService = null;
          };
        }, "app-center: layout service capture");
      }
    });
    ctx.inject(["betterAskUserScope"], (scopeCtx) => {
      const svc = getClientService(scopeCtx, "betterAskUserScope");
      if (typeof svc?.setSessionScopeFilter === "function") {
        scopeCtx.effect(() => {
          svc.setSessionScopeFilter?.((sessionId, request) => isBetterAskInScope(sessionId, request));
          return () => {
            svc.setSessionScopeFilter?.(null);
          };
        }, "app-center: betterAskUserScope bridge");
      }
    });
  } else {
    ctx.effect(() => attachRemoteWaterfall(ctx), "app-center: visual ask waterfall");
  }
  ctx.effect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return void 0;
    let checking = false;
    let disposed = false;
    const checkPendingNav = async () => {
      if (checking || disposed) return;
      checking = true;
      try {
        const state = await callAppCenterRpc(ctx, "getState", void 0);
        if (Array.isArray(state.apps)) {
          syncSidebarApps(state.apps);
        }
        if (Array.isArray(state.activeBuilds)) {
          for (const b of state.activeBuilds) {
            if (b.sessionId) knownAppCenterSessionIds.add(b.sessionId);
          }
        }
        if (state.pluginScopes) {
          updatePluginScopes(state.pluginScopes);
        }
        void refreshHiddenSessions();
        const nav = state.pendingNav;
        if (!nav || typeof nav.view !== "string" || disposed) return;
        const layout = layoutService ?? getClientService(ctx, "layout");
        try {
          layout?.selectPanel?.("app-center");
        } catch {
        }
        window.dispatchEvent(new CustomEvent("dsh-app-center:pending-nav", { detail: nav }));
      } catch {
      } finally {
        checking = false;
      }
    };
    const onFocus = () => {
      void checkPendingNav();
    };
    const onVisibility = () => {
      if (!document.hidden) void checkPendingNav();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    const timer = window.setInterval(() => {
      if (!document.hidden) void checkPendingNav();
    }, 3e3);
    return () => {
      disposed = true;
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(timer);
    };
  }, "app-center: cross-window navigation");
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
    return import_react30.default.createElement(AppCenterPage, {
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
