/**
 * Two effects shared by every page, driven by plain DOM so they also work on the
 * pre-rendered HTML before React has started:
 *  - `.reveal` elements get `data-in` the first time they scroll into view (or are scrolled past),
 *    and keep it permanently. Any element already in or above the viewport on load or after a
 *    fast scroll is shown immediately with no delay, so scrolling back up never shows a blank screen.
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
        if (!e.isIntersecting && !passed) continue;
        // Show instantly if already on screen/above on first check, scrolled past, or reduced motion.
        show(e.target, reduced || first || passed);
      }
    },
    { rootMargin: '0px 0px -7% 0px' }
  );
  const idle = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute('data-idle', !e.isIntersecting)),
    { rootMargin: '80px 0px' }
  );

  // Fast scroll jumps can skip IntersectionObserver callbacks for elements that move from below
  // the viewport straight to above it. Reveal anything at or above the viewport on scroll.
  const sweepPassed = () => {
    const cutoff = window.innerHeight * 0.96;
    document.querySelectorAll('.reveal:not([data-in])').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (reduced || rect.top <= 0) {
        show(el, true);
      } else if (rect.top < cutoff && rect.bottom > 0) {
        show(el, false);
      }
    });
  };

  let scrollRaf = 0;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        sweepPassed();
      });
    },
    { passive: true }
  );

  const watch = (selector: string, io: IntersectionObserver) =>
    document.querySelectorAll(selector).forEach((el) => {
      if (known.has(el)) return;
      known.add(el);
      if (io === reveals) {
        const rect = el.getBoundingClientRect();
        if (reduced || rect.top < window.innerHeight * 0.96) {
          show(el, true);
          return;
        }
      }
      io.observe(el);
    });
  const scan = () => {
    watch('.reveal:not([data-in])', reveals);
    watch('section, header.aph-hero, footer', idle);
  };

  scan();
  let queued = 0;
  new MutationObserver(() => {
    if (queued) return;
    queued = window.requestAnimationFrame(() => {
      queued = 0;
      scan();
    });
  }).observe(document.body, { childList: true, subtree: true });
}
