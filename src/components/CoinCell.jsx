import styles from './CoinCell.module.css';

/**
 * A single physical 3D ceramic coin with metallic bezel rim.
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
      data-cursor={interactive ? 'coin' : undefined}
      aria-label={`Coin ${value === 1 ? 'black (1)' : 'white (0)'}${
        selected ? ', selected' : ''
      }`}
    >
      <span className={styles.metallicBezel} aria-hidden="true">
        <span className={styles.ceramicDome}>
          <span className={styles.innerGroove}>
            {showBit ? <span className={styles.bitText}>{value}</span> : null}
          </span>
        </span>
      </span>
    </button>
  );
}
