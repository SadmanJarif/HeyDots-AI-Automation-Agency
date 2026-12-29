import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

/** False on the server and while hydrating, so the markup always matches the pre-rendered page. */
export const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED).matches,
    () => false
  );

interface InViewOptions {
  /** Share of the element that has to be visible, from 0 to 1. */
  amount?: number;
  margin?: string;
  once?: boolean;
}

export function useInView(ref: RefObject<Element | null>, { amount = 0, margin = '0px', once = false }: InViewOptions = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (once && el.getBoundingClientRect().top < window.innerHeight) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // A block taller than the screen counts as visible once it fills half of it.
        const passed = once && entry.boundingClientRect.top < 0;
        const seen =
          passed ||
          (entry.isIntersecting &&
            (entry.intersectionRatio >= amount || entry.intersectionRect.height >= window.innerHeight * 0.5));
        setInView((prev) => (once && prev ? true : seen));
        if (seen && once) io.disconnect();
      },
      { threshold: [0, amount, 0.5, 1], rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, margin, once]);

  return inView;
}
