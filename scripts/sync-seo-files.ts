// Writes public/sitemap.xml, public/llms.txt and src/data/blogIndex.json from the site's own data. Run: npm run seo
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { BLOG_POSTS, BLOG_SUMMARIES } from '../src/data/blogPosts';
import { PLANS } from '../src/data/plans';
import { TOOLS, toolPath } from '../src/data/tools';
import { SERVICES_DATA } from '../src/data/servicesData';
import { LEGAL_UPDATED } from '../src/data/legal';

const SITE = 'https://www.heydots.com';
const TODAY = new Date().toISOString().slice(0, 10);

// ---- real last-modified dates, from git ----
const git = (...args: string[]) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};
// A shallow clone (as on the build server) has no real history, so keep the dates already in the sitemap.
const fullHistory = git('rev-parse', '--is-shallow-repository') === 'false';
const previous: Record<string, string> = {};
if (fs.existsSync('public/sitemap.xml')) {
  for (const m of fs.readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>[^<]*?\.com([^<]*)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) previous[m[1]] = m[2];
}
/** Date of the last commit that touched any of these files. */
const fileDate = (...files: string[]) => git('log', '-1', '--format=%cs', '--', ...files);
const latest = (...dates: string[]) => dates.filter(Boolean).sort().at(-1) ?? TODAY;
const dateFor = (path: string, compute: () => string) => (fullHistory ? latest(compute()) : previous[path] ?? latest(compute()));
const HOME_FILES = ['src/components/home', 'src/components/HeroSection.tsx', 'src/components/HomeGrowthSections.tsx', 'src/components/TestimonialsFaqBlog.tsx', 'src/data/clavionData.ts'];
const SERVICE_FILES = ['src/components/services', 'src/data/servicesData.ts', 'src/data/servicePageDetails.ts', 'src/data/serviceDepth.ts', 'src/data/serviceVisuals.ts'];
const TOOL_FILES = ['src/components/tools', 'src/data/toolPages.ts', 'src/data/tools.ts'];
const LEGAL_FILES = ['src/components/LegalPage.tsx', 'src/data/legal.ts'];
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

// Blog posts use their real content publish/modified date so bulk code refactors do not stamp every post with one date.
const postDates = Object.fromEntries(posts.map((p) => [p.slug, p.isoDate]));
const newestPost = latest(...Object.values(postDates));

const urls: SitemapEntry[] = [
  { path: '/', lastmod: dateFor('/', () => fileDate(...HOME_FILES)), changefreq: 'weekly', priority: '1.0' },
  { path: '/services', lastmod: dateFor('/services', () => fileDate('src/components/services/ServicePages.tsx', 'src/data/servicesData.ts')), changefreq: 'weekly', priority: '0.9' },
  { path: '/pricing', lastmod: dateFor('/pricing', () => fileDate('src/components/PricingPage.tsx', 'src/components/PlanCards.tsx', 'src/data/plans.ts')), changefreq: 'weekly', priority: '0.9' },
  { path: '/blog', lastmod: dateFor('/blog', () => latest(fileDate('src/components/BlogPage.tsx'), newestPost)), changefreq: 'weekly', priority: '0.8' },
  { path: '/free-tools', lastmod: dateFor('/free-tools', () => fileDate('src/components/tools/ToolsPage.tsx', 'src/data/tools.ts')), changefreq: 'monthly', priority: '0.8' },
  { path: '/about', lastmod: dateFor('/about', () => fileDate('src/components/AboutPage.tsx', 'src/components/AboutPixelHero.tsx', 'src/components/AboutDeliveryShowcase.tsx')), changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', lastmod: dateFor('/contact', () => fileDate('src/components/ContactPage.tsx', 'src/components/ContactForm.tsx')), changefreq: 'monthly', priority: '0.8' },
  ...SERVICES_DATA.flatMap((s): SitemapEntry[] => [
    { path: `/services/${s.slug}`, lastmod: dateFor(`/services/${s.slug}`, () => fileDate(...SERVICE_FILES)), changefreq: 'weekly', priority: '0.9' },
    ...s.subServices.map((x): SitemapEntry => ({
      path: `/services/${s.slug}/${x.slug}`,
      lastmod: dateFor(`/services/${s.slug}/${x.slug}`, () => fileDate('src/components/services/ServicePages.tsx', 'src/components/services/subServices.tsx', 'src/data/servicePageDetails.ts', 'src/data/servicesData.ts')),
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ]),
  ...TOOLS.map((t): SitemapEntry => ({
    path: toolPath(t.slug),
    lastmod: dateFor(toolPath(t.slug), () => fileDate(...TOOL_FILES)),
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...posts.map((p): SitemapEntry => ({
    path: `/blog/${p.slug}`,
    lastmod: dateFor(`/blog/${p.slug}`, () => postDates[p.slug]),
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...['/privacy', '/terms', '/cookie-policy', '/data-protection', '/disclaimer'].map((p): SitemapEntry => ({
    path: p,
    lastmod: latest(LEGAL_UPDATED.iso, fullHistory ? fileDate(...LEGAL_FILES) : ''),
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
