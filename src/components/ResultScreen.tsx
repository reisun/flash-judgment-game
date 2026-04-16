import type { GameSummary } from '../types/game'
import styles from './ResultScreen.module.css'

interface Props {
  summary: GameSummary
  onRetry: () => void
  onBackToStart: () => void
}

export function ResultScreen({ summary, onRetry, onBackToStart }: Props) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>結果</h1>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>
            {summary.totalCorrect} / {summary.totalTrials}
          </span>
          <span className={styles.statLabel}>正解数</span>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statValue}>{summary.accuracyPercent}%</span>
          <span className={styles.statLabel}>正答率</span>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statValue}>{summary.avgResponseTimeMs}ms</span>
          <span className={styles.statLabel}>平均反応時間</span>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statValue}>{summary.fastestResponseTimeMs}ms</span>
          <span className={styles.statLabel}>最速反応時間</span>
        </div>

        <div className={styles.statCard}>
          <span className={styles.statValue}>{summary.minDisplayDurationMs}ms</span>
          <span className={styles.statLabel}>最短表示時間</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.retryButton} onClick={onRetry}>
          もう一度
        </button>
        <button className={styles.backButton} onClick={onBackToStart}>
          スタートに戻る
        </button>
      </div>
    </div>
  )
}
