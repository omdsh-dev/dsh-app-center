# `@deepseek-ai/dsh-app-ui`

Unified production UI design tokens and reusable React / Vanilla Browser components for DSH App Center and DSH APPs, built strictly on `/uiux-design` principles.

## Exports

- `@deepseek-ai/dsh-app-ui`: React components (`AgentOutputView`, `CompactChatDock`, `QuickEditOverlay`, `ResizablePanel`, `ResizeHandle`, `MarkdownRich`, `TimelineView`, `VoiceButton`) + hooks/parsers (`useResizableWidth`, `clampWidth`, `parseRichMarkdown`, `parseInlineTokens`, `extractVisualFences`, `extractCitations`, `parseTimelineData`, `measureTimelineTasks`, `computeAnnotationRegion`).
- `@deepseek-ai/dsh-app-ui/styles.css`: Unified `--dui-*` design tokens mapped cleanly to DSH `--dsw-alias-*` host tokens with cool porcelain light & pure graphite dark fallbacks.
- `@deepseek-ai/dsh-app-ui/browser`: Standalone browser bundle exposing `window.DSHAppUI` (`mountAgentOutputView`, `mountCompactChatDock`, `mountQuickEditOverlay`, `mountResizablePanel`, `mountTimelineView`, `mountMarkdownRich`, `mountVoiceButton`, `useResizableWidth`, `Components.{ResizablePanel,ResizeHandle,...}`) for vanilla HTML APPs with zero React setup.

## Usage

```tsx
import '@deepseek-ai/dsh-app-ui/styles.css'
import { AgentOutputView, CompactChatDock, QuickEditOverlay } from '@deepseek-ai/dsh-app-ui'
```

## Development

```sh
npm run typecheck
npm run build
npm test
```
