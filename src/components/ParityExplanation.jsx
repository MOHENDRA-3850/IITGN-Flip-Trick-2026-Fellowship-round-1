import { useState, useMemo, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Binary,
  Grid3X3,
  FlipVertical,
  Crosshair,
  RefreshCw,
  RotateCcw,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import CoinCell from './CoinCell.jsx';
import CoinGrid from './CoinGrid.jsx';
import {
  createParityGrid,
  flipCellAt,
  calculateRowParity,
  calculateColumnParity,
  identifyFlippedCell,
} from '../utils/gameLogic.js';
import styles from './ParityExplanation.module.css';

export default function ParityExplanation({ onBack, onStartChallenge }) {
  // Interactive 1D row parity demo
  const [sampleRow, setSampleRow] = useState([1, 0, 1, 0]);
  const sampleSum = sampleRow.reduce((a, b) => a + b, 0);
  const sampleParity = calculateRowParity(sampleRow);

  // Interactive 2D single-flip parity lab
  const [labSize, setLabSize] = useState(5);
  const [baseGrid, setBaseGrid] = useState(() => createParityGrid(5));
  const [flippedPos, setFlippedPos] = useState({ row: 1, col: 2 });

  // Animated detection walkthrough state: 'idle' | 'flip' | 'row' | 'col' | 'done'
  const [animPhase, setAnimPhase] = useState('done');
  const timersRef = useRef([]);

  const clearAnimTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearAnimTimers(), []);

  const activeGrid = useMemo(() => {
    if (!flippedPos) return baseGrid;
    return flipCellAt(baseGrid, flippedPos.row, flippedPos.col);
  }, [baseGrid, flippedPos]);

  const rowParities = useMemo(
    () => activeGrid.map((r) => calculateRowParity(r)),
    [activeGrid]
  );
  const colParities = useMemo(
    () =>
      Array.from({ length: activeGrid.length }, (_, c) =>
        calculateColumnParity(activeGrid, c)
      ),
    [activeGrid]
  );

  const detected = useMemo(() => {
    if (!flippedPos) return null;
    return identifyFlippedCell(activeGrid);
  }, [activeGrid, flippedPos]);

  const handleSizeSwitch = (size) => {
    clearAnimTimers();
    setLabSize(size);
    setBaseGrid(createParityGrid(size));
    setFlippedPos({ row: 1, col: 1 });
    setAnimPhase('done');
  };

  const handleNewGrid = () => {
    clearAnimTimers();
    setBaseGrid(createParityGrid(labSize));
    setFlippedPos(null);
    setAnimPhase('idle');
  };

  const handleResetFlip = () => {
    clearAnimTimers();
    setFlippedPos(null);
    setAnimPhase('idle');
  };

  const handleLabCoinClick = (r, c) => {
    clearAnimTimers();
    if (flippedPos && flippedPos.row === r && flippedPos.col === c) {
      setFlippedPos(null);
      setAnimPhase('idle');
    } else {
      setFlippedPos({ row: r, col: c });
      setAnimPhase('done');
    }
  };

  const runAnimatedDemo = () => {
    clearAnimTimers();
    const r = Math.floor(Math.random() * labSize);
    const c = Math.floor(Math.random() * labSize);
    setFlippedPos({ row: r, col: c });
    setAnimPhase('flip');

    timersRef.current.push(
      setTimeout(() => setAnimPhase('row'), 700),
      setTimeout(() => setAnimPhase('col'), 1450),
      setTimeout(() => setAnimPhase('done'), 2200)
    );
  };

  const toggleSampleBit = (idx) => {
    setSampleRow((prev) => prev.map((v, i) => (i === idx ? (v === 1 ? 0 : 1) : v)));
  };

  const showOddRow =
    detected && (animPhase === 'row' || animPhase === 'col' || animPhase === 'done')
      ? detected.row
      : null;
  const showOddCol =
    detected && (animPhase === 'col' || animPhase === 'done') ? detected.col : null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={`${styles.heroPanel} glass-card animate-in`}>
          <div className={styles.topRow}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onBack}
            >
              <ArrowLeft size={15} /> Back
            </button>

            <span className={styles.pill}>
              <Sparkles size={13} /> 2D Even Parity Lab
            </span>
          </div>

          <h2 className={styles.mainTitle}>The Mathematics of Hidden Changes</h2>
          <p className={styles.intro}>
            Explore how <strong>2D Even Parity</strong> turns a grid of black and
            white coins into a self-checking mathematical matrix capable of
            detecting and pinpointing any single-bit flip.
          </p>
        </div>

        {/* ── Interactive 2D Single-Bit Flip Lab ── */}
        <section className={`${styles.labCard} glass-card animate-in`}>
          <div className={styles.labHeader}>
            <div>
              <h3 className={styles.labTitle}>
                <Crosshair size={18} className={styles.limeIcon} />
                Interactive Single-Flip Intersection Lab
              </h3>
              <p className={styles.labSub}>
                Click any coin below to flip it (0 ↔ 1), or run the{' '}
                <span className={styles.goldText}>Animated Proof</span> to watch row
                and column parity localize the change step by step.
              </p>
            </div>

            <div className={styles.labControls}>
              <div className={styles.sizeToggle}>
                {[4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`${styles.segBtn} ${
                      labSize === s ? styles.segActive : ''
                    }`}
                    onClick={() => handleSizeSwitch(s)}
                  >
                    {s}×{s}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={runAnimatedDemo}
              >
                <Zap size={14} /> Animate Proof
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleResetFlip}
                disabled={!flippedPos}
              >
                <RotateCcw size={14} /> Reset Flip
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleNewGrid}
              >
                <RefreshCw size={14} /> New Grid
              </button>
            </div>
          </div>

          {/* Step progress pill indicator */}
          <div className={styles.stepStrip}>
            <span className={animPhase === 'flip' ? styles.stepActive : ''}>
              1. Single Bit Flip
            </span>
            <span className={animPhase === 'row' ? styles.stepActive : ''}>
              2. Scan Row Parities
            </span>
            <span className={animPhase === 'col' ? styles.stepActive : ''}>
              3. Scan Column Parities
            </span>
            <span className={animPhase === 'done' && detected ? styles.stepActive : ''}>
              4. Unique Intersection
            </span>
          </div>

          <div className={styles.labStage}>
            <div className={styles.labGridArea}>
              <CoinGrid
                grid={activeGrid}
                interactive
                coinSize={labSize === 4 ? 54 : 44}
                showLabels
                showBits
                oddRow={showOddRow}
                oddCol={showOddCol}
                highlights={
                  flippedPos && animPhase === 'done'
                    ? [{ row: flippedPos.row, col: flippedPos.col, type: 'flipped' }]
                    : []
                }
                onCellClick={handleLabCoinClick}
              />
            </div>

            <div className={styles.parityReadout}>
              <div className={styles.readoutBlock}>
                <h4>Row Parities (mod 2)</h4>
                <div className={styles.parityList}>
                  {rowParities.map((p, r) => (
                    <div
                      key={r}
                      className={`${styles.parityBadge} ${
                        p === 1 && showOddRow === r ? styles.oddBadge : styles.evenBadge
                      }`}
                    >
                      <span>R{r + 1}</span>
                      <span>
                        {p === 1 && showOddRow === r ? '1 (ODD)' : p === 1 ? '1 (ODD)' : '0 (EVEN)'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.readoutBlock}>
                <h4>Column Parities (mod 2)</h4>
                <div className={styles.parityList}>
                  {colParities.map((p, c) => (
                    <div
                      key={c}
                      className={`${styles.parityBadge} ${
                        p === 1 && showOddCol === c ? styles.oddBadge : styles.evenBadge
                      }`}
                    >
                      <span>C{c + 1}</span>
                      <span>
                        {p === 1 ? '1 (ODD)' : '0 (EVEN)'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.intersectionBox}>
                {detected && animPhase === 'done' ? (
                  <>
                    <span className={styles.interLabel}>DETECTED INTERSECTION</span>
                    <strong className={styles.interValue}>
                      Row {detected.row + 1} ∩ Column {detected.col + 1}
                    </strong>
                    <span className={styles.interNote}>
                      Flipped bit: {baseGrid[flippedPos.row][flippedPos.col]} →{' '}
                      {activeGrid[flippedPos.row][flippedPos.col]}
                    </span>
                  </>
                ) : detected ? (
                  <>
                    <span className={styles.interLabel}>ANALYZING MATRIX</span>
                    <strong className={styles.interValue}>
                      {animPhase === 'flip'
                        ? 'Secret bit flipped…'
                        : animPhase === 'row'
                        ? `Odd Row located: Row ${detected.row + 1}`
                        : `Odd Column located: Column ${detected.col + 1}`}
                    </strong>
                    <span className={styles.interNote}>
                      Scanning parity lines across the grid…
                    </span>
                  </>
                ) : (
                  <>
                    <span className={styles.interLabel}>PARITY STATUS</span>
                    <strong className={styles.interEven}>All Rows &amp; Cols Even</strong>
                    <span className={styles.interNote}>
                      Click any coin on the board or click Animate Proof.
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── 6 Concept Cards Grid ── */}
        <div className={styles.conceptsGrid}>
          <article className={`${styles.conceptCard} glass-card`}>
            <h3 className={styles.cardTitle}>
              <Binary size={17} className={styles.limeIcon} />
              1. Binary Representation
            </h3>
            <p className={styles.cardBody}>
              Each coin encodes a single binary bit, turning the board into an{' '}
              <code>N × N</code> binary matrix:
            </p>
            <div className={styles.legendRow}>
              <div className={styles.legendItem}>
                <CoinCell value={1} size={36} showBit />
                <span>Black coin = 1</span>
              </div>
              <div className={styles.legendItem}>
                <CoinCell value={0} size={36} showBit />
                <span>White coin = 0</span>
              </div>
            </div>
          </article>

          <article className={`${styles.conceptCard} glass-card`}>
            <h3 className={styles.cardTitle}>
              <Grid3X3 size={17} className={styles.limeIcon} />
              2. Even Parity (Click to Test)
            </h3>
            <p className={styles.cardBody}>
              A sequence has <strong>even parity</strong> when the count of black
              coins (<code>1</code>s) is even (<code>sum mod 2 = 0</code>):
            </p>
            <div className={styles.sampleRow}>
              {sampleRow.map((bit, i) => (
                <CoinCell
                  key={i}
                  value={bit}
                  size={38}
                  interactive
                  showBit
                  onClick={() => toggleSampleBit(i)}
                />
              ))}
              <span
                className={`${styles.sampleStatus} ${
                  sampleParity === 0 ? styles.evenBadge : styles.oddBadge
                }`}
              >
                Σ={sampleSum} · {sampleParity === 0 ? 'EVEN' : 'ODD'}
              </span>
            </div>
          </article>

          <article className={`${styles.conceptCard} glass-card`}>
            <h3 className={styles.cardTitle}>
              <Grid3X3 size={17} className={styles.limeIcon} />
              3. Row Parity Construction
            </h3>
            <p className={styles.cardBody}>
              Starting from a random <code>(N−1) × (N−1)</code> core, append a
              final parity column: append <code>1</code> if a row&apos;s black-coin
              count is odd, or <code>0</code> if even.
            </p>
            <pre className={styles.miniMatrix}>
{`1  0  1  1  |  1   (sum=3, odd  → 1)
0  1  1  0  |  0   (sum=2, even → 0)`}
            </pre>
          </article>

          <article className={`${styles.conceptCard} glass-card`}>
            <h3 className={styles.cardTitle}>
              <Grid3X3 size={17} className={styles.limeIcon} />
              4. Column Parity Construction
            </h3>
            <p className={styles.cardBody}>
              Next, compute each column&apos;s sum (including the parity column)
              and append a bottom parity row so every column also sums to an even
              number.
            </p>
            <pre className={styles.miniMatrix}>
{`Col sums:  2   2   3   2   3
Parity :   0   0   1   0   1`}
            </pre>
          </article>

          <article className={`${styles.conceptCard} glass-card`}>
            <h3 className={styles.cardTitle}>
              <FlipVertical size={17} className={styles.limeIcon} />
              5. Single-Bit Flip Detection
            </h3>
            <p className={styles.cardBody}>
              Flipping one coin switches <code>0 → 1</code> or{' '}
              <code>1 → 0</code>, shifting its row sum and column sum by{' '}
              <code>±1</code>. Both transition from even to <strong>odd</strong>{' '}
              parity, proving a single error occurred.
            </p>
          </article>

          <article className={`${styles.conceptCard} glass-card`}>
            <h3 className={styles.cardTitle}>
              <Crosshair size={17} className={styles.limeIcon} />
              6. Intersection Identification
            </h3>
            <p className={styles.cardBody}>
              Because only one row and one column turn odd after a single flip,
              scanning all row and column parities yields a unique coordinate:{' '}
              <code>(Odd Row, Odd Column)</code>.
            </p>
          </article>
        </div>

        <div className={styles.footerActions}>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={onStartChallenge}
          >
            <Play size={18} /> Try the Challenge
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-lg"
            onClick={onBack}
          >
            <ArrowLeft size={17} /> Return
          </button>
        </div>
      </div>
    </div>
  );
}
