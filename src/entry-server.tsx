import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import App from './App';
import { BLOG_INDEX } from './data/blogIndex';
import { ALL_SERVICE_PATHS } from './data/serviceIndex';
import { CASE_STUDY_PATHS } from './data/caseStudies';
import { TOOL_PATHS } from './data/tools';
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
  ...CASE_STUDY_PATHS,
  ...TOOL_PATHS,
  ...ALL_SERVICE_PATHS,
  ...BLOG_INDEX.map((p) => `/blog/${p.slug}`),
];

export async function render(path: string): Promise<{ html: string; meta?: PageMeta }> {
  globalThis.__HEYDOTS_META__ = undefined;
  const { prelude } = await prerenderToNodeStream(<App ssrPath={path} />);
  const chunks: Buffer[] = [];
  for await (const chunk of prelude) chunks.push(Buffer.from(chunk as Uint8Array));
  return { html: Buffer.concat(chunks).toString('utf8'), meta: globalThis.__HEYDOTS_META__ };
}
