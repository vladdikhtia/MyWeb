import { aboutCopy } from '../../../data/content';
import { revealStyle, useRevealOnScroll } from '../../../hooks/useRevealOnScroll';
import { SectionHeading } from '../../ui/SectionHeading';
import { StatsRow } from './StatsRow';
import styles from './About.module.css';

export function About() {
  const [ref, visible] = useRevealOnScroll<HTMLElement>();

  return (
    <section id="about-section" className={styles.section} ref={ref}>
      <SectionHeading eyebrow="01 — ABOUT" title="Who I am" style={revealStyle(visible, 0)} />

      <div className={styles.columns}>
        <div style={revealStyle(visible, 100)}>
          <h3 className={styles.colTitle}>Professionally</h3>
          <p className={styles.colBody}>{aboutCopy.professionally}</p>
        </div>
        <div style={revealStyle(visible, 220)}>
          <h3 className={styles.colTitle}>Personally</h3>
          <p className={styles.colBody}>{aboutCopy.personally}</p>
        </div>
      </div>

      <StatsRow />
    </section>
  );
}
