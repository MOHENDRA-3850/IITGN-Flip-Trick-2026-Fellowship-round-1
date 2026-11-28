import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Settings,
  Home,
  BookOpen,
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
  const coinSize = gridSize <= 4 ? 50 : 40;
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
        {isCorrect ? (
          <div className={`${styles.resultBadge} ${styles.correct}`}>
            <CheckCircle2 size={20} />
            <span>Excellent! Correct Identification.{lastPoints > 0 ? ` (+${lastPoints} pts)` : ''}</span>
          </div>
        ) : (
          <div className={`${styles.resultBadge} ${styles.incorrect}`}>
            <XCircle size={20} />
            <span>Not Quite! Try Another Round.</span>
          </div>
        )}

        {isCorrect ? (
          <p className={styles.bannerSub}>
            You correctly spotted the flipped coin at{' '}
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
            (red) — the actual flipped coin was at{' '}
            <strong>
              Row {flippedCoord.row + 1}, Column {flippedCoord.col + 1}
            </strong>{' '}
            (amber).
          </p>
        )}

        {/* ── Grids Side-by-Side ── */}
        <div className={styles.grids}>
          <div className={styles.gridBlock}>
            <h4 className={styles.gridLabel}>Original (All Even Parity)</h4>
            <CoinGrid grid={originalGrid} coinSize={coinSize} showLabels />
          </div>
          <div className={styles.gridBlock}>
            <h4 className={styles.gridLabel}>Modified (Odd Row &amp; Col)</h4>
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
          <Target size={16} />
          <span>
            Changed cell:{' '}
            <strong>
              Row {flippedCoord.row + 1}, Column {flippedCoord.col + 1}
            </strong>
          </span>
        </div>

        {/* ── Explanation ── */}
        <div className={styles.explanation}>
          <p>
            <strong>Parity Localization:</strong> Every row and column in the original
            grid had an <em>even</em> number of black coins. Flipping{' '}
            <strong>
              (Row {flippedCoord.row + 1}, Col {flippedCoord.col + 1})
            </strong>{' '}
            turned only <strong>Row {parityOddRow + 1}</strong> and{' '}
            <strong>Column {parityOddCol + 1}</strong> to <em>odd</em> parity — their
            intersection identifies the changed coin.
          </p>
        </div>

        {/* ── Stats ── */}
        <ScoreBoard stats={stats} />

        {/* ── Actions ── */}
        <div className={styles.actions}>
          <button className="btn btn-primary" onClick={onPlayAgain}>
            <RotateCcw size={16} /> Play Again
          </button>
          <button className="btn btn-secondary" onClick={onChangeSize}>
            <Settings size={16} /> Change Grid Size
          </button>
          <button className="btn btn-secondary" onClick={onLearn}>
            <BookOpen size={16} /> Learn the Math
          </button>
          <button className="btn btn-secondary" onClick={onHome}>
            <Home size={16} /> Return Home
          </button>
        </div>
      </div>
    </div>
  );
}
