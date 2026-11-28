import { ArrowRight, Sigma, Sparkles, ShieldCheck, Layers } from 'lucide-react';
import CoinCell from './CoinCell.jsx';
import styles from './WelcomeScreen.module.css';

// Valid 4x4 even-parity showcase grid for the 3D hero board
const HERO_GRID = [
  [1, 0, 1, 0],
  [0, 1, 1, 0],
  [1, 1, 0, 0],
  [0, 0, 0, 0],
];

export default function WelcomeScreen({ onStart, onLearn }) {
  return (
    <section className={styles.wrapper}>
      {/* Ambient volumetric lime & forest glow */}
      <div className={styles.glowPrimary} aria-hidden="true" />
      <div className={styles.glowSecondary} aria-hidden="true" />

      <div className={styles.heroLayout}>
        {/* ── Left Column: Editorial Headline & CTA ── */}
        <div className={`${styles.heroCopy} animate-in`}>
          <div className={styles.badge}>
            <Sparkles size={13} />
            <span>IIT Gandhinagar · Winter 2026 · Ulat Plat Activity</span>
          </div>

          <p className={styles.brandKicker}>IITGN FLIP TRICK</p>

          <h1 className={styles.title}>
            One Flip.
            <br />
            One Hidden Change.
            <br />
            <span className={styles.titleAccent}>Can You Find It?</span>
          </h1>

          <p className={styles.subtitle}>
            Explore the fascinating mathematics of hidden changes through the power
            of 2D Even Parity.
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              className={`btn btn-primary btn-lg ${styles.ctaBtn}`}
              onClick={onStart}
            >
              START CHALLENGE
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={onLearn}
            >
              <Sigma size={18} />
              Explore Parity Math
            </button>
          </div>

          {/* 3-Step Micro Guide */}
          <div className={styles.stepsRow}>
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>01</span>
              <span>Memorize the parity grid</span>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>02</span>
              <span>One coin secretly flips</span>
            </div>
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>03</span>
              <span>Detect the changed cell</span>
            </div>
          </div>
        </div>

        {/* ── Right Column: 3D Coin Showcase & Concept Preview ── */}
        <div className={`${styles.showcase} animate-in`}>
          <div className={styles.spatialStage}>
            {/* Floating glass parity readout */}
            <div className={`${styles.floatChip} ${styles.chipTop}`}>
              <ShieldCheck size={14} className={styles.chipLime} />
              <span>Even Parity Lock: Active</span>
            </div>

            {/* 3D tilted coin matrix */}
            <div className={styles.board3d}>
              <div className={styles.boardHeader}>
                <span className={styles.boardTitle}>4×4 PARITY MATRIX</span>
                <span className={styles.boardMeta}>Σ row ≡ 0 (mod 2)</span>
              </div>

              <div className={styles.coinMatrix}>
                {HERO_GRID.map((row, r) => (
                  <div key={r} className={styles.coinRow}>
                    {row.map((val, c) => (
                      <CoinCell
                        key={`${r}-${c}`}
                        value={val}
                        size={48}
                        highlighted={r === 1 && c === 2}
                        highlightType={r === 1 && c === 2 ? 'actual' : ''}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Mathematical concept preview glass card */}
            <div className={`${styles.conceptCard} glass-card`}>
              <div className={styles.conceptHeader}>
                <Layers size={15} className={styles.chipLime} />
                <span>Concept Preview · 2D Parity</span>
              </div>
              <p className={styles.conceptText}>
                Constructed so every row &amp; column holds an <strong>even</strong> count
                of black coins. Flipping a single coin breaks parity in{' '}
                <span className={styles.goldText}>1 row ∩ 1 column</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
