// Writes public/sitemap.xml, public/llms.txt and src/data/blogIndex.json from the site's own data. Run: npm run seo
import fs from 'node:fs';
import { BLOG_POSTS, BLOG_SUMMARIES } from '../src/data/blogPosts';
import { PLANS } from '../src/data/plans';
import { TOOLS, toolPath } from '../src/data/tools';
import { SERVICES_DATA } from '../src/data/servicesData';

const SITE = 'https://www.heydots.com';
const TODAY = new Date().toISOString().slice(0, 10);
// City pages for "US AI agencies" stay on the site but are left out of the sitemap, as before.
const posts = BLOG_POSTS.filter((p) => p.category !== 'US AI Agencies 2027');

if (new Set(BLOG_POSTS.map((p) => p.slug)).size !== BLOG_POSTS.length) throw new Error('Duplicate blog slug');

fs.writeFileSync('src/data/blogIndex.json', `${JSON.stringify(BLOG_SUMMARIES, null, 1)}\n`);

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

const urls: SitemapEntry[] = [
  { path: '/', lastmod: TODAY, changefreq: 'weekly', priority: '1.0' },
  { path: '/services', lastmod: TODAY, changefreq: 'weekly', priority: '0.9' },
  { path: '/pricing', lastmod: TODAY, changefreq: 'weekly', priority: '0.9' },
  { path: '/blog', lastmod: TODAY, changefreq: 'weekly', priority: '0.8' },
  { path: '/free-tools', lastmod: TODAY, changefreq: 'monthly', priority: '0.8' },
  { path: '/about', lastmod: TODAY, changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', lastmod: TODAY, changefreq: 'monthly', priority: '0.8' },
  ...SERVICES_DATA.flatMap((s): SitemapEntry[] => [
    { path: `/services/${s.slug}`, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' },
    ...s.subServices.map((x): SitemapEntry => ({
      path: `/services/${s.slug}/${x.slug}`,
      lastmod: TODAY,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ]),
  ...TOOLS.map((t): SitemapEntry => ({
    path: toolPath(t.slug),
    lastmod: TODAY,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...posts.map((p): SitemapEntry => ({
    path: `/blog/${p.slug}`,
    lastmod: p.isoDate,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...['/privacy', '/terms', '/cookie-policy', '/data-protection', '/disclaimer'].map((p): SitemapEntry => ({
    path: p,
    lastmod: '2026-12-28',
    changefreq: 'yearly',
    priority: '0.3',
  })),
];
fs.writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      ({ path, lastmod, changefreq, priority }) =>
        `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`
);

const link = (label: string, path: string, note?: string) => `- [${label}](${SITE}${path})${note ? `: ${note}` : ''}`;
const groups = [...new Set(posts.map((p) => p.category))];

fs.writeFileSync(
  'public/llms.txt',
  `# HeyDots

> HeyDots gets brands recommended by AI search (AEO/GEO) and builds the AI agents that answer, qualify and book the people who come from it.

- Founded: 2024
- Founders: Sadman Jarif (Founder and CEO), Hasin Chowdhury (Co-founder and COO)
- Works with: B2B and SaaS companies, service businesses and operations teams, remotely and worldwide
- AI engines checked: ChatGPT, Gemini, Claude, Perplexity and Google AI Overviews
- Contact: info@heydots.com, reply within one business day
- LinkedIn: https://www.linkedin.com/company/heydots

## Main pages
${[
  link('Services', '/services', 'all six services'),
  link('Free tools', '/free-tools', `${TOOLS.length} free tools, no sign-up`),
  link('Pricing', '/pricing', 'every plan with its price'),
  link('About', '/about', 'the founders and how a project runs'),
  link('Blog', '/blog', 'guides on AI search and AI agents'),
  link('Contact', '/contact', 'send a message or book a 30-minute call'),
].join('\n')}

## Pricing
${PLANS.map((p) => `- ${p.name}: ${p.prefix ? 'from ' : ''}${p.price} ${p.period}${p.prefix ? '' : `, ${p.term}`}. ${p.capacity.length ? `Includes ${p.capacity.map((c) => `${c.value} ${c.label}`).join(', ')}. ` : ''}${p.features.join('. ')}. Best for: ${p.bestFor}.`).join('\n')}
- Software, SaaS, CRM, website and bundle work: quoted on a call.
- HeyDots does not guarantee rankings, AI recommendations or return on investment. Clients own the code, content and accounts.

## Free tools
${TOOLS.map((t) => link(t.name, toolPath(t.slug), `${t.hook} ${t.blurb}`)).join('\n')}

## Services
${SERVICES_DATA.map(
  (s) =>
    `${link(s.name, `/services/${s.slug}`, `${s.tagline}.`)}\n${s.subServices
      .map((x) => `  ${link(x.name, `/services/${s.slug}/${x.slug}`)}`)
      .join('\n')}`
).join('\n')}

${groups
  .map((g) => `## Guides: ${g}\n${posts.filter((p) => p.category === g).map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)).join('\n')}`)
  .join('\n\n')}

Last updated: ${TODAY}
`
);
console.log(`${urls.length} URLs in sitemap, ${posts.length} guides in llms.txt`);
