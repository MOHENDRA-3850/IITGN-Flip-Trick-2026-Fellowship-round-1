import { Sparkles, BookOpen, ArrowRight } from 'lucide-react';
import styles from './WelcomeScreen.module.css';

export default function WelcomeScreen({ onStart, onLearn }) {
  return (
    <div className={styles.wrapper}>
      {/* Decorative background blobs */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      <div className={`${styles.card} glass-card animate-in`}>
        {/* Badge */}
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>IIT Gandhinagar · Winter 2026</span>
        </div>

        {/* Title */}
        <h1 className={styles.title}>
          FLIP <span className={styles.highlight}>TRICK</span>
        </h1>
        <p className={styles.subtitle}>The Mathematics of Hidden Changes</p>

        {/* Description */}
        <p className={styles.description}>
          Can you identify the one coin that changed its color?
        </p>

        {/* How it works */}
        <div className={styles.steps}>
          <Step n="1" text="Memorize the coin arrangement carefully" />
          <Step n="2" text="One random coin is secretly flipped" />
          <Step n="3" text="Identify the changed coin and explore the parity math" />
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button className="btn btn-primary btn-lg" onClick={onStart}>
            Start Game <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary" onClick={onLearn}>
            <BookOpen size={16} /> Learn the Math
          </button>
        </div>
      </div>

      <footer className={styles.footer}>
        Ulat Plat Activity · IIT Gandhinagar Internship / Fellowship 2026
      </footer>
    </div>
  );
}

function Step({ n, text }) {
  return (
    <div className={styles.step}>
      <span className={styles.stepNum}>{n}</span>
      <span className={styles.stepText}>{text}</span>
    </div>
  );
}
