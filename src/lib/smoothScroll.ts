import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis: Lenis | null = null;

/** Eased wheel scrolling. Touch keeps its native feel; reduced motion turns it off. */
export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true });
}

export function scrollToTarget(target: HTMLElement | number, instant = false) {
  if (lenis) {
    lenis.resize();
    const margin = typeof target === 'number' ? 0 : parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    lenis.scrollTo(target, { immediate: instant, force: true, offset: -margin, duration: instant ? undefined : 1.1 });
    return;
  }
  const behavior: ScrollBehavior = 'instant';
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior });
}
