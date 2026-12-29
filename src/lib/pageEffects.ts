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

  // Fast scroll jumps can skip IntersectionObserver callbacks for elements that move from below
  // the viewport straight to above it. Batch all geometry reads before DOM writes to prevent forced reflows.
  const sweepPassed = () => {
    const cutoff = window.innerHeight * 0.96;
    const pending = Array.from(document.querySelectorAll('.reveal:not([data-in])'));
    if (!pending.length) return;
    const toReveal: Array<[Element, boolean]> = [];
    for (const el of pending) {
      const rect = el.getBoundingClientRect();
      if (reduced || rect.top <= 0) {
        toReveal.push([el, true]);
      } else if (rect.top < cutoff && rect.bottom > 0) {
        toReveal.push([el, false]);
      }
    }
    for (const [el, instant] of toReveal) show(el, instant);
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

  // Never query getBoundingClientRect synchronously on load: let IntersectionObserver observe asynchronously
  // so off-screen content-visibility: auto sections are never forced to lay out before TTI.
  const watch = (selector: string, io: IntersectionObserver) =>
    document.querySelectorAll(selector).forEach((el) => {
      if (known.has(el)) return;
      known.add(el);
      if (io === reveals && reduced) {
        show(el, true);
        return;
      }
      io.observe(el);
    });
  const scan = () => {
    watch('.reveal:not([data-in])', reveals);
    watch('header.aph-hero, footer, .marquee', idle);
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
