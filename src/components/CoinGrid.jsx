import CoinCell from './CoinCell.jsx';
import styles from './CoinGrid.module.css';

/**
 * Renders an N×N grid of coins.
 *
 * Props:
 *  - grid         : 2-D array of 0/1
 *  - onCellClick  : (row, col) => void (optional)
 *  - selectedCell : { row, col } | null
 *  - highlights   : [{ row, col, type }] (for result screen)
 *  - oddRow       : number | null (for result parity visualization)
 *  - oddCol       : number | null (for result parity visualization)
 *  - interactive  : boolean
 *  - coinSize     : number
 *  - showLabels   : show 1-based row/col index labels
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
}) {
  if (!grid || grid.length === 0) return null;

  const size = grid.length;
  const rowLabelWidth = Math.round(coinSize * 0.55);

  const getHighlight = (r, c) =>
    highlights.find((h) => h.row === r && h.col === c);

  return (
    <div className={styles.gridWrapper}>
      {showLabels && (
        <div
          className={styles.colLabels}
          style={{ paddingLeft: rowLabelWidth + 6 }}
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
            return (
              <CoinCell
                key={`${r}-${c}`}
                value={val}
                size={coinSize}
                interactive={interactive}
                selected={selectedCell?.row === r && selectedCell?.col === c}
                highlighted={!!hl}
                highlightType={hl?.type}
                onClick={
                  interactive && onCellClick
                    ? () => onCellClick(r, c)
                    : undefined
                }
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
