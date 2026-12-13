import { experience, skills } from '../../../data/content';
import { revealStyle, useRevealOnScroll } from '../../../hooks/useRevealOnScroll';
import { SectionHeading } from '../../ui/SectionHeading';
import styles from './Work.module.css';

const ITEM_STAGGER = 180;
const ITEM_BASE_DELAY = 200;

export function Work() {
  const [ref, visible] = useRevealOnScroll<HTMLElement>();

  return (
    <section id="work-section" className={styles.section} ref={ref}>
      <SectionHeading eyebrow="02 — WORK" title="Experience" style={revealStyle(visible, 0)} />

      <div className={styles.timelineWrap}>
        <div
          className={`${styles.timelineLine} ${visible ? styles.timelineLineVisible : styles.timelineLineHidden}`}
        />
        {experience.map((item, i) => (
          <div
            key={item.company}
            className={styles.item}
            style={revealStyle(visible, i * ITEM_STAGGER + ITEM_BASE_DELAY)}
          >
            <div
              className={`${styles.dot} ${visible ? styles.dotVisible : styles.dotHidden}`}
              style={{ transitionDelay: `${i * ITEM_STAGGER + 100}ms` }}
            />
            <div className={styles.itemHeader}>
              <h3 className={styles.itemTitle}>
                {item.role} · {item.company}
              </h3>
              <span className={styles.itemPeriod}>{item.period}</span>
            </div>
            <div className={styles.itemMeta}>{item.meta}</div>
            <p className={styles.itemDesc}>{item.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.skillsWrap} style={revealStyle(visible, 300)}>
        <h3 className={styles.skillsTitle}>Skills &amp; tools</h3>
        <div className={styles.skillsList}>
          {skills.map((skill, i) => (
            <span key={skill} className={styles.skillChip} style={revealStyle(visible, 400 + i * 45)}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
