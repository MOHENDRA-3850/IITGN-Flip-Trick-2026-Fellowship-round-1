import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Settings,
  Home,
  Sigma,
  Target,
} from 'lucide-react';
import CoinGrid from './CoinGrid.jsx';
import ScoreBoard from './ScoreBoard.jsx';
import { identifyFlippedCell } from '../utils/gameLogic.js';
import styles from './ResultScreen.module.css';

export default function ResultScreen({
  originalGrid,
  modifiedGrid,
  flippedCoord,
  userSelection,
  isCorrect,
  lastPoints,
  stats,
  onPlayAgain,
  onChangeSize,
  onHome,
  onLearn,
}) {
  const gridSize = originalGrid?.length || 5;
  const coinSize = gridSize <= 4 ? 48 : 38;
  const { row: parityOddRow, col: parityOddCol } = identifyFlippedCell(modifiedGrid);

  const highlights = [];
  if (isCorrect) {
    highlights.push({ row: flippedCoord.row, col: flippedCoord.col, type: 'correct' });
  } else {
    if (userSelection) {
      highlights.push({ row: userSelection.row, col: userSelection.col, type: 'incorrect' });
    }
    highlights.push({ row: flippedCoord.row, col: flippedCoord.col, type: 'actual' });
  }

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} glass-card animate-in`}>
        {/* ── Result Banner ── */}
        <div className={styles.bannerWrap}>
          {isCorrect ? (
            <div className={`${styles.resultBadge} ${styles.correct}`}>
              <CheckCircle2 size={20} />
              <span>
                Excellent! Correct Identification.
                {lastPoints > 0 ? ` (+${lastPoints} pts)` : ''}
              </span>
            </div>
          ) : (
            <div className={`${styles.resultBadge} ${styles.incorrect}`}>
              <XCircle size={20} />
              <span>Not Quite! Try Another Round.</span>
            </div>
          )}

          {isCorrect ? (
            <p className={styles.bannerSub}>
              You pinpointed the changed coin at{' '}
              <strong>
                Row {flippedCoord.row + 1}, Column {flippedCoord.col + 1}
              </strong>
              .
            </p>
          ) : (
            <p className={styles.bannerSub}>
              You selected{' '}
              <strong>
                Row {userSelection ? userSelection.row + 1 : '-'}, Column{' '}
                {userSelection ? userSelection.col + 1 : '-'}
              </strong>{' '}
              — the actual flipped coin was at{' '}
              <strong className={styles.goldStrong}>
                Row {flippedCoord.row + 1}, Column {flippedCoord.col + 1}
              </strong>
              .
            </p>
          )}
        </div>

        {/* ── Side-by-Side Comparison ── */}
        <div className={styles.grids}>
          <div className={styles.gridBlock}>
            <h4 className={styles.gridLabel}>Original (All Even Parity)</h4>
            <CoinGrid grid={originalGrid} coinSize={coinSize} showLabels />
          </div>
          <div className={styles.gridBlock}>
            <h4 className={styles.gridLabel}>Modified (Odd Row ∩ Odd Col)</h4>
            <CoinGrid
              grid={modifiedGrid}
              coinSize={coinSize}
              highlights={highlights}
              oddRow={parityOddRow}
              oddCol={parityOddCol}
              showLabels
            />
          </div>
        </div>

        <div className={styles.answer}>
          <Target size={15} />
          <span>
            Intersection:{' '}
            <strong>
              Row {parityOddRow + 1} ∩ Column {parityOddCol + 1}
            </strong>
          </span>
        </div>

        {/* ── Parity Explanation ── */}
        <div className={styles.explanation}>
          <p>
            <strong>Parity Localization:</strong> Every row and column in the
            original grid had an <em>even</em> number of black coins. Flipping{' '}
            <strong>
              (Row {flippedCoord.row + 1}, Col {flippedCoord.col + 1})
            </strong>{' '}
            turned only <strong>Row {parityOddRow + 1}</strong> and{' '}
            <strong>Column {parityOddCol + 1}</strong> to <em>odd</em> parity —
            their intersection reveals the flipped coin.
          </p>
        </div>

        {/* ── Scoreboard ── */}
        <ScoreBoard stats={stats} />

        {/* ── Navigation Actions ── */}
        <div className={styles.actions}>
          <button type="button" className="btn btn-primary" onClick={onPlayAgain}>
            <RotateCcw size={16} /> Play Again
          </button>
          <button type="button" className="btn btn-secondary" onClick={onChangeSize}>
            <Settings size={16} /> Change Grid Size
          </button>
          <button type="button" className="btn btn-secondary" onClick={onLearn}>
            <Sigma size={16} /> Learn the Math
          </button>
          <button type="button" className="btn btn-secondary" onClick={onHome}>
            <Home size={16} /> Return Home
          </button>
        </div>
      </div>
    </div>
  );
}
