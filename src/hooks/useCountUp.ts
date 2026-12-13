import { useEffect, useRef, useState } from 'react';

interface UseCountUpOptions {
  active: boolean;
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
  delay?: number;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Animates a number from 0 to `value` once `active` becomes true. */
export function useCountUp({ active, value, decimals = 0, suffix = '', duration = 1100, delay = 0 }: UseCountUpOptions): string {
  const [display, setDisplay] = useState((0).toFixed(decimals) + suffix);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;

    let frame: number;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const local = Math.min(1, Math.max(0, (elapsed - delay) / duration));
      const eased = easeOutCubic(local);
      setDisplay((value * eased).toFixed(decimals) + suffix);
      if (local < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value, decimals, suffix, duration, delay]);

  return display;
}
