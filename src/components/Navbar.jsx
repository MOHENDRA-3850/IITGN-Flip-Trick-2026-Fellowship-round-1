import { useState } from 'react';
import {
  Compass,
  Play,
  Sigma,
  HelpCircle,
  SlidersHorizontal,
  Award,
  Menu,
  X,
} from 'lucide-react';
import { calculateAccuracy } from '../utils/gameLogic.js';
import styles from './Navbar.module.css';

export default function Navbar({
  screen,
  activeSection,
  stats,
  onExplore,
  onPlay,
  onMathematics,
  onHowItWorks,
  onConfigure,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const accuracy = calculateAccuracy(stats.correct, stats.rounds);
  const inActiveRound =
    screen === 'memorize' || screen === 'flip' || screen === 'challenge';

  const handleNav = (fn) => {
    setMobileOpen(false);
    fn();
  };

  const navItems = [
    {
      id: 'explore',
      label: 'Explore',
      icon: Compass,
      active: screen === 'welcome' && activeSection !== 'how-it-works',
      onClick: onExplore,
    },
    {
      id: 'play',
      label: 'Play',
      icon: Play,
      active: inActiveRound || screen === 'result',
      onClick: onPlay,
    },
    {
      id: 'mathematics',
      label: 'Mathematics',
      icon: Sigma,
      active: screen === 'learn',
      onClick: onMathematics,
    },
    {
      id: 'how-it-works',
      label: 'How It Works',
      icon: HelpCircle,
      active: screen === 'welcome' && activeSection === 'how-it-works',
      onClick: onHowItWorks,
    },
    {
      id: 'config',
      label: 'Configuration',
      icon: SlidersHorizontal,
      active: screen === 'config',
      onClick: onConfigure,
    },
  ];

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <button
          type="button"
          className={styles.brand}
          onClick={() => handleNav(onExplore)}
          title="Return to Flip Trick Home"
        >
          <span className={styles.brandCoin} aria-hidden="true">
            <span className={styles.brandCoinInner} />
          </span>
          <span className={styles.brandText}>
            FLIP <span className={styles.brandAccent}>TRICK</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className={styles.links}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.navBtn} ${item.active ? styles.active : ''}`}
                onClick={() => handleNav(item.onClick)}
              >
                <Icon size={14} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.rightCluster}>
          {stats.rounds > 0 && (
            <div className={styles.scorePill} title="Session score & accuracy">
              <Award size={13} />
              <span>{stats.score}</span>
              <span className={styles.pillSep}>·</span>
              <span className={styles.pillAcc}>{accuracy}%</span>
            </div>
          )}

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile glass dropdown */}
      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.mobileBtn} ${item.active ? styles.active : ''}`}
                onClick={() => handleNav(item.onClick)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
