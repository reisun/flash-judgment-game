import { useCallback, useEffect, useRef } from 'react'
import type { Direction, GameState, Parity } from '../types/game'
import styles from './GameScreen.module.css'

interface Props {
  state: GameState
  onAnswerParity: (answer: Parity) => void
  onAnswerDirection: (answer: Direction) => void
  onShowStimulus: () => void
  readyDurationMs: number
}

const DIRECTION_LABELS: Record<Direction, string> = {
  up: '上',
  down: '下',
  left: '左',
  right: '右',
}

export function GameScreen({
  state,
  onAnswerParity,
  onAnswerDirection,
  onShowStimulus,
  readyDurationMs,
}: Props) {
  const readyTriggered = useRef(false)

  useEffect(() => {
    if (state.phase === 'ready' && !readyTriggered.current) {
      readyTriggered.current = true
      const timer = window.setTimeout(() => {
        onShowStimulus()
      }, readyDurationMs)
      return () => clearTimeout(timer)
    }
    if (state.phase !== 'ready') {
      readyTriggered.current = false
    }
  }, [state.phase, state.currentTrial, onShowStimulus, readyDurationMs])

  const correctCount = state.trialResults.filter((r) => r.bothCorrect).length
  const completedTrials = state.trialResults.length
  const accuracyPercent = completedTrials > 0 ? Math.round((correctCount / completedTrials) * 100) : 0

  const handleParityClick = useCallback(
    (answer: Parity) => {
      if (state.phase === 'answer-parity') onAnswerParity(answer)
    },
    [state.phase, onAnswerParity],
  )

  const handleDirectionClick = useCallback(
    (answer: Direction) => {
      if (state.phase === 'answer-direction') onAnswerDirection(answer)
    },
    [state.phase, onAnswerDirection],
  )

  return (
    <div className={styles.container}>
      {/* HUD */}
      <div className={styles.hud}>
        <span className={styles.hudItem}>
          {state.currentTrial} / {state.totalTrials}
        </span>
        <span className={styles.hudItem}>正答率 {accuracyPercent}%</span>
        <span className={styles.hudItem}>{state.displayDurationMs}ms</span>
      </div>

      {/* Game Area */}
      <div className={styles.gameArea}>
        {/* Ready phase */}
        {state.phase === 'ready' && <div className={styles.readyIndicator}>+</div>}

        {/* Stimulus phase */}
        {state.phase === 'stimulus' && state.currentStimulus && (
          <>
            <div className={styles.centerDigit}>{state.currentStimulus.centerDigit}</div>
            <div
              className={`${styles.peripheralMark} ${styles[state.currentStimulus.peripheralDirection]}`}
            >
              ★
            </div>
          </>
        )}

        {/* Answer parity phase */}
        {state.phase === 'answer-parity' && (
          <div className={styles.answerArea}>
            <p className={styles.question}>中央の数字は？</p>
            <div className={styles.parityButtons}>
              <button className={styles.answerButton} onClick={() => handleParityClick('even')}>
                偶数
              </button>
              <button className={styles.answerButton} onClick={() => handleParityClick('odd')}>
                奇数
              </button>
            </div>
          </div>
        )}

        {/* Answer direction phase */}
        {state.phase === 'answer-direction' && (
          <div className={styles.answerArea}>
            <p className={styles.question}>★の方向は？</p>
            <div className={styles.directionButtons}>
              <button
                className={`${styles.dirButton} ${styles.dirUp}`}
                onClick={() => handleDirectionClick('up')}
              >
                {DIRECTION_LABELS.up}
              </button>
              <div className={styles.dirMiddleRow}>
                <button
                  className={`${styles.dirButton} ${styles.dirLeft}`}
                  onClick={() => handleDirectionClick('left')}
                >
                  {DIRECTION_LABELS.left}
                </button>
                <button
                  className={`${styles.dirButton} ${styles.dirRight}`}
                  onClick={() => handleDirectionClick('right')}
                >
                  {DIRECTION_LABELS.right}
                </button>
              </div>
              <button
                className={`${styles.dirButton} ${styles.dirDown}`}
                onClick={() => handleDirectionClick('down')}
              >
                {DIRECTION_LABELS.down}
              </button>
            </div>
          </div>
        )}

        {/* Feedback phase */}
        {state.phase === 'feedback' && state.currentFeedback && (
          <div className={styles.feedbackArea}>
            <div
              className={`${styles.feedbackIcon} ${state.currentFeedback.bothCorrect ? styles.correct : styles.incorrect}`}
            >
              {state.currentFeedback.bothCorrect ? '○' : '×'}
            </div>
            {!state.currentFeedback.bothCorrect && (
              <p className={styles.feedbackDetail}>
                正解: {state.currentFeedback.correctParity === 'even' ? '偶数' : '奇数'} /{' '}
                {DIRECTION_LABELS[state.currentFeedback.correctDirection]}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
