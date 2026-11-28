import { useState, useEffect } from 'react';
import { Eye, Lock } from 'lucide-react';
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

  const progressRatio = duration > 0 ? secondsLeft / duration : 0;
  const radius = 23;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - progressRatio);
  const gridSize = grid?.length || 5;
  const coinSize = gridSize <= 4 ? 62 : 50;

  return (
    <div className={styles.wrapper}>
      <div className={styles.stageGlow} aria-hidden="true" />

      <div className={`${styles.card} glass-card animate-in`}>
        <div className={styles.topBar}>
          <div className={styles.phasePill}>
            <Eye size={14} />
            <span>Phase 01 · Memorization</span>
          </div>

          <div className={styles.ringWrap} aria-label={`${secondsLeft} seconds remaining`}>
            <svg className={styles.ringSvg} viewBox="0 0 56 56">
              <circle className={styles.ringTrack} cx="28" cy="28" r={radius} />
              <circle
                className={styles.ringFill}
                cx="28"
                cy="28"
                r={radius}
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
              />
            </svg>
            <span className={styles.ringText}>{secondsLeft}s</span>
          </div>
        </div>

        <h2 className={styles.title}>Memorize the Arrangement Carefully</h2>
        <p className={styles.hint}>
          Every row &amp; column currently holds an even number of black coins. One
          coin will flip secretly when the timer completes.
        </p>

        {/* Smooth horizontal progress track */}
        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ width: `${Math.max(0, progressRatio * 100)}%` }}
          />
        </div>

        <div className={styles.gridContainer}>
          <CoinGrid grid={grid} coinSize={coinSize} showLabels />
        </div>

        <div className={styles.lockFooter}>
          <Lock size={13} />
          <span>Board locked during memorization</span>
        </div>
      </div>
    </div>
  );
}
