/**
 * Two effects shared by every page, driven by plain DOM so they also work on the
 * pre-rendered HTML before React has started:
 *  - `.reveal` elements get `data-in` the first time they scroll into view.
 *  - sections that are off screen get `data-idle`, which pauses their CSS animations.
 */
const known = new WeakSet<Element>();

export function startPageEffects() {
  const reveals = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        e.target.setAttribute('data-in', '');
        reveals.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -7% 0px' }
  );
  const idle = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute('data-idle', !e.isIntersecting)),
    { rootMargin: '80px 0px' }
  );

  const watch = (selector: string, io: IntersectionObserver) =>
    document.querySelectorAll(selector).forEach((el) => {
      if (known.has(el)) return;
      known.add(el);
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
    queued = window.setTimeout(() => {
      queued = 0;
      scan();
    }, 50);
  }).observe(document.body, { childList: true, subtree: true });
}
