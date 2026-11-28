import styles from './CoinCell.module.css';

/**
 * A single coin cell in the grid.
 *
 * Props:
 *  - value       : 0 (white) or 1 (black)
 *  - onClick     : optional click handler
 *  - selected    : is this cell the user's current selection?
 *  - highlighted : used in result view to show the flipped cell
 *  - highlightType: 'correct' | 'incorrect' | 'actual'
 *  - interactive : show pointer cursor & hover effects?
 *  - size        : pixel size of the coin (default 56)
 */
export default function CoinCell({
  value,
  onClick,
  selected = false,
  highlighted = false,
  highlightType = '',
  interactive = false,
  size = 56,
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
      className={coinClass}
      style={{ width: size, height: size }}
      onClick={onClick}
      disabled={!interactive}
      aria-label={`Cell ${value === 1 ? 'black' : 'white'}${selected ? ', selected' : ''}`}
    />
  );
}
