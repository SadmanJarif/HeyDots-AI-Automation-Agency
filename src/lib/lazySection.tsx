import React, { lazy, Suspense } from 'react';

const serverResolved = new Map<string, React.ComponentType<any>>();
const serverLoaders: Array<() => Promise<void>> = [];

/** Resolves every registered lazy section ahead of SSR so prerendered HTML contains zero inline $RC streaming scripts. */
export async function preloadLazySections() {
  await Promise.all(serverLoaders.map((fn) => fn()));
}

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
      { rootMargin: '600px 0px' }
    );
    io.observe(el);
  });

/**
 * A page section whose code loads only when the visitor gets close to it.
 * Its pre-rendered HTML is on screen from the start, so nothing jumps or goes blank.
 * Parents should pass stable props: a change before the code arrives would redraw the section.
 */
export function lazySection<P extends object>(id: string, load: () => Promise<{ default: React.ComponentType<P> }>) {
  if (typeof window === 'undefined') {
    serverLoaders.push(() =>
      load().then((m) => {
        serverResolved.set(id, m.default);
      })
    );
  }
  const Section = lazy(() => (typeof window === 'undefined' ? load() : whenNear(id).then(load)));
  const LazySection: React.FC<P> = (props) => {
    const Sync = typeof window === 'undefined' ? (serverResolved.get(id) as React.ComponentType<P> | undefined) : undefined;
    return (
      <div data-lazy={id}>
        <Suspense fallback={<div data-fallback="" className="min-h-[280px]" />}>
          {Sync ? <Sync {...props} /> : <Section {...props} />}
        </Suspense>
      </div>
    );
  };
  return LazySection;
}
