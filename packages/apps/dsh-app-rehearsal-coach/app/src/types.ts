export type RehearsalMode = 'interview' | 'presentation' | 'pitch'

export type StrictnessLevel = 'friendly' | 'senior' | 'pressure'

export type ProjectMaterialSource = 'demo' | 'file' | 'paste' | 'suiji' | 'live-screen'

export interface RehearsalProject {
  id: string
  title: string
  mode: RehearsalMode
  isStarterDemo?: boolean
  role: string
  stakeholder: string
  strictness: StrictnessLevel
  strategyId?: string
  language: RehearsalLanguage
  materialTitle: string
  materialFilePath?: string
  materialSource: ProjectMaterialSource
  materialText: string
  slides: SlideCard[]
  talkingPoints: TalkingPointItem[]
  slideSyncDefault: boolean
  projectPath?: string
  projectGrillBrief?: string
  createdAt: string
  updatedAt: string
}

export interface RehearsalStrategy {
  id: string
  name: string
  baseLevel: StrictnessLevel
  personaPrompt: string
  focusAreas: string[]
  targetSeconds: number
  isBuiltin?: boolean
}

export type RehearsalLanguage = 'zh' | 'en' | 'bilingual'

export type TtsRate = 0.9 | 1.0 | 1.15 | 1.3

export type AutoListenVisualState =
  | 'off'
  | 'listening'
  | 'speaking'
  | 'transcribing'
  | 'paused'
  | 'error'

export type SilenceDurationMs = 1000 | 1500 | 2200

export type BargeInSensitivity = 'low' | 'medium' | 'high'

export interface TalkingPointItem {
  id: string
  text: string
  covered: boolean
}

export interface SlideCard {
  index: number
  title: string
  bullets: string[]
  notes: string
  targetSec: number
  spentSec: number
  capturedDataUrl?: string
  visionSummary?: string
}

export interface SpeechMetrics {
  wordCount: number
  charCount: number
  durationSec: number
  wpm: number
  fillerCount: number
  fillerMatches: Array<{ word: string; count: number }>
  pacingStatus: 'slow' | 'ideal' | 'fast'
}

export interface TurnCoachingAnnotation {
  strengths: string[]
  gaps: string[]
  upgradedAnswer: string
  score: number
}

export interface RehearsalTurn {
  id: string
  role: 'coach' | 'user'
  text: string
  timestamp: string
  slideIndex?: number
  slideTitle?: string
  metrics?: SpeechMetrics
  coaching?: TurnCoachingAnnotation
  interrupted?: boolean
}

export interface ScorecardDimensions {
  logic: number
  depth: number
  conciseness: number
  pacing: number
  adaptability: number
}

export interface TurnReplayEvaluation {
  turnId: string
  score: number
  strengths: string[]
  gaps: string[]
  upgradedAnswer: string
}

export interface RehearsalScorecard {
  overallScore: number
  grade: 'S' | 'A' | 'B+' | 'B' | 'C'
  summary: string
  dimensions: ScorecardDimensions
  strengths: string[]
  weaknesses: string[]
  actionItems: string[]
  avgWpm: number
  totalFillers: number
  turnEvaluations: TurnReplayEvaluation[]
  generatedAt: string
  /** True when AI scorecard generation failed and local heuristic fallback was used */
  fallbackUsed?: boolean
}

export interface RehearsalSessionRecord {
  id: string
  projectId?: string
  title: string
  mode: RehearsalMode
  role: string
  strictness: StrictnessLevel
  strategyId?: string
  language: RehearsalLanguage
  stakeholder: string
  materialTitle: string
  materialFilePath?: string
  materialText: string
  projectPath?: string
  projectGrillBrief?: string
  slides: SlideCard[]
  talkingPoints: TalkingPointItem[]
  turns: RehearsalTurn[]
  durationSec: number
  createdAt: string
  updatedAt: string
  scorecard?: RehearsalScorecard | null
  savedToSuijiPath?: string
  delegatedSessionId?: string
}

export interface FloatingSyncState {
  sessionId: string
  title: string
  mode: RehearsalMode
  isRunning: boolean
  elapsedSec: number
  slideIndex: number
  slideTotal: number
  slideTitle: string
  slideSpentSec: number
  slideTargetSec: number
  slideSyncEnabled: boolean
  currentCue: string
  coachSpeaking: boolean
  isRecording: boolean
  isTranscribing?: boolean
  autoVoice: boolean
  autoListenState: AutoListenVisualState
  headphoneBargeIn: boolean
  microHint: string
  updatedAt: number
}

export interface FloatingCommandMessage {
  type:
    | 'rc:sync-slide'
    | 'rc:voice-answer'
    | 'rc:interrupt'
    | 'rc:next-slide'
    | 'rc:focus-main'
    | 'rc:pause-auto-listen'
    | 'rc:resume-auto-listen'
  requestId?: string
  text?: string
  durationSec?: number
  timestamp: number
}

export interface FloatingAckMessage {
  requestId: string
  type: 'rc:sync-slide'
  status: 'accepted' | 'done' | 'error'
  summary?: string
  timestamp: number
}
