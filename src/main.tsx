import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { startPageEffects } from './lib/pageEffects';
import { preloadOnIntent } from './lib/routes';
import { startSmoothScroll } from './lib/smoothScroll';

const root = document.getElementById('root')!;

startPageEffects();
// The server sends a finished page. Keep it on screen and attach to it; draw from scratch only when the root is empty.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
startSmoothScroll();
preloadOnIntent();
