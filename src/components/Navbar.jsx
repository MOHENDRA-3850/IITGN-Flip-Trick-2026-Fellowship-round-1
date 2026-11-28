import { Home, SlidersHorizontal, Sigma, Award } from 'lucide-react';
import { calculateAccuracy } from '../utils/gameLogic.js';
import styles from './Navbar.module.css';

export default function Navbar({ screen, stats, onHome, onConfigure, onLearn }) {
  const accuracy = calculateAccuracy(stats.correct, stats.rounds);
  const inActiveRound = screen === 'memorize' || screen === 'flip' || screen === 'challenge';

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <button
          type="button"
          className={styles.brand}
          onClick={onHome}
          title="Return to Home"
        >
          <span className={styles.brandCoin} aria-hidden="true">
            <span className={styles.brandCoinCore} />
          </span>
          <span className={styles.brandText}>
            IITGN <span className={styles.brandAccent}>FLIP TRICK</span>
          </span>
        </button>

        <div className={styles.links}>
          <button
            type="button"
            className={`${styles.navBtn} ${screen === 'welcome' ? styles.active : ''}`}
            onClick={onHome}
          >
            <Home size={15} />
            <span>Home</span>
          </button>

          <button
            type="button"
            className={`${styles.navBtn} ${
              screen === 'config' || inActiveRound ? styles.active : ''
            }`}
            onClick={onConfigure}
          >
            <SlidersHorizontal size={15} />
            <span>{inActiveRound ? 'New Game' : 'Play'}</span>
          </button>

          <button
            type="button"
            className={`${styles.navBtn} ${screen === 'learn' ? styles.active : ''}`}
            onClick={onLearn}
          >
            <Sigma size={15} />
            <span>Mathematics</span>
          </button>
        </div>

        {stats.rounds > 0 && (
          <div className={styles.scorePill} title="Session score & accuracy">
            <Award size={14} className={styles.pillIcon} />
            <span>{stats.score} pts</span>
            <span className={styles.pillSep}>·</span>
            <span className={styles.pillAcc}>{accuracy}%</span>
          </div>
        )}
      </nav>
    </header>
  );
}
