/**
 * DSH App Starter — Strict TypeScript Entry (`src/main.ts`).
 *
 * Mounts the React + TSX + `dsh-app-center-ui` application (`src/App.tsx`).
 * `scripts/build.mjs` also natively supports `src/main.tsx` (preferred if created)
 * as well as pure TypeScript `src/main.ts` apps without React.
 */
import React from 'react'
import { createRoot } from 'react-dom/client'
import 'dsh-app-center-ui/styles.css'
import { App } from './App'

const container = document.getElementById('root') || document.getElementById('app')
if (container) {
  createRoot(container).render(React.createElement(App))
}
