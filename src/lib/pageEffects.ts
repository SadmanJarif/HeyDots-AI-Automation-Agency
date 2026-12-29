/**
 * Two effects shared by every page, driven by plain DOM so they also work on the
 * pre-rendered HTML before React has started:
 *  - `.reveal` elements get `data-in` the first time they scroll into view (or are scrolled past),
 *    and keep it permanently. Any element already in or above the viewport on load or after a
 *    fast scroll is shown immediately with no delay, so scrolling back up never shows a blank screen.
 *  - sections that are off screen get `data-idle`, which pauses their CSS animations.
 */
const known = new WeakSet<Element>();
const WAITING = '[data-lazy]:not([data-ready]), footer#footer:not([data-ready])';

/**
 * The page is about 20 screens long, and laying it all out at once freezes slower phones.
 * CSS skips the off-screen sections for the first paint; this lays them out one per idle moment
 * after loading. The first touch, wheel or key does the rest at once, so scrolling always meets
 * real sections with real heights, never a blank or a jump.
 */
function layOutInSteps() {
  let done = false;
  const all = () => {
    done = true;
    document.querySelectorAll(WAITING).forEach((el) => el.setAttribute('data-ready', ''));
  };
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  // Shared #links and restored scroll positions need the real heights straight away.
  if (window.location.hash || (nav && nav.type !== 'navigate')) {
    all();
    return () => all();
  }
  const events = ['touchstart', 'pointerdown', 'wheel', 'keydown', 'scroll'] as const;
  const now = () => {
    events.forEach((e) => window.removeEventListener(e, now));
    all();
  };
  events.forEach((e) => window.addEventListener(e, now, { passive: true }));

  const idle = (fn: () => void) =>
    typeof requestIdleCallback === 'function' ? requestIdleCallback(fn, { timeout: 500 }) : window.setTimeout(fn, 60);
  const step = () => {
    if (done) return;
    const next = document.querySelector(WAITING);
    if (!next) return now();
    next.setAttribute('data-ready', '');
    requestAnimationFrame(() => idle(step));
  };
  if (document.readyState === 'complete') idle(step);
  else window.addEventListener('load', () => idle(step), { once: true });

  // Sections drawn later, on a page change, are never skipped.
  return () => {
    if (done) all();
  };
}

export function startPageEffects() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const firstLook = new WeakSet<Element>();

  const show = (el: Element, instant: boolean) => {
    if (instant) el.setAttribute('data-instant', '');
    el.setAttribute('data-in', '');
    reveals.unobserve(el);
  };

  const reveals = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const first = !firstLook.has(e.target);
        firstLook.add(e.target);
        const passed = e.boundingClientRect.top <= 0;
        if (!e.isIntersecting && !passed) continue;
        // Show instantly if already on screen/above on first check, scrolled past, or reduced motion.
        show(e.target, reduced || first || passed);
      }
    },
    // Trigger well ahead of the bottom edge so scrolling down never exposes blank opacity:0 gaps.
    { rootMargin: '300px 0px 260px 0px' }
  );
  const idle = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const shouldIdle = !e.isIntersecting;
        if (e.target.hasAttribute('data-idle') !== shouldIdle) {
          e.target.toggleAttribute('data-idle', shouldIdle);
        }
      }
    },
    { rootMargin: '80px 0px' }
  );

  // Fast scroll jumps can outpace IntersectionObserver callbacks. Batch geometry reads before DOM writes
  // to avoid forced reflows, and reveal instantly during fast scrolls or once well into the viewport.
  const sweepPassed = (fastScroll = false) => {
    const vh = window.innerHeight;
    const cutoff = vh + 260;
    const instantCutoff = vh * 0.65;
    const pending = Array.from(document.querySelectorAll('.reveal:not([data-in])'));
    if (!pending.length) return;
    const toReveal: Array<[Element, boolean]> = [];
    for (const el of pending) {
      const rect = el.getBoundingClientRect();
      if (rect.top >= cutoff) continue;
      const instant = reduced || fastScroll || rect.top <= instantCutoff;
      toReveal.push([el, instant]);
    }
    for (const [el, instant] of toReveal) show(el, instant);
  };

  let lastScrollY = window.scrollY;
  let scrollRaf = 0;
  const scheduleSweep = () => {
    if (scrollRaf) return;
    scrollRaf = window.requestAnimationFrame(() => {
      scrollRaf = 0;
      const y = window.scrollY;
      const fast = Math.abs(y - lastScrollY) > 120;
      lastScrollY = y;
      sweepPassed(fast);
    });
  };

  window.addEventListener('scroll', scheduleSweep, { passive: true });
  window.addEventListener('resize', scheduleSweep, { passive: true });
  window.visualViewport?.addEventListener('resize', scheduleSweep, { passive: true });

  // Never query getBoundingClientRect synchronously on load: let IntersectionObserver observe asynchronously.
  const watch = (selector: string, io: IntersectionObserver) => {
    let added = 0;
    document.querySelectorAll(selector).forEach((el) => {
      if (known.has(el)) return;
      known.add(el);
      added += 1;
      if (io === reveals && reduced) {
        show(el, true);
        return;
      }
      io.observe(el);
    });
    return added;
  };
  const readyNew = layOutInSteps();
  const scan = (sweepNew = false) => {
    readyNew();
    const addedReveals = watch('.reveal:not([data-in])', reveals);
    watch('header.aph-hero, footer, .marquee', idle);
    if (sweepNew && addedReveals > 0) sweepPassed(false);
  };

  scan(false);
  let queued = 0;
  new MutationObserver(() => {
    if (queued) return;
    queued = window.requestAnimationFrame(() => {
      queued = 0;
      scan(true);
    });
  }).observe(document.body, { childList: true, subtree: true });
}
