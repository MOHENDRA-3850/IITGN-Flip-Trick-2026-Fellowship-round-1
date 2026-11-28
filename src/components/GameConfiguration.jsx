import { Settings, Play, ArrowLeft, Grid3X3, Clock, Gauge, Sparkles } from 'lucide-react';
import { calculateRoundPoints } from '../utils/gameLogic.js';
import styles from './GameConfiguration.module.css';

const GRID_OPTIONS = [
  { value: 4, label: '4 × 4', sub: '3×3 core + parity' },
  { value: 5, label: '5 × 5', sub: '4×4 core + parity' },
];
const TIME_OPTIONS = [5, 10, 15];
const DIFFICULTY_OPTIONS = [
  {
    value: 'easy',
    label: 'Easy',
    grid: 4,
    time: 15,
    desc: '4 × 4 grid · 15s memorization (1.0× multiplier)',
  },
  {
    value: 'medium',
    label: 'Medium',
    grid: 5,
    time: 10,
    desc: '5 × 5 grid · 10s memorization (1.2× multiplier)',
  },
  {
    value: 'hard',
    label: 'Hard',
    grid: 5,
    time: 5,
    desc: '5 × 5 grid · 5s memorization (1.5× multiplier)',
  },
];

export default function GameConfiguration({
  gridSize,
  setGridSize,
  memTime,
  setMemTime,
  difficulty,
  setDifficulty,
  onStartChallenge,
  onBack,
}) {
  const activeDiff =
    DIFFICULTY_OPTIONS.find((d) => d.value === difficulty) || DIFFICULTY_OPTIONS[1];
  const potentialPoints = calculateRoundPoints(gridSize, memTime, difficulty);

  const handleDifficultySelect = (opt) => {
    setDifficulty(opt.value);
    setGridSize(opt.grid);
    setMemTime(opt.time);
  };

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} glass-card animate-in`}>
        <div className={styles.topRow}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onBack}
          >
            <ArrowLeft size={15} /> Back
          </button>

          <div className={styles.rewardPill}>
            <Sparkles size={13} />
            <span>+{potentialPoints} pts / win</span>
          </div>
        </div>

        <div className={styles.header}>
          <div className={styles.iconWrap}>
            <Settings size={20} />
          </div>
          <div>
            <h2>Configure Challenge</h2>
            <p className={styles.subHeader}>
              Customize board size, memorization window, and difficulty
            </p>
          </div>
        </div>

        {/* Difficulty Preset */}
        <Section title="Difficulty Preset" icon={<Gauge size={14} />}>
          <div className={styles.options}>
            {DIFFICULTY_OPTIONS.map((d) => (
              <button
                key={d.value}
                type="button"
                className={`${styles.optionBtn} ${
                  difficulty === d.value ? styles.active : ''
                }`}
                onClick={() => handleDifficultySelect(d)}
              >
                {d.label}
              </button>
            ))}
          </div>
          <p className={styles.diffDesc}>{activeDiff.desc}</p>
        </Section>

        {/* Grid Dimensions */}
        <Section title="Grid Dimensions" icon={<Grid3X3 size={14} />}>
          <div className={styles.options}>
            {GRID_OPTIONS.map((o) => (
              <button
                key={o.value}
                type="button"
                className={`${styles.optionBtn} ${styles.gridOption} ${
                  gridSize === o.value ? styles.active : ''
                }`}
                onClick={() => setGridSize(o.value)}
              >
                <span className={styles.optMain}>
                  <Grid3X3 size={15} />
                  {o.label}
                </span>
                <span className={styles.optSub}>{o.sub}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Memorization Duration */}
        <Section title="Memorization Duration" icon={<Clock size={14} />}>
          <div className={styles.options}>
            {TIME_OPTIONS.map((t) => (
              <button
                key={t}
                type="button"
                className={`${styles.optionBtn} ${
                  memTime === t ? styles.active : ''
                }`}
                onClick={() => setMemTime(t)}
              >
                {t} seconds
              </button>
            ))}
          </div>
        </Section>

        <button
          type="button"
          className="btn btn-primary btn-lg"
          style={{ width: '100%', marginTop: '0.75rem' }}
          onClick={onStartChallenge}
        >
          <Play size={18} /> Start Challenge
        </button>
      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>
        {icon}
        <span>{title}</span>
      </h3>
      {children}
    </div>
  );
}
