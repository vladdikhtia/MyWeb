import { useEffect, useRef, useState } from 'react';
import { navItems } from '../../data/content';
import { site } from '../../data/site';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useScrollToSection } from '../../hooks/useScrollToSection';
import styles from './Nav.module.css';

const ALL_SECTION_IDS = ['hero', ...navItems.map((item) => item.id)];

interface IndicatorRect {
  left: number;
  width: number;
}

export function Nav() {
  const { activeSection } = useScrollSpy(ALL_SECTION_IDS);
  const scrollTo = useScrollToSection();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<IndicatorRect | null>(null);

  useEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      const activeLink = linkRefs.current[activeSection];
      if (!container || !activeLink || activeSection === 'hero') {
        setIndicator(null);
        return;
      }
      const containerRect = container.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      setIndicator({ left: linkRect.left - containerRect.left, width: linkRect.width });
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeSection]);

  return (
    <nav className={styles.pill}>
      <div className={styles.logo}>VD</div>
      <div className={styles.divider} />
      <div className={styles.linksWrap} ref={containerRef}>
        <div
          className={styles.indicator}
          style={
            indicator
              ? { left: `${indicator.left}px`, width: `${indicator.width}px`, opacity: 1 }
              : undefined
          }
        />
        {navItems.map((item) => (
          <a
            key={item.id}
            ref={(el) => {
              linkRefs.current[item.id] = el;
            }}
            href={`#${item.id}`}
            onClick={scrollTo(item.id)}
            className={`${styles.link} ${activeSection === item.id ? styles.linkActive : ''}`}
          >
            {item.label}
          </a>
        ))}
      </div>
      <div className={styles.dividerTight} />
      <a href={`mailto:${site.email}`} className={styles.cta}>
        Say hi
      </a>
    </nav>
  );
}
