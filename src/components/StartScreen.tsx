import styles from './StartScreen.module.css'

interface Props {
  onStart: () => void
}

export function StartScreen({ onStart }: Props) {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>フラッシュ判定ゲーム</h1>
      <p className={styles.subtitle}>処理速度を鍛える脳トレ</p>

      <div className={styles.rules}>
        <h2 className={styles.rulesTitle}>ルール</h2>
        <ol className={styles.rulesList}>
          <li>画面中央に<strong>数字</strong>、周辺に<strong>★マーク</strong>が一瞬だけ表示されます</li>
          <li>数字が<strong>偶数か奇数か</strong>を答えてください</li>
          <li>★マークが<strong>どの方向にあったか</strong>を答えてください</li>
          <li>正解が続くと表示時間が短くなります</li>
        </ol>
      </div>

      <button className={styles.startButton} onClick={onStart}>
        ゲームスタート
      </button>
    </div>
  )
}
