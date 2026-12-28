// Writes public/sitemap.xml and public/llms.txt from the site's own data. Run: npm run seo
import fs from 'node:fs';
import { BLOG_POSTS } from '../src/data/blogPosts';
import { AD_SPEND_NOTE, PLANS } from '../src/data/plans';
import { TOOLS, toolPath } from '../src/data/tools';
import { SERVICES_DATA } from '../src/data/servicesData';

const SITE = 'https://www.heydots.com';
const TODAY = new Date().toISOString().slice(0, 10);
// City pages for "US AI agencies" stay on the site but are left out of the sitemap, as before.
const posts = BLOG_POSTS.filter((p) => p.category !== 'US AI Agencies 2027');

if (new Set(BLOG_POSTS.map((p) => p.slug)).size !== BLOG_POSTS.length) throw new Error('Duplicate blog slug');

const urls: [string, string][] = [
  ...['/', '/services', '/free-tools', '/pricing', '/about', '/contact', '/blog'].map((p): [string, string] => [p, TODAY]),
  ...SERVICES_DATA.flatMap((s): [string, string][] => [
    [`/services/${s.slug}`, TODAY],
    ...s.subServices.map((x): [string, string] => [`/services/${s.slug}/${x.slug}`, TODAY]),
  ]),
  ...TOOLS.map((t): [string, string] => [toolPath(t.slug), TODAY]),
  ...posts.map((p): [string, string] => [`/blog/${p.slug}`, p.isoDate]),
  ...['/privacy', '/terms', '/cookie-policy', '/data-protection', '/disclaimer'].map((p): [string, string] => [p, '2026-12-28']),
];
fs.writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(([p, d]) => `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${d}</lastmod>\n  </url>`)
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
  link('Services', '/services', 'all eight services'),
  link('Free tools', '/free-tools', 'nine tools, no sign-up'),
  link('Pricing', '/pricing', 'every plan with its price'),
  link('About', '/about', 'the founders and how a project runs'),
  link('Blog', '/blog', 'guides on AI search and AI agents'),
  link('Contact', '/contact', 'send a message or book a 30-minute call'),
].join('\n')}

## Pricing
${PLANS.map((p) => `- ${p.name}: ${p.prefix ? 'from ' : ''}${p.price} ${p.period}${p.prefix ? '' : `, ${p.term}`}. ${p.capacity.length ? `Includes ${p.capacity.map((c) => `${c.value} ${c.label}`).join(', ')}. ` : ''}${p.features.join('. ')}. Best for: ${p.bestFor}.`).join('\n')}
- Software, SaaS, CRM, website and bundle work: quoted on a call.
- ${AD_SPEND_NOTE}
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
