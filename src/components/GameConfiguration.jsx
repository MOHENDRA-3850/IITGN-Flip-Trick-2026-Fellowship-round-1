import { Settings, Play, ArrowLeft, Grid3X3, Clock, Gauge } from 'lucide-react';
import styles from './GameConfiguration.module.css';

const GRID_OPTIONS = [
  { value: 4, label: '4 × 4' },
  { value: 5, label: '5 × 5' },
];
const TIME_OPTIONS = [5, 10, 15];
const DIFFICULTY_OPTIONS = [
  {
    value: 'easy',
    label: 'Easy',
    grid: 4,
    time: 15,
    desc: 'Recommended: 4 × 4 grid with 15s memorization (1.0× score)',
  },
  {
    value: 'medium',
    label: 'Medium',
    grid: 5,
    time: 10,
    desc: 'Recommended: 5 × 5 grid with 10s memorization (1.2× score)',
  },
  {
    value: 'hard',
    label: 'Hard',
    grid: 5,
    time: 5,
    desc: 'Recommended: 5 × 5 grid with 5s memorization (1.5× score)',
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

  const handleDifficultySelect = (opt) => {
    setDifficulty(opt.value);
    setGridSize(opt.grid);
    setMemTime(opt.time);
  };

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} glass-card animate-in`}>
        <button className={`btn btn-secondary btn-sm ${styles.backBtn}`} onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>

        <div className={styles.header}>
          <Settings size={22} className={styles.icon} />
          <h2>Game Configuration</h2>
        </div>

        {/* Difficulty Preset */}
        <Section title="Difficulty Preset" icon={<Gauge size={14} />}>
          <div className={styles.options}>
            {DIFFICULTY_OPTIONS.map((d) => (
              <button
                key={d.value}
                className={`${styles.optionBtn} ${difficulty === d.value ? styles.active : ''}`}
                onClick={() => handleDifficultySelect(d)}
              >
                {d.label}
              </button>
            ))}
          </div>
          <p className={styles.diffDesc}>{activeDiff.desc}</p>
        </Section>

        {/* Grid size */}
        <Section title="Grid Dimensions" icon={<Grid3X3 size={14} />}>
          <div className={styles.options}>
            {GRID_OPTIONS.map((o) => (
              <button
                key={o.value}
                className={`${styles.optionBtn} ${gridSize === o.value ? styles.active : ''}`}
                onClick={() => setGridSize(o.value)}
              >
                <Grid3X3 size={16} />
                {o.label}
              </button>
            ))}
          </div>
        </Section>

        {/* Time */}
        <Section title="Memorization Duration" icon={<Clock size={14} />}>
          <div className={styles.options}>
            {TIME_OPTIONS.map((t) => (
              <button
                key={t}
                className={`${styles.optionBtn} ${memTime === t ? styles.active : ''}`}
                onClick={() => setMemTime(t)}
              >
                {t}s
              </button>
            ))}
          </div>
        </Section>

        <button
          className="btn btn-primary btn-lg"
          style={{ width: '100%', marginTop: '1.25rem' }}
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
