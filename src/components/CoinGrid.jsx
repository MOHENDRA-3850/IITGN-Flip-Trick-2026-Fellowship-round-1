import CoinCell from './CoinCell.jsx';
import styles from './CoinGrid.module.css';

/**
 * Renders an N×N 3D coin matrix inside a floating glass tray.
 */
export default function CoinGrid({
  grid,
  onCellClick,
  selectedCell = null,
  highlights = [],
  oddRow = null,
  oddCol = null,
  interactive = false,
  coinSize = 56,
  showLabels = false,
  showBits = false,
}) {
  if (!grid || grid.length === 0) return null;

  const size = grid.length;
  const gap = coinSize <= 42 ? 6 : 8;
  const rowLabelWidth = Math.max(24, Math.round(coinSize * 0.52));

  const getHighlight = (r, c) =>
    highlights.find((h) => h.row === r && h.col === c);

  return (
    <div className={styles.tray}>
      <div className={styles.gridWrapper} style={{ gap }}>
        {showLabels && (
          <div
            className={styles.colLabels}
            style={{
              gap,
              paddingLeft: rowLabelWidth + gap + 4,
              paddingRight: 4,
            }}
          >
            {Array.from({ length: size }, (_, c) => (
              <span
                key={c}
                className={`${styles.label} ${oddCol === c ? styles.oddLabel : ''}`}
                style={{ width: coinSize }}
              >
                C{c + 1}
              </span>
            ))}
          </div>
        )}

        {grid.map((row, r) => (
          <div
            key={r}
            className={`${styles.row} ${oddRow === r ? styles.oddRow : ''}`}
            style={{ gap }}
          >
            {showLabels && (
              <span
                className={`${styles.label} ${oddRow === r ? styles.oddLabel : ''}`}
                style={{ width: rowLabelWidth }}
              >
                R{r + 1}
              </span>
            )}
            {row.map((val, c) => {
              const hl = getHighlight(r, c);
              const isInOddCross = oddRow === r || oddCol === c;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`${styles.cellSlot} ${
                    oddCol === c && oddRow !== r ? styles.oddColSlot : ''
                  } ${isInOddCross && oddRow === r && oddCol === c ? styles.intersectionSlot : ''}`}
                >
                  <CoinCell
                    value={val}
                    size={coinSize}
                    interactive={interactive}
                    selected={selectedCell?.row === r && selectedCell?.col === c}
                    highlighted={!!hl}
                    highlightType={hl?.type}
                    showBit={showBits}
                    onClick={
                      interactive && onCellClick
                        ? () => onCellClick(r, c)
                        : undefined
                    }
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
