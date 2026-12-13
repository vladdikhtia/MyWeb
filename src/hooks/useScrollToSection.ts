import { useCallback } from 'react';
import type { MouseEvent } from 'react';

const NAV_OFFSET = 90;

export function useScrollToSection() {
  return useCallback((sectionId: string) => (e?: MouseEvent) => {
    e?.preventDefault();
    const el = document.getElementById(`${sectionId}-section`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);
}
