import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { preloadAllRoutes } from './App';
import { BLOG_INDEX, preloadAllBlogPosts } from './data/blogIndex';
import { ALL_SERVICE_PATHS } from './data/serviceIndex';
import { TOOL_PATHS } from './data/tools';
import { preloadLazySections } from './lib/lazySection';
import type { PageMeta } from './lib/usePageMeta';

export const ROUTES: string[] = [
  '/',
  '/about',
  '/pricing',
  '/contact',
  '/blog',
  '/privacy',
  '/terms',
  '/cookie-policy',
  '/data-protection',
  '/disclaimer',
  ...TOOL_PATHS,
  ...ALL_SERVICE_PATHS,
  ...BLOG_INDEX.map((p) => `/blog/${p.slug}`),
];

let preloaded: Promise<unknown> | null = null;

export async function render(path: string): Promise<{ html: string; meta?: PageMeta }> {
  if (!preloaded) preloaded = Promise.all([preloadLazySections(), preloadAllRoutes(), preloadAllBlogPosts()]);
  await preloaded;
  globalThis.__HEYDOTS_META__ = undefined;
  const html = renderToString(<App ssrPath={path} />);
  return { html, meta: globalThis.__HEYDOTS_META__ };
}
