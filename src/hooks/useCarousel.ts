import { useCallback, useState } from 'react';

export function useCarousel(count: number) {
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => setActive(((index % count) + count) % count), [count]);
  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  return { active, goTo, next, prev };
}
