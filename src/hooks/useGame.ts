import { useCallback, useReducer, useRef } from 'react'
import type { Direction, GameState, GameSummary, Parity, Stimulus, TrialResult } from '../types/game'

const TOTAL_TRIALS = 20
const INITIAL_DURATION_MS = 500
const MIN_DURATION_MS = 100
const MAX_DURATION_MS = 500
const DURATION_STEP_MS = 50
const FEEDBACK_DURATION_MS = 600
const READY_DURATION_MS = 800

function generateStimulus(prev: Stimulus | null): Stimulus {
  let centerDigit: number
  let peripheralDirection: Direction
  const directions: Direction[] = ['up', 'down', 'left', 'right']

  do {
    centerDigit = Math.floor(Math.random() * 9) + 1
    peripheralDirection = directions[Math.floor(Math.random() * 4)]
  } while (
    prev !== null &&
    centerDigit === prev.centerDigit &&
    peripheralDirection === prev.peripheralDirection
  )

  return { centerDigit, peripheralDirection }
}

function getCorrectParity(digit: number): Parity {
  return digit % 2 === 0 ? 'even' : 'odd'
}

type GameAction =
  | { type: 'START_GAME' }
  | { type: 'SHOW_STIMULUS'; stimulus: Stimulus; timestamp: number }
  | { type: 'HIDE_STIMULUS' }
  | { type: 'ANSWER_PARITY'; answer: Parity }
  | { type: 'ANSWER_DIRECTION'; answer: Direction; timestamp: number }
  | { type: 'SHOW_FEEDBACK'; result: TrialResult; newDuration: number; feedback: GameState['currentFeedback'] }
  | { type: 'NEXT_TRIAL' }
  | { type: 'SHOW_RESULT' }
  | { type: 'RESET' }

const initialState: GameState = {
  phase: 'start',
  currentTrial: 0,
  totalTrials: TOTAL_TRIALS,
  displayDurationMs: INITIAL_DURATION_MS,
  currentStimulus: null,
  trialResults: [],
  stimulusShownAt: 0,
  currentParityAnswer: null,
  currentFeedback: null,
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return { ...initialState, phase: 'ready', currentTrial: 1 }
    case 'SHOW_STIMULUS':
      return {
        ...state,
        phase: 'stimulus',
        currentStimulus: action.stimulus,
        stimulusShownAt: action.timestamp,
        currentParityAnswer: null,
        currentFeedback: null,
      }
    case 'HIDE_STIMULUS':
      return { ...state, phase: 'answer-parity' }
    case 'ANSWER_PARITY':
      return { ...state, phase: 'answer-direction', currentParityAnswer: action.answer }
    case 'ANSWER_DIRECTION':
      return state
    case 'SHOW_FEEDBACK':
      return {
        ...state,
        phase: 'feedback',
        trialResults: [...state.trialResults, action.result],
        displayDurationMs: action.newDuration,
        currentFeedback: action.feedback,
      }
    case 'NEXT_TRIAL':
      return { ...state, phase: 'ready', currentTrial: state.currentTrial + 1 }
    case 'SHOW_RESULT':
      return { ...state, phase: 'result' }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }, [])

  const addTimer = useCallback((id: number) => {
    timersRef.current.push(id)
  }, [])

  const startGame = useCallback(() => {
    clearTimers()
    dispatch({ type: 'START_GAME' })
  }, [clearTimers])

  const showStimulus = useCallback((prevStimulus: Stimulus | null, displayDurationMs: number) => {
    const stimulus = generateStimulus(prevStimulus)
    const timestamp = performance.now()
    dispatch({ type: 'SHOW_STIMULUS', stimulus, timestamp })

    const hideTimer = window.setTimeout(() => {
      dispatch({ type: 'HIDE_STIMULUS' })
    }, displayDurationMs)
    addTimer(hideTimer)
  }, [addTimer])

  const answerParity = useCallback((answer: Parity) => {
    dispatch({ type: 'ANSWER_PARITY', answer })
  }, [])

  const answerDirection = useCallback((answer: Direction, currentState: GameState) => {
    const timestamp = performance.now()
    const stimulus = currentState.currentStimulus!
    const parityAnswer = currentState.currentParityAnswer!
    const responseTimeMs = timestamp - currentState.stimulusShownAt

    const correctParity = getCorrectParity(stimulus.centerDigit)
    const parityCorrect = parityAnswer === correctParity
    const directionCorrect = answer === stimulus.peripheralDirection
    const bothCorrect = parityCorrect && directionCorrect

    const result: TrialResult = {
      stimulus,
      parityAnswer,
      directionAnswer: answer,
      parityCorrect,
      directionCorrect,
      bothCorrect,
      responseTimeMs,
      displayDurationMs: currentState.displayDurationMs,
    }

    let newDuration = currentState.displayDurationMs
    if (bothCorrect) {
      newDuration = Math.max(MIN_DURATION_MS, newDuration - DURATION_STEP_MS)
    } else {
      newDuration = Math.min(MAX_DURATION_MS, newDuration + DURATION_STEP_MS)
    }

    const feedback: GameState['currentFeedback'] = {
      bothCorrect,
      correctParity,
      correctDirection: stimulus.peripheralDirection,
    }

    dispatch({ type: 'SHOW_FEEDBACK', result, newDuration, feedback })

    const feedbackTimer = window.setTimeout(() => {
      const nextTrial = currentState.currentTrial + 1
      if (nextTrial > TOTAL_TRIALS) {
        dispatch({ type: 'SHOW_RESULT' })
      } else {
        dispatch({ type: 'NEXT_TRIAL' })
      }
    }, FEEDBACK_DURATION_MS)
    addTimer(feedbackTimer)
  }, [addTimer])

  const reset = useCallback(() => {
    clearTimers()
    dispatch({ type: 'RESET' })
  }, [clearTimers])

  const getSummary = useCallback((): GameSummary => {
    const results = state.trialResults
    const totalCorrect = results.filter((r) => r.bothCorrect).length
    const totalTrials = results.length
    const accuracyPercent = totalTrials > 0 ? Math.round((totalCorrect / totalTrials) * 100) : 0
    const responseTimes = results.map((r) => r.responseTimeMs)
    const avgResponseTimeMs =
      responseTimes.length > 0
        ? Math.round(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length)
        : 0
    const fastestResponseTimeMs =
      responseTimes.length > 0 ? Math.round(Math.min(...responseTimes)) : 0
    const minDisplayDurationMs =
      results.length > 0 ? Math.min(...results.map((r) => r.displayDurationMs)) : INITIAL_DURATION_MS

    return {
      totalCorrect,
      totalTrials,
      accuracyPercent,
      avgResponseTimeMs,
      fastestResponseTimeMs,
      minDisplayDurationMs,
    }
  }, [state.trialResults])

  return {
    state,
    startGame,
    showStimulus,
    answerParity,
    answerDirection,
    reset,
    getSummary,
    READY_DURATION_MS,
  }
}
