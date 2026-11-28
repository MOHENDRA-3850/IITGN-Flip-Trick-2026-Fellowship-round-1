import { useState } from 'react';
import { Search, Send } from 'lucide-react';
import CoinGrid from './CoinGrid.jsx';
import styles from './ChallengeScreen.module.css';

export default function ChallengeScreen({ grid, gridSize, onSubmit }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const coinSize = gridSize <= 4 ? 60 : 48;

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
      <div className={`${styles.card} glass-card animate-in`}>
        <div className={styles.header}>
          <Search size={20} className={styles.icon} />
          <h2>Find the Flipped Coin</h2>
        </div>

        <p className={styles.hint}>
          One coin has changed its color. Click on it, then submit your answer.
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

        {selected && !submitted ? (
          <p className={styles.selectedInfo}>
            Selected: Row {selected.row + 1}, Column {selected.col + 1}
          </p>
        ) : (
          <p className={styles.selectedPlaceholder}>
            Click a coin above to select it
          </p>
        )}

        <button
          className="btn btn-primary btn-lg"
          style={{ width: '100%', marginTop: '1.25rem' }}
          onClick={handleSubmit}
          disabled={!selected || submitted}
        >
          <Send size={18} /> Submit Answer
        </button>
      </div>
    </div>
  );
}
