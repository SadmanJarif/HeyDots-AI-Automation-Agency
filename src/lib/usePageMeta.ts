import { useEffect } from 'react';

export const SITE_URL = 'https://www.heydots.com';
export const DEFAULT_SOCIAL_IMAGE = '/assets/social/heydots.jpg';

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

declare global {
  // Filled while a page is being pre-rendered at build time.
  var __HEYDOTS_META__: PageMeta | undefined;
}

function setAttr(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

/** Sets title, description, canonical, social tags and structured data for the current page. */
export function usePageMeta(meta: PageMeta) {
  const { title, description, canonicalPath, jsonLd, image = DEFAULT_SOCIAL_IMAGE, type = 'website', noindex = false } = meta;
  if (typeof window === 'undefined') globalThis.__HEYDOTS_META__ = meta;

  useEffect(() => {
    const url = `${SITE_URL}${canonicalPath}`;
    const imageUrl = `${SITE_URL}${image}`;
    document.title = title;
    setAttr('meta[name="description"]', 'content', description);
    setAttr('meta[name="robots"]', 'content', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    setAttr('meta[property="og:type"]', 'content', type);
    setAttr('meta[property="og:title"]', 'content', title);
    setAttr('meta[property="og:description"]', 'content', description);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[property="og:image"]', 'content', imageUrl);
    setAttr('meta[name="twitter:title"]', 'content', title);
    setAttr('meta[name="twitter:description"]', 'content', description);
    setAttr('meta[name="twitter:image"]', 'content', imageUrl);
    setAttr('link[rel="canonical"]', 'href', url);

    document.querySelectorAll('script[data-route-schema]').forEach((n) => n.remove());
    for (const block of jsonLd ? [jsonLd].flat() : []) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-route-schema', '');
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, jsonLd, image, type, noindex]);
}
