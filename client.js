
/**
 * APP 中心 — DSH Desktop 的首期客户端界面。
 *
 * 只注册两个 DSH 槽位：左侧栏的 panellist 入口与对应的 main 面板。
 * 首期只有本地 UI 状态：首次模式选择保存在 localStorage，没有 Host 数据读写。
 */
window.__ModuleLoader__.load({
  id: 'dsh-app-center',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useId, useRef, useState } = React

    const NS = 'appCenter'
    const MODE_KEY = 'dsh-app-center.mode.v1'
    const MODE_RADIO_NAME = 'dsh-app-center-mode'

    const zh = {
      panel: 'APP 中心',
      title: 'APP 中心',
      subtitle: '管理你的 DSH 桌面 APP。当前是首期界面骨架，创建功能将在下一期接入。',
      modeLabel: '使用模式',
      modeOrdinary: '普通用户',
      modeProfessional: '专业用户',
      modeOrdinaryHint: '不想关心技术细节',
      modeProfessionalHint: '我需要关心技术细节',
      onboardingTitle: '你想怎么使用 APP 中心？',
      onboardingSubtitle: '选一个适合你的方式。之后新建 APP 时，DSH 会按这个方式在背后帮助你。',
      onboardingOrdinaryDescription: '直接把想法告诉 DSH。它会替你权衡并做出技术决策，把细节留在背后。',
      onboardingProfessionalDescription: 'DSH 会先说明方案、技术细节、取舍和风险，等你确认后再动手。',
      onboardingFootnote: '只影响新建 APP 时 DSH 的决策方式，不影响其他会话；之后可以在右上角切换。',
      continue: '继续',
      myApps: '我的 APP',
      emptyTitle: '还没有 APP',
      emptyDescription: '你创建的 APP 会出现在这里。APP 中心的框架已经搭好，创建功能将在下一期接入。',
      newApp: '新建 APP',
      newAppFirst: '新建第一个 APP',
      dialogTitle: '新建 APP',
      dialogDescription: '新建 APP 的创建流程将在下一期接入。这一期已经搭好了 APP 中心、文档和规范。',
      dialogClose: '关闭',
      dialogConfirm: '知道了',
      modeSwitchedOrdinary: '已切换为普通用户。',
      modeSwitchedProfessional: '已切换为专业用户。',
      modeSaveError: '无法保存模式。本次选择只在当前窗口有效，重新打开后还会再问你一次。',
      modeSwitchHint: '只影响新建 APP 时 DSH 的决策方式。',
    }

    const en = {
      panel: 'App Center',
      title: 'App Center',
      subtitle: 'Manage your DSH desktop apps. This is the first-phase shell; app creation arrives in the next phase.',
      modeLabel: 'Usage mode',
      modeOrdinary: 'General user',
      modeProfessional: 'Professional user',
      modeOrdinaryHint: 'I do not want to deal with technical details',
      modeProfessionalHint: 'I want to understand the technical details',
      onboardingTitle: 'How would you like to use App Center?',
      onboardingSubtitle: 'Choose the way that fits you. When you create an app later, DSH will help behind the scenes in this style.',
      onboardingOrdinaryDescription: 'Tell DSH what you want. It will weigh the options and make the technical decisions for you.',
      onboardingProfessionalDescription: 'DSH explains the plan, technical details, trade-offs, and risks first. You confirm before it proceeds.',
      onboardingFootnote: 'This only affects how DSH makes decisions when creating an app, not other conversations. You can change it in the top-right corner later.',
      continue: 'Continue',
      myApps: 'My apps',
      emptyTitle: 'No apps yet',
      emptyDescription: 'Apps you create will appear here. The App Center framework is in place; app creation arrives in the next phase.',
      newApp: 'New app',
      newAppFirst: 'Create the first app',
      dialogTitle: 'New app',
      dialogDescription: 'The app creation flow will arrive in the next phase. This phase provides the App Center shell, documentation, and conventions.',
      dialogClose: 'Close',
      dialogConfirm: 'Got it',
      modeSwitchedOrdinary: 'Switched to General user.',
      modeSwitchedProfessional: 'Switched to Professional user.',
      modeSaveError: 'Could not save the mode. This choice only applies to the current window, and you will be asked again next time.',
      modeSwitchHint: 'Only affects how DSH decides when creating a new app.',
    }

    const MODE_OPTIONS = [
      {
        value: 'ordinary',
        label: 'modeOrdinary',
        hint: 'modeOrdinaryHint',
        description: 'onboardingOrdinaryDescription',
      },
      {
        value: 'professional',
        label: 'modeProfessional',
        hint: 'modeProfessionalHint',
        description: 'onboardingProfessionalDescription',
      },
    ]

    const CSS = [
      '.dsh-app-center-page {',
      '  box-sizing: border-box;',
      '  height: 100%;',
      '  overflow-y: auto;',
      '  padding: 0 clamp(24px, 4vw, 48px) 48px;',
      '  color: var(--dsw-alias-label-primary);',
      '  background: var(--dsw-alias-bg-base);',
      '}',
      '.dsh-app-center-inner {',
      '  box-sizing: border-box;',
      '  width: 100%;',
      '  max-width: 960px;',
      '  margin: 0 auto;',
      '  padding-top: 28px;',
      '}',
      'html[data-platform=darwin] .dsh-app-center-inner {',
      '  padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));',
      '}',
      '@media (max-width: 767px) {',
      '  .dsh-app-center-page { padding-left: 20px; padding-right: 20px; }',
      '}',
      '.dsh-app-center-header {',
      '  display: flex;',
      '  align-items: flex-start;',
      '  justify-content: space-between;',
      '  flex-wrap: wrap;',
      '  gap: 16px 24px;',
      '}',
      '.dsh-app-center-heading { flex: 1 1 280px; min-width: 0; }',
      '.dsh-app-center-title { margin: 0; font-size: 20px; line-height: 28px; font-weight: 500; }',
      '.dsh-app-center-subtitle { margin: 4px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-app-center-toolbar { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 12px; }',
      '.dsh-app-center-mode-control { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }',
      '.dsh-app-center-mode-row { display: flex; align-items: center; gap: 8px; }',
      '.dsh-app-center-mode-caption { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }',
      '.dsh-app-center-mode-hint { margin: 0; font-size: 12px; line-height: 16px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-app-center-mode-switch {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 2px;',
      '  box-sizing: border-box;',
      '  padding: 2px;',
      '  border-radius: calc(var(--dsw-radius-md) + 2px);',
      '  background: var(--dsw-alias-bg-module-platform);',
      '}',
      '.dsh-app-center-mode-option {',
      '  box-sizing: border-box;',
      '  height: 24px;',
      '  margin: 0;',
      '  padding: 0 10px;',
      '  border: 0.5px solid transparent;',
      '  border-radius: var(--dsw-radius-md);',
      '  background: transparent;',
      '  color: var(--dsw-alias-label-secondary);',
      '  font: inherit;',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  white-space: nowrap;',
      '  cursor: pointer;',
      '}',
      '.dsh-app-center-mode-option[aria-pressed=true] {',
      '  border-color: var(--dsw-alias-border-l3);',
      '  background: var(--dsw-alias-bg-layer-3);',
      '  color: var(--dsw-alias-label-primary);',
      '  font-weight: 500;',
      '}',
      '@media (hover: hover) {',
      '  .dsh-app-center-mode-option:hover { color: var(--dsw-alias-label-primary); }',
      '  .dsh-app-center-mode-option[aria-pressed=true]:hover { background: var(--dsw-alias-bg-layer-3); }',
      '}',
      '.dsh-app-center-button {',
      '  box-sizing: border-box;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 4px;',
      '  height: 28px;',
      '  margin: 0;',
      '  padding: 0 10px;',
      '  border: 0;',
      '  border-radius: var(--dsw-radius-sm);',
      '  font: inherit;',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  cursor: pointer;',
      '  color: var(--dsw-alias-label-primary);',
      '  background: transparent;',
      '}',
      '.dsh-app-center-button:disabled { cursor: not-allowed; opacity: 0.4; }',
      '.dsh-app-center-button-primary {',
      '  background: var(--dsw-alias-button-primary-fill);',
      '  color: var(--dsw-alias-label-primary-foreground);',
      '}',
      '.dsh-app-center-button-outline {',
      '  box-shadow: inset 0 0 0 var(--dsh-hairline-width, 0.5px) var(--dsw-alias-border-l3);',
      '}',
      '.dsh-app-center-button-md {',
      '  height: 36px;',
      '  padding: 0 14px;',
      '  border-radius: var(--dsw-radius-md);',
      '  font-size: 14px;',
      '  line-height: 22px;',
      '}',
      '@media (hover: hover) {',
      '  .dsh-app-center-button-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }',
      '  .dsh-app-center-button-outline:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }',
      '}',
      '.dsh-app-center-page button:focus-visible,',
      '.dsh-app-center-dialog button:focus-visible {',
      '  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));',
      '  outline-offset: 2px;',
      '}',
      '.dsh-app-center-notice { margin: 10px 0 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-app-center-notice[data-kind=error] { color: var(--dsw-alias-state-error-primary); }',
      '.dsh-app-center-section { margin-top: 32px; }',
      '.dsh-app-center-section-title { margin: 0 0 12px; font-size: 14px; line-height: 22px; font-weight: 500; }',
      '.dsh-app-center-empty {',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  box-sizing: border-box;',
      '  padding: 60px 24px 56px;',
      '  border: 0.5px solid var(--dsw-alias-border-l3);',
      '  border-radius: var(--dsw-radius-xl);',
      '  background: var(--dsw-alias-bg-module-platform);',
      '  text-align: center;',
      '}',
      '.dsh-app-center-empty-art { color: var(--dsw-alias-label-tertiary); }',
      '.dsh-app-center-empty-title { margin: 16px 0 0; font-size: 16px; line-height: 24px; font-weight: 500; }',
      '.dsh-app-center-empty-description {',
      '  margin: 6px 0 0;',
      '  max-width: 420px;',
      '  font-size: 13px;',
      '  line-height: 20px;',
      '  color: var(--dsw-alias-label-secondary);',
      '}',
      '.dsh-app-center-empty .dsh-app-center-button { margin-top: 20px; }',
      '.dsh-app-center-onboarding {',
      '  box-sizing: border-box;',
      '  display: flex;',
      '  flex-direction: column;',
      '  width: 100%;',
      '  max-width: 760px;',
      '  margin: 0 auto;',
      '  padding-top: 36px;',
      '}',
      '.dsh-app-center-onboarding-title {',
      '  margin: 0;',
      '  font-size: 26px;',
      '  line-height: 34px;',
      '  font-weight: 500;',
      '  letter-spacing: -0.01em;',
      '}',
      '.dsh-app-center-onboarding-subtitle {',
      '  margin: 8px 0 0;',
      '  max-width: 560px;',
      '  font-size: 14px;',
      '  line-height: 22px;',
      '  color: var(--dsw-alias-label-secondary);',
      '}',
      '.dsh-app-center-choices {',
      '  display: grid;',
      '  grid-template-columns: repeat(2, minmax(0, 1fr));',
      '  gap: 12px;',
      '  min-width: 0;',
      '  margin: 28px 0 0;',
      '  padding: 0;',
      '  border: 0;',
      '}',
      '.dsh-app-center-choice {',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 6px;',
      '  box-sizing: border-box;',
      '  padding: 18px 18px 20px;',
      '  border: 0.5px solid var(--dsw-alias-border-l3);',
      '  border-radius: var(--dsw-radius-lg);',
      '  background: var(--dsw-alias-bg-module-platform);',
      '  cursor: pointer;',
      '  transition: background-color 150ms ease, border-color 150ms ease;',
      '}',
      '.dsh-app-center-choice[data-selected=true] {',
      '  border-color: var(--dsw-alias-border-selected);',
      '  background: var(--dsw-alias-bg-layer-1);',
      '  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-selected);',
      '}',
      '.dsh-app-center-choice:has(.dsh-app-center-choice-radio:focus-visible) {',
      '  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));',
      '  outline-offset: 2px;',
      '}',
      '@media (hover: hover) {',
      '  .dsh-app-center-choice:hover { background: var(--dsw-alias-interactive-bg-hover); }',
      '  .dsh-app-center-choice[data-selected=true]:hover { background: var(--dsw-alias-bg-layer-1); }',
      '}',
      '.dsh-app-center-choice-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }',
      '.dsh-app-center-choice-title { font-size: 15px; line-height: 22px; font-weight: 500; }',
      '.dsh-app-center-choice-radio { flex: none; width: 16px; height: 16px; margin: 3px 0 0; accent-color: var(--dsw-alias-state-business-primary); cursor: pointer; }',
      '.dsh-app-center-choice-hint { font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-app-center-choice-description { margin-top: 4px; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-app-center-onboarding-footer {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  flex-wrap: wrap;',
      '  gap: 16px;',
      '  margin-top: 20px;',
      '}',
      '.dsh-app-center-onboarding-footnote {',
      '  flex: 1 1 320px;',
      '  margin: 0;',
      '  font-size: 12px;',
      '  line-height: 18px;',
      '  color: var(--dsw-alias-label-secondary);',
      '}',
      '@media (max-width: 640px) {',
      '  .dsh-app-center-choices { grid-template-columns: 1fr; }',
      '  .dsh-app-center-onboarding { padding-top: 24px; }',
      '  .dsh-app-center-toolbar { width: 100%; align-items: flex-start; justify-content: space-between; }',
      '  .dsh-app-center-mode-control { align-items: flex-start; }',
      '}',
      '@media (prefers-reduced-motion: reduce) {',
      '  .dsh-app-center-choice { transition: none; }',
      '}',
      '.dsh-app-center-dialog {',
      '  box-sizing: border-box;',
      '  width: min(444px, calc(100vw - 32px));',
      '  max-width: none;',
      '  max-height: calc(100vh - 48px);',
      '  margin: auto;',
      '  padding: 0;',
      '  overflow: auto;',
      '  border: 0;',
      '  border-radius: var(--dsw-radius-panel);',
      '  background: var(--dsw-alias-bg-layer-2);',
      '  color: var(--dsw-alias-label-primary);',
      '  box-shadow: var(--dsw-elevation-prominent);',
      '  font: inherit;',
      '}',
      '.dsh-app-center-dialog::backdrop {',
      '  background: var(--dsw-alias-bg-mask-1);',
      '  backdrop-filter: var(--dsw-mask-blur);',
      '}',
      '.dsh-app-center-dialog-content { padding: 22px 24px 24px; }',
      '.dsh-app-center-dialog-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }',
      '.dsh-app-center-dialog-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 500; }',
      '.dsh-app-center-dialog-description { margin: 8px 0 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-app-center-dialog-actions { display: flex; justify-content: flex-end; margin-top: 24px; }',
      '.dsh-app-center-icon-button {',
      '  flex: none;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  width: 28px;',
      '  height: 28px;',
      '  margin: -2px -4px 0 0;',
      '  padding: 0;',
      '  border: 0;',
      '  border-radius: var(--dsw-radius-sm);',
      '  background: transparent;',
      '  color: var(--dsw-alias-label-secondary);',
      '  cursor: pointer;',
      '}',
      '@media (hover: hover) {',
      '  .dsh-app-center-icon-button:hover { background: var(--dsw-alias-interactive-bg-hover); }',
      '}',
      '.dsh-app-center-sr-only {',
      '  position: absolute;',
      '  width: 1px;',
      '  height: 1px;',
      '  padding: 0;',
      '  margin: -1px;',
      '  overflow: hidden;',
      '  clip: rect(0, 0, 0, 0);',
      '  white-space: nowrap;',
      '  border: 0;',
      '}',
    ].join('\n')

    function isMode(value) {
      return value === 'ordinary' || value === 'professional'
    }

    function readMode() {
      try {
        const value = window.localStorage.getItem(MODE_KEY)
        return isMode(value) ? value : null
      } catch (_error) {
        return null
      }
    }

    function writeMode(value) {
      try {
        window.localStorage.setItem(MODE_KEY, value)
        return true
      } catch (_error) {
        return false
      }
    }

    function PlusIcon({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M8 3.25v9.5M3.25 8h9.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))
    }

    function CloseIcon({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M4.25 4.25l7.5 7.5M11.75 4.25l-7.5 7.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))
    }

    function SidebarIcon({ size }) {
      const edge = size == null ? 18 : size
      return h('svg', { width: edge, height: edge, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('rect', { x: 3.25, y: 3.25, width: 5.5, height: 5.5, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('rect', { x: 11.25, y: 3.25, width: 5.5, height: 5.5, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('rect', { x: 3.25, y: 11.25, width: 5.5, height: 5.5, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { d: 'M14 11.5v5M11.5 14h5', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }))
    }

    function EmptyArt() {
      return h('svg', { className: 'dsh-app-center-empty-art', width: 64, height: 64, viewBox: '0 0 64 64', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('rect', { x: 9, y: 10.5, width: 22, height: 22, rx: 6, fill: 'currentColor', fillOpacity: 0.1, stroke: 'currentColor', strokeWidth: 1.3 }),
        h('rect', { x: 35, y: 10.5, width: 20, height: 20, rx: 5, stroke: 'currentColor', strokeWidth: 1.3 }),
        h('rect', { x: 9, y: 36.5, width: 20, height: 20, rx: 5, stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', { d: 'M45 36.5v20M35 46.5h20', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' }))
    }

    function ModeSwitch({ mode, onChange, t, labelledBy, describedBy }) {
      return h('div', {
        className: 'dsh-app-center-mode-switch',
        role: 'group',
        'aria-labelledby': labelledBy,
        'aria-describedby': describedBy,
      }, MODE_OPTIONS.map(option => h('button', {
        key: option.value,
        type: 'button',
        className: 'dsh-app-center-mode-option',
        'aria-pressed': mode === option.value,
        title: t(option.hint),
        onClick: () => { if (mode !== option.value) onChange(option.value) },
      }, t(option.label))))
    }

    function Onboarding({ t, onChoose, headingId }) {
      const [selected, setSelected] = useState(null)
      const headingRef = useRef(null)
      useEffect(() => {
        const heading = headingRef.current
        if (heading !== null) heading.focus()
      }, [])
      const handleSubmit = useCallback((event) => {
        event.preventDefault()
        if (selected !== null) onChoose(selected)
      }, [selected, onChoose])

      return h('div', { className: 'dsh-app-center-onboarding' },
        h('div', null,
          h('h1', { id: headingId, ref: headingRef, tabIndex: -1, className: 'dsh-app-center-onboarding-title' }, t('onboardingTitle')),
          h('p', { className: 'dsh-app-center-onboarding-subtitle' }, t('onboardingSubtitle'))),
        h('form', { onSubmit: handleSubmit, 'aria-labelledby': headingId },
          h('fieldset', { className: 'dsh-app-center-choices' },
            h('legend', { className: 'dsh-app-center-sr-only' }, t('modeLabel')),
            MODE_OPTIONS.map(option => h('label', {
              key: option.value,
              className: 'dsh-app-center-choice',
              'data-selected': selected === option.value ? 'true' : undefined,
            },
            h('span', { className: 'dsh-app-center-choice-head' },
              h('span', { className: 'dsh-app-center-choice-title' }, t(option.label)),
              h('input', {
                type: 'radio',
                className: 'dsh-app-center-choice-radio',
                name: MODE_RADIO_NAME,
                value: option.value,
                checked: selected === option.value,
                onChange: () => setSelected(option.value),
              })),
            h('span', { className: 'dsh-app-center-choice-hint' }, t(option.hint)),
            h('span', { className: 'dsh-app-center-choice-description' }, t(option.description))))),
          h('div', { className: 'dsh-app-center-onboarding-footer' },
            h('p', { className: 'dsh-app-center-onboarding-footnote' }, t('onboardingFootnote')),
            h('button', {
              type: 'submit',
              className: 'dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md',
              disabled: selected === null,
            }, t('continue')))))
    }

    function NewAppDialog({ t, onClose }) {
      const dialogRef = useRef(null)
      const titleId = useId()
      const descriptionId = titleId + '-description'

      useEffect(() => {
        const dialog = dialogRef.current
        if (dialog !== null && !dialog.open) dialog.showModal()
      }, [])

      const handleCancel = useCallback((event) => {
        event.preventDefault()
        onClose()
      }, [onClose])

      const handleClick = useCallback((event) => {
        if (event.target === event.currentTarget) onClose()
      }, [onClose])

      return h('dialog', {
        ref: dialogRef,
        className: 'dsh-app-center-dialog',
        'aria-modal': 'true',
        'aria-labelledby': titleId,
        'aria-describedby': descriptionId,
        onCancel: handleCancel,
        onClick: handleClick,
      }, h('div', { className: 'dsh-app-center-dialog-content' },
        h('div', { className: 'dsh-app-center-dialog-header' },
          h('h2', { id: titleId, className: 'dsh-app-center-dialog-title' }, t('dialogTitle')),
          h('button', {
            type: 'button',
            className: 'dsh-app-center-icon-button',
            'aria-label': t('dialogClose'),
            title: t('dialogClose'),
            onClick: onClose,
          }, h(CloseIcon, { size: 16 }))),
        h('p', { id: descriptionId, className: 'dsh-app-center-dialog-description' }, t('dialogDescription')),
        h('div', { className: 'dsh-app-center-dialog-actions' },
          h('button', {
            type: 'button',
            className: 'dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md',
            autoFocus: true,
            onClick: onClose,
          }, t('dialogConfirm')))))
    }

    function AppCenterPage({ t }) {
      const [mode, setMode] = useState(readMode)
      const [notice, setNotice] = useState(null)
      const [dialogOpen, setDialogOpen] = useState(false)
      const headingRef = useRef(null)
      const returnFocusRef = useRef(null)
      const hadDialogRef = useRef(false)
      const focusHeadingRef = useRef(false)
      const headingId = useId()

      useEffect(() => {
        if (dialogOpen) {
          hadDialogRef.current = true
          return
        }
        if (hadDialogRef.current) {
          hadDialogRef.current = false
          const target = returnFocusRef.current
          if (target !== null) target.focus()
        }
      }, [dialogOpen])

      useEffect(() => {
        if (notice === null || notice.kind !== 'status') return undefined
        const timer = window.setTimeout(() => setNotice(null), 4000)
        return () => window.clearTimeout(timer)
      }, [notice])

      useEffect(() => {
        if (focusHeadingRef.current && headingRef.current !== null) {
          focusHeadingRef.current = false
          headingRef.current.focus()
        }
      }, [mode])

      const chooseMode = useCallback((next) => {
        const hadMode = mode !== null
        const saved = writeMode(next)
        setMode(next)
        if (!hadMode) focusHeadingRef.current = true
        if (!saved) {
          setNotice({ kind: 'error', text: t('modeSaveError') })
          return
        }
        setNotice(hadMode
          ? { kind: 'status', text: t(next === 'ordinary' ? 'modeSwitchedOrdinary' : 'modeSwitchedProfessional') }
          : null)
      }, [mode, t])

      const openNewApp = useCallback((event) => {
        returnFocusRef.current = event.currentTarget
        setDialogOpen(true)
      }, [])

      const closeDialog = useCallback(() => setDialogOpen(false), [])

      const onboardingHeadingId = headingId + '-onboarding'
      if (mode === null) {
        return h('section', {
          className: 'dsh-app-center-page',
          'data-app-center': 'onboarding',
          'aria-labelledby': onboardingHeadingId,
        },
          h('style', null, CSS),
          h('div', { className: 'dsh-app-center-inner' },
            h(Onboarding, { t, onChoose: chooseMode, headingId: onboardingHeadingId })))
      }

      const listTitleId = headingId + '-list'
      const modeLabelId = headingId + '-mode-label'
      const modeHintId = headingId + '-mode-hint'

      return h('section', {
        className: 'dsh-app-center-page',
        'data-app-center': 'apps',
        'aria-labelledby': headingId,
      },
        h('style', null, CSS),
        h('div', { className: 'dsh-app-center-inner' },
          h('header', { className: 'dsh-app-center-header', 'data-window-drag': '' },
            h('div', { className: 'dsh-app-center-heading' },
              h('h1', { id: headingId, ref: headingRef, tabIndex: -1, className: 'dsh-app-center-title' }, t('title')),
              h('p', { className: 'dsh-app-center-subtitle' }, t('subtitle'))),
            h('div', { className: 'dsh-app-center-toolbar' },
              h('div', { className: 'dsh-app-center-mode-control' },
                h('div', { className: 'dsh-app-center-mode-row' },
                  h('span', { id: modeLabelId, className: 'dsh-app-center-mode-caption' }, t('modeLabel')),
                  h(ModeSwitch, { mode, onChange: chooseMode, t, labelledBy: modeLabelId, describedBy: modeHintId })),
                h('p', { id: modeHintId, className: 'dsh-app-center-mode-hint' }, t('modeSwitchHint'))),
              h('button', {
                type: 'button',
                className: 'dsh-app-center-button dsh-app-center-button-primary',
                onClick: openNewApp,
              }, h(PlusIcon, { size: 14 }), t('newApp')))),
          notice === null ? null : h('p', {
            className: 'dsh-app-center-notice',
            'data-kind': notice.kind,
            role: notice.kind === 'error' ? 'alert' : 'status',
          }, notice.text),
          h('section', { className: 'dsh-app-center-section', 'aria-labelledby': listTitleId },
            h('h2', { id: listTitleId, className: 'dsh-app-center-section-title' }, t('myApps')),
            h('div', { className: 'dsh-app-center-empty' },
              h(EmptyArt),
              h('h3', { className: 'dsh-app-center-empty-title' }, t('emptyTitle')),
              h('p', { className: 'dsh-app-center-empty-description' }, t('emptyDescription')),
              h('button', {
                type: 'button',
                className: 'dsh-app-center-button dsh-app-center-button-outline',
                onClick: openNewApp,
              }, h(PlusIcon, { size: 14 }), t('newAppFirst'))))),
        dialogOpen ? h(NewAppDialog, { t, onClose: closeDialog }) : null)
    }

    function apply(ctx) {
      if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') return

      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'app-center: dictionaries')
      const t = ctx.locale.bind(NS)

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: 'app-center',
        order: 20,
        label: () => t('panel'),
        locale: NS,
      }, SidebarIcon))

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: 'app-center',
        locale: NS,
      }, AppCenterPage))
    }

    return { inject: ['slots', 'locale'], apply }
  },
})
