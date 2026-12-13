import { stats } from '../../../data/content';
import { revealStyle, useRevealOnScroll } from '../../../hooks/useRevealOnScroll';
import { useCountUp } from '../../../hooks/useCountUp';
import styles from './About.module.css';

const STAGGER_MS = 220;

function StatCell({ index, active }: { index: number; active: boolean }) {
  const stat = stats[index];
  const display = useCountUp({
    active,
    value: stat.value,
    decimals: stat.decimals,
    suffix: stat.suffix,
    delay: index * STAGGER_MS,
  });

  return (
    <div style={revealStyle(active, index * STAGGER_MS)}>
      <div className={styles.statValue}>{display}</div>
      <div className={styles.statLabel}>{stat.label}</div>
    </div>
  );
}

export function StatsRow() {
  const [ref, visible] = useRevealOnScroll<HTMLDivElement>();

  return (
    <div id="stats-row" className={styles.statsRow} ref={ref}>
      {stats.map((stat, i) => (
        <StatCell key={stat.label} index={i} active={visible} />
      ))}
    </div>
  );
}
