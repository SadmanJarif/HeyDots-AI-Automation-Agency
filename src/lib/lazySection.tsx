import React, { lazy, Suspense } from 'react';

/** Resolves when the pre-rendered section comes near the screen, or at once when it is not on the page yet. */
const whenNear = (id: string) =>
  new Promise<void>((resolve) => {
    const el = document.querySelector(`[data-lazy="${id}"]`);
    if (!el?.firstElementChild || el.firstElementChild.hasAttribute('data-fallback')) {
      resolve();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        io.disconnect();
        resolve();
      },
      { rootMargin: '800px 0px' }
    );
    io.observe(el);
  });

/**
 * A page section whose code loads only when the visitor gets close to it.
 * Its pre-rendered HTML is on screen from the start, so nothing jumps or goes blank.
 * Parents should pass stable props: a change before the code arrives would redraw the section.
 */
export function lazySection<P extends object>(id: string, load: () => Promise<{ default: React.ComponentType<P> }>) {
  const Section = lazy(() => (typeof window === 'undefined' ? load() : whenNear(id).then(load)));
  const LazySection: React.FC<P> = (props) => (
    <div data-lazy={id}>
      <Suspense fallback={<div data-fallback="" className="min-h-[70vh]" />}>
        <Section {...props} />
      </Suspense>
    </div>
  );
  return LazySection;
}
