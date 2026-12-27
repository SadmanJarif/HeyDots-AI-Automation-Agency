import { useEffect, useState, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * Cycles 0..count-1 while the element is on screen.
 * Stops off screen, while paused, and for visitors who prefer reduced motion.
 */
export function useTicker(ref: RefObject<Element | null>, count: number, ms: number, paused = false, initial = 0) {
  const [index, setIndex] = useState(initial);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const running = inView && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [running, count, ms]);

  return [index, setIndex, running] as const;
}
