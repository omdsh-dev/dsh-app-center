/* Built from src/client/app-plugin-client.tsx by scripts/build.mjs — do not edit directly. */

// src/client/app-plugin-client.tsx
import { useCallback as useCallback3, useState as useState3 } from "react";

// src/client/AppSettingsForm.tsx
import { useCallback as useCallback2, useEffect as useEffect2, useMemo as useMemo3, useRef as useRef2, useState as useState2 } from "react";

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
import { forwardRef as forwardRef2, createElement as createElement3 } from "react";

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase = (value) => {
  if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) return value;
  return (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
};

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function toLucideIconData(iconName, iconNode, aliases = []) {
  if (iconNode == null) {
    throw new Error("[lucide]: iconNode is required when icon name is used");
  }
  return {
    name: toKebabCase(iconName),
    size: 24,
    node: iconNode,
    ...aliases.length > 0 ? { aliases } : {}
  };
}

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase = (string) => {
  let out = "";
  let upperNext = false;
  for (const ch of string) {
    if (ch === "-" || ch === "_" || ch <= " ") {
      upperNext = out.length > 0;
      continue;
    }
    if (out.length === 0) {
      out += ch.toLowerCase();
    } else {
      out += upperNext ? ch.toUpperCase() : ch;
    }
    upperNext = false;
  }
  return out;
};

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
import { forwardRef, createElement as createElement2 } from "react";

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses = (...classes) => {
  const tokens = /* @__PURE__ */ new Set();
  for (const cls of classes) {
    if (typeof cls !== "string") continue;
    for (const token of cls.split(/\s+/)) {
      if (token) tokens.add(token);
    }
  }
  return [...tokens].join(" ");
};

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function isDefined(value) {
  return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
  const attributeNames = params.attributeNames ?? {};
  const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
  const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
  const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
  const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
  const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
  const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
  const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
  let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
  if (params.absoluteStrokeWidth) {
    const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
    if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
  }
  const attributes = {
    ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
      attrs[getAttributeName(attrName)] = value;
      return attrs;
    }, {}),
    ..."color" in params && params.color && {
      [getAttributeName("stroke")]: params.color
    },
    ..."size" in params && isDefined(params.size) && {
      [getAttributeName("width")]: params.size,
      [getAttributeName("height")]: params.size
    },
    ..."width" in params && isDefined(params.width) && {
      [getAttributeName("width")]: params.width
    },
    ..."height" in params && isDefined(params.height) && {
      [getAttributeName("height")]: params.height
    },
    [getAttributeName("stroke-width")]: calculatedStrokeWidth,
    ...className && {
      [getAttributeName("class")]: className
    },
    [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
    ...params.hasA11yProp === false ? {
      [getAttributeName("aria-hidden")]: "true"
    } : {},
    ..."attributes" in params && params.attributes
  };
  return [
    "svg",
    attributes,
    icon.node.map((child) => {
      const [name, attrs, children] = child;
      const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
      return children ? [name, nextAttrs, children] : [name, nextAttrs];
    })
  ];
}

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function buildLucideIconForReact(icon, params = {}) {
  return buildLucideIconNode(icon, {
    ...params,
    attributeNames: {
      ...params.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp = (props) => {
  if (props == null || typeof props !== "object") {
    return false;
  }
  for (const prop in props) {
    if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
      return true;
    }
  }
  return false;
};

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/context.mjs
import { createContext, useContext, useMemo, createElement } from "react";
var LucideContext = createContext({});
var useLucideContext = () => useContext(LucideContext);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/Icon.mjs
var Icon = forwardRef(
  ({
    color,
    size,
    width,
    height,
    strokeWidth,
    absoluteStrokeWidth,
    nonScalingStroke,
    className = "",
    children,
    iconNode = [],
    icon = {
      node: iconNode,
      aliases: [],
      size: 24
    },
    ...rest
  }, ref) => {
    const {
      size: contextSize = 24,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      nonScalingStroke: contextNonScalingStroke = false,
      color: contextColor = "currentColor",
      className: contextClass = ""
    } = useLucideContext() ?? {};
    const hasAccessibleProp = hasA11yProp(rest);
    const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
      color: color ?? contextColor,
      width: width ?? size ?? contextSize,
      height: height ?? size ?? contextSize,
      strokeWidth: strokeWidth ?? contextStrokeWidth,
      absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
      nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
      className: mergeClasses(contextClass, className),
      hasA11yProp: hasAccessibleProp,
      attributes: rest
    });
    return createElement2(
      name,
      {
        ref,
        ...svgAttributes
      },
      [
        ...builtIconNode.map(([tag, attrs]) => createElement2(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component = forwardRef2(
    ({ className, ...props }, ref) => createElement3(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component.displayName = toPascalCase(iconData.name);
  }
  return Component;
}

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/box.mjs
var __iconData = {
  name: "box",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ]
};
__iconData.node;
var Box = createLucideIcon(__iconData);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/check.mjs
var __iconData2 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
__iconData2.node;
var Check = createLucideIcon(__iconData2);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var __iconData3 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
__iconData3.node;
var ChevronDown = createLucideIcon(__iconData3);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var __iconData4 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
__iconData4.node;
var ChevronRight = createLucideIcon(__iconData4);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/circle-arrow-up.mjs
var __iconData5 = {
  name: "circle-arrow-up",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
    ["path", { d: "M12 16V8", key: "1sbj14" }]
  ],
  aliases: ["arrow-up-circle"]
};
__iconData5.node;
var CircleArrowUp = createLucideIcon(__iconData5);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/folder.mjs
var __iconData6 = {
  name: "folder",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ]
  ]
};
__iconData6.node;
var Folder = createLucideIcon(__iconData6);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/git-merge.mjs
var __iconData7 = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
__iconData7.node;
var GitMerge = createLucideIcon(__iconData7);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/monitor.mjs
var __iconData8 = {
  name: "monitor",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
  ]
};
__iconData8.node;
var Monitor = createLucideIcon(__iconData8);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/picture-in-picture-2.mjs
var __iconData9 = {
  name: "picture-in-picture-2",
  size: 24,
  node: [
    ["path", { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4", key: "daa4of" }],
    ["rect", { width: "10", height: "7", x: "12", y: "13", rx: "2", key: "1nb8gs" }]
  ]
};
__iconData9.node;
var PictureInPicture2 = createLucideIcon(__iconData9);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/play.mjs
var __iconData10 = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
__iconData10.node;
var Play = createLucideIcon(__iconData10);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
var __iconData11 = {
  name: "sliders-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }]
  ]
};
__iconData11.node;
var SlidersHorizontal = createLucideIcon(__iconData11);

// node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData12 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
__iconData12.node;
var X = createLucideIcon(__iconData12);

// src/client/icons.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var DEFAULT_STROKE = 1.75;
var FINE_STROKE = 1.65;
function CloseIcon({ size = 16, className, strokeWidth = DEFAULT_STROKE }) {
  return /* @__PURE__ */ jsx(X, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function AppFallbackIcon({ size = 22, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(Box, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function PlayIcon({ size = 14, className, strokeWidth = DEFAULT_STROKE }) {
  return /* @__PURE__ */ jsx(
    Play,
    {
      size,
      strokeWidth,
      fill: "currentColor",
      className,
      "aria-hidden": "true",
      focusable: "false"
    }
  );
}
function CheckIcon({ size = 12, className, strokeWidth = 2 }) {
  return /* @__PURE__ */ jsx(Check, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function ChevronRightIcon({ size = 12, className, strokeWidth = DEFAULT_STROKE }) {
  return /* @__PURE__ */ jsx(ChevronRight, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function ChevronDownIcon({ size = 12, className, strokeWidth = DEFAULT_STROKE }) {
  return /* @__PURE__ */ jsx(ChevronDown, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function QuietSpinner({ size = 14, className }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return /* @__PURE__ */ jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      className: className ? `dsh-app-center-spinner ${className}` : "dsh-app-center-spinner",
      "aria-hidden": "true",
      focusable: "false",
      children: rays.map((deg, idx) => /* @__PURE__ */ jsx(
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
function FolderIcon({ size = 14, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(Folder, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function SlidersIcon({ size = 14, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(SlidersHorizontal, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function FloatingPanelIcon({ size = 14, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(PictureInPicture2, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function MonitorIcon({ size = 14, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(Monitor, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function ArrowUpCircleIcon({ size = 14, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(CircleArrowUp, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}
function GitMergeIcon({ size = 14, className, strokeWidth = FINE_STROKE }) {
  return /* @__PURE__ */ jsx(GitMerge, { size, strokeWidth, className, "aria-hidden": "true", focusable: "false" });
}

// src/client/locale.ts
function formatText(t, key, params) {
  const raw = t(key, params);
  if (!params) return raw;
  return raw.replace(
    /\{(\w+)\}/g,
    (_match, name) => params[name] !== void 0 ? String(params[name]) : `{${name}}`
  );
}

// src/client/UiControls.tsx
import { useCallback, useEffect, useId, useLayoutEffect, useMemo as useMemo2, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
function detectSelectTopSafeInset(defaultMargin = 8) {
  if (typeof document === "undefined") return defaultMargin;
  let inset = defaultMargin;
  const topbar = document.querySelector(
    '.dsh-app-center-topbar, .dsh-app-center-embed-header, .dui-agent-header, [data-dsh-topbar="1"]'
  );
  if (topbar) {
    const r = topbar.getBoundingClientRect();
    if (r.height > 0 && r.top <= 12 && r.bottom > 0 && r.bottom < 120) {
      inset = Math.max(inset, Math.ceil(r.bottom) + 8);
    }
  }
  return inset;
}
function UiSelect({
  id,
  value,
  options,
  placeholder,
  disabled = false,
  ariaLabel,
  className,
  fullWidth = false,
  align = "left",
  onChange
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [menuPos, setMenuPos] = useState(null);
  const [inheritedTheme, setInheritedTheme] = useState(void 0);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const listboxId = useId();
  const selectedOption = useMemo2(
    () => options.find((opt) => opt.value === value),
    [options, value]
  );
  const groupedEntries = useMemo2(() => {
    const groups = [];
    const groupMap = /* @__PURE__ */ new Map();
    options.forEach((opt, flatIndex) => {
      const groupKey = opt.group?.trim() || "";
      if (!groupKey) {
        const last = groups[groups.length - 1];
        if (last && last.label === null) {
          last.items.push({ opt, flatIndex });
        } else {
          groups.push({ label: null, items: [{ opt, flatIndex }] });
        }
        return;
      }
      const existingIdx = groupMap.get(groupKey);
      if (existingIdx !== void 0) {
        groups[existingIdx].items.push({ opt, flatIndex });
      } else {
        groupMap.set(groupKey, groups.length);
        groups.push({ label: groupKey, items: [{ opt, flatIndex }] });
      }
    });
    return groups;
  }, [options]);
  const computePosition = useCallback(() => {
    const btn = triggerRef.current;
    if (!btn || typeof window === "undefined") return;
    const rect = btn.getBoundingClientRect();
    const viewportW = Math.max(160, Math.round(window.innerWidth));
    const viewportH = Math.max(120, Math.round(window.innerHeight));
    const margin = 8;
    const topInset = detectSelectTopSafeInset(margin);
    const gap = 4;
    const spaceBelow = viewportH - rect.bottom - margin - gap;
    const spaceAbove = rect.top - topInset - gap;
    const preferredMax = 248;
    const estimatedHeight = Math.min(preferredMax, Math.max(1, options.length) * 34 + 14);
    const flipThreshold = Math.min(180, estimatedHeight);
    const placement = spaceBelow < flipThreshold && spaceAbove > spaceBelow ? "above" : "below";
    const maxMenuW = Math.max(120, Math.min(340, viewportW - margin * 2));
    const minWidth = Math.min(Math.max(Math.round(rect.width), 160), maxMenuW);
    const maxLeft = Math.max(margin, viewportW - minWidth - margin);
    let left = align === "right" ? rect.right - minWidth : rect.left;
    left = Math.round(Math.max(margin, Math.min(left, maxLeft)));
    const maxWidth = Math.max(minWidth, Math.min(maxMenuW, viewportW - left - margin));
    const minComfortableH = Math.min(48, Math.max(36, viewportH - topInset - margin));
    if (placement === "below") {
      const rawTop = Math.round(rect.bottom + gap);
      const maxTop = Math.max(topInset, viewportH - margin - minComfortableH);
      const top = Math.max(topInset, Math.min(rawTop, maxTop));
      const maxHeight = Math.min(preferredMax, Math.max(minComfortableH, viewportH - top - margin));
      setMenuPos({
        top,
        left,
        minWidth,
        maxWidth,
        maxHeight,
        placement
      });
    } else {
      const rawBottom = Math.round(viewportH - rect.top + gap);
      const maxBottom = Math.max(margin, viewportH - topInset - minComfortableH);
      const bottom = Math.max(margin, Math.min(rawBottom, maxBottom));
      const maxHeight = Math.min(
        preferredMax,
        Math.max(minComfortableH, viewportH - bottom - topInset)
      );
      setMenuPos({
        bottom,
        left,
        minWidth,
        maxWidth,
        maxHeight,
        placement
      });
    }
    const theme = wrapRef.current?.closest("[data-theme]")?.getAttribute("data-theme") || void 0;
    setInheritedTheme(theme);
  }, [align, options.length]);
  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);
  const openMenu = useCallback(() => {
    if (disabled || options.length === 0) return;
    computePosition();
    const selectedIdx = options.findIndex((o) => o.value === value && !o.disabled);
    const firstEnabled = options.findIndex((o) => !o.disabled);
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : firstEnabled);
    setOpen(true);
  }, [computePosition, disabled, options, value]);
  useIsomorphicLayoutEffect(() => {
    if (!open) return void 0;
    computePosition();
    const onScrollOrResize = (event) => {
      if (listRef.current && event.target instanceof Node && listRef.current.contains(event.target)) {
        return;
      }
      computePosition();
    };
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("scroll", onScrollOrResize, true);
    let ro = null;
    if (triggerRef.current && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => computePosition());
      ro.observe(triggerRef.current);
    }
    return () => {
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize, true);
      ro?.disconnect();
    };
  }, [open, computePosition]);
  useEffect(() => {
    if (!open) return void 0;
    const onPointerDown = (event) => {
      const target = event.target;
      if (!target) return;
      if (wrapRef.current?.contains(target)) return;
      if (listRef.current?.contains(target)) return;
      closeMenu(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeMenu(true);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [open, closeMenu]);
  useEffect(() => {
    if (!open || activeIndex < 0 || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-option-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);
  const moveActive = (delta) => {
    if (options.length === 0) return;
    let idx = activeIndex;
    for (let step = 0; step < options.length; step += 1) {
      idx = (idx + delta + options.length) % options.length;
      if (!options[idx]?.disabled) {
        setActiveIndex(idx);
        return;
      }
    }
  };
  const handleSelectOption = (opt) => {
    if (opt.disabled) return;
    onChange(opt.value);
    closeMenu(true);
  };
  const handleTriggerKeyDown = (event) => {
    if (disabled) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) openMenu();
      else moveActive(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) openMenu();
      else moveActive(-1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) {
        openMenu();
      } else if (activeIndex >= 0 && options[activeIndex] && !options[activeIndex].disabled) {
        handleSelectOption(options[activeIndex]);
      } else {
        closeMenu(true);
      }
    } else if (event.key === "Tab" && open) {
      closeMenu(false);
    }
  };
  const displayText = selectedOption?.label ?? placeholder ?? "";
  const isPlaceholder = !selectedOption;
  const rootClass = [
    "dsh-app-center-ui-select",
    fullWidth ? "dsh-app-center-ui-select-full" : "",
    className ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs2("div", { ref: wrapRef, className: rootClass, "data-open": open ? "true" : void 0, children: [
    /* @__PURE__ */ jsxs2(
      "button",
      {
        ref: triggerRef,
        id,
        type: "button",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        "aria-controls": open ? listboxId : void 0,
        "aria-label": ariaLabel,
        disabled,
        className: "dsh-app-center-ui-select-trigger",
        "data-open": open ? "true" : void 0,
        "data-placeholder": isPlaceholder ? "true" : void 0,
        onClick: () => open ? closeMenu(false) : openMenu(),
        onKeyDown: handleTriggerKeyDown,
        children: [
          /* @__PURE__ */ jsx2("span", { className: "dsh-app-center-ui-select-value", title: displayText, children: displayText }),
          /* @__PURE__ */ jsx2(
            ChevronDownIcon,
            {
              size: 13,
              className: open ? "dsh-app-center-ui-select-chevron dsh-app-center-ui-select-chevron-open" : "dsh-app-center-ui-select-chevron"
            }
          )
        ]
      }
    ),
    open && menuPos && (() => {
      const dialogHost = wrapRef.current?.closest("dialog[open]") ?? null;
      const portalTarget = dialogHost ?? (typeof document !== "undefined" ? document.body : null);
      const isPortaled = Boolean(portalTarget);
      const menuEl = /* @__PURE__ */ jsx2(
        "div",
        {
          ref: listRef,
          id: listboxId,
          role: "listbox",
          "aria-label": ariaLabel,
          className: isPortaled ? "dsh-app-center-ui-select-menu dsh-app-center-ui-select-menu-portaled" : "dsh-app-center-ui-select-menu",
          "data-theme": isPortaled ? inheritedTheme : void 0,
          "data-placement": menuPos.placement,
          style: {
            top: menuPos.top !== void 0 ? `${menuPos.top}px` : void 0,
            bottom: menuPos.bottom !== void 0 ? `${menuPos.bottom}px` : void 0,
            left: `${menuPos.left}px`,
            minWidth: `${menuPos.minWidth}px`,
            maxWidth: `${menuPos.maxWidth}px`,
            maxHeight: `${menuPos.maxHeight}px`
          },
          children: groupedEntries.map((group, gIdx) => /* @__PURE__ */ jsxs2("div", { className: "dsh-app-center-ui-select-group", children: [
            group.label && /* @__PURE__ */ jsx2("div", { className: "dsh-app-center-ui-select-group-label", role: "presentation", children: group.label }),
            group.items.map(({ opt, flatIndex }) => {
              const isSelected = opt.value === value;
              const isActive = flatIndex === activeIndex;
              return /* @__PURE__ */ jsxs2(
                "button",
                {
                  type: "button",
                  role: "option",
                  "aria-selected": isSelected,
                  disabled: opt.disabled,
                  "data-option-index": flatIndex,
                  "data-selected": isSelected ? "true" : void 0,
                  "data-active": isActive ? "true" : void 0,
                  className: "dsh-app-center-ui-select-option",
                  onMouseEnter: () => {
                    if (!opt.disabled) setActiveIndex(flatIndex);
                  },
                  onClick: () => handleSelectOption(opt),
                  children: [
                    /* @__PURE__ */ jsxs2("span", { className: "dsh-app-center-ui-select-option-main", children: [
                      /* @__PURE__ */ jsx2("span", { className: "dsh-app-center-ui-select-option-label", children: opt.label }),
                      opt.description && /* @__PURE__ */ jsx2("span", { className: "dsh-app-center-ui-select-option-desc", children: opt.description })
                    ] }),
                    /* @__PURE__ */ jsx2("span", { className: "dsh-app-center-ui-select-option-check", "aria-hidden": "true", children: isSelected ? /* @__PURE__ */ jsx2(CheckIcon, { size: 13 }) : null })
                  ]
                },
                `${opt.value}:${flatIndex}`
              );
            })
          ] }, group.label ?? `ungrouped-${gIdx}`))
        }
      );
      return portalTarget ? createPortal(menuEl, portalTarget) : menuEl;
    })()
  ] });
}
function UiSwitch({ checked, disabled = false, ariaLabel, onChange }) {
  return /* @__PURE__ */ jsx2(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": checked,
      "aria-label": ariaLabel,
      className: "dsh-app-center-switch",
      disabled,
      onClick: () => onChange(!checked),
      children: /* @__PURE__ */ jsx2("span", { className: "dsh-app-center-switch-thumb", "aria-hidden": "true" })
    }
  );
}
function UiInput({ className, mono = false, ...rest }) {
  const merged = [
    "dsh-app-center-text-input",
    mono ? "dsh-app-center-mono" : "",
    className ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx2("input", { ...rest, className: merged });
}
function UiNumberInput({ className, ...rest }) {
  const merged = [
    "dsh-app-center-text-input",
    "dsh-app-center-settings-control-num",
    "dsh-app-center-num",
    className ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx2("input", { ...rest, type: "number", className: merged });
}

// src/client/AppSettingsForm.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function buildSettingsEntryUrl(embedUrl, settingsEntry) {
  if (!embedUrl || !settingsEntry) return null;
  const cleaned = settingsEntry.trim().replace(/^\/+/, "").replace(/^ui\//, "");
  if (!cleaned) return null;
  try {
    const parsed = new URL(embedUrl);
    const uiIdx = parsed.pathname.indexOf("/ui/");
    if (uiIdx >= 0) {
      parsed.pathname = `${parsed.pathname.slice(0, uiIdx + 4)}${cleaned}`;
      return parsed.toString();
    }
    const baseDir = parsed.pathname.replace(/[^/]*$/, "");
    parsed.pathname = `${baseDir}${cleaned}`;
    return parsed.toString();
  } catch {
    return null;
  }
}
function buildInitialValues(schema, values) {
  const next = {};
  for (const field of schema) {
    if (values && Object.prototype.hasOwnProperty.call(values, field.key) && values[field.key] !== void 0) {
      next[field.key] = values[field.key];
    } else if (field.default !== void 0) {
      next[field.key] = field.default;
    } else if (field.type === "boolean") {
      next[field.key] = false;
    } else if (field.type === "number") {
      next[field.key] = field.min ?? 0;
    } else {
      next[field.key] = "";
    }
  }
  return next;
}
function AppSettingsForm({
  api,
  appId,
  schema: initialSchema,
  settingsEntry: initialSettingsEntry,
  embedUrl,
  t,
  onNotify,
  compact = false
}) {
  const [schema, setSchema] = useState2(
    () => Array.isArray(initialSchema) ? [...initialSchema] : []
  );
  const [settingsEntry, setSettingsEntry] = useState2(initialSettingsEntry);
  const [values, setValues] = useState2(
    () => buildInitialValues(initialSchema ?? [])
  );
  const [loading, setLoading] = useState2(true);
  const [savingKey, setSavingKey] = useState2(null);
  const [pickingKey, setPickingKey] = useState2(null);
  const [inlineError, setInlineError] = useState2(null);
  const latestValuesRef = useRef2(values);
  latestValuesRef.current = values;
  const loadSettings = useCallback2(async () => {
    setLoading(true);
    setInlineError(null);
    try {
      const res = await api.getAppSettings(appId);
      const nextSchema = Array.isArray(res.schema) && res.schema.length > 0 ? res.schema : Array.isArray(initialSchema) ? [...initialSchema] : [];
      setSchema(nextSchema);
      setSettingsEntry(res.settingsEntry ?? initialSettingsEntry);
      setValues(buildInitialValues(nextSchema, res.values));
    } catch {
      const fallbackSchema = Array.isArray(initialSchema) ? [...initialSchema] : [];
      setSchema(fallbackSchema);
      setSettingsEntry(initialSettingsEntry);
      setValues(buildInitialValues(fallbackSchema));
    } finally {
      setLoading(false);
    }
  }, [api, appId, initialSchema, initialSettingsEntry]);
  useEffect2(() => {
    void loadSettings();
  }, [loadSettings]);
  const commitFieldValue = useCallback2(
    async (key, nextValue) => {
      const prevValues = latestValuesRef.current;
      const optimistic = { ...prevValues, [key]: nextValue };
      setValues(optimistic);
      latestValuesRef.current = optimistic;
      setSavingKey(key);
      setInlineError(null);
      try {
        const res = await api.updateAppSettings({
          appId,
          values: { [key]: nextValue }
        });
        if (res && res.values && typeof res.values === "object") {
          const merged = { ...optimistic, ...res.values };
          setValues(merged);
          latestValuesRef.current = merged;
        }
        onNotify?.("status", t("appSettingsSaved"));
      } catch (err) {
        setValues(prevValues);
        latestValuesRef.current = prevValues;
        const msg = err instanceof Error ? err.message : String(err);
        const formatted = formatText(t, "appSettingsSaveError", { error: msg });
        setInlineError(formatted);
        onNotify?.("error", formatted);
      } finally {
        setSavingKey((cur) => cur === key ? null : cur);
      }
    },
    [api, appId, onNotify, t]
  );
  const handlePickPath = async (field) => {
    if (pickingKey !== null) return;
    setPickingKey(field.key);
    try {
      const kind = field.pathKind === "file" ? "file" : "directory";
      const res = await api.pickLocalInstallPath(kind);
      if (res?.path) {
        await commitFieldValue(field.key, res.path);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const formatted = formatText(t, "appSettingsSaveError", { error: msg });
      setInlineError(formatted);
      onNotify?.("error", formatted);
    } finally {
      setPickingKey(null);
    }
  };
  const groupedFields = useMemo3(() => {
    const groups = [];
    const indexByName = /* @__PURE__ */ new Map();
    for (const field of schema) {
      const groupName = field.group && field.group.trim() || t("appSettingsGroupGeneral");
      const idx = indexByName.get(groupName);
      if (idx === void 0) {
        indexByName.set(groupName, groups.length);
        groups.push({ name: groupName, fields: [field] });
      } else {
        groups[idx].fields.push(field);
      }
    }
    return groups;
  }, [schema, t]);
  const customIframeUrl = useMemo3(
    () => buildSettingsEntryUrl(embedUrl, settingsEntry),
    [embedUrl, settingsEntry]
  );
  if (loading && schema.length === 0 && !customIframeUrl) {
    return /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-form-loading", children: [
      /* @__PURE__ */ jsx3(QuietSpinner, { size: 14 }),
      /* @__PURE__ */ jsx3("span", { children: t("appSettingsLoading") })
    ] });
  }
  if (schema.length === 0 && !customIframeUrl) {
    return /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-form-empty", children: t("appSettingsEmpty") });
  }
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      className: compact ? "dsh-app-center-settings-form dsh-app-center-settings-form-compact" : "dsh-app-center-settings-form",
      children: [
        inlineError && /* @__PURE__ */ jsx3("p", { className: "dsh-app-center-notice", "data-kind": "error", role: "alert", children: inlineError }),
        groupedFields.map((group) => /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-form-group", children: [
          groupedFields.length > 1 && /* @__PURE__ */ jsx3("h3", { className: "dsh-app-center-settings-form-group-title", children: group.name }),
          /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-card", children: group.fields.map((field) => {
            const rawValue = values[field.key];
            const isSaving = savingKey === field.key;
            if (field.type === "boolean") {
              const checked = Boolean(rawValue);
              return /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row", children: [
                /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row-info", children: [
                  /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-title", children: field.label }),
                  field.description && /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: field.description })
                ] }),
                /* @__PURE__ */ jsx3(
                  UiSwitch,
                  {
                    checked,
                    disabled: isSaving,
                    ariaLabel: field.label,
                    onChange: (next) => void commitFieldValue(field.key, next)
                  }
                )
              ] }, field.key);
            }
            if (field.type === "select") {
              const strVal = typeof rawValue === "string" ? rawValue : String(rawValue ?? "");
              const options = Array.isArray(field.options) ? field.options : [];
              return /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row", children: [
                /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row-info", children: [
                  /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-title", children: field.label }),
                  field.description && /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: field.description })
                ] }),
                /* @__PURE__ */ jsx3(
                  UiSelect,
                  {
                    className: "dsh-app-center-settings-control-select",
                    ariaLabel: field.label,
                    value: strVal,
                    align: "right",
                    disabled: isSaving,
                    options: options.map((opt) => ({
                      value: opt.value,
                      label: opt.label,
                      description: opt.description
                    })),
                    onChange: (nextVal) => void commitFieldValue(field.key, nextVal)
                  }
                )
              ] }, field.key);
            }
            if (field.type === "number") {
              const numStr = typeof rawValue === "number" && Number.isFinite(rawValue) ? String(rawValue) : typeof rawValue === "string" ? rawValue : "";
              return /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row", children: [
                /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row-info", children: [
                  /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-title", children: field.label }),
                  field.description && /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: field.description })
                ] }),
                /* @__PURE__ */ jsx3(
                  UiNumberInput,
                  {
                    "aria-label": field.label,
                    value: numStr,
                    min: field.min,
                    max: field.max,
                    step: field.step ?? 1,
                    disabled: isSaving,
                    onChange: (e) => {
                      const nextStr = e.target.value;
                      setValues((prev) => ({ ...prev, [field.key]: nextStr }));
                    },
                    onBlur: (e) => {
                      const parsed = Number(e.target.value);
                      if (!Number.isFinite(parsed)) return;
                      let clamped = parsed;
                      if (typeof field.min === "number") clamped = Math.max(field.min, clamped);
                      if (typeof field.max === "number") clamped = Math.min(field.max, clamped);
                      void commitFieldValue(field.key, clamped);
                    },
                    onKeyDown: (e) => {
                      if (e.key === "Enter") {
                        e.currentTarget.blur();
                      }
                    }
                  }
                )
              ] }, field.key);
            }
            if (field.type === "path") {
              const pathVal = typeof rawValue === "string" ? rawValue : "";
              return /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row dsh-app-center-settings-row-stack", children: [
                /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row-info", children: [
                  /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-title", children: field.label }),
                  field.description && /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: field.description })
                ] }),
                /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-path-row", children: [
                  /* @__PURE__ */ jsx3(
                    UiInput,
                    {
                      type: "text",
                      mono: true,
                      "aria-label": field.label,
                      value: pathVal,
                      placeholder: field.placeholder || t("appSettingsPathPlaceholder"),
                      disabled: isSaving,
                      onChange: (e) => {
                        const nextStr = e.target.value;
                        setValues((prev) => ({ ...prev, [field.key]: nextStr }));
                      },
                      onBlur: (e) => {
                        void commitFieldValue(field.key, e.target.value.trim());
                      },
                      onKeyDown: (e) => {
                        if (e.key === "Enter") e.currentTarget.blur();
                      }
                    }
                  ),
                  pathVal.length > 0 && /* @__PURE__ */ jsx3(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon",
                      "aria-label": t("appSettingsClearPath"),
                      title: t("appSettingsClearPath"),
                      disabled: isSaving,
                      onClick: () => void commitFieldValue(field.key, ""),
                      children: /* @__PURE__ */ jsx3(CloseIcon, { size: 12 })
                    }
                  ),
                  /* @__PURE__ */ jsxs3(
                    "button",
                    {
                      type: "button",
                      className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
                      disabled: isSaving || pickingKey === field.key,
                      onClick: () => void handlePickPath(field),
                      children: [
                        pickingKey === field.key ? /* @__PURE__ */ jsx3(QuietSpinner, { size: 12 }) : /* @__PURE__ */ jsx3(FolderIcon, { size: 12 }),
                        /* @__PURE__ */ jsx3("span", { children: t("appSettingsBrowsePath") })
                      ]
                    }
                  )
                ] })
              ] }, field.key);
            }
            const textVal = typeof rawValue === "string" ? rawValue : String(rawValue ?? "");
            return /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row dsh-app-center-settings-row-stack", children: [
              /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-row-info", children: [
                /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-title", children: field.label }),
                field.description && /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: field.description })
              ] }),
              /* @__PURE__ */ jsx3(
                UiInput,
                {
                  type: field.secret ? "password" : "text",
                  "aria-label": field.label,
                  value: textVal,
                  placeholder: field.placeholder || (field.secret ? t("appSettingsSecretPlaceholder") : ""),
                  disabled: isSaving,
                  onChange: (e) => {
                    const nextStr = e.target.value;
                    setValues((prev) => ({ ...prev, [field.key]: nextStr }));
                  },
                  onBlur: (e) => {
                    void commitFieldValue(field.key, e.target.value);
                  },
                  onKeyDown: (e) => {
                    if (e.key === "Enter") e.currentTarget.blur();
                  }
                }
              )
            ] }, field.key);
          }) })
        ] }, group.name)),
        customIframeUrl && /* @__PURE__ */ jsxs3("div", { className: "dsh-app-center-settings-form-group", children: [
          /* @__PURE__ */ jsx3("h3", { className: "dsh-app-center-settings-form-group-title", children: t("appSettingsCustomSectionTitle") }),
          /* @__PURE__ */ jsx3("div", { className: "dsh-app-center-settings-custom-frame-wrap", children: /* @__PURE__ */ jsx3(
            "iframe",
            {
              className: "dsh-app-center-settings-custom-frame",
              src: customIframeUrl,
              title: t("appSettingsCustomSectionTitle"),
              sandbox: "allow-scripts allow-same-origin allow-forms"
            }
          ) })
        ] })
      ]
    }
  );
}

// src/client/rpc.ts
var DELEGATED_SYMBOL = Symbol("app-center-ask-delegated");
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

// src/client/styles.ts
var CSS = `
.dsh-app-center-page,
.dsh-app-center-dialog,
.dsh-app-center-model-menu-portaled,
.dsh-app-center-ui-select-menu-portaled,
.dsh-app-center-popover-menu-portaled {
  /* ---- Exact Real DSH 0.4.0-rc.1 Host Token Mapping ---- */
  --ui-bg-canvas: var(--dsw-alias-bg-base);
  --ui-bg-base: var(--dsw-alias-bg-layer-1);
  --ui-bg-subtle: var(--dsw-alias-bg-module-platform);
  --ui-bg-muted: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 76%, var(--dsw-alias-border-l2));
  --ui-bg-hover: var(--dsw-alias-interactive-bg-hover);
  --ui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-module-platform));
  --ui-bg-active: var(--ui-bg-selected);

  --ui-ink-1: var(--dsw-alias-label-primary);
  --ui-ink-2: var(--dsw-alias-label-secondary);
  --ui-ink-3: var(--dsw-alias-label-tertiary);
  --ui-ink-4: var(--dsw-alias-label-quaternary, var(--dsw-alias-label-tertiary));
  --ui-ink-muted: var(--ui-ink-3);

  /* Borderless Frameless Scrollbar Tokens */
  --ui-scrollbar-thumb: color-mix(in srgb, var(--ui-ink-3) 30%, transparent);
  --ui-scrollbar-thumb-hover: color-mix(in srgb, var(--ui-ink-3) 48%, transparent);
  --ui-scrollbar-thumb-active: color-mix(in srgb, var(--ui-ink-3) 64%, transparent);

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
  --ui-dur-fast: 140ms;
  --ui-dur-base: 180ms;
  --ui-dur: var(--ui-dur-base);
  --ui-dur-collapse: 230ms;
  --ui-ease: cubic-bezier(0.2, 0, 0, 1);
  --ui-ease-out: cubic-bezier(0.22, 1, 0.36, 1);

  /* ---- Ambient Shadow Rings (Calm Hairline Production Depth) ---- */
  --ui-shadow-xs: 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card: 0 0 0 1px var(--ui-line-hairline), 0 1px 2px color-mix(in srgb, var(--ui-ink-1) 3%, transparent);
  --ui-shadow-card-hover: 0 0 0 1px var(--ui-line-1), 0 10px 26px -12px color-mix(in srgb, var(--ui-ink-1) 13%, transparent);
  --ui-shadow-composer: 0 4px 18px -6px color-mix(in srgb, var(--ui-ink-1) 7%, transparent), 0 1px 3px color-mix(in srgb, var(--ui-ink-1) 4%, transparent);
  --ui-shadow-composer-focus: 0 0 0 1px var(--ui-accent), 0 0 0 3.5px var(--ui-accent-soft), 0 6px 22px -6px color-mix(in srgb, var(--ui-ink-1) 10%, transparent);
}

/* ---- Scoped Borderless Frameless Scrollbars (App Center & Portaled Popovers) ---- */

.dsh-app-center-page,
.dsh-app-center-page *,
.dsh-app-center-dialog,
.dsh-app-center-dialog *,
.dui-root.dui-trigger-popover-portaled,
.dui-root.dui-trigger-popover-portaled *,
.dui-root.dui-history-drawer-portaled,
.dui-root.dui-history-drawer-portaled *,
.dui-root.dui-ui-select-menu-portaled,
.dui-root.dui-ui-select-menu-portaled *,
.dui-root.dui-model-popover-portaled,
.dui-root.dui-model-popover-portaled * {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}

.dsh-app-center-page *:hover,
.dsh-app-center-page *:focus-within,
.dsh-app-center-dialog *:hover,
.dsh-app-center-dialog *:focus-within,
.dui-root.dui-trigger-popover-portaled *:hover,
.dui-root.dui-history-drawer-portaled *:hover,
.dui-root.dui-ui-select-menu-portaled *:hover,
.dui-root.dui-model-popover-portaled *:hover {
  scrollbar-color: var(--ui-scrollbar-thumb, color-mix(in srgb, var(--dsw-alias-label-tertiary) 30%, transparent)) transparent;
}

.dsh-app-center-page *::-webkit-scrollbar,
.dsh-app-center-dialog *::-webkit-scrollbar,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar {
  width: 6px;
  height: 6px;
  background: transparent;
}

.dsh-app-center-page *::-webkit-scrollbar-track,
.dsh-app-center-page *::-webkit-scrollbar-track-piece,
.dsh-app-center-dialog *::-webkit-scrollbar-track,
.dsh-app-center-dialog *::-webkit-scrollbar-track-piece,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-track,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-track,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-track,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-track {
  background: transparent;
  border: none;
  box-shadow: none;
}

.dsh-app-center-page *::-webkit-scrollbar-corner,
.dsh-app-center-dialog *::-webkit-scrollbar-corner,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-corner,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-corner,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-corner,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-corner {
  background: transparent;
}

.dsh-app-center-page *::-webkit-scrollbar-button,
.dsh-app-center-dialog *::-webkit-scrollbar-button,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-button,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-button,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-button,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

.dsh-app-center-page *::-webkit-scrollbar-thumb,
.dsh-app-center-dialog *::-webkit-scrollbar-thumb,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-thumb,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-thumb,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-thumb,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-thumb {
  background-color: transparent;
  border-radius: 999px;
  border: 1.5px solid transparent;
  background-clip: content-box;
  transition: background-color 160ms var(--ui-ease);
}

.dsh-app-center-page *:hover::-webkit-scrollbar-thumb,
.dsh-app-center-page *:focus-within::-webkit-scrollbar-thumb,
.dsh-app-center-dialog *:hover::-webkit-scrollbar-thumb,
.dsh-app-center-dialog *:focus-within::-webkit-scrollbar-thumb,
.dui-root.dui-trigger-popover-portaled *:hover::-webkit-scrollbar-thumb,
.dui-root.dui-history-drawer-portaled *:hover::-webkit-scrollbar-thumb,
.dui-root.dui-ui-select-menu-portaled *:hover::-webkit-scrollbar-thumb,
.dui-root.dui-model-popover-portaled *:hover::-webkit-scrollbar-thumb {
  background-color: var(--ui-scrollbar-thumb, color-mix(in srgb, var(--dsw-alias-label-tertiary) 30%, transparent));
}

.dsh-app-center-page *::-webkit-scrollbar-thumb:hover,
.dsh-app-center-dialog *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-trigger-popover-portaled *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-history-drawer-portaled *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-ui-select-menu-portaled *::-webkit-scrollbar-thumb:hover,
.dui-root.dui-model-popover-portaled *::-webkit-scrollbar-thumb:hover {
  background-color: var(--ui-scrollbar-thumb-hover, color-mix(in srgb, var(--dsw-alias-label-tertiary) 48%, transparent));
}

.dsh-app-center-page *::-webkit-scrollbar-thumb:active,
.dsh-app-center-dialog *::-webkit-scrollbar-thumb:active {
  background-color: var(--ui-scrollbar-thumb-active, color-mix(in srgb, var(--dsw-alias-label-tertiary) 64%, transparent));
}

/* ---- Full-Bleed Borderless Shell ---- */

.dsh-app-center-page {
  position: relative;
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

/* ---- Full-Bleed Borderless Top Bar (Unified 44px + macOS frame clearance) ---- */

.dsh-app-center-topbar {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: calc(44px + var(--dsh-frame-top-clearance, 0px));
  padding: var(--dsh-frame-top-clearance, 0px) clamp(16px, 2.5vw, 24px) 0;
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
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
}

.dsh-app-center-search-input:focus,
.dsh-app-center-search-input:focus-visible {
  border: 0;
  outline: none;
  box-shadow: none;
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
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease),
    opacity var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-button:active:not(:disabled) {
  transform: scale(0.985);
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

.dsh-app-center-button-tonal-accent {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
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
  .dsh-app-center-button-tonal-accent:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-accent) 16%, transparent);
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

/* Focus rings ONLY on keyboard-navigated discrete controls \u2014 NEVER on text inputs/textareas */
.dsh-app-center-page :is(button, a, [role='button'], [role='radio'], [role='checkbox'], [role='switch'], [role='tab'], [role='combobox']):focus-visible,
.dsh-app-center-dialog :is(button, input[type='checkbox'], input[type='radio'], [role='combobox']):focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: 2px;
}

/* Strictly suppress accidental browser outline boxes on ALL text/number inputs & textareas */
.dsh-app-center-page :is(input:not([type='checkbox']):not([type='radio']), textarea),
.dsh-app-center-page :is(input:not([type='checkbox']):not([type='radio']), textarea):focus,
.dsh-app-center-page :is(input:not([type='checkbox']):not([type='radio']), textarea):focus-visible,
.dsh-app-center-dialog :is(input:not([type='checkbox']):not([type='radio']), textarea),
.dsh-app-center-dialog :is(input:not([type='checkbox']):not([type='radio']), textarea):focus,
.dsh-app-center-dialog :is(input:not([type='checkbox']):not([type='radio']), textarea):focus-visible {
  outline: none;
}

/* Prevent accidental bright text selection highlight when clicking chrome, tabs, switches, or toggle rows */
.dsh-app-center-page :is(
  button,
  [role='tab'],
  [role='switch'],
  [role='combobox'],
  .dsh-app-center-interop-toggle-row,
  .dsh-app-center-cap-summary-btn,
  .dsh-app-center-checkbox-row,
  .dsh-app-center-target-app-row,
  .dsh-app-center-target-action-row,
  .dsh-app-center-choice,
  .dsh-app-center-settings-row-title
),
.dsh-app-center-dialog :is(
  button,
  [role='tab'],
  [role='switch'],
  [role='combobox'],
  .dsh-app-center-checkbox-row
) {
  user-select: none;
  -webkit-user-select: none;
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
  box-shadow: none;
  appearance: none;
  -webkit-appearance: none;
  caret-color: var(--dsw-alias-state-business-primary);
}

.dsh-app-center-textarea:focus,
.dsh-app-center-textarea:focus-visible {
  border: 0;
  outline: none;
  box-shadow: none;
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
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.dsh-app-center-starter-card {
  appearance: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 13px 14px;
  border: 0;
  border-radius: 12px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 44%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease),
    transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-starter-card:hover {
    background: color-mix(in srgb, var(--ui-bg-subtle) 70%, var(--ui-bg-base));
    box-shadow: var(--ui-shadow-card-hover);
    transform: translateY(-1px);
  }
  .dsh-app-center-starter-card:hover .dsh-app-center-starter-arrow {
    opacity: 1;
    transform: translate(1px, -1px);
  }
}

.dsh-app-center-starter-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-starter-icon {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-starter-title {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-starter-arrow {
  flex: none;
  color: var(--ui-ink-3);
  opacity: 0;
  transition: opacity var(--ui-dur-fast) var(--ui-ease), transform var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-starter-desc {
  margin: 0;
  font-size: 12px;
  line-height: 17.5px;
  color: var(--ui-ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-starter-meta {
  margin-top: auto;
  padding-top: 2px;
  font-size: 11px;
  color: var(--ui-ink-4);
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

/* ---- Version B App Library Grid (3-Col Equal-Height Elevated Cards) ---- */

.dsh-app-center-library-stack {
  display: flex;
  flex-direction: column;
  gap: 18px;
  container-type: inline-size;
  container-name: home-grid;
}

.dsh-app-center-app-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.dsh-app-center-app-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px 16px 12px;
  border: 0;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 78%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease),
    transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-app-card:hover {
    background: var(--ui-bg-subtle);
    --dsw-elevation-stroke-color: var(--ui-line-1);
    box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-1));
    transform: translateY(-1px);
  }
}

.dsh-app-center-app-card-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-card-open-btn {
  flex: none;
  margin-top: 1px;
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

.dsh-app-center-squircle-md {
  width: 40px;
  height: 40px;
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
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-app-name {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-form-meta {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-app-desc {
  margin: 3px 0 0;
  min-height: 36px;
  font-size: 12.5px;
  line-height: 18px;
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
  min-height: 21px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 2px 8px;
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
  gap: 8px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
  min-width: 0;
}

.dsh-app-center-app-foot .dsh-app-center-status-inline {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}

.dsh-app-center-app-foot-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.dsh-app-center-app-foot-actions .dsh-app-center-button-ghost {
  color: var(--ui-ink-3);
  padding: 0 7px;
}

.dsh-app-center-app-foot-actions .dsh-app-center-button-icon.dsh-app-center-button-sm {
  padding: 0;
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
  overflow-y: auto;
  box-sizing: border-box;
  font-family: var(--dsw-font-family, inherit);
  color: var(--ui-ink-1);
}

.dsh-app-center-popover-menu-portaled {
  position: fixed;
  z-index: 99999;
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

.dsh-app-center-voice-capsule-icon {
  width: 30px;
  border-radius: 999px;
  flex: none;
}

.dsh-app-center-voice-capsule-compact.dsh-app-center-voice-capsule-icon {
  width: 28px;
  height: 28px;
  border-radius: 999px;
}

.dsh-app-center-voice-capsule-icon .dsh-app-center-voice-main {
  width: 100%;
  padding: 0;
}

.dsh-app-center-voice-capsule[data-state='idle'] {
  border-radius: var(--dsw-radius-sm, 8px);
}

.dsh-app-center-voice-capsule-icon[data-state='idle'] {
  border-radius: 999px;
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
  max-width: 260px;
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
  max-height: min(360px, calc(100vh - 64px));
  display: flex;
  flex-direction: column;
  padding: 5px;
  border: 1px solid var(--ui-line-1);
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--ui-bg-base);
  box-shadow: var(--dsw-elevation-prominent, var(--ui-shadow-card-hover));
  color: var(--ui-ink-1);
  box-sizing: border-box;
  font-family: var(--dsw-font-family, inherit);
  overflow: hidden;
}

.dsh-app-center-model-menu-portaled {
  position: fixed;
  z-index: 99999;
  right: auto;
  top: auto;
  bottom: auto;
  max-width: calc(100vw - 16px);
}

.dsh-app-center-model-menu[data-placement='down']:not(.dsh-app-center-model-menu-portaled) {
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
  color: var(--ui-accent);
}

.dsh-app-center-model-effort-section {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
  padding: 7px 6px 4px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-model-effort-title {
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-model-effort-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.dsh-app-center-model-effort-pill {
  appearance: none;
  height: 24px;
  padding: 0 9px;
  border: 1px solid var(--ui-line-hairline);
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

.dsh-app-center-model-effort-pill:hover:not(:disabled) {
  background: var(--ui-bg-hover);
  color: var(--ui-ink-1);
}

.dsh-app-center-model-effort-pill[data-active='true'] {
  border-color: var(--ui-accent);
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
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
  box-sizing: border-box;
  flex: 0 0 auto;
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

/* ---- Fused 34px Sidebar Embedded View ---- */

.dsh-app-center-embed-shell {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin: 0;
  padding: 0;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-header {
  flex: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  min-height: 36px;
  padding: 0 10px 0 14px;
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
  position: relative;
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

.dsh-app-center-embed-run-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-accent);
  box-shadow: 0 0 0 1.5px var(--ui-bg-base);
  animation: dsh-app-center-pulse 1.6s ease-in-out infinite;
  pointer-events: none;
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
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-body {
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-iframe {
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-height: 0;
  border: 0;
  margin: 0;
  padding: 0;
  display: block;
  background: var(--ui-bg-base);
}

/* True Fused Single-Bar Mode: transparent right-aligned host utility cluster overlaid inside the app's 44px topbar */
.dsh-app-center-embed-host-cluster {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 20;
  height: 44px;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 10px 0 8px;
  background: transparent;
  pointer-events: auto;
}

.dsh-app-center-embed-host-cluster::before {
  content: '';
  width: 1px;
  height: 16px;
  margin-right: 6px;
  border-radius: 999px;
  background: var(--ui-line-hairline);
  flex: none;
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
  min-width: 0;
}

.dsh-app-center-builtin-highlights {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 5px 6px;
  min-width: 0;
}

.dsh-app-center-builtin-highlights .dsh-app-center-chip {
  display: inline-block;
  max-width: 100%;
  height: 22px;
  min-height: 22px;
  padding: 0 9px;
  line-height: 22px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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

/* Built-in Preview: Live Island */
.dsh-app-center-mini-builtin-island {
  width: 248px;
  max-width: 100%;
  height: 86px;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-island-pill {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-mini-island-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--ui-accent);
  flex-shrink: 0;
}

.dsh-app-center-mini-island-tracks {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-app-center-mini-island-track {
  height: 5px;
  width: 100%;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-app-center-mini-island-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-island-fill-alt {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-success);
}

.dsh-app-center-mini-island-cmd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 3px 6px 3px 8px;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-mini-island-cmd-text {
  font-size: 9.5px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Built-in Preview: Snap Pilot */
.dsh-app-center-mini-builtin-snap {
  width: 248px;
  max-width: 100%;
  height: 86px;
  box-sizing: border-box;
  padding: 7px 9px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-mini-snap-canvas {
  flex: 1;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  padding: 6px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-mini-snap-crop {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 5px;
  border: 1px dashed var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 6%, transparent);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  box-sizing: border-box;
}

.dsh-app-center-mini-snap-pin {
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: var(--ui-accent);
  color: var(--ui-bg-base);
  font-size: 8.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-mini-snap-pin-b {
  background: var(--ui-success);
}

.dsh-app-center-mini-snap-rect {
  width: 56px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid var(--ui-accent);
  background: var(--ui-accent-soft);
}

.dsh-app-center-mini-snap-bar {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.dsh-app-center-mini-snap-prompt {
  flex: 1;
  min-width: 0;
  font-size: 9px;
  color: var(--ui-ink-3);
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Built-in Preview: Flow Pilot */
.dsh-app-center-mini-builtin-flow {
  width: 248px;
  max-width: 100%;
  height: 86px;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-mini-flow-cua {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 9.5px;
  font-weight: 500;
  color: var(--ui-accent);
}

.dsh-app-center-mini-flow-chain {
  display: flex;
  align-items: center;
  gap: 4px;
}

.dsh-app-center-mini-flow-node {
  flex: 1;
  min-width: 0;
  padding: 6px 7px;
  border-radius: 7px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-app-center-mini-flow-node-active {
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 28%, transparent);
}

.dsh-app-center-mini-flow-tag {
  font-size: 9px;
  font-weight: 600;
  color: var(--ui-ink-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-mini-flow-link {
  width: 10px;
  height: 1.5px;
  background: var(--ui-line-strong);
  flex-shrink: 0;
}

/* Built-in Preview: Rehearsal Coach */
.dsh-app-center-mini-builtin-rehearsal {
  width: 248px;
  max-width: 100%;
  height: 86px;
  border-radius: 10px;
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-hairline), 0 6px 14px -6px color-mix(in srgb, var(--ui-ink-1) 12%, transparent);
  display: grid;
  grid-template-columns: minmax(0, 1fr) 74px;
  overflow: hidden;
}

.dsh-app-center-mini-rehearsal-slide {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-mini-rehearsal-coach {
  padding: 7px 8px;
  border-left: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
}

.dsh-app-center-mini-rehearsal-wave {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 20px;
}

.dsh-app-center-mini-rehearsal-wave span {
  width: 3px;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-mini-rehearsal-radar {
  display: block;
}

.dsh-app-center-mini-radar-grid {
  fill: none;
  stroke: var(--ui-line-strong);
  stroke-width: 1;
}

.dsh-app-center-mini-radar-shape {
  fill: var(--ui-accent-soft);
  stroke: var(--ui-accent);
  stroke-width: 1.4;
}

/* Built-in Install Mode Dialog */
.dsh-app-center-install-mode-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 14px 0 4px;
}

.dsh-app-center-install-mode-option {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  padding: 11px 12px;
  border: 0;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 140ms ease, box-shadow 140ms ease;
}

.dsh-app-center-install-mode-option:hover {
  background: var(--ui-bg-hover);
}

.dsh-app-center-install-mode-option[data-selected='true'] {
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-install-mode-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dsh-app-center-install-mode-option[data-selected='true'] .dsh-app-center-install-mode-icon {
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 26%, transparent);
}

.dsh-app-center-install-mode-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-install-mode-title {
  font-size: 13px;
  font-weight: 560;
  color: var(--ui-ink-1);
}

.dsh-app-center-install-mode-desc {
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-install-mode-check {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-accent);
  flex-shrink: 0;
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
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 10px;
}

.dsh-app-center-field-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
  white-space: nowrap;
  flex: none;
}

.dsh-app-center-field-hint {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  min-width: 0;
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
  box-shadow: 0 0 0 2px var(--ui-accent-soft);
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
  flex-wrap: wrap;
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

/* ---- Exposed Capabilities (Schema) Section in App Detail ---- */

.dsh-app-center-detail-capabilities {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-cap-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 13px 16px;
}

.dsh-app-center-cap-item + .dsh-app-center-cap-item {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-cap-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-cap-name-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-cap-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-cap-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-app-center-cap-schemas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px;
}

.dsh-app-center-cap-schema-box {
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-cap-schema-label {
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-cap-schema-code {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-2);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 140px;
  overflow: auto;
}

/* ---- Plugins Row Config Entry (plugins.row.config) ---- */

.dsh-app-center-row-config {
  height: auto;
  overflow: visible;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 0;
  color: var(--ui-ink-1);
}

.dsh-app-center-row-config-foot {
  display: flex;
  align-items: stretch;
  margin-top: 2px;
}

/* Full-width prominent action bar in DSH Native Plugins settings (plugins.bundle.config & plugins.row.config) */
.dsh-app-center-full-cta-btn {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  min-height: 40px;
  padding: 9px 14px;
  border: 0;
  border-radius: var(--ui-radius-md);
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
  color: var(--ui-accent);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-full-cta-lead {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-full-cta-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-full-cta-arrow {
  flex: none;
  transition: transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-full-cta-btn:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-accent) 15%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 42%, transparent);
  }
  .dsh-app-center-full-cta-btn:hover:not(:disabled) .dsh-app-center-full-cta-arrow {
    transform: translateX(2px);
  }
}

/* Unified Custom Dropdown Select (UiSelect in UiControls.tsx) */
.dsh-app-center-ui-select {
  position: relative;
  display: inline-flex;
  min-width: 0;
}

.dsh-app-center-ui-select-full {
  display: flex;
  flex: 1 1 auto;
  width: 100%;
}

.dsh-app-center-ui-select-trigger {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 10px 0 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    border-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-ui-select-trigger[data-placeholder='true'] {
  color: var(--ui-ink-3);
}

.dsh-app-center-ui-select-trigger[data-open='true'] {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 2px var(--ui-accent-soft);
}

.dsh-app-center-ui-select-trigger:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

@media (hover: hover) {
  .dsh-app-center-ui-select-trigger:hover:not(:disabled):not([data-open='true']) {
    background: var(--ui-bg-base);
    border-color: var(--ui-line-2);
  }
}

.dsh-app-center-ui-select-value {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-ui-select-chevron {
  flex: none;
  color: var(--ui-ink-3);
  transition: transform var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-ui-select-chevron-open {
  transform: rotate(180deg);
  color: var(--ui-accent);
}

.dsh-app-center-ui-select-menu {
  position: fixed;
  z-index: 200;
  box-sizing: border-box;
  max-width: min(340px, calc(100vw - 16px));
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--ui-radius-md);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  font-family: var(--dsw-font-family, inherit);
  box-shadow:
    0 12px 28px -8px color-mix(in srgb, var(--ui-ink-1) 16%, transparent),
    0 2px 6px color-mix(in srgb, var(--ui-ink-1) 6%, transparent);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dsh-app-center-ui-select-menu-portaled {
  z-index: 99999;
}

.dsh-app-center-ui-select-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dsh-app-center-ui-select-group + .dsh-app-center-ui-select-group {
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-ui-select-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-ink-3);
  user-select: none;
}

.dsh-app-center-ui-select-option {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

.dsh-app-center-ui-select-option[data-active='true'] {
  background: var(--ui-bg-hover);
}

.dsh-app-center-ui-select-option[data-selected='true'] {
  background: var(--ui-bg-selected);
  font-weight: 500;
}

.dsh-app-center-ui-select-option:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.dsh-app-center-ui-select-option-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dsh-app-center-ui-select-option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-ui-select-option-desc {
  font-size: 11.5px;
  line-height: 15px;
  color: var(--ui-ink-3);
  font-weight: 400;
}

.dsh-app-center-ui-select-option-check {
  flex: none;
  width: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-accent);
}

.dsh-app-center-slot-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-slot-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ---- Consumer-First Interop & Permissions + 2-Level Checklist + Pro Details ---- */

.dsh-app-center-pro-toggle {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--ui-control-sm-h);
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 0;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-pro-toggle:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
    box-shadow: inset 0 0 0 1px var(--ui-line-1);
  }
}

.dsh-app-center-pro-toggle[aria-pressed='true'],
.dsh-app-center-pro-toggle[aria-expanded='true'] {
  background: var(--ui-bg-selected);
  color: var(--ui-ink-1);
  box-shadow: inset 0 0 0 1px var(--ui-line-2);
}

.dsh-app-center-interop-section {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* ---- Crisp Icon-Anchored Top-Level Detail Sections ---- */

.dsh-app-center-detail-section {
  margin-top: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 26px;
}

.dsh-app-center-section-title {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ui-ink-2);
  letter-spacing: -0.008em;
}

.dsh-app-center-section-icon {
  color: var(--ui-ink-3);
  flex: none;
}

.dsh-app-center-row-lead {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-row-badge {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-row-badge[data-tone='business'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 18%, transparent);
}

.dsh-app-center-row-badge[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-success) 18%, transparent);
}

.dsh-app-center-row-badge[data-tone='warning'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-warn) 22%, transparent);
}

/* ---- Collapsible Capability Summary Rows ---- */

.dsh-app-center-cap-row-item {
  display: flex;
  flex-direction: column;
}

.dsh-app-center-cap-row-item + .dsh-app-center-cap-row-item {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-cap-summary-btn {
  appearance: none;
  border: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 66px;
  padding: 13px 16px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-cap-summary-btn:hover {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-cap-summary-btn:focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: -2px;
}

.dsh-app-center-cap-summary-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-cap-summary-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-mode-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  flex: none;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
}

.dsh-app-center-mode-badge[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-mode-badge[data-tone='business'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-cap-summary-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.dsh-app-center-cap-summary-desc[data-expanded='true'] {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
}

.dsh-app-center-cap-summary-right {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

.dsh-app-center-audience-list {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 5px;
}

.dsh-app-center-audience-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.dsh-app-center-audience-badge[data-tone='business'] {
  background: var(--ui-accent-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-accent) 22%, transparent);
  color: var(--ui-accent);
}

.dsh-app-center-audience-badge[data-tone='muted'] {
  background: transparent;
  color: var(--ui-ink-4);
}

.dsh-app-center-cap-chevron {
  color: var(--ui-ink-3);
  flex: none;
  transition: transform var(--ui-dur) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-cap-chevron-open {
  transform: rotate(90deg);
  color: var(--ui-ink-1);
}

.dsh-app-center-cap-expand-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-cap-expand-wrap[data-open='true'] {
  grid-template-rows: 1fr;
}

.dsh-app-center-cap-expand-inner {
  overflow: hidden;
  min-height: 0;
}

.dsh-app-center-cap-expand-panel {
  border-top: 1px solid var(--ui-line-hairline);
  padding: 12px 16px 14px 60px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 45%, var(--ui-bg-base));
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-cap-perm-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-interop-toggle-lead {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-interop-toggle-icon {
  color: var(--ui-ink-3);
  flex: none;
  margin-top: 2px;
}

.dsh-app-center-target-picker-indented {
  padding: 0 16px 14px 60px;
}

@media (max-width: 580px) {
  .dsh-app-center-cap-expand-panel,
  .dsh-app-center-target-picker-indented {
    padding-left: 16px;
  }

  .dsh-app-center-audience-list {
    display: none;
  }
}

/* ---- Hotkey Step Chain & Dual-Mode Shortcut Composer ---- */

.dsh-app-center-hotkey-chain {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
}

.dsh-app-center-hotkey-chain-step {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--ui-ink-2);
}

.dsh-app-center-hotkey-chain-arrow {
  color: var(--ui-ink-4);
}

.dsh-app-center-select-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: var(--ui-control-h);
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-select-input:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-textarea-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 19px;
  resize: none;
  outline: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-textarea-input:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-textarea-input[data-invalid='true'] {
  border-color: var(--ui-danger);
  box-shadow: 0 0 0 2px var(--ui-danger-soft);
}

.dsh-app-center-field-error {
  font-size: 11.5px;
  color: var(--ui-danger);
}

.dsh-app-center-composer-tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 3px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-composer-tab {
  appearance: none;
  border: 0;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-composer-tab[aria-selected='true'] {
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow: var(--ui-shadow-xs);
}

.dsh-app-center-composer-pane {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-app-center-composer-examples {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-composer-examples-label {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-example-chip {
  appearance: none;
  border: 0;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-example-chip:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-composer-ai-actions {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.dsh-app-center-plan-preview {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-plan-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-plan-preview-title {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-plan-preview-summary {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-2);
}

.dsh-app-center-plan-steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-plan-step-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-plan-step-num {
  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-app-center-plan-step-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-plan-step-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-plan-step-meta {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-action-type-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-action-type-btn {
  appearance: none;
  border: 0;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-action-type-btn[data-selected='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-workflow-empty {
  padding: 12px 14px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-workflow-editor-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-workflow-step-card {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  overflow: hidden;
}

.dsh-app-center-workflow-step-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
}

.dsh-app-center-workflow-step-head-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-workflow-step-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-workflow-step-app {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  white-space: nowrap;
}

.dsh-app-center-workflow-step-btns {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}

.dsh-app-center-workflow-step-body {
  padding: 9px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

/* ---- Unified Floating Toast Viewport (Bottom-Center, Zero Layout Shift) ---- */

@keyframes dsh-app-center-toast-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dsh-app-center-toast-viewport {
  position: absolute;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  z-index: 60;
  width: min(440px, calc(100% - 32px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}

.dsh-app-center-toast {
  pointer-events: auto;
  box-sizing: border-box;
  max-width: 100%;
  min-height: 38px;
  padding: 7px 8px 7px 11px;
  border-radius: 999px;
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow:
    0 0 0 1px var(--ui-line-1),
    var(--dsw-elevation-prominent, 0 10px 28px -8px color-mix(in srgb, var(--ui-ink-1) 18%, transparent));
  display: inline-flex;
  align-items: center;
  gap: 9px;
  animation: dsh-app-center-toast-enter var(--ui-dur) var(--ui-ease) both;
}

.dsh-app-center-toast[data-kind='error'] {
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--ui-danger) 28%, var(--ui-line-1)),
    var(--dsw-elevation-prominent, 0 10px 28px -8px color-mix(in srgb, var(--ui-ink-1) 18%, transparent));
}

.dsh-app-center-toast-icon {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-toast-icon[data-kind='error'] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-app-center-toast-text {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.dsh-app-center-toast-close {
  appearance: none;
  border: 0;
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-toast-close:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-app-center-toast {
    animation: none;
  }
}

.dsh-app-center-composer-common {
  padding-top: 12px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-hotkey-recorder-full {
  width: 100%;
  height: var(--ui-control-h);
}

/* ---- Universal QuickInputBox + 6 Pre-Input Chips + Hotkey Conflict Check + Helper 3-Perms ---- */

.dsh-app-center-settings-label-icon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-helper-perms {
  border-top: 1px solid var(--ui-line-hairline);
  padding: 6px 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-helper-perm-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-helper-perm-left {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-helper-perm-icon {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: var(--ui-radius-xs);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
}

.dsh-app-center-helper-perm-icon[data-granted='true'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-helper-perm-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.dsh-app-center-helper-perm-label {
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-helper-perm-hint {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-helper-perm-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.dsh-app-center-quick-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-quick-input-compact {
  gap: 8px;
}

.dsh-app-center-quick-input-box {
  display: flex;
  flex-direction: column;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-base);
  box-shadow: 0 0 0 1px var(--ui-line-1), var(--ui-shadow-xs);
  transition: box-shadow var(--ui-dur) var(--ui-ease), background-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-quick-input-box:focus-within {
  box-shadow: 0 0 0 1px var(--ui-accent), 0 0 0 3px var(--ui-accent-soft);
}

.dsh-app-center-quick-input-box[data-disabled='true'] {
  opacity: 0.65;
}

.dsh-app-center-quick-input-textarea {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 10px 12px 6px;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 13.5px;
  line-height: 20px;
  resize: none;
  outline: none;
}

.dsh-app-center-quick-input-compact .dsh-app-center-quick-input-textarea {
  padding: 8px 11px 4px;
  font-size: 13px;
  line-height: 19px;
}

.dsh-app-center-quick-input-textarea::placeholder {
  color: var(--ui-ink-4);
}

.dsh-app-center-quick-input-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 8px 8px 10px;
}

.dsh-app-center-quick-input-bar-left,
.dsh-app-center-quick-input-bar-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-input-sources {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-input-sources-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.dsh-app-center-input-sources-label {
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-input-sources-hint {
  font-size: 11.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-input-source-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-source-chip {
  appearance: none;
  border: 0;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-source-chip:hover:not(:disabled):not([data-active='true']) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
    box-shadow: inset 0 0 0 1px var(--ui-line-1);
  }
}

.dsh-app-center-source-chip[data-active='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
}

.dsh-app-center-source-chip:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dsh-app-center-hotkey-subline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 8px;
  margin-top: 2px;
}

.dsh-app-center-hotkey-inputs-strip {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.dsh-app-center-hotkey-input-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  font-size: 11px;
  line-height: 15px;
  font-weight: 500;
  white-space: nowrap;
}

.dsh-app-center-hotkey-recorder-lg {
  width: 100%;
  height: 40px;
  font-size: 13.5px;
  border-radius: var(--ui-radius-md);
}

.dsh-app-center-hotkey-recorder[data-conflict='true']:not([data-recording='true']) {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
  box-shadow: inset 0 0 0 1.5px var(--ui-warn);
}

.dsh-app-center-conflict-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-warn-soft);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-warn) 24%, transparent);
}

.dsh-app-center-conflict-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 17px;
  font-weight: 500;
  color: var(--ui-warn);
}

.dsh-app-center-conflict-suggest-chip {
  appearance: none;
  border: 0;
  height: 25px;
  padding: 0 9px;
  border-radius: 999px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-1), var(--ui-shadow-xs);
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-conflict-suggest-chip:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-accent);
  }
}

.dsh-app-center-edit-summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-edit-summary-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.dsh-app-center-edit-summary-title-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.dsh-app-center-edit-summary-name {
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-edit-summary-flow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 8px;
  font-size: 12px;
  color: var(--ui-ink-2);
}

.dsh-app-center-notice-compact {
  margin: 6px 0 0;
  padding: 7px 11px;
  font-size: 12px;
}

.dsh-app-center-advanced-trigger-sm {
  padding: 10px 12px;
}

.dsh-app-center-advanced-trigger[data-expanded='true'] {
  background: var(--ui-bg-selected);
  box-shadow: inset 0 0 0 1px var(--ui-line-1);
}

.dsh-app-center-advanced-trigger-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--ui-ink-3);
  transition: transform 180ms var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-advanced-trigger-chevron[data-expanded='true'] {
  transform: rotate(180deg);
  color: var(--ui-ink-1);
}

.dsh-app-center-advanced-body-modal {
  margin-top: 10px;
}

/* ---- Side-by-Side Expandable Hotkey Edit Dialog ---- */

.dsh-app-center-dialog-hotkey {
  transition: width 220ms var(--ui-ease);
}

.dsh-app-center-dialog-hotkey[data-split='true'] {
  width: min(980px, calc(100vw - 40px));
  max-height: min(86vh, 760px);
  overflow: hidden;
}

.dsh-app-center-hotkey-dialog-content[data-split='true'] {
  box-sizing: border-box;
  max-height: min(86vh, 760px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-hotkey-modal-body[data-split='true'] {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-hotkey-edit-layout {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-hotkey-edit-primary {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.dsh-app-center-hotkey-edit-layout[data-split='true'] {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(310px, 370px) minmax(0, 1fr);
  gap: 0;
  align-items: stretch;
  overflow: hidden;
}

.dsh-app-center-hotkey-edit-layout[data-split='true'] .dsh-app-center-hotkey-edit-primary {
  overflow-y: auto;
  padding-right: 20px;
  padding-bottom: 4px;
}

.dsh-app-center-hotkey-edit-advanced {
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  padding-left: 20px;
  padding-bottom: 4px;
  border-left: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-hotkey-dialog-content[data-split='true'] .dsh-app-center-dialog-actions {
  flex: none;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--ui-line-hairline);
}

@media (max-width: 820px) {
  .dsh-app-center-dialog-hotkey[data-split='true'] {
    width: min(560px, calc(100vw - 32px));
    overflow: auto;
  }

  .dsh-app-center-hotkey-dialog-content[data-split='true'],
  .dsh-app-center-hotkey-modal-body[data-split='true'] {
    max-height: none;
    overflow: visible;
  }

  .dsh-app-center-hotkey-edit-layout[data-split='true'] {
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow: visible;
  }

  .dsh-app-center-hotkey-edit-layout[data-split='true'] .dsh-app-center-hotkey-edit-primary {
    overflow: visible;
    padding-right: 0;
  }

  .dsh-app-center-hotkey-edit-advanced {
    overflow: visible;
    padding-left: 0;
    padding-top: 14px;
    border-left: 0;
    border-top: 1px solid var(--ui-line-hairline);
  }
}

.dsh-app-center-step-label-inline {
  min-width: 0;
  flex: 1;
  height: 24px;
  padding: 0 7px;
  border: 1px solid transparent;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  outline: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-step-label-inline:hover {
  background: var(--ui-bg-subtle);
}

.dsh-app-center-step-label-inline:focus {
  background: var(--ui-bg-base);
  border-color: var(--ui-accent);
}

.dsh-app-center-step-checks {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
}

.dsh-app-center-interop-subhead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 6px;
}

.dsh-app-center-interop-subtitle {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-2);
}

.dsh-app-center-interop-action-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
}

.dsh-app-center-interop-action-item + .dsh-app-center-interop-action-item {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-interop-action-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-interop-action-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  line-height: 20px;
}

.dsh-app-center-interop-action-desc {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-3);
}

.dsh-app-center-interop-toggles {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-interop-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 24px;
}

.dsh-app-center-interop-toggle-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.dsh-app-center-interop-toggle-label {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
  line-height: 18px;
}

.dsh-app-center-interop-toggle-hint {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  line-height: 16px;
}

.dsh-app-center-interop-schema-panel {
  margin-top: 2px;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 2-Level Expandable Target Checklist */
.dsh-app-center-target-picker {
  padding: 0 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-target-scope-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.dsh-app-center-target-tree {
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  overflow: hidden;
}

.dsh-app-center-target-node + .dsh-app-center-target-node {
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-target-app-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  min-height: 36px;
  background: transparent;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-target-app-row:hover {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-target-expand-btn {
  appearance: none;
  border: 0;
  width: 22px;
  height: 22px;
  padding: 0;
  border-radius: var(--ui-radius-xs);
  background: transparent;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
}

@media (hover: hover) {
  .dsh-app-center-target-expand-btn:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-target-check {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--ui-accent);
  cursor: pointer;
  flex: none;
}

.dsh-app-center-target-icon {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-2);
  flex: none;
}

.dsh-app-center-target-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.dsh-app-center-target-app-name {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.dsh-app-center-target-children-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease);
}

.dsh-app-center-target-children-wrap[data-open='true'] {
  grid-template-rows: 1fr;
}

.dsh-app-center-target-children {
  overflow: hidden;
  min-height: 0;
}

.dsh-app-center-target-action-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 12px 7px 42px;
  border-top: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-target-action-row:hover {
    background: var(--ui-bg-hover);
  }
}

.dsh-app-center-target-action-row[data-dimmed='true'] {
  opacity: 0.62;
}

.dsh-app-center-target-action-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-target-action-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-target-action-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-target-action-desc {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--ui-ink-3);
}

.dsh-app-center-target-empty {
  padding: 12px 14px;
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

/* Pro / Advanced Collapsible Container */
.dsh-app-center-pro-panel {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-advanced-disclosure {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-advanced-trigger {
  appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border: 0;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-advanced-trigger:hover {
    background: var(--ui-bg-subtle);
  }
}

.dsh-app-center-advanced-trigger-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-app-center-advanced-trigger-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-advanced-trigger-desc {
  font-size: 12px;
  color: var(--ui-ink-3);
}

.dsh-app-center-advanced-body {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

/* ---- Unified dsh-app-center-ui (.dui-*) Mapped Purely to DSH Host Tokens ---- */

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
  --dui-bg-sidebar: var(--ui-bg-subtle);
  --dui-bg-subtle: var(--ui-bg-subtle);
  --dui-bg-muted: var(--ui-bg-muted);
  --dui-topbar-h: var(--dsh-topbar-height, 44px);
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

:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled, .dui-root.dui-trigger-popover-portaled) .dui-num { font-variant-numeric: tabular-nums; }
.dsh-app-center-page .dui-mono { font-family: var(--dui-font-mono); font-size: 12px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-spinner { flex: none; animation: dsh-app-center-spin 960ms linear infinite; }

.dsh-app-center-page .dui-tray {
  padding: var(--dui-tray-pad);
  border-radius: var(--dui-radius-xl);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
}
.dsh-app-center-page .dui-tray-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 10px 6px;
}
.dsh-app-center-page .dui-tray-inner {
  border-radius: var(--dui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-card);
}

.dsh-app-center-page .dui-btn,
.dui-root.dui-history-drawer-portaled .dui-btn {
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
.dsh-app-center-page .dui-btn-sm,
.dui-root.dui-history-drawer-portaled .dui-btn-sm { height: var(--dui-control-sm-h); padding: 0 10px; font-size: 12px; }
.dsh-app-center-page .dui-btn-xs,
.dui-root.dui-history-drawer-portaled .dui-btn-xs { height: 24px; padding: 0 8px; font-size: 12px; border-radius: 6px; }
.dsh-app-center-page .dui-btn-primary,
.dui-root.dui-history-drawer-portaled .dui-btn-primary { background: var(--dui-accent); color: var(--dui-on-solid); }
.dsh-app-center-page .dui-btn-primary:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-btn-primary:hover:not(:disabled) { background: var(--dui-accent-hover); }
.dsh-app-center-page .dui-btn-subtle,
.dui-root.dui-history-drawer-portaled .dui-btn-subtle { background: var(--dui-bg-subtle); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-btn-subtle:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-btn-subtle:hover:not(:disabled) { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-btn-ghost,
.dui-root.dui-history-drawer-portaled .dui-btn-ghost { background: transparent; color: var(--dui-ink-2); }
.dsh-app-center-page .dui-btn-ghost:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-btn-ghost:hover:not(:disabled) { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-btn-danger,
.dui-root.dui-history-drawer-portaled .dui-btn-danger { background: var(--dui-danger-soft); color: var(--dui-danger); }
.dsh-app-center-page .dui-btn:disabled,
.dui-root.dui-history-drawer-portaled .dui-btn:disabled { opacity: 0.44; cursor: not-allowed; }

.dsh-app-center-page .dui-icon-btn,
.dui-root.dui-history-drawer-portaled .dui-icon-btn {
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
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-icon-btn:hover:not(:disabled),
.dui-root.dui-history-drawer-portaled .dui-icon-btn:hover:not(:disabled) { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
.dsh-app-center-page .dui-icon-btn:disabled,
.dui-root.dui-history-drawer-portaled .dui-icon-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.dsh-app-center-page .dui-icon-btn-sm,
.dui-root.dui-history-drawer-portaled .dui-icon-btn-sm { width: 28px; height: 28px; }
.dsh-app-center-page .dui-icon-btn-xs,
.dui-root.dui-history-drawer-portaled .dui-icon-btn-xs { width: 22px; height: 22px; }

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
.dsh-app-center-page .dui-history-trigger[data-has-unread='true'] {
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  box-shadow: inset 0 0 0 1px var(--dui-accent-ring);
}
.dsh-app-center-page .dui-history-trigger[data-has-unread='true']:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dui-accent) 16%, transparent);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-count { font-size: 11px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
.dsh-app-center-page .dui-history-live-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  white-space: nowrap;
}
.dsh-app-center-page .dui-history-unread-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dui-accent);
  color: var(--dui-on-solid);
  line-height: 1.3;
  white-space: nowrap;
}
.dsh-app-center-page .dui-history-unread-badge .dui-history-unread-dot {
  background: var(--dui-on-solid);
  width: 5px;
  height: 5px;
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-unread-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dui-accent);
  flex: none;
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-running-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
  white-space: nowrap;
}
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-panel {
  display: flex;
  flex-direction: column;
  min-height: 0;
  max-height: inherit;
  height: 100%;
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-drawer-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-drawer-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-drawer-title { font-size: 12.5px; font-weight: 600; color: var(--dui-ink-2); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-controls {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-base);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-box {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-box:focus-within {
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-accent), 0 0 0 3px var(--dui-accent-soft);
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-icon { flex: none; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-search-input::placeholder { color: var(--dui-ink-4); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scopes { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scope-pill {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scope-pill:hover { background: var(--dui-bg-hover); color: var(--dui-ink-1); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-scope-pill[data-active='true'] { background: var(--dui-bg-selected); color: var(--dui-ink-1); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-list { flex: 1; min-height: 0; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 8px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-group { display: flex; flex-direction: column; gap: 2px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-group-head { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px 2px; font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-group-count { font-size: 11px; color: var(--dui-ink-4); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-empty { padding: 22px 12px; text-align: center; font-size: 12.5px; color: var(--dui-ink-3); display: flex; flex-direction: column; align-items: center; gap: 8px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-empty-text { margin: 0; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item { display: flex; align-items: center; gap: 4px; border-radius: var(--dui-radius-sm); transition: background-color var(--dui-dur-fast) var(--dui-ease); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item:hover,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-highlighted='true'] { background: var(--dui-bg-hover); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-active='true'] { background: var(--dui-bg-selected); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-main {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-title-wrap { display: inline-flex; align-items: center; gap: 5px; min-width: 0; flex: 1; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-pin-badge { flex: none; color: var(--dui-accent); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-title { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-active='true'] .dui-history-item-title,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-unread='true'] .dui-history-item-title { font-weight: 600; color: var(--dui-ink-1); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-meta { flex: none; display: inline-flex; align-items: center; gap: 5px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-count { font-size: 10.5px; padding: 1px 5px; border-radius: 999px; background: var(--dui-bg-subtle); color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-time { flex: none; font-size: 11px; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-sub { display: flex; align-items: center; gap: 6px; min-width: 0; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-scope { flex: none; font-size: 11px; color: var(--dui-ink-3); background: var(--dui-bg-subtle); padding: 0 5px; border-radius: 4px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-preview { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item-actions { flex: none; display: inline-flex; align-items: center; gap: 2px; margin-right: 4px; opacity: 0; transition: opacity var(--dui-dur-fast) var(--dui-ease); }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item:hover .dui-history-item-actions,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item:focus-within .dui-history-item-actions,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-active='true'] .dui-history-item-actions,
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-item[data-highlighted='true'] .dui-history-item-actions { opacity: 1; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-rename-row { flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; padding: 4px 6px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-rename-input {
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
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-delete-confirm { flex: none; display: inline-flex; align-items: center; gap: 4px; padding-right: 6px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-more-wrap { padding: 4px 2px 2px; }
:is(.dsh-app-center-page, .dui-root.dui-history-drawer-portaled) .dui-history-more-btn { width: 100%; justify-content: center; }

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
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-app-center-page .dui-user-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.dsh-app-center-page .dui-user-attachment-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 220px;
  height: 22px;
  padding: 0 7px;
  border-radius: 6px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  font-size: 11.5px;
  line-height: 1;
  color: var(--dui-ink-2);
  white-space: nowrap;
}
.dsh-app-center-page .dui-user-bubble-text {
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
.dsh-app-center-page .dui-completion-copy { min-width: 0; flex: 1; }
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
.dsh-app-center-page .dui-md-figure { margin: 4px 0; display: flex; flex-direction: column; align-items: flex-start; gap: 5px; max-width: 100%; }
.dsh-app-center-page .dui-md-figure-frame { position: relative; display: inline-flex; align-items: center; justify-content: center; max-width: 100%; min-width: 120px; min-height: 88px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); overflow: hidden; transition: box-shadow var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-md-figure-frame[data-loaded='true'] { min-width: 0; min-height: 0; background: var(--dui-bg-base); }
.dsh-app-center-page .dui-md-figure-frame[data-interactive='true'] { cursor: zoom-in; }
.dsh-app-center-page .dui-md-figure-frame[data-interactive='true']:hover { box-shadow: inset 0 0 0 1px var(--dui-line-2); }
.dsh-app-center-page .dui-md-img-skeleton { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--dui-ink-4); background: var(--dui-bg-subtle); }
.dsh-app-center-page .dui-md-img { display: block; max-width: 100%; max-height: 460px; width: auto; height: auto; object-fit: contain; opacity: 0; transition: opacity var(--dui-dur) var(--dui-ease); }
.dsh-app-center-page .dui-md-img[data-loaded='true'] { opacity: 1; }
.dsh-app-center-page .dui-md-figcaption { font-size: 12px; line-height: 17px; color: var(--dui-ink-3); max-width: 100%; word-break: break-word; }
.dsh-app-center-page .dui-md-img-inline-wrap { display: inline-flex; align-items: center; vertical-align: middle; max-width: 100%; }
.dsh-app-center-page .dui-md-img-inline { display: inline-block; max-width: 100%; max-height: 220px; width: auto; height: auto; object-fit: contain; border-radius: var(--dui-radius-sm); box-shadow: 0 0 0 1px var(--dui-line-hairline); vertical-align: middle; cursor: zoom-in; }
.dsh-app-center-page .dui-md-img-link .dui-md-img-inline { cursor: pointer; }
.dsh-app-center-page .dui-md-img-inline-skeleton { display: inline-block; width: 28px; height: 20px; border-radius: var(--dui-radius-xs); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); }
.dsh-app-center-page .dui-md-img-fallback { display: inline-flex; align-items: center; gap: 8px; max-width: 100%; padding: 8px 11px; border-radius: var(--dui-radius-md); background: var(--dui-bg-subtle); box-shadow: inset 0 0 0 1px var(--dui-line-hairline); color: var(--dui-ink-3); font-size: 12px; line-height: 17px; }
.dsh-app-center-page .dui-md-img-fallback-inline { padding: 2px 7px; gap: 5px; border-radius: var(--dui-radius-xs); vertical-align: middle; }
.dsh-app-center-page .dui-md-img-fallback-icon { flex: none; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-md-img-fallback-copy { display: flex; flex-direction: column; min-width: 0; }
.dsh-app-center-page .dui-md-img-fallback-text { color: var(--dui-ink-2); font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-md-img-fallback-sub { font-size: 11px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-md-img-retry { flex: none; margin-left: 4px; }
.dui-root.dui-img-lightbox { position: fixed; inset: 0; z-index: 2200; display: flex; align-items: center; justify-content: center; padding: 20px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 54%, transparent); }
.dui-root.dui-img-lightbox .dui-img-lightbox-panel { max-width: min(92vw, 1120px); max-height: 90vh; display: flex; flex-direction: column; border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); box-shadow: 0 0 0 1px var(--dsw-alias-border-l2), 0 18px 46px -8px color-mix(in srgb, var(--dsw-alias-label-primary) 26%, transparent); overflow: hidden; }
.dui-root.dui-img-lightbox .dui-img-lightbox-bar { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 44px; padding: 0 12px 0 14px; border-bottom: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); }
.dui-root.dui-img-lightbox .dui-img-lightbox-title { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.dui-root.dui-img-lightbox .dui-img-lightbox-actions { flex: none; display: inline-flex; align-items: center; gap: 6px; }
.dui-root.dui-img-lightbox .dui-img-lightbox-stage { flex: 1; min-height: 0; overflow: auto; padding: 16px; display: flex; align-items: center; justify-content: center; background: var(--dsw-alias-bg-base); }
.dui-root.dui-img-lightbox .dui-img-lightbox-img { display: block; max-width: 100%; max-height: calc(90vh - 80px); width: auto; height: auto; object-fit: contain; border-radius: 8px; }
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
.dsh-app-center-page .dui-dot,
.dui-root.dui-history-drawer-portaled .dui-dot { width: 6px; height: 6px; border-radius: 999px; background: var(--dui-ink-4); display: inline-block; flex: none; }
.dsh-app-center-page .dui-dot[data-state='ok'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='ok'] { background: var(--dui-success); }
.dsh-app-center-page .dui-dot[data-state='accent'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='accent'] { background: var(--dui-accent); }
.dsh-app-center-page .dui-dot[data-state='warn'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='warn'] { background: var(--dui-warn); }
.dsh-app-center-page .dui-dot[data-state='error'],
.dui-root.dui-history-drawer-portaled .dui-dot[data-state='error'] { background: var(--dui-danger); }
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

/* Unified Global ChatComposer (.dui-composer-*) */
.dsh-app-center-page .dui-composer-dock { flex: none; padding: 6px clamp(12px, 3vw, 24px) 12px; background: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-anchor {
  position: relative;
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
}
.dsh-app-center-page .dui-composer {
  position: relative;
  width: 100%;
}
.dsh-app-center-page .dui-composer-card {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 748px);
  margin: 0 auto;
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dui-bg-composer);
  box-shadow: var(--dui-shadow-composer);
  transition: box-shadow var(--dui-dur) var(--dui-ease), border-color var(--dui-dur-fast) var(--dui-ease);
  overflow: visible;
}
.dsh-app-center-page .dui-composer-card:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-card {
  border-radius: 18px;
  box-shadow: var(--dui-shadow-float);
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-card:focus-within {
  box-shadow: var(--dui-shadow-composer-focus);
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-scroll {
  padding: 14px 16px 6px;
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-textarea {
  min-height: 54px;
  font-size: 14.5px;
  line-height: 22px;
}
.dsh-app-center-page .dui-composer[data-variant='hero'] .dui-composer-row {
  padding: 6px 12px 11px;
}
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  min-height: 44px;
  padding: 6px 8px 6px 12px;
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: none;
}
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-card:focus-within {
  border-color: color-mix(in srgb, var(--dui-accent) 52%, var(--dui-line-1));
  box-shadow: none;
}
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-send {
  width: 28px;
  height: 28px;
}
.dsh-app-center-page .dui-composer-scroll {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 12px 4px;
}
.dsh-app-center-page .dui-composer-leading {
  flex: none;
  display: inline-flex;
  align-items: center;
  padding-top: 2px;
}
.dsh-app-center-page .dui-composer-textarea {
  flex: 1;
  min-width: 0;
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
.dsh-app-center-page .dui-composer-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: nowrap; gap: 10px; padding: 2px 8px 7px 12px; }
.dsh-app-center-page .dui-composer-tools { display: flex; align-items: center; gap: 4px; flex: 1 1 auto; min-width: 0; }
.dsh-app-center-page .dui-composer-trailing { display: flex; align-items: center; gap: 6px; flex: 0 1 auto; min-width: 0; }
.dsh-app-center-page .dui-composer-add-btn {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-add-btn:hover:not(:disabled) {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-composer-add-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-queued-pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  flex: none;
}
.dsh-app-center-page .dui-composer-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}
.dsh-app-center-page .dui-composer-queue-btn {
  appearance: none;
  height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  white-space: nowrap;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease), opacity var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-queue-btn:hover:not(:disabled) {
  background: var(--dui-bg-muted);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-composer-queue-btn:disabled { opacity: 0.42; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-send {
  appearance: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-accent);
  color: var(--dui-on-solid);
  font: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), opacity var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-send:hover:not(:disabled) { background: var(--dui-accent-hover); }
.dsh-app-center-page .dui-composer-send:disabled { opacity: 0.36; cursor: not-allowed; }
.dsh-app-center-page .dui-composer-send-steer-pill {
  width: auto;
  height: 30px;
  padding: 0 10px 0 11px;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
}
.dsh-app-center-page .dui-composer-steer-label { line-height: 1; }
.dsh-app-center-page .dui-composer-send-stop { background: var(--dui-ink-1); color: var(--dui-bg-base); }
.dsh-app-center-page .dui-composer-send-stop:hover:not(:disabled) { background: var(--dui-ink-2); }
.dsh-app-center-page .dui-composer-stop-secondary {
  appearance: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-composer-stop-secondary:hover:not(:disabled) {
  background: var(--dui-bg-muted);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-composer-footer { padding: 6px 12px 9px; }
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-footer { padding: 4px 2px 0; }
.dsh-app-center-page .dui-composer-error { padding: 0 12px 8px; }
.dsh-app-center-page .dui-composer[data-variant='compact-rect'] .dui-composer-error { padding: 0 2px; }
.dsh-app-center-page .dui-composer .dui-voice-capsule-icon {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: transparent;
  color: var(--dui-ink-2);
}
.dsh-app-center-page .dui-composer .dui-voice-capsule-icon:hover {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}

/* Global ModelSelectorPopover (.dui-model-*) */
.dsh-app-center-page .dui-model-selector {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 1 auto;
  min-width: 0;
}
.dsh-app-center-page .dui-model-trigger {
  appearance: none;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dui-radius-sm);
  background: transparent;
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 230px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-model-trigger:hover:not(:disabled),
.dsh-app-center-page .dui-model-trigger[aria-expanded='true'] {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
.dsh-app-center-page .dui-model-trigger:disabled { opacity: 0.45; cursor: not-allowed; }
.dsh-app-center-page .dui-model-trigger-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-model-trigger-effort { flex: none; font-size: 11.5px; font-weight: 400; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-model-trigger-chevron { flex: none; color: var(--dui-ink-3); transition: transform var(--dui-dur-fast) var(--dui-ease); }
.dsh-app-center-page .dui-model-chevron-open { transform: rotate(180deg); }
.dsh-app-center-page .dui-model-popover {
  position: absolute;
  right: 0;
  z-index: 70;
  width: 280px;
  max-width: min(320px, 86vw);
  border-radius: 14px;
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-model-popover[data-placement='above'] { bottom: calc(100% + 6px); }
.dsh-app-center-page .dui-model-popover[data-placement='below'] { top: calc(100% + 6px); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search-icon { flex: none; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 12.5px;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-search::placeholder { color: var(--dui-ink-4); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-list {
  max-height: 248px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-group { display: flex; flex-direction: column; gap: 1px; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option {
  appearance: none;
  width: 100%;
  padding: 7px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease);
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option:hover:not(:disabled) { background: var(--dui-bg-hover); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option[data-selected='true'] { background: var(--dui-bg-selected); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-name { font-size: 12.5px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-desc { font-size: 11.5px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-option-check { flex: none; color: var(--dui-accent); display: inline-flex; align-items: center; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-empty { padding: 14px 10px; text-align: center; font-size: 12px; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-section {
  padding: 8px 10px 9px;
  border-top: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-title { font-size: 11px; font-weight: 500; color: var(--dui-ink-3); }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pills { display: flex; flex-wrap: wrap; gap: 4px; }
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pill {
  appearance: none;
  flex: 1 1 auto;
  min-width: 44px;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: 7px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pill:hover:not(:disabled) {
  background: var(--dui-bg-hover);
  color: var(--dui-ink-1);
}
:is(.dsh-app-center-page, .dui-root.dui-model-popover-portaled) .dui-model-effort-pill[data-active='true'] {
  background: var(--dui-bg-selected);
  color: var(--dui-ink-1);
  box-shadow: inset 0 0 0 1px var(--dui-line-2);
  font-weight: 600;
}

/* Unified VoiceButton (.dui-voice-*) */
.dsh-app-center-page .dui-voice-capsule {
  display: inline-flex;
  align-items: center;
  height: 30px;
  max-width: 240px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  overflow: hidden;
  flex: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease), box-shadow var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-voice-capsule-compact { height: 28px; }
.dsh-app-center-page .dui-voice-capsule-icon { width: 30px; }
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
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dui-danger) 28%, transparent);
}
.dsh-app-center-page .dui-voice-capsule[data-state='unavailable'] { opacity: 0.45; }
.dsh-app-center-page .dui-voice-main {
  appearance: none;
  border: 0;
  height: 100%;
  padding: 0 9px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.dsh-app-center-page .dui-voice-capsule-icon .dui-voice-main { width: 100%; padding: 0; }
.dsh-app-center-page .dui-voice-main:disabled { cursor: not-allowed; }
.dsh-app-center-page .dui-voice-text,
.dsh-app-center-page .dui-voice-hint { overflow: hidden; text-overflow: ellipsis; }
.dsh-app-center-page .dui-voice-cancel {
  appearance: none;
  border: 0;
  width: 24px;
  height: 100%;
  padding: 0;
  background: color-mix(in srgb, var(--dui-accent) 10%, transparent);
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.dsh-app-center-page .dui-voice-cancel:hover { background: color-mix(in srgb, var(--dui-accent) 18%, transparent); }
.dsh-app-center-page .dui-voice-rec-dot { width: 7px; height: 7px; border-radius: 50%; background: currentColor; flex: none; }
.dsh-app-center-page .dui-voice-stop-dot { display: inline-flex; align-items: center; justify-content: center; flex: none; }
.dsh-app-center-page .dui-voice-bars { display: inline-flex; align-items: center; gap: 2px; height: 14px; }
.dsh-app-center-page .dui-voice-bar { width: 2px; border-radius: 999px; background: currentColor; transition: height 80ms var(--dui-ease); }
.dsh-app-center-page .dui-voice-timer { font-size: 11.5px; }

/* CompactChatDock (.dui-compact-dock / .dui-dock-*) */
.dsh-app-center-page .dui-compact-dock { width: 100%; display: flex; flex-direction: column; gap: 8px; }
.dsh-app-center-page .dui-dock-anchor { position: relative; width: 100%; }
.dsh-app-center-page .dui-dock-shell {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 15px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-composer);
  transition: box-shadow var(--dui-dur) var(--dui-ease);
}
.dsh-app-center-page .dui-compact-dock-elevated .dui-dock-shell { box-shadow: var(--dui-shadow-float); }
.dsh-app-center-page .dui-dock-shell:focus-within { box-shadow: var(--dui-shadow-composer-focus); }
.dsh-app-center-page .dui-compact-dock-rect { gap: 6px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-shell,
.dsh-app-center-page .dui-compact-dock-rect.dui-compact-dock-elevated .dui-dock-shell {
  min-height: 44px;
  padding: 6px 8px 6px 10px;
  gap: 4px;
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: none;
  transition: border-color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-shell:focus-within {
  border-color: color-mix(in srgb, var(--dui-accent) 52%, var(--dui-line-1));
  box-shadow: none;
}
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-input-row { align-items: center; min-height: 30px; gap: 6px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-textarea { min-width: 120px; min-height: 22px; padding: 1px 0; font-size: 13px; line-height: 20px; overflow-y: hidden; }
.dsh-app-center-page .dui-compact-dock-rect .dui-composer-send { width: 28px; height: 28px; }
.dsh-app-center-page .dui-compact-dock-rect .dui-dock-response {
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  box-shadow: none;
}
.dsh-app-center-page .dui-compact-dock-rect .dui-trigger-popover[data-placement='below'] {
  position: relative;
  top: auto;
  bottom: auto;
  margin-top: 4px;
  border-radius: var(--dui-radius-md);
  border: 1px solid var(--dui-line-1);
  box-shadow: none;
}

/* Unified Composer Trigger Autocomplete Popover (# / @ / /) */
@keyframes dui-trigger-enter {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.dsh-app-center-page .dui-trigger-popover {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-trigger-popover[data-placement='above'] { bottom: calc(100% + 6px); }
.dsh-app-center-page .dui-trigger-popover[data-placement='below'] { top: calc(100% + 6px); }
.dsh-app-center-page .dui-trigger-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
}
.dsh-app-center-page .dui-trigger-head-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-trigger-char-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: var(--dui-radius-xs);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  flex: none;
}
.dsh-app-center-page .dui-trigger-title { font-size: 11.5px; font-weight: 600; color: var(--dui-ink-2); white-space: nowrap; }
.dsh-app-center-page .dui-trigger-query { font-size: 11.5px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-hint { flex: none; font-size: 11px; color: var(--dui-ink-4); white-space: nowrap; }
.dsh-app-center-page .dui-trigger-list { max-height: 280px; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 6px; }
.dsh-app-center-page .dui-trigger-group { display: flex; flex-direction: column; gap: 1px; }
.dsh-app-center-page .dui-trigger-group-label {
  padding: 4px 10px 3px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}
.dsh-app-center-page .dui-trigger-item {
  appearance: none;
  border: 0;
  width: 100%;
  padding: 7px 10px;
  border-radius: 9px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}
.dsh-app-center-page .dui-trigger-item:hover { background: var(--dui-bg-hover); }
.dsh-app-center-page .dui-trigger-item[data-active='true'] { background: var(--dui-bg-selected); }
.dsh-app-center-page .dui-trigger-item-lead {
  flex: none;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-2);
}
.dsh-app-center-page .dui-trigger-item[data-active='true'] .dui-trigger-item-lead { color: var(--dui-ink-1); }
.dsh-app-center-page .dui-trigger-item-icon { flex: none; }
.dsh-app-center-page .dui-trigger-item-glyph { font-family: var(--dui-font-mono); font-size: 13px; font-weight: 600; line-height: 1; }
.dsh-app-center-page .dui-trigger-item-main { flex: 1 1 auto; min-width: 0; display: flex; align-items: baseline; gap: 6px; overflow: hidden; }
.dsh-app-center-page .dui-trigger-item-label { font-size: 13px; font-weight: 500; color: var(--dui-ink-1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-item-secondary { font-size: 12px; color: var(--dui-ink-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-item-aside { flex: 0 1 auto; max-width: 48%; min-width: 0; display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; margin-left: auto; }
.dsh-app-center-page .dui-trigger-item-meta {
  flex: none;
  font-size: 11px;
  color: var(--dui-ink-3);
  background: var(--dui-bg-subtle);
  padding: 1px 6px;
  border-radius: var(--dui-radius-xs);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-app-center-page .dui-trigger-item-desc { font-size: 12px; line-height: 17px; color: var(--dui-ink-3); text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsh-app-center-page .dui-trigger-empty { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 14px 10px; font-size: 12px; color: var(--dui-ink-3); }

.dsh-app-center-page .dui-dock-input-row { display: flex; align-items: center; gap: 8px; }
.dsh-app-center-page .dui-dock-leading { flex: none; display: inline-flex; align-items: center; }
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
.dsh-app-center-page .dui-dock-footer-right { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-app-center-page .dui-dock-error { margin: 0; padding: 0 2px; font-size: 12px; color: var(--dui-danger); }

.dsh-app-center-page .dui-dock-response {
  padding: 10px 12px;
  border-radius: 13px;
  background: var(--dui-bg-base);
  box-shadow: var(--dui-shadow-popover);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-app-center-page .dui-dock-response-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.dsh-app-center-page .dui-dock-response-title-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dsh-app-center-page .dui-dock-status-icon { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 999px; }
.dsh-app-center-page .dui-dock-status-icon[data-tone='success'] { background: var(--dui-success-soft); color: var(--dui-success); }
.dsh-app-center-page .dui-dock-status-icon[data-tone='danger'] { background: var(--dui-danger-soft); color: var(--dui-danger); }
.dsh-app-center-page .dui-dock-response-title { font-size: 12.5px; font-weight: 600; color: var(--dui-ink-1); }
.dsh-app-center-page .dui-dock-response-body { max-height: 220px; overflow-y: auto; }
.dsh-app-center-page .dui-dock-response-detail { margin: 0; font-size: 12px; color: var(--dui-ink-3); }
.dsh-app-center-page .dui-dock-response-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 6px; }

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

/* Shared dsh-app-center-ui WorkflowDagCanvas compact mode (100% theme tokens) */
.dsh-app-center-hotkey-dag-wrap {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-width: 0;
}

.dsh-app-center-page .dui-dag-compact {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
}

.dsh-app-center-page .dui-dag-compact-connector {
  color: var(--dui-ink-4);
  font-size: 11px;
  line-height: 1;
  flex-shrink: 0;
}

.dsh-app-center-page .dui-dag-compact-col {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-app-center-page .dui-dag-compact-col[data-parallel='true'] {
  padding: 3px 5px;
  border-radius: var(--dui-radius-sm);
  background: var(--dui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
}

.dsh-app-center-page .dui-dag-compact-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 210px;
  height: 22px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 11.5px;
  line-height: 1;
  text-align: left;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), box-shadow var(--dui-dur-fast) var(--dui-ease);
}

.dsh-app-center-page .dui-dag-compact-chip[data-selected='true'] {
  background: var(--dui-accent-soft);
  box-shadow: inset 0 0 0 1px var(--dui-accent);
}

.dsh-app-center-page .dui-dag-compact-chip[data-disabled='true'] {
  opacity: 0.52;
}

.dsh-app-center-page .dui-dag-compact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-3);
  flex-shrink: 0;
}

.dsh-app-center-page .dui-dag-compact-chip[data-tone='accent'] .dui-dag-compact-icon {
  color: var(--dui-accent);
}

.dsh-app-center-page .dui-dag-compact-chip[data-tone='success'] .dui-dag-compact-icon {
  color: var(--dui-success);
}

.dsh-app-center-page .dui-dag-compact-chip[data-tone='warn'] .dui-dag-compact-icon {
  color: var(--dui-warn);
}

.dsh-app-center-page .dui-dag-compact-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-page .dui-dag-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dui-line-2);
  flex-shrink: 0;
}

.dsh-app-center-page .dui-dag-status-dot[data-status='running'] {
  background: var(--dui-accent);
}

.dsh-app-center-page .dui-dag-status-dot[data-status='waiting'] {
  background: var(--dui-warn);
}

.dsh-app-center-page .dui-dag-status-dot[data-status='done'] {
  background: var(--dui-success);
}

.dsh-app-center-page .dui-dag-status-dot[data-status='error'] {
  background: var(--dui-danger);
}

/* ---- Home 2-Tab Navigation (My Apps / Discover) & Explicit Install Confirmation ---- */

.dsh-app-center-home-tabs {
  margin-left: 6px;
}

.dsh-app-center-home-tabs .dsh-app-center-mode-option {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.dsh-app-center-home-tab-count {
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-app-center-discover-view {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-discover-bar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
}

.dsh-app-center-discover-cta-row {
  display: flex;
  justify-content: center;
  margin: -8px 0 -4px;
}

.dsh-app-center-install-modal-app-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-floating-confirm-card {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-floating-confirm-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-floating-confirm-text {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-2);
}

/* ---- Reusable Declarative App Settings Form (AppSettingsForm.tsx) ---- */

.dsh-app-center-settings-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.dsh-app-center-settings-form-compact {
  gap: 12px;
}

.dsh-app-center-settings-form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.dsh-app-center-settings-form-group-title {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  font-weight: 500;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-form-loading,
.dsh-app-center-settings-form-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px 16px;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-settings-row-stack {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}

.dsh-app-center-settings-row-stack > .dsh-app-center-settings-row-info {
  flex: none;
}

.dsh-app-center-settings-control-select {
  min-width: 156px;
  max-width: 240px;
  flex: none;
}

.dsh-app-center-settings-control-num {
  width: 96px;
  flex: none;
  text-align: right;
}

.dsh-app-center-settings-path-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-settings-path-row .dsh-app-center-text-input {
  flex: 1;
  min-width: 0;
}

.dsh-app-center-settings-custom-frame-wrap {
  border-radius: var(--ui-radius-lg);
  overflow: hidden;
  background: var(--ui-bg-base);
  box-shadow: var(--ui-shadow-card);
}

.dsh-app-center-settings-custom-frame {
  display: block;
  width: 100%;
  min-height: 280px;
  border: 0;
  background: var(--ui-bg-base);
}

/* ---- 4-Tab App Detail & Smooth AI Upgrade Banner ---- */

.dsh-app-center-detail-tabs {
  margin-top: 18px;
}

.dsh-app-center-detail-tab-panel {
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dsh-app-center-upgrade-tray {
  background: color-mix(in srgb, var(--ui-accent) 6%, var(--ui-bg-subtle));
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-upgrade-card {
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-app-center-upgrade-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.dsh-app-center-upgrade-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.dsh-app-center-upgrade-title {
  margin: 0;
  font-size: 13.5px;
  line-height: 19px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-upgrade-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 19px;
  color: var(--ui-ink-2);
}

.dsh-app-center-upgrade-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.dsh-app-center-schema-list-card {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-button-danger {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

@media (hover: hover) {
  .dsh-app-center-button-danger:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-danger) 16%, transparent);
  }
}

/* ---- Embedded App View: Upgrade Pill & Uninitialized Onboarding Gate ---- */

.dsh-app-center-embed-upgrade-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px;
  margin-right: 4px;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) ease;
}

@media (hover: hover) {
  .dsh-app-center-embed-upgrade-pill:hover:not(:disabled) {
    background: color-mix(in srgb, var(--ui-accent) 16%, transparent);
  }
}

.dsh-app-center-embed-upgrade-pill:disabled {
  opacity: 0.55;
  cursor: default;
}

.dsh-app-center-embed-gate {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  background: var(--ui-bg-base);
}

.dsh-app-center-embed-gate-tray {
  width: 100%;
  max-width: 440px;
}

.dsh-app-center-embed-gate-card {
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dsh-app-center-embed-gate-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2px;
}

/* ---- Native DSH Plugin Bundle Config (plugins.bundle.config) ---- */

.dsh-app-center-bundle-config {
  height: auto;
  overflow: visible;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 4px 0;
}

/* ---- Onboarding v4: Responsive Scroll Shell + Sticky Footer + Default/Custom + 60s PTC Line + Hi-Fi Ask ---- */

.dsh-app-center-onboarding-shell {
  flex: 1;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-onboarding-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: calc(28px + var(--dsh-frame-top-clearance, 0px)) clamp(16px, 4vw, 32px) 28px;
  box-sizing: border-box;
}

.dsh-app-center-onboarding-footer {
  flex: none;
  border-top: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  padding: 12px clamp(16px, 4vw, 32px);
}

.dsh-app-center-onboarding-footer-inner {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-choice-title-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-app-center-scope-summary-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-scope-checks-card {
  padding: 4px 0;
}

.dsh-app-center-scope-check-row {
  align-items: flex-start;
  padding: 11px 14px;
  border-bottom: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-scope-check-row:last-child {
  border-bottom: 0;
}

.dsh-app-center-scope-check-row input[type='checkbox'] {
  margin-top: 3px;
}

.dsh-app-center-scope-check-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.dsh-app-center-scope-check-label {
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-app-center-scope-check-desc {
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
}

/* Better PTC v4 Shared 60s Vertical Red Line */
.dsh-app-center-ptc-compare-v4 {
  gap: 6px;
}

.dsh-app-center-ptc-deadline-row {
  position: relative;
  height: 18px;
}

.dsh-app-center-ptc-deadline-badge {
  position: absolute;
  left: 56%;
  top: 0;
  transform: translateX(-50%);
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 16px;
  white-space: nowrap;
}

.dsh-app-center-ptc-tracks-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 2px;
}

.dsh-app-center-ptc-deadline-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 56%;
  width: 0;
  border-left: 1.5px dashed var(--ui-danger);
  z-index: 2;
  pointer-events: none;
}

.dsh-app-center-ptc-bar-v4 {
  position: relative;
  z-index: 1;
  gap: 0;
  background: color-mix(in srgb, var(--ui-bg-base) 55%, transparent);
  border-radius: 6px;
}

.dsh-app-center-ptc-bar-v4 .dsh-app-center-ptc-seg {
  border-inline: 1px solid var(--ui-bg-subtle);
}

.dsh-app-center-ptc-bar-v4 .dsh-app-center-ptc-seg-paused {
  justify-content: flex-start;
  padding: 0 10px;
}

/* Better Ask v4 High-Fidelity Interactive Prototype Comparison */
.dsh-app-center-ask-demo-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-ask-demo-tab[data-selected='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  box-shadow: inset 0 0 0 1px var(--ui-accent-ring);
}

.dsh-app-center-ask-demo-radio {
  width: 11px;
  height: 11px;
  border-radius: 999px;
  box-sizing: border-box;
  border: 1.5px solid var(--ui-line-3);
  background: var(--ui-bg-base);
  flex: none;
}

.dsh-app-center-ask-demo-radio[data-selected='true'] {
  border-color: var(--ui-accent);
  border-width: 3.5px;
}

.dsh-app-center-ask-hifi-split {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 8px;
}

.dsh-app-center-ask-hifi-sidebar {
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-app-center-ask-hifi-nav {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 6px;
  border-radius: 5px;
  font-size: 11px;
  line-height: 14px;
  color: var(--ui-ink-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-app-center-ask-hifi-nav-active {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  font-weight: 500;
}

.dsh-app-center-ask-hifi-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ui-line-3);
  flex: none;
}

.dsh-app-center-ask-hifi-dot[data-tone='accent'] {
  background: var(--ui-accent);
}

.dsh-app-center-ask-hifi-main {
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-ask-hifi-main-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-ask-hifi-title {
  font-size: 11.5px;
  line-height: 15px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-ask-hifi-badge {
  flex: none;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  line-height: 14px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
}

.dsh-app-center-ask-hifi-badge[data-tone='success'] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-app-center-ask-hifi-badge[data-tone='warn'] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-app-center-ask-hifi-chart-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
}

.dsh-app-center-ask-hifi-bars {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 28px;
}

.dsh-app-center-ask-hifi-bar {
  width: 8px;
  border-radius: 3px 3px 1px 1px;
  background: color-mix(in srgb, var(--ui-accent) 42%, var(--ui-bg-muted));
}

.dsh-app-center-ask-hifi-bar-peak {
  background: var(--ui-accent);
}

.dsh-app-center-ask-hifi-chart-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1px;
}

.dsh-app-center-ask-hifi-metric {
  font-size: 13px;
  line-height: 16px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-hifi-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-ask-hifi-bento-card {
  border-radius: 7px;
  background: var(--ui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dsh-app-center-ask-hifi-bento-accent {
  box-shadow: inset 0 0 0 1.5px var(--ui-accent);
  background: color-mix(in srgb, var(--ui-accent) 5%, var(--ui-bg-base));
}

.dsh-app-center-ask-hifi-bento-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.dsh-app-center-ask-hifi-kpi {
  font-size: 18px;
  line-height: 22px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-ask-hifi-progress {
  height: 4px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-app-center-ask-hifi-progress > span {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--ui-accent);
}

.dsh-app-center-ask-hifi-tags {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.dsh-app-center-ask-hifi-tag {
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 500;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
}

.dsh-app-center-ask-hifi-tag[data-tone='accent'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-ask-demo-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--ui-line-hairline);
}

/* ---- Agent-Native App Center Hub Home (\u968F\u8BB0 HomeHub Inspired) ---- */

.dsh-app-center-home-scroll {
  padding: 24px clamp(20px, 3.5vw, 40px) 64px;
}

.dsh-app-center-container.dsh-app-center-home-stack {
  max-width: 1080px;
}

.dsh-app-center-home-stack {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.dsh-app-center-topbar-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  font-size: 11px;
  font-weight: 500;
}

.dsh-app-center-hub-running-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-hub-running-pill:hover {
  background: color-mix(in srgb, var(--ui-accent) 16%, transparent);
}

.dsh-app-center-hub-hero {
  width: 100%;
  max-width: 760px;
  margin: 14px auto 2px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-hub-hero-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 4px;
}

.dsh-app-center-hub-hero-title-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 4px 12px 4px 14px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ui-ink-1);
  font: inherit;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-hub-hero-title-btn:hover {
    background: var(--ui-bg-hover);
  }
  .dsh-app-center-hub-hero-title-btn:hover .dsh-app-center-hub-hero-title-cue {
    opacity: 0.9;
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-hub-hero-title {
  margin: 0;
  font-size: 21px;
  line-height: 29px;
  font-weight: 600;
  letter-spacing: -0.022em;
  color: var(--ui-ink-1);
}

.dsh-app-center-hub-hero-title-cue {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-ink-3);
  opacity: 0.55;
  transition:
    transform var(--ui-dur) var(--ui-ease),
    opacity var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-hub-hero-title-btn[data-open='true'] .dsh-app-center-hub-hero-title-cue {
  transform: rotate(180deg);
  opacity: 0.9;
  color: var(--ui-accent);
}

.dsh-app-center-hub-hero-sub {
  margin: 0;
  max-width: 560px;
  font-size: 13px;
  line-height: 19px;
  color: var(--ui-ink-3);
}

.dsh-app-center-hub-composer-wrap {
  width: 100%;
}

/* Elevated Hero Composer Surface (DSH native dark-mode-safe tokens, zero white-glow shadow) */
.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-card,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-card {
  max-width: none;
  border-radius: 16px;
  --dsw-elevation-stroke-color: var(--ui-line-1);
  background: var(--dsw-specific-input-major, color-mix(in srgb, var(--ui-bg-subtle) 85%, var(--ui-bg-base)));
  box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-1));
  transition:
    background-color var(--ui-dur) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-card:hover,
  .dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-card:hover {
    --dsw-elevation-stroke-color: var(--ui-line-2);
    box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-2));
  }
}

.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-card:focus-within,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-card:focus-within {
  --dsw-elevation-stroke-color: color-mix(in srgb, var(--ui-accent) 72%, var(--ui-line-2));
  background: var(--dsw-specific-input-major, var(--ui-bg-subtle));
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--ui-accent) 78%, var(--ui-line-2)),
    0 0 0 3.5px var(--ui-accent-soft),
    var(--dsw-elevation-soft, 0 0 0 1px var(--ui-accent));
}

.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-scroll,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-scroll {
  padding: 16px 18px 8px;
}

.dsh-app-center-page .dsh-app-center-hub-composer-wrap .dui-composer[data-variant='hero'] .dui-composer-row,
.dsh-app-center-page .dsh-app-center-hub-empty-inner .dui-composer[data-variant='hero'] .dui-composer-row {
  padding: 6px 12px 12px 14px;
}

.dsh-app-center-hub-composer-left {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  flex-wrap: nowrap;
}

.dsh-app-center-trigger-pill {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  flex: none;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-trigger-pill:hover:not(:disabled) {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-trigger-pill[data-active='true'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-trigger-pill:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.dsh-app-center-trigger-pill-glyph {
  font-family: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  opacity: 0.8;
}

/* ---- On-Demand Hero Smart Recommendations Drawer (Zero-Bounce Collapse) ---- */

.dsh-app-center-smart-recs-collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  margin-top: -8px;
  transition:
    grid-template-rows var(--ui-dur-collapse) var(--ui-ease),
    opacity var(--ui-dur) var(--ui-ease),
    margin-top var(--ui-dur-collapse) var(--ui-ease),
    visibility 0s linear var(--ui-dur-collapse);
}

.dsh-app-center-smart-recs-collapse[data-open='true'] {
  grid-template-rows: 1fr;
  opacity: 1;
  pointer-events: auto;
  visibility: visible;
  margin-top: -2px;
  transition:
    grid-template-rows var(--ui-dur-collapse) var(--ui-ease),
    opacity var(--ui-dur) var(--ui-ease),
    margin-top var(--ui-dur-collapse) var(--ui-ease),
    visibility 0s linear 0s;
}

.dsh-app-center-smart-recs-inner {
  min-height: 0;
  overflow: hidden;
  padding: 0;
}

.dsh-app-center-smart-recs-collapse[data-open='true'] .dsh-app-center-smart-recs-inner {
  padding: 1px;
}

/* Unified UiBadge & UiRecommendationGrid / UiRecommendationCard inside App Center */
.dsh-app-center-page .dui-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  font-variant-numeric: tabular-nums;
}

.dsh-app-center-page .dui-badge-sm {
  height: 20px;
  padding: 0 7px;
  font-size: 11px;
}

.dsh-app-center-page .dui-badge-md {
  height: 22px;
  padding: 0 8px;
  font-size: 11.5px;
}

.dsh-app-center-page .dui-badge[data-tone='accent'] {
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
}

.dsh-app-center-page .dui-badge[data-tone='success'] {
  background: var(--dui-success-soft);
  color: var(--dui-success);
}

.dsh-app-center-page .dui-badge[data-tone='warning'] {
  background: var(--dui-warn-soft);
  color: var(--dui-warn);
}

.dsh-app-center-page .dui-badge[data-tone='danger'] {
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
}

.dsh-app-center-page .dui-badge-text {
  white-space: nowrap;
}

.dsh-app-center-page .dui-rec-section {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 14px 14px;
  border-radius: var(--ui-radius-xl);
  background: color-mix(in srgb, var(--ui-bg-subtle) 68%, var(--ui-bg-base));
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-page .dui-rec-section-compact {
  padding: 11px 12px 12px;
  gap: 9px;
  border-radius: 14px;
}

.dsh-app-center-page .dui-rec-section[data-variant='list'] {
  padding: 0;
  gap: 6px;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.dsh-app-center-page .dui-rec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
  min-width: 0;
  padding: 0 2px;
}

.dsh-app-center-page .dui-rec-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-title-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 0 1 auto;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-title-icon {
  display: inline-flex;
  align-items: center;
  color: var(--dui-accent);
  flex-shrink: 0;
}

.dsh-app-center-page .dui-rec-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  color: var(--dui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--ui-radius-sm);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
  flex-shrink: 1;
}

.dsh-app-center-page .dui-rec-tabs::-webkit-scrollbar {
  display: none;
}

.dsh-app-center-page .dui-rec-tab {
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
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-tab:hover:not(:disabled):not([data-active='true']) {
    background: var(--dui-bg-hover);
    color: var(--dui-ink-1);
  }
}

.dsh-app-center-page .dui-rec-tab[data-active='true'] {
  background: var(--dui-bg-selected);
  color: var(--dui-ink-1);
}

.dsh-app-center-page .dui-rec-tab-icon {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.dsh-app-center-page .dui-rec-head-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
  white-space: nowrap;
}

.dsh-app-center-page .dui-rec-refresh-btn {
  appearance: none;
  border: 0;
  height: 26px;
  padding: 0 8px;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--dui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-refresh-btn:hover:not(:disabled) {
    background: var(--dui-bg-hover);
    color: var(--dui-ink-1);
  }
}

.dsh-app-center-page .dui-rec-refresh-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.dsh-app-center-page .dui-rec-refresh-btn:disabled {
  opacity: 0.56;
  cursor: not-allowed;
}

.dsh-app-center-page .dui-rec-close-btn {
  appearance: none;
  flex: none;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: transparent;
  color: var(--dui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-close-btn:hover {
    background: var(--dui-bg-hover);
    color: var(--dui-ink-1);
  }
}

.dsh-app-center-page .dui-rec-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@container (max-width: 520px) {
  .dsh-app-center-page .dui-rec-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}

.dsh-app-center-page .dui-rec-card {
  appearance: none;
  border: 0;
  width: 100%;
  min-width: 0;
  padding: 12px 13px;
  border-radius: var(--ui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline), var(--ui-shadow-xs);
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 7px;
  cursor: pointer;
  transition:
    box-shadow 150ms var(--ui-ease),
    background-color 150ms var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) {
    box-shadow:
      inset 0 0 0 1px var(--ui-line-2),
      0 4px 14px -6px color-mix(in srgb, var(--ui-ink-1) 10%, transparent);
  }
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) .dui-rec-card-cta {
    color: var(--dui-accent);
  }
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) .dui-rec-card-cta-arrow {
    transform: translateX(2px);
  }
  .dsh-app-center-page .dui-rec-card:hover:not(:disabled) .dui-rec-card-arrow {
    opacity: 1;
    color: var(--dui-accent);
    transform: translateX(0);
  }
}

.dsh-app-center-page .dui-rec-card:active:not(:disabled) {
  transform: scale(0.992);
}

.dsh-app-center-page .dui-rec-card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-card-icon {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-2);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='accent'] {
  background: var(--dui-accent-soft);
  color: var(--dui-accent);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='success'] {
  background: var(--dui-success-soft);
  color: var(--dui-success);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='warning'] {
  background: var(--dui-warn-soft);
  color: var(--dui-warn);
}

.dsh-app-center-page .dui-rec-card-icon[data-tone='danger'] {
  background: var(--dui-danger-soft);
  color: var(--dui-danger);
}

.dsh-app-center-page .dui-rec-card-category-label {
  font-size: 11.5px;
  font-weight: 500;
  line-height: 16px;
  color: var(--dui-ink-3);
  white-space: nowrap;
  flex-shrink: 0;
}

.dsh-app-center-page .dui-rec-card-chip {
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--dui-bg-subtle);
  color: var(--dui-ink-3);
  font-size: 10.5px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 130px;
  margin-left: auto;
}

.dsh-app-center-page .dui-rec-card-arrow {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  color: var(--dui-ink-3);
  opacity: 0;
  transform: translateX(-3px);
  flex-shrink: 0;
  transition:
    opacity var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-page .dui-rec-card-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-page .dui-rec-card-title {
  font-size: 13px;
  font-weight: 580;
  line-height: 18px;
  color: var(--dui-ink-1);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-card-desc {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--dui-ink-3);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-page .dui-rec-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
  margin-top: auto;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-card-meta {
  font-size: 11px;
  line-height: 15px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-app-center-page .dui-rec-card-cta {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dui-ink-3);
  white-space: nowrap;
  flex-shrink: 0;
  transition: color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-page .dui-rec-card-cta-arrow {
  display: inline-flex;
  align-items: center;
  transition: transform var(--ui-dur-fast) var(--ui-ease);
}

@keyframes dsh-app-center-rec-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.dsh-app-center-page .dui-rec-skeleton {
  padding: 11px 12px;
  border-radius: var(--ui-radius-lg);
  background: var(--dui-bg-base);
  box-shadow: var(--ui-shadow-card);
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 104px;
}

.dsh-app-center-page .dui-rec-skeleton-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dsh-app-center-page .dui-rec-skeleton-icon,
.dsh-app-center-page .dui-rec-skeleton-pill,
.dsh-app-center-page .dui-rec-skeleton-title,
.dsh-app-center-page .dui-rec-skeleton-line,
.dsh-app-center-page .dui-rec-skeleton-foot {
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--dui-bg-subtle) 25%,
    var(--dui-bg-muted) 50%,
    var(--dui-bg-subtle) 75%
  );
  background-size: 200% 100%;
  animation: dsh-app-center-rec-shimmer 1.4s var(--ui-ease) infinite;
}

.dsh-app-center-page .dui-rec-skeleton-icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
}

.dsh-app-center-page .dui-rec-skeleton-pill {
  width: 60px;
  height: 18px;
  border-radius: 999px;
}

.dsh-app-center-page .dui-rec-skeleton-title {
  width: 72%;
  height: 15px;
}

.dsh-app-center-page .dui-rec-skeleton-line {
  width: 92%;
  height: 12px;
}

.dsh-app-center-page .dui-rec-skeleton-foot {
  width: 44%;
  height: 11px;
  margin-top: auto;
}

.dsh-app-center-smart-recs {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 12px 12px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 72%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-smart-recs-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-smart-recs-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  min-width: 0;
}

.dsh-app-center-smart-rec-tab {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 25px;
  padding: 0 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-ink-3);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-smart-rec-tab:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-smart-rec-tab[data-active='true'] {
  background: var(--ui-bg-selected);
  color: var(--ui-ink-1);
}

.dsh-app-center-smart-rec-solo-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ink-2);
}

.dsh-app-center-smart-rec-close {
  appearance: none;
  flex: none;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    color var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-smart-rec-close:hover {
    background: var(--ui-bg-hover);
    color: var(--ui-ink-1);
  }
}

.dsh-app-center-smart-recs-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsh-app-center-smart-rec-card {
  appearance: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: color-mix(in srgb, var(--ui-bg-base) 74%, var(--ui-bg-subtle));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
  color: var(--ui-ink-1);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur-fast) var(--ui-ease),
    transform var(--ui-dur-fast) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-smart-rec-card:hover {
    background: color-mix(in srgb, var(--ui-bg-subtle) 82%, var(--ui-bg-base));
    box-shadow: 0 0 0 1px var(--ui-line-1);
    transform: translateY(-1px);
  }
  .dsh-app-center-smart-rec-card:hover .dsh-app-center-smart-rec-arrow {
    opacity: 1;
    transform: translate(1px, -1px);
  }
}

.dsh-app-center-smart-rec-card-top {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.dsh-app-center-smart-rec-icon {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-app-center-smart-rec-icon[data-category='compose'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-smart-rec-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-smart-rec-badge {
  flex: 0 1 auto;
  max-width: 112px;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  font-size: 11px;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-app-center-smart-rec-arrow {
  flex: none;
  color: var(--ui-ink-3);
  opacity: 0;
  transition: opacity var(--ui-dur-fast) var(--ui-ease), transform var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-smart-rec-desc {
  margin: 0;
  font-size: 12px;
  line-height: 17px;
  color: var(--ui-ink-3);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.dsh-app-center-hub-quiet-hint {
  font-size: 12px;
  color: var(--ui-ink-4);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  user-select: none;
}

/* Zero inner textarea focus outline (outer composer card uses :focus-within) */
.dsh-app-center-page .dui-composer-textarea:focus,
.dsh-app-center-page .dui-composer-textarea:focus-visible {
  outline: none;
  box-shadow: none;
}

/* ---- Segmented Tabs Bar (\u5DF2\u5B89\u88C5 | \u53D1\u73B0 + Contextual Search) ---- */

.dsh-app-center-home-tabs-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-top: 12px;
  border-top: 1px solid var(--ui-line-hairline);
}

.dsh-app-center-segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--ui-line-hairline);
  user-select: none;
}

.dsh-app-center-segmented-tab {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 12px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-app-center-segmented-tab:hover {
  color: var(--ui-ink-1);
}

.dsh-app-center-segmented-tab:active {
  transform: scale(0.985);
}

.dsh-app-center-segmented-tab[data-active='true'] {
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  box-shadow: var(--ui-shadow-xs), 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-segmented-count {
  font-size: 11.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-segmented-tab[data-active='true'] .dsh-app-center-segmented-count {
  color: var(--ui-ink-2);
}

/* ---- Installed Empty State ---- */

.dsh-app-center-installed-empty {
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.dsh-app-center-installed-empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-installed-empty-desc {
  margin: 0;
  max-width: 440px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ink-3);
}

.dsh-app-center-installed-empty-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

/* ---- Discover Tab: 6 Official Flagship Cards (3-Col Equal-Height) + External Import ---- */

.dsh-app-center-discover-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
  container-type: inline-size;
  container-name: home-grid;
}

.dsh-app-center-discover-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.dsh-app-center-discover-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.dsh-app-center-discover-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ui-ink-1);
}

.dsh-app-center-discover-sub {
  margin: 2px 0 0;
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-discover-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}

.dsh-app-center-discover-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px 16px 12px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 78%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
  transition:
    background-color var(--ui-dur-fast) var(--ui-ease),
    box-shadow var(--ui-dur) var(--ui-ease),
    transform var(--ui-dur) var(--ui-ease);
}

@media (hover: hover) {
  .dsh-app-center-discover-card:hover {
    background: var(--ui-bg-subtle);
    --dsw-elevation-stroke-color: var(--ui-line-1);
    box-shadow: var(--dsw-elevation-soft, 0 0 0 1px var(--ui-line-1));
    transform: translateY(-1px);
  }
}

.dsh-app-center-discover-card-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.dsh-app-center-discover-ver {
  font-size: 11px;
  color: var(--ui-ink-3);
  flex: none;
}

.dsh-app-center-discover-status {
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  flex: none;
}

.dsh-app-center-discover-status[data-tone='installed'] {
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
}

.dsh-app-center-discover-status[data-tone='update'] {
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-app-center-discover-foot {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--ui-line-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-app-center-discover-actions {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}

@container home-grid (max-width: 920px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-discover-grid,
  .dsh-app-center-starter-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container home-grid (max-width: 580px) {
  .dsh-app-center-app-grid,
  .dsh-app-center-discover-grid,
  .dsh-app-center-starter-grid {
    grid-template-columns: 1fr;
  }
}

.dsh-app-center-import-card {
  border-radius: 14px;
  background: color-mix(in srgb, var(--ui-bg-subtle) 64%, var(--ui-bg-base));
  box-shadow: 0 0 0 1px var(--ui-line-hairline);
}

.dsh-app-center-import-banner {
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}

.dsh-app-center-import-banner-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.dsh-app-center-import-banner-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-app-center-import-banner-desc {
  margin: 0;
  font-size: 12.5px;
  color: var(--ui-ink-3);
}

.dsh-app-center-import-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.dsh-app-center-import-source-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-size: 11.5px;
}

/* ---- Full-Width Immersive Hub Workspace + Collapsible History Sidebar ---- */

.dsh-app-center-hub-workspace {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--ui-bg-base);
}

.dsh-app-center-hub-sidebar {
  flex: none;
  width: 268px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--ui-line-hairline);
  background: var(--ui-bg-base);
  overflow: hidden;
}

.dsh-app-center-hub-sidebar-inner {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.dsh-app-center-hub-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dsh-app-center-hub-empty-stage {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px clamp(18px, 4vw, 36px) 48px;
}

.dsh-app-center-hub-empty-inner {
  width: 100%;
  max-width: 740px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.dsh-app-center-button-icon[data-active='true'] {
  background: var(--ui-bg-selected);
  color: var(--ui-ink-1);
}

/* ---- Portaled ComposerTriggerPopover on document.body (DSH Host Tokens ONLY) ---- */

.dsh-app-center-trigger-app-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 5px;
  overflow: hidden;
  flex: none;
}

.dsh-app-center-trigger-app-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ---- Shared DSH Host Token Bridge for All Portaled dsh-app-center-ui Overlays ---- */

.dui-root.dui-trigger-popover-portaled,
.dui-root.dui-history-drawer-portaled,
.dui-root.dui-ui-select-menu-portaled,
.dui-root.dui-model-popover-portaled {
  --dui-font-sans: var(--dsw-font-family, inherit);
  --dui-font-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace;
  --dui-base-size: 13.5px;
  --dui-base-leading: 20px;
  --dui-control-h: 32px;
  --dui-control-sm-h: 28px;
  --dui-radius-xs: 5px;
  --dui-radius-sm: 8px;
  --dui-radius-md: 10px;
  --dui-radius-lg: 12px;
  --dui-radius-xl: 14px;
  --dui-dur-fast: 110ms;
  --dui-dur: 160ms;
  --dui-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dui-bg-canvas: var(--dsw-alias-bg-layer-0, var(--dsw-alias-bg-layer-1));
  --dui-bg-base: var(--dsw-alias-bg-layer-1);
  --dui-bg-subtle: var(--dsw-alias-bg-module-platform);
  --dui-bg-muted: var(--dsw-alias-bg-module-platform);
  --dui-bg-hover: var(--dsw-alias-interactive-bg-hover);
  --dui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--dsw-alias-bg-module-platform));
  --dui-ink-1: var(--dsw-alias-label-primary);
  --dui-ink-2: var(--dsw-alias-label-secondary);
  --dui-ink-3: var(--dsw-alias-label-tertiary);
  --dui-ink-4: var(--dsw-alias-label-quaternary, var(--dsw-alias-label-tertiary));
  --dui-border: var(--dsw-alias-border-l1);
  --dui-line-hairline: var(--dsw-alias-border-l1);
  --dui-line-1: var(--dsw-alias-border-l2);
  --dui-line-2: var(--dsw-alias-border-l3, var(--dsw-alias-border-l2));
  --dui-accent: var(--dsw-alias-state-business-primary);
  --dui-accent-hover: var(--dsw-alias-state-business-hover, var(--dsw-alias-state-business-primary));
  --dui-accent-soft: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);
  --dui-on-solid: var(--dsw-alias-label-solid-primary, var(--dsw-alias-bg-layer-1));
  --dui-success: var(--dsw-alias-state-success-primary, var(--dsw-alias-state-business-primary));
  --dui-warn: var(--dsw-alias-state-warning-primary, var(--dsw-alias-label-secondary));
  --dui-danger: var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary));
  --dui-danger-soft: color-mix(in srgb, var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary)) 12%, transparent);
  --dui-shadow-popover: 0 0 0 1px var(--dsw-alias-border-l2), var(--dsw-elevation-prominent, 0 10px 26px -12px color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent));
  box-sizing: border-box;
  border: 1px solid var(--dui-line-1);
  background: var(--dui-bg-base);
  color: var(--dui-ink-1);
  box-shadow: var(--dui-shadow-popover);
  font-family: var(--dui-font-sans);
  font-size: var(--dui-base-size);
  line-height: var(--dui-base-leading);
}

.dui-root.dui-trigger-popover-portaled *,
.dui-root.dui-trigger-popover-portaled *::before,
.dui-root.dui-trigger-popover-portaled *::after,
.dui-root.dui-history-drawer-portaled *,
.dui-root.dui-history-drawer-portaled *::before,
.dui-root.dui-history-drawer-portaled *::after,
.dui-root.dui-ui-select-menu-portaled *,
.dui-root.dui-ui-select-menu-portaled *::before,
.dui-root.dui-ui-select-menu-portaled *::after,
.dui-root.dui-model-popover-portaled *,
.dui-root.dui-model-popover-portaled *::before,
.dui-root.dui-model-popover-portaled *::after {
  box-sizing: border-box;
}

.dui-root.dui-trigger-popover-portaled {
  z-index: 99995;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-history-drawer-portaled {
  position: fixed;
  right: auto;
  z-index: 99990;
  width: min(340px, calc(100vw - 24px));
  max-height: min(460px, 72vh);
  display: flex;
  flex-direction: column;
  border-radius: var(--dui-radius-lg);
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-model-popover-portaled {
  position: fixed;
  right: auto;
  top: auto;
  bottom: auto;
  z-index: 99999;
  width: 280px;
  max-width: calc(100vw - 16px);
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  animation: dui-trigger-enter var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-ui-select-menu-portaled {
  position: fixed;
  z-index: 99999;
  max-width: min(340px, calc(100vw - 16px));
  overflow-y: auto;
  padding: 5px;
  border-radius: var(--dui-radius-md);
  display: flex;
  flex-direction: column;
  gap: 2px;
  user-select: none;
  -webkit-user-select: none;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--dui-line-hairline);
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-group:first-child {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-group-label {
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
  -webkit-user-select: none;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
  transition: background-color var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option:hover:not(:disabled),
.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option:focus-visible,
.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option[data-active='true'] {
  outline: none;
  background: var(--dui-bg-hover);
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option[data-selected='true'] {
  background: var(--dui-bg-selected);
  font-weight: 500;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-desc {
  font-size: 11.5px;
  line-height: 16px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-ui-select-menu-portaled .dui-ui-select-option-check {
  flex: none;
  color: var(--dui-accent);
  display: inline-flex;
  align-items: center;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dui-line-hairline);
  background: var(--dui-bg-subtle);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-char-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: var(--dui-radius-xs);
  background: var(--dui-bg-base);
  box-shadow: inset 0 0 0 1px var(--dui-line-hairline);
  color: var(--dui-ink-2);
  font-family: var(--dui-font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  flex: none;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-title {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dui-ink-2);
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-query {
  font-size: 11.5px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-hint {
  flex: none;
  font-size: 11px;
  color: var(--dui-ink-4);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-list {
  flex: 1;
  min-height: 0;
  max-height: 280px;
  overflow-y: auto;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-group-label {
  padding: 4px 10px 3px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--dui-ink-3);
  user-select: none;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item {
  appearance: none;
  border: 0;
  width: 100%;
  padding: 7px 10px;
  border-radius: 9px;
  background: transparent;
  color: var(--dui-ink-1);
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  transition: background-color var(--dui-dur-fast) var(--dui-ease), color var(--dui-dur-fast) var(--dui-ease);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item:hover {
  background: var(--dui-bg-hover);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item[data-active='true'] {
  background: var(--dui-bg-selected);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-lead {
  flex: none;
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dui-ink-2);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item[data-active='true'] .dui-trigger-item-lead {
  color: var(--dui-ink-1);
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-icon {
  flex: none;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-glyph {
  font-family: var(--dui-font-mono);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--dui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-secondary {
  font-size: 12px;
  color: var(--dui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-aside {
  flex: 0 1 auto;
  max-width: 48%;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-left: auto;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-meta {
  flex: none;
  font-size: 11px;
  color: var(--dui-ink-3);
  background: var(--dui-bg-subtle);
  padding: 1px 6px;
  border-radius: var(--dui-radius-xs);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-item-desc {
  font-size: 12px;
  line-height: 17px;
  color: var(--dui-ink-3);
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dui-root.dui-trigger-popover-portaled .dui-trigger-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 14px 10px;
  font-size: 12px;
  color: var(--dui-ink-3);
}

@media (max-width: 840px) {
  .dsh-app-center-hub-sidebar {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 30;
    width: min(296px, 84vw);
    box-shadow: var(--ui-shadow-card-hover);
  }
}

@media (max-width: 760px) {
  .dsh-app-center-starter-grid,
  .dsh-app-center-smart-recs-grid,
  .dsh-app-center-builtin-grid,
  .dsh-app-center-ask-split,
  .dsh-app-center-ask-option-grid,
  .dsh-app-center-ask-hifi-bento,
  .dsh-app-center-display-grid,
  .dsh-app-center-field-grid-2 {
    grid-template-columns: 1fr;
  }
  .dsh-app-center-hub-quiet-hint {
    display: none;
  }
  .dsh-app-center-ask-hifi-split {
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
  .dsh-app-center-page *::after,
  .dui-root.dui-trigger-popover-portaled,
  .dui-root.dui-trigger-popover-portaled *,
  .dui-root.dui-history-drawer-portaled,
  .dui-root.dui-history-drawer-portaled *,
  .dui-root.dui-ui-select-menu-portaled,
  .dui-root.dui-ui-select-menu-portaled *,
  .dui-root.dui-model-popover-portaled,
  .dui-root.dui-model-popover-portaled * {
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

// src/client/app-plugin-client.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function AppBundleConfigEntry({
  view,
  t: slotT,
  useStore,
  api,
  appId,
  packageName,
  title,
  openAppDetail,
  openApp,
  openUpgradeBuildSession
}) {
  const t = useCallback3(
    (key, params) => slotT(key, params),
    [slotT]
  );
  const app = useStore(
    (s) => s.apps.find((item) => item.id === appId || item.packageName === packageName)
  );
  const [busyKey, setBusyKey] = useState3(null);
  const [statusNotice, setStatusNotice] = useState3(
    null
  );
  const handleNotify = useCallback3((kind, text) => {
    setStatusNotice({ kind, text });
  }, []);
  if (view === "summary") {
    return /* @__PURE__ */ jsx4("span", { children: app ? `${app.name} \xB7 v${app.version}` : title || packageName });
  }
  if (!app) {
    return /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-page dsh-app-center-bundle-config", "data-app-center": "bundle-config", children: [
      /* @__PURE__ */ jsx4("style", { children: CSS }),
      /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-card", children: /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row", children: [
        /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row-info", children: [
          /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-title", children: title || packageName }),
          /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("bundleConfigAppNotSynced") })
        ] }),
        /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-pill", children: t("bundleConfigStatusNotReady") })
      ] }) }),
      /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-row-config-foot", children: /* @__PURE__ */ jsxs4(
        "button",
        {
          type: "button",
          className: "dsh-app-center-full-cta-btn",
          onClick: () => openAppDetail(appId),
          children: [
            /* @__PURE__ */ jsxs4("span", { className: "dsh-app-center-full-cta-lead", children: [
              /* @__PURE__ */ jsx4(SlidersIcon, { size: 15 }),
              /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-full-cta-label", children: t("bundleConfigOpenFullSettings") })
            ] }),
            /* @__PURE__ */ jsx4(ChevronRightIcon, { size: 15, className: "dsh-app-center-full-cta-arrow" })
          ]
        }
      ) })
    ] });
  }
  const iconUrl = resolveAppIconUrl(app);
  const isFloatingOnly = app.displayMode === "floating" && !app.hasMainView;
  const pendingUpgrade = app.pendingUpgrade && !app.pendingUpgrade.dismissed ? app.pendingUpgrade : null;
  const handleDisplayMode = async (nextMode) => {
    if (app.displayMode === nextMode || busyKey !== null) return;
    setBusyKey(`mode:${nextMode}`);
    setStatusNotice(null);
    try {
      await api.updateAppMeta({ appId: app.id, displayMode: nextMode });
      await api.refreshState(true);
      setStatusNotice({ kind: "status", text: t("detailDisplayModeSaved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatusNotice({
        kind: "error",
        text: formatText(t, "detailDisplayModeSaveError", { error: msg })
      });
    } finally {
      setBusyKey(null);
    }
  };
  const handleCuaPolicy = async (nextPolicy) => {
    if ((app.cuaPolicy ?? "ask") === nextPolicy || busyKey !== null) return;
    setBusyKey(`cua:${nextPolicy}`);
    setStatusNotice(null);
    try {
      await api.updateCapabilities({
        appId: app.id,
        capabilities: app.capabilities,
        cuaPolicy: nextPolicy
      });
      await api.refreshState(true);
      setStatusNotice({ kind: "status", text: t("detailCuaPolicySaved") });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatusNotice({
        kind: "error",
        text: formatText(t, "detailCuaPolicySaveError", { error: msg })
      });
    } finally {
      setBusyKey(null);
    }
  };
  const handleStartUpgrade = async () => {
    if (busyKey !== null) return;
    setBusyKey("upgrade");
    setStatusNotice(null);
    try {
      const res = await api.startUpgradeApp({ appId: app.id });
      openUpgradeBuildSession(app.id, app.name, res.sessionId);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatusNotice({
        kind: "error",
        text: formatText(t, "detailUpgradeError", { error: msg })
      });
    } finally {
      setBusyKey(null);
    }
  };
  return /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-page dsh-app-center-bundle-config", "data-app-center": "bundle-config", children: [
    /* @__PURE__ */ jsx4("style", { children: CSS }),
    /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-card", children: [
      /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row", children: [
        /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-row-lead", children: [
          /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-squircle dsh-app-center-squircle-sm", "aria-hidden": "true", children: iconUrl ? /* @__PURE__ */ jsx4("img", { src: iconUrl, alt: "" }) : /* @__PURE__ */ jsx4(AppFallbackIcon, { size: 18 }) }),
          /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row-info", children: [
            /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row-title-line", children: [
              /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-settings-row-title", children: app.name }),
              /* @__PURE__ */ jsxs4("span", { className: "dsh-app-center-pill dsh-app-center-num", children: [
                "v",
                app.version
              ] }),
              /* @__PURE__ */ jsx4(
                "span",
                {
                  className: "dsh-app-center-pill",
                  "data-tone": app.running ? "business" : "success",
                  children: app.running ? t("runningBadge") : t("bundleConfigStatusInstalled")
                }
              )
            ] }),
            /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-desc", children: app.description || t("noDescription") })
          ] })
        ] }),
        /* @__PURE__ */ jsxs4(
          "button",
          {
            type: "button",
            className: "dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm",
            onClick: () => openApp(app),
            children: [
              app.displayMode === "floating" ? /* @__PURE__ */ jsx4(FloatingPanelIcon, { size: 12 }) : /* @__PURE__ */ jsx4(PlayIcon, { size: 11 }),
              /* @__PURE__ */ jsx4("span", { children: app.displayMode === "floating" ? t("summonApp") : t("bundleConfigOpenApp") })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row", children: [
        /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row-info", children: [
          /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-title", children: t("bundleConfigDisplayModeLabel") }),
          /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: isFloatingOnly ? t("displayModeFloatingHint") : t("detailDisplayModeRowDesc") })
        ] }),
        isFloatingOnly ? /* @__PURE__ */ jsxs4("span", { className: "dsh-app-center-pill", "data-tone": "business", children: [
          /* @__PURE__ */ jsx4(FloatingPanelIcon, { size: 11 }),
          /* @__PURE__ */ jsx4("span", { children: app.primaryShortcut ? `${t("bundleConfigFloatingBadge")} \xB7 ${app.primaryShortcut}` : t("bundleConfigFloatingBadge") })
        ] }) : /* @__PURE__ */ jsx4(
          "div",
          {
            className: "dsh-app-center-mode-switch",
            role: "group",
            "aria-label": t("bundleConfigDisplayModeLabel"),
            children: ["sidebar", "app", "both"].map((option) => {
              const disabledOption = !app.hasMainView && option !== "app";
              return /* @__PURE__ */ jsx4(
                "button",
                {
                  type: "button",
                  className: "dsh-app-center-mode-option",
                  "aria-pressed": app.displayMode === option,
                  disabled: busyKey !== null || disabledOption,
                  onClick: () => void handleDisplayMode(option),
                  children: t(`displayModeShort_${option}`)
                },
                option
              );
            })
          }
        )
      ] }),
      app.capabilities?.cua === true && /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row", children: [
        /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-row-lead", children: [
          /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-row-badge", "data-tone": "warning", "aria-hidden": "true", children: /* @__PURE__ */ jsx4(MonitorIcon, { size: 14 }) }),
          /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-settings-row-info", children: [
            /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-title", children: t("detailCuaPolicyTitle") }),
            /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap", children: t("detailCuaPolicyDesc") })
          ] })
        ] }),
        /* @__PURE__ */ jsx4(
          "div",
          {
            className: "dsh-app-center-mode-switch",
            role: "group",
            "aria-label": t("detailCuaPolicyTitle"),
            children: ["allow_always", "ask", "deny"].map((option) => /* @__PURE__ */ jsx4(
              "button",
              {
                type: "button",
                className: "dsh-app-center-mode-option",
                "aria-pressed": (app.cuaPolicy ?? "ask") === option,
                disabled: busyKey !== null,
                onClick: () => void handleCuaPolicy(option),
                children: t(`detailCuaPolicy_${option}`)
              },
              option
            ))
          }
        )
      ] })
    ] }),
    pendingUpgrade && /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-tray", children: /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-tray-inner dsh-app-center-upgrade-card", children: /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-upgrade-head", children: [
      /* @__PURE__ */ jsxs4("div", { className: "dsh-app-center-upgrade-title-row", children: [
        /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-row-badge", "data-tone": "business", "aria-hidden": "true", children: /* @__PURE__ */ jsx4(ArrowUpCircleIcon, { size: 14 }) }),
        /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-upgrade-title dsh-app-center-num", children: formatText(t, "detailUpgradeTitle", {
          fromVersion: pendingUpgrade.fromVersion,
          toVersion: pendingUpgrade.toVersion
        }) })
      ] }),
      /* @__PURE__ */ jsxs4(
        "button",
        {
          type: "button",
          className: "dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm",
          disabled: busyKey !== null,
          onClick: () => void handleStartUpgrade(),
          children: [
            busyKey === "upgrade" ? /* @__PURE__ */ jsx4(QuietSpinner, { size: 12 }) : /* @__PURE__ */ jsx4(GitMergeIcon, { size: 12 }),
            /* @__PURE__ */ jsx4("span", { children: busyKey === "upgrade" ? t("detailUpgradeAiMerging") : t("detailUpgradeAiMerge") })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsx4(
      AppSettingsForm,
      {
        api,
        appId: app.id,
        schema: app.settingsSchema,
        settingsEntry: app.settingsEntry,
        embedUrl: app.embedUrl,
        t,
        compact: true,
        onNotify: handleNotify
      }
    ),
    statusNotice && /* @__PURE__ */ jsx4(
      "p",
      {
        className: "dsh-app-center-notice",
        "data-kind": statusNotice.kind,
        role: statusNotice.kind === "error" ? "alert" : "status",
        children: statusNotice.text
      }
    ),
    /* @__PURE__ */ jsx4("div", { className: "dsh-app-center-row-config-foot", children: /* @__PURE__ */ jsxs4(
      "button",
      {
        type: "button",
        className: "dsh-app-center-full-cta-btn",
        onClick: () => openAppDetail(app.id),
        children: [
          /* @__PURE__ */ jsxs4("span", { className: "dsh-app-center-full-cta-lead", children: [
            /* @__PURE__ */ jsx4(SlidersIcon, { size: 15 }),
            /* @__PURE__ */ jsx4("span", { className: "dsh-app-center-full-cta-label", children: t("bundleConfigOpenFullSettings") })
          ] }),
          /* @__PURE__ */ jsx4(ChevronRightIcon, { size: 15, className: "dsh-app-center-full-cta-arrow" })
        ]
      }
    ) })
  ] });
}
function defineAppPluginClient(options) {
  return {
    name: options.packageName,
    inject: ["slots", "locale"],
    apply(ctx) {
      if (typeof document === "undefined" || document.documentElement.dataset.platform !== "darwin") {
        return;
      }
      if (typeof ctx.inject === "function") {
        ctx.inject(["appCenterClient"], (acCtx) => {
          const client = getClientService(acCtx, "appCenterClient");
          if (client && typeof client.registerAppPluginBundleConfig === "function") {
            acCtx.effect(
              () => client.registerAppPluginBundleConfig(options),
              `${options.packageName}: bundle config`
            );
          }
        });
      }
    }
  };
}
export {
  AppBundleConfigEntry,
  defineAppPluginClient
};
/*! Bundled license information:

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
