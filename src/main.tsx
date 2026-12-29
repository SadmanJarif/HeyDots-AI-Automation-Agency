import { startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { startPageEffects } from './lib/pageEffects';
import { preloadOnIntent } from './lib/routes';
import { startSmoothScroll } from './lib/smoothScroll';
import { trackCallClicks } from './lib/track';

const root = document.getElementById('root')!;
const idle = (fn: () => void) =>
  typeof requestIdleCallback === 'function' ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 1);

// Start lightweight IntersectionObserver scroll reveals immediately so scrolling never hits hidden sections.
startPageEffects();

// Hydrate concurrently in small non-blocking slices so TBT stays near 0ms on slower phones.
if (root.firstElementChild) {
  startTransition(() => {
    hydrateRoot(root, <App />);
  });
} else {
  createRoot(root).render(<App />);
}

// Defer non-critical smooth scroll and hover-preload listeners off the initial hydration task.
idle(() => {
  startSmoothScroll();
  preloadOnIntent();
  trackCallClicks();
});
