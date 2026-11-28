import { lazy, Suspense } from 'react';
import { ArrowRight, Sigma, Eye, Shuffle, Crosshair, ShieldCheck } from 'lucide-react';
import styles from './WelcomeScreen.module.css';

const Hero3DCanvas = lazy(() => import('./Hero3DCanvas.jsx'));

export default function WelcomeScreen({ onStart, onLearn }) {
  return (
    <div className={styles.page}>
      {/* ── Hero Section ── */}
      <section className={styles.heroSection}>
        <div className={styles.heroGrid}>
          {/* Left Editorial Column */}
          <div className={`${styles.heroCopy} animate-in`}>
            <div className={styles.labelPill}>
              <span className={styles.labelDot} aria-hidden="true" />
              <span>MATHEMATICS OF HIDDEN CHANGES</span>
            </div>

            <p className={styles.brandTag}>IITGN FLIP TRICK</p>

            <h1 className={styles.headline}>
              One Flip.
              <br />
              <span className={styles.headlineLime}>An Entire World</span>
              <br />
              of Logic.
            </h1>

            <p className={styles.supporting}>
              Discover the hidden mathematics of a single change. Observe, remember,
              analyze and identify the flipped coin using the power of
              two-dimensional parity.
            </p>

            <div className={styles.ctaRow}>
              <button
                type="button"
                className={`btn btn-primary btn-lg ${styles.startBtn}`}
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
                Mathematics Lab
              </button>
            </div>
          </div>

          {/* Right Spatial 3D WebGL Coin Instrument */}
          <div className={`${styles.instrumentStage} animate-in`}>
            <div className={`${styles.instrumentPanel} glass-card`}>
              <div className={styles.instrumentTop}>
                <span className={styles.instrumentTag}>
                  <ShieldCheck size={14} className={styles.limeIcon} />
                  2D PARITY INSTRUMENT · 4×4
                </span>
                <span className={styles.instrumentReadout}>Σ ≡ 0 (mod 2)</span>
              </div>

              <div className={styles.canvasFrame}>
                <Suspense
                  fallback={
                    <div
                      style={{
                        height: 380,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.78rem',
                      }}
                    >
                      Initializing 3D Parity Instrument…
                    </div>
                  }
                >
                  <Hero3DCanvas />
                </Suspense>
              </div>

              <div className={styles.instrumentFooter}>
                <span>Obsidian Ceramic (1) · Pearl Ceramic (0)</span>
                <span className={styles.goldTag}>1 Flip → Unique Intersection</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works Architectural Section ── */}
      <section id="how-it-works" className={styles.howSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionKicker}>HOW IT WORKS</span>
          <h2 className={styles.sectionTitle}>
            Three Steps From Observation to Mathematical Proof
          </h2>
        </div>

        <div className={styles.howGrid}>
          <article className={`${styles.howCard} glass-card`}>
            <div className={styles.howIcon}>
              <Eye size={20} />
            </div>
            <span className={styles.howNum}>01 · OBSERVE</span>
            <h3>Memorize the Parity Matrix</h3>
            <p>
              A balanced 4×4 or 5×5 grid of obsidian and pearl coins appears for a
              timed memorization window. Every row and column holds an even count
              of black coins.
            </p>
          </article>

          <article className={`${styles.howCard} glass-card`}>
            <div className={styles.howIcon}>
              <Shuffle size={20} />
            </div>
            <span className={styles.howNum}>02 · PERTURB</span>
            <h3>One Secret Bit Flips</h3>
            <p>
              Exactly one coin flips silently between black (1) and white (0),
              turning one row and one column from even parity to odd parity with
              zero visual hints.
            </p>
          </article>

          <article className={`${styles.howCard} glass-card`}>
            <div className={styles.howIcon}>
              <Crosshair size={20} />
            </div>
            <span className={styles.howNum}>03 · LOCALIZE</span>
            <h3>Identify the Intersection</h3>
            <p>
              Select the coin you believe changed. Afterward, inspect how the
              single odd row and single odd column intersect at the exact flipped
              cell.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
