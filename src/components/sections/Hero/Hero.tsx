import { heroChips } from '../../../data/content';
import { site } from '../../../data/site';
import { useParallax } from '../../../hooks/useParallax';
import { useScrollToSection } from '../../../hooks/useScrollToSection';
import { Button } from '../../ui/Button';
import styles from './Hero.module.css';

export function Hero() {
  const { x, y, onMouseMove } = useParallax();
  const scrollTo = useScrollToSection();

  return (
    <section id="hero-section" className={styles.section} onMouseMove={onMouseMove}>
      <div className={styles.glow} />

      {heroChips.map((chip) => (
        <div
          key={chip.label}
          className={styles.chip}
          style={{
            top: chip.top,
            left: chip.left,
            animation: chip.animation,
            translate: `${(x * chip.parallaxFactor).toFixed(1)}px ${(y * chip.parallaxFactor).toFixed(1)}px`,
          }}
        >
          <div className={styles.chipInner}>{chip.label}</div>
        </div>
      ))}

      <div className={styles.content}>
        <h1 className={styles.title}>
          {site.nameLines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </h1>
        <p className={styles.subtitle}>{site.tagline}</p>
        <div className={styles.actions}>
          <Button as="button" onClick={scrollTo('work')}>
            See my work
          </Button>
          <Button as="button" variant="secondary" onClick={scrollTo('contact')}>
            Get in touch
          </Button>
        </div>
      </div>

      <button
        type="button"
        className={styles.scrollHint}
        onClick={scrollTo('about')}
        aria-label="Scroll to About section"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 4v16M5 13l7 7 7-7" />
        </svg>
      </button>
    </section>
  );
}
