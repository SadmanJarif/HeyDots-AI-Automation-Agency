import React from 'react';
import { FAQ_ITEMS } from '../data/clavionData';
import { SITE_URL, usePageMeta } from '../lib/usePageMeta';
import { faqSchema } from './services/shared';

const HOME_SCHEMA = [
  { '@context': 'https://schema.org', '@type': 'WebSite', name: 'HeyDots', url: SITE_URL },
  faqSchema(FAQ_ITEMS),
];

export const HomeMeta: React.FC = () => {
  usePageMeta({
    title: 'HeyDots | AEO/GEO, SEO, AI Agents & Paid Ads Agency',
    description:
      'HeyDots gets your brand recommended by AI and turns that demand into pipeline: AEO/GEO, SEO, content, AI agents and paid ads, in one system.',
    canonicalPath: '/',
    jsonLd: HOME_SCHEMA,
  });
  return null;
};

export const NotFoundMeta: React.FC = () => {
  usePageMeta({
    title: 'Page not found | HeyDots',
    description: 'This page does not exist. Go back to the HeyDots home page.',
    canonicalPath: '/',
    noindex: true,
  });
  return null;
};
