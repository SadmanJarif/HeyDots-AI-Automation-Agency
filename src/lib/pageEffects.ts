/**
 * Two effects shared by every page, driven by plain DOM so they also work on the
 * pre-rendered HTML before React has started:
 *  - `.reveal` elements get `data-in` the first time they scroll into view (or are scrolled past),
 *    and keep it permanently. Any element already in or above the viewport on load or after a
 *    fast scroll is shown immediately with no delay, so scrolling back up never shows a blank screen.
 *    Nothing is hidden until this script marks it `data-wait`, so a slow download never leaves a gap.
 *  - sections that are off screen get `data-idle`, which pauses their CSS animations.
 */
const known = new WeakSet<Element>();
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
        if (!e.isIntersecting && !passed) {
          // Only now is it safe to hide: the element is off screen and this script can bring it back.
          e.target.setAttribute('data-wait', '');
          continue;
        }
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
  const scan = (sweepNew = false) => {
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
