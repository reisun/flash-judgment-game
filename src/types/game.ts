export type Direction = 'up' | 'down' | 'left' | 'right'
export type Parity = 'even' | 'odd'

export interface Stimulus {
  centerDigit: number
  peripheralDirection: Direction
}

export interface TrialResult {
  stimulus: Stimulus
  parityAnswer: Parity | null
  directionAnswer: Direction | null
  parityCorrect: boolean
  directionCorrect: boolean
  bothCorrect: boolean
  responseTimeMs: number
  displayDurationMs: number
}

export interface GameState {
  phase: 'start' | 'ready' | 'stimulus' | 'answer-parity' | 'answer-direction' | 'feedback' | 'result'
  currentTrial: number
  totalTrials: number
  displayDurationMs: number
  currentStimulus: Stimulus | null
  trialResults: TrialResult[]
  stimulusShownAt: number
  currentParityAnswer: Parity | null
  currentFeedback: { bothCorrect: boolean; correctParity: Parity; correctDirection: Direction } | null
}

export interface GameSummary {
  totalCorrect: number
  totalTrials: number
  accuracyPercent: number
  avgResponseTimeMs: number
  fastestResponseTimeMs: number
  minDisplayDurationMs: number
}
