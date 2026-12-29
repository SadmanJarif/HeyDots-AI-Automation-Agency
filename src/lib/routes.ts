import { TOOL_PATHS } from '../data/tools';
import { isLegalPath } from './legalPaths';

/** The code of every page except the home page, which ships with the app. */
export const PAGES = {
  about: () => import('../components/AboutPage'),
  pricing: () => import('../components/PricingPage'),
  contact: () => import('../components/ContactPage'),
  blog: () => import('../components/BlogPage'),
  post: () => import('../components/BlogPostPage'),
  legal: () => import('../components/LegalPage'),
  tools: () => import('../components/tools/ToolsPage'),
  services: () => import('../components/services/ServicePages'),
  caseStudies: () => import('../components/CaseStudiesPage'),
};

async function preload(path: string) {
  if (path.startsWith('/blog/')) {
    const { loadBlogPost } = await PAGES.post();
    await loadBlogPost(path.slice(6));
  } else if (path.startsWith('/services')) await PAGES.services();
  else if (path.startsWith('/case-studies')) await PAGES.caseStudies();
  else if (isLegalPath(path)) await PAGES.legal();
  else if (TOOL_PATHS.includes(path)) await PAGES.tools();
  else if (path === '/about' || path === '/pricing' || path === '/contact' || path === '/blog') await PAGES[path.slice(1) as 'about']();
}

/** Fetches a page's code as soon as someone points at, focuses or touches a link to it. */
export function preloadOnIntent() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (saveData) return;
  const seen = new Set<string>();
  const onIntent = (e: Event) => {
    const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="/"]');
    if (!link || seen.has(link.pathname)) return;
    seen.add(link.pathname);
    // A failed download is retried by the click itself.
    preload(link.pathname).catch(() => seen.delete(link.pathname));
  };
  for (const type of ['pointerover', 'focusin', 'touchstart']) document.addEventListener(type, onIntent, { passive: true });
}
