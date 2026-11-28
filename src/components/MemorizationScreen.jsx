import { useState, useEffect } from 'react';
import { Eye, Timer } from 'lucide-react';
import CoinGrid from './CoinGrid.jsx';
import styles from './MemorizationScreen.module.css';

export default function MemorizationScreen({ grid, duration, onTimerEnd }) {
  const [secondsLeft, setSecondsLeft] = useState(duration);

  useEffect(() => {
    setSecondsLeft(duration);
  }, [duration, grid]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      const doneTimeout = setTimeout(onTimerEnd, 150);
      return () => clearTimeout(doneTimeout);
    }

    const tick = setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearTimeout(tick);
  }, [secondsLeft, onTimerEnd]);

  const pct = duration > 0 ? ((duration - secondsLeft) / duration) * 100 : 100;
  const gridSize = grid?.length || 5;
  const coinSize = gridSize <= 4 ? 60 : 48;

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} glass-card animate-in`}>
        {/* Header */}
        <div className={styles.header}>
          <Eye size={20} className={styles.icon} />
          <h2>Memorization Phase</h2>
        </div>

        <p className={styles.hint}>
          Memorize the arrangement carefully. One coin will be secretly flipped after the countdown.
        </p>

        {/* Timer bar */}
        <div className={styles.timerBar}>
          <div className={styles.timerFill} style={{ width: `${Math.max(0, 100 - pct)}%` }} />
        </div>
        <div className={styles.timerLabel}>
          <Timer size={14} />
          <span>{secondsLeft}s remaining</span>
        </div>

        {/* Grid (non-interactive during memorization) */}
        <div className={styles.gridContainer}>
          <CoinGrid grid={grid} coinSize={coinSize} showLabels />
        </div>
      </div>
    </div>
  );
}
