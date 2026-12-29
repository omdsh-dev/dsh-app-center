# `dsh-app-center-ui`

Unified production UI design tokens and reusable React / Vanilla Browser components for DSH App Center and DSH APPs, built strictly on `/uiux-design` principles.

## Exports

- `dsh-app-center-ui`: React components (`AgentOutputView`, `CompactChatDock`, `QuickEditOverlay`, `ResizablePanel`, `ResizeHandle`, `MarkdownRich`, `TimelineView`, `VoiceButton`) + hooks/parsers (`useResizableWidth`, `clampWidth`, `parseRichMarkdown`, `parseInlineTokens`, `extractVisualFences`, `extractCitations`, `parseTimelineData`, `measureTimelineTasks`, `computeAnnotationRegion`).
- `dsh-app-center-ui/styles.css`: Unified `--dui-*` design tokens mapped cleanly to DSH `--dsw-alias-*` host tokens with cool porcelain light & pure graphite dark fallbacks.
- `dsh-app-center-ui/browser`: Standalone browser bundle exposing `window.DSHAppUI` (`mountAgentOutputView`, `mountCompactChatDock`, `mountQuickEditOverlay`, `mountResizablePanel`, `mountTimelineView`, `mountMarkdownRich`, `mountVoiceButton`, `useResizableWidth`, `Components.{ResizablePanel,ResizeHandle,...}`) for vanilla HTML APPs with zero React setup.

## Usage

```tsx
import 'dsh-app-center-ui/styles.css'
import { AgentOutputView, CompactChatDock, QuickEditOverlay } from 'dsh-app-center-ui'
```

## Development

```sh
npm run typecheck
npm run build
npm test
```
