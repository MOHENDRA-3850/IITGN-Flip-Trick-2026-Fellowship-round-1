import { useState } from 'react';
import { Crosshair, Send } from 'lucide-react';
import CoinGrid from './CoinGrid.jsx';
import styles from './ChallengeScreen.module.css';

export default function ChallengeScreen({ grid, gridSize, onSubmit }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const coinSize = gridSize <= 4 ? 62 : 50;

  const handleCellClick = (row, col) => {
    if (submitted) return;
    setSelected({ row, col });
  };

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
    onSubmit(selected.row, selected.col);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.stageGlow} aria-hidden="true" />

      <div className={`${styles.card} glass-card animate-in`}>
        <div className={styles.phasePill}>
          <Crosshair size={14} />
          <span>Phase 02 · Identification</span>
        </div>

        <h2 className={styles.title}>Find the Flipped Coin</h2>
        <p className={styles.hint}>
          Exactly one coin has changed color. Select your target coin below, then
          lock in your answer.
        </p>

        <div className={styles.gridContainer}>
          <CoinGrid
            grid={grid}
            interactive={!submitted}
            coinSize={coinSize}
            selectedCell={selected}
            onCellClick={handleCellClick}
            showLabels
          />
        </div>

        <div className={styles.selectionBar}>
          {selected && !submitted ? (
            <span className={styles.selectedInfo}>
              Target Selected: Row {selected.row + 1}, Column {selected.col + 1}
            </span>
          ) : (
            <span className={styles.selectedPlaceholder}>
              Click any coin on the board to select it
            </span>
          )}
        </div>

        <button
          type="button"
          className="btn btn-primary btn-lg"
          style={{ width: '100%' }}
          onClick={handleSubmit}
          disabled={!selected || submitted}
        >
          <Send size={18} /> Submit Answer
        </button>
      </div>
    </div>
  );
}
