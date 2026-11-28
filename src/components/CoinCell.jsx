import styles from './CoinCell.module.css';

/**
 * A single 3D tactile coin cell in the grid.
 *
 * Props:
 *  - value         : 0 (pearl white) or 1 (obsidian black)
 *  - onClick       : optional click handler
 *  - selected      : is this cell the user's current selection?
 *  - highlighted   : used in result / math view to show special states
 *  - highlightType : 'correct' | 'incorrect' | 'actual' | 'flipped'
 *  - interactive   : show pointer cursor & 3D hover lift?
 *  - size          : pixel size of the coin (default 56)
 *  - showBit       : optionally render 1 / 0 micro-index inside coin
 */
export default function CoinCell({
  value,
  onClick,
  selected = false,
  highlighted = false,
  highlightType = '',
  interactive = false,
  size = 56,
  showBit = false,
}) {
  const coinClass = [
    styles.coin,
    value === 1 ? styles.black : styles.white,
    interactive ? styles.interactive : '',
    selected ? styles.selected : '',
    highlighted ? styles[highlightType] || '' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={coinClass}
      style={{ width: size, height: size }}
      onClick={onClick}
      disabled={!interactive}
      aria-label={`Coin ${value === 1 ? 'black (1)' : 'white (0)'}${
        selected ? ', selected' : ''
      }`}
    >
      <span className={styles.innerBevel} aria-hidden="true">
        {showBit ? <span className={styles.bitText}>{value}</span> : null}
      </span>
    </button>
  );
}
