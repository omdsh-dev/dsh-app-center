export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark';
export type DisplayMode = 'sidebar' | 'floating' | 'app' | 'both';
export type CreatorMode = 'ordinary' | 'professional';

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface SiteMeta {
  version: string;
  packageName: string;
  repoUrl: string;
  npmUrl: string;
  uiKitNpmUrl: string;
  docsUrl: string;
  releasesUrl: string;
  license: string;
  platform: string;
  dshEngine: string;
  nodeEngine: string;
  appCount: number;
}

export interface DiffLine {
  kind: 'ctx' | 'add' | 'del';
  code: string;
}

export interface QuickEditScenario {
  id: string;
  label: LocalizedText;
  prompt: LocalizedText;
  targetSelector: string;
  badge: LocalizedText;
  diffLines: DiffLine[];
  beforeState: {
    zh: Record<string, string | number | boolean | string[]>;
    en: Record<string, string | number | boolean | string[]>;
  };
  afterState: {
    zh: Record<string, string | number | boolean | string[]>;
    en: Record<string, string | number | boolean | string[]>;
  };
}

export interface LinkFlowNode {
  appId: string;
  appName: LocalizedText;
  icon: string;
  role: LocalizedText;
  stepLabel: LocalizedText;
}

export interface LinkFlow {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  nodes: LinkFlowNode[];
  payload: Record<string, unknown>;
  securityNote: LocalizedText;
}

export interface DisplayModeInfo {
  id: DisplayMode;
  name: LocalizedText;
  desc: LocalizedText;
}

export interface CreatorTemplate {
  id: string;
  mode: CreatorMode;
  displayMode: DisplayMode;
  label: LocalizedText;
  desc: LocalizedText;
  prompt: LocalizedText;
  features: {
    zh: string[];
    en: string[];
  };
  appJsonSample: string;
}

export type FlagshipAppId =
  | 'knowledge-studio'
  | 'paper-reader'
  | 'audio-notes'
  | 'live-island'
  | 'snap-pilot'
  | 'flow-pilot'
  | 'rehearsal-coach';

export interface FlagshipApp {
  id: FlagshipAppId;
  packageName: string;
  version: string;
  name: LocalizedText;
  tagline: LocalizedText;
  displayMode: DisplayMode;
  hotkey: string | null;
  secondaryHotkey?: string | null;
  icon: string;
  npmUrl: string;
  highlights: {
    zh: string[];
    en: string[];
  };
  actions: string[];
  demoType: 'vault' | 'paper' | 'audio' | 'island' | 'snap' | 'dag' | 'rehearsal';
  demoData: Record<string, unknown>;
}

export interface CorePillar {
  id: string;
  span: 'wide' | 'narrow';
  icon: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  stat: {
    value: string;
    label: LocalizedText;
  };
}

export interface InstallMethod {
  id: 'dsh-desktop' | 'source-dev' | 'npm-apps';
  label: LocalizedText;
  desc: LocalizedText;
  steps: LocalizedText[];
  command: string;
  copyValue: string;
}

export interface FaqItem {
  id: string;
  q: LocalizedText;
  a: LocalizedText;
}

export interface OmniboxChip {
  id: string;
  kind: 'app' | 'slash';
  label: LocalizedText;
  insertText: LocalizedText;
}
