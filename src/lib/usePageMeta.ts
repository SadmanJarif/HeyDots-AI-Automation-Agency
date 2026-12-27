import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_TITLE = 'HeyDots | AEO/GEO, SEO, AI Agents & Paid Ads Agency';
const DEFAULT_DESCRIPTION =
  'HeyDots gets your brand recommended by AI and turns that demand into pipeline: AEO/GEO, SEO, content, AI agents and paid ads, run by one founder-led team.';

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
}

export function usePageMeta({
  title,
  description,
  canonicalPath,
  jsonLd,
}: PageMetaOptions) {
  useEffect(() => {
    const cleanPath =
      canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `https://heydots.com${cleanPath}`;

    document.title = title;
    setMetaTag('meta[name="description"]', description);
    setMetaTag('meta[property="og:title"]', title);
    setMetaTag('meta[property="og:description"]', description);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', title);
    setMetaTag('meta[name="twitter:description"]', description);

    const canonicalEl = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    const existing = document.querySelectorAll(
      'script[data-heydots-route-schema="true"]'
    );
    existing.forEach((node) => node.remove());

    const createdScripts: HTMLScriptElement[] = [];
    if (jsonLd) {
      const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      blocks.forEach((block) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-heydots-route-schema', 'true');
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
        createdScripts.push(script);
      });
    }

    return () => {
      createdScripts.forEach((node) => node.remove());
      document.title = DEFAULT_TITLE;
      setMetaTag('meta[name="description"]', DEFAULT_DESCRIPTION);
      setMetaTag('meta[property="og:title"]', DEFAULT_TITLE);
      setMetaTag('meta[property="og:description"]', DEFAULT_DESCRIPTION);
      setMetaTag('meta[property="og:url"]', 'https://heydots.com/');
      if (canonicalEl) canonicalEl.setAttribute('href', 'https://heydots.com/');
    };
  }, [title, description, canonicalPath, jsonLd]);
}
