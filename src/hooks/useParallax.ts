import { useCallback, useState } from 'react';
import type { MouseEvent } from 'react';

/** Tracks normalized (-1..1) pointer position within the element that receives onMouseMove. */
export function useParallax() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPosition({ x, y });
  }, []);

  return { ...position, onMouseMove };
}
