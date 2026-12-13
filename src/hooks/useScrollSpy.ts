import { useEffect, useState } from 'react';

interface ScrollSpyState {
  activeSection: string;
  scrolled: boolean;
}

/**
 * Tracks which section is active by checking each section's offset against
 * a fixed trigger line, plus whether the page has scrolled past the top.
 * Falls back to the last section once the user hits the bottom of the page.
 */
export function useScrollSpy(sectionIds: string[], triggerOffset = 140): ScrollSpyState {
  const [state, setState] = useState<ScrollSpyState>({ activeSection: sectionIds[0] ?? '', scrolled: false });

  useEffect(() => {
    let ticking = false;

    const compute = () => {
      ticking = false;
      const y = window.scrollY;
      const scrolled = y > 20;
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 2;

      let active = sectionIds[0] ?? '';
      if (atBottom) {
        active = sectionIds[sectionIds.length - 1] ?? active;
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(`${id}-section`);
          if (el && el.getBoundingClientRect().top < triggerOffset) active = id;
        }
      }

      setState((prev) => (prev.activeSection === active && prev.scrolled === scrolled ? prev : { activeSection: active, scrolled }));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds, triggerOffset]);

  return state;
}
