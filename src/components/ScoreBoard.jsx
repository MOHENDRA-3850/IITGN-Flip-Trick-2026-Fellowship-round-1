import { BarChart3, CheckCircle2, Target, Award } from 'lucide-react';
import { calculateAccuracy } from '../utils/gameLogic.js';
import styles from './ScoreBoard.module.css';

export default function ScoreBoard({ stats }) {
  const accuracy = calculateAccuracy(stats.correct, stats.rounds);

  return (
    <div className={styles.statsGrid} aria-label="Scoreboard">
      <Stat icon={<BarChart3 size={16} />} label="Attempts" value={stats.rounds} />
      <Stat
        icon={<CheckCircle2 size={16} />}
        label="Correct"
        value={stats.correct}
        color="var(--success)"
      />
      <Stat
        icon={<Target size={16} />}
        label="Accuracy"
        value={`${accuracy}%`}
        color="var(--accent)"
      />
      <Stat
        icon={<Award size={16} />}
        label="Score"
        value={stats.score}
        color="var(--warning)"
      />
    </div>
  );
}

function Stat({ icon, label, value, color }) {
  return (
    <div className={styles.stat}>
      <div className={styles.statIcon} style={color ? { color } : undefined}>
        {icon}
      </div>
      <div className={styles.statValue} style={color ? { color } : undefined}>
        {value}
      </div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
}
