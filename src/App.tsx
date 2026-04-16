import { useCallback } from 'react'
import { StartScreen } from './components/StartScreen'
import { GameScreen } from './components/GameScreen'
import { ResultScreen } from './components/ResultScreen'
import { useGame } from './hooks/useGame'
import type { Direction, Parity } from './types/game'

function App() {
  const { state, startGame, showStimulus, answerParity, answerDirection, reset, getSummary, READY_DURATION_MS } =
    useGame()

  const handleShowStimulus = useCallback(() => {
    showStimulus(state.currentStimulus, state.displayDurationMs)
  }, [showStimulus, state.currentStimulus, state.displayDurationMs])

  const handleAnswerParity = useCallback(
    (answer: Parity) => {
      answerParity(answer)
    },
    [answerParity],
  )

  const handleAnswerDirection = useCallback(
    (answer: Direction) => {
      answerDirection(answer, state)
    },
    [answerDirection, state],
  )

  switch (state.phase) {
    case 'start':
      return <StartScreen onStart={startGame} />
    case 'result':
      return <ResultScreen summary={getSummary()} onRetry={startGame} onBackToStart={reset} />
    default:
      return (
        <GameScreen
          state={state}
          onAnswerParity={handleAnswerParity}
          onAnswerDirection={handleAnswerDirection}
          onShowStimulus={handleShowStimulus}
          readyDurationMs={READY_DURATION_MS}
        />
      )
  }
}

export default App
