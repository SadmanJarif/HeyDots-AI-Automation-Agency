import type Lenis from 'lenis';

let lenis: Lenis | null = null;

/**
 * Eased wheel scrolling for mouse users, loaded after the page is ready.
 * Phones and tablets keep their native scrolling and never download it.
 */
export function startSmoothScroll() {
  const wants = (query: string) => window.matchMedia(query).matches;
  if (wants('(prefers-reduced-motion: reduce)') || !wants('(hover: hover) and (pointer: fine)')) return;

  const load = () =>
    import('lenis').then(({ default: Scroller }) => {
      lenis ??= new Scroller({ autoRaf: true, lerp: 0.09, anchors: true });
    });
  if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 4000 });
  else globalThis.setTimeout(load, 1800);
}

export function scrollToTarget(target: HTMLElement | number, instant = false) {
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(target, { immediate: instant, force: true, duration: instant ? undefined : 1.1 });
    return;
  }
  const calm = instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = calm ? 'instant' : 'smooth';
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior });
}
