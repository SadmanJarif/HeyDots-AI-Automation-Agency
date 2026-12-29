// Comprehensive verification of the pre-rendered site in dist/ and public/sitemap.xml.
// Run after `npm run build`.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const files = [];
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) files.push(p);
  });
walk(dist);

const decode = (s) =>
  s
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ');

const problems = [];
const stats = {
  pages: 0,
  faqPages: 0,
  answers: 0,
  servicesWithOffers: 0,
  articlesWithPerson: 0,
  authorBioPages: 0,
  toolLeadForms: 0,
  types: {},
};

for (const file of files) {
  const route = '/' + path.relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\/$/, '');
  if (route === '/404.html') continue;
  stats.pages++;
  const html = fs.readFileSync(file, 'utf8');
  const rootHtml = html.split('<div id="root">')[1] ?? '';
  const body = decode(rootHtml);

  // Accessibility / Agentic Browsing & Performance & CSP guards
  if (/<figure\b[^>]*\brole="tabpanel"/.test(rootHtml)) problems.push(`${route}: invalid <figure role="tabpanel">`);
  if (/<link rel="stylesheet"/.test(html)) problems.push(`${route}: render-blocking stylesheet link left in pre-rendered HTML`);
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    const code = m[2].trim();
    if (!code || /type="application\/ld\+json"/.test(attrs) || /\bsrc=/.test(attrs)) continue;
    if (code !== "document.documentElement.classList.add('js')") {
      problems.push(`${route}: unexpected inline script blocked by CSP: ${code.slice(0, 60)}`);
    }
  }

  // Task 4: canonical
  const canon = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  const noindex = /<meta\s+name="robots"\s+content="noindex/.test(html);
  if (canon.length !== 1) problems.push(`${route}: ${canon.length} canonicals`);
  else if (canon[0] !== 'https://www.heydots.com' + (route === '/' ? '/' : route)) problems.push(`${route}: canonical is ${canon[0]}`);

  // Task 2 & 6: JSON-LD checks
  let hasOrg = false;
  let hasServiceOffer = false;
  let hasArticlePerson = false;
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch {
      problems.push(`${route}: JSON-LD does not parse`);
      continue;
    }
    for (const block of data['@graph'] ?? [data]) {
      stats.types[block['@type']] = (stats.types[block['@type']] ?? 0) + 1;
      if (block['@type'] === 'Organization') {
        hasOrg = true;
        if (block.name !== 'HeyDots' || block.foundingDate !== '2024' || block.email !== 'info@heydots.com') {
          problems.push(`${route}: Organization fields mismatch`);
        }
      }
      if (block['@type'] === 'Service') {
        if (block.offers && (block.offers.price || block.offers.lowPrice)) hasServiceOffer = true;
      }
      if (block['@type'] === 'Article') {
        if (block.author?.['@type'] === 'Person' && block.author.name && block.author.jobTitle && block.author.url && block.datePublished && block.dateModified) {
          hasArticlePerson = true;
        } else {
          problems.push(`${route}: Article schema missing Person author fields or dates`);
        }
      }
      if (block['@type'] === 'FAQPage') {
        stats.faqPages++;
        for (const q of block.mainEntity) {
          stats.answers++;
          const a = q.acceptedAnswer?.text?.trim();
          if (!a) problems.push(`${route}: empty answer for "${q.name}"`);
          else if (!body.includes(a.replace(/\s+/g, ' ').slice(0, 100))) problems.push(`${route}: answer not in server HTML for "${q.name}"`);
        }
      }
    }
  }
  if (!hasOrg) problems.push(`${route}: missing Organization schema`);
  if (route.startsWith('/services/') && route !== '/services') {
    if (hasServiceOffer) stats.servicesWithOffers++;
    else problems.push(`${route}: Service schema missing offers price`);
  }
  if (route.startsWith('/blog/') && route !== '/blog') {
    if (hasArticlePerson) stats.articlesWithPerson++;
    else problems.push(`${route}: missing Article schema with Person author`);
    if (rootHtml.includes('id="author-bio"')) stats.authorBioPages++;
    else problems.push(`${route}: missing #author-bio box`);
    const slug = route.slice('/blog/'.length);
    if (!rootHtml.includes(`src="/assets/blog-covers/${slug}.png"`)) problems.push(`${route}: missing PNG <img> cover`);
    for (const leak of ['Can you help tonight?', 'Yes. What do you need?', 'Logged in your CRM', 'Where is my order?', 'Sources used']) {
      if (body.includes(leak)) problems.push(`${route}: decorative cover text leaked into HTML text: "${leak}"`);
    }
  }

  // Task 1, 7, 8, 9 on home page
  if (route === '/') {
    const h1 = decode(rootHtml.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? '').trim();
    console.log('Home H1:', h1);
    if (h1 !== 'Get recommended by AI. Grow with one system.') problems.push(`/: unexpected H1 "${h1}"`);
    if (/class="[^"]*\benter\b[^"]*aph-home-ctas|aph-home-ctas[^"]*\benter\b/.test(rootHtml)) problems.push('/: hero buttons still fade in');
    if (body.includes('TensorFlow') || body.includes('PyTorch')) problems.push('/: TensorFlow or PyTorch still present');
    const pythonMatches = rootHtml.match(/>Python</g) ?? [];
    // Marquee duplicates each row once (aria-hidden), so 1 Python tile = 2 occurrences in DOM (1 real + 1 aria-hidden marquee copy)
    if (pythonMatches.length !== 2) problems.push(`/: expected 1 Python tile (2 marquee copies), found ${pythonMatches.length}`);
  }

  // Task 11: contact form fields
  if (route === '/contact') {
    for (const label of ['How did you find us?', 'ChatGPT or another AI tool', 'Monthly budget', 'Under $3k', '$3k to $5k', '$5k to $10k', '$10k+']) {
      if (!body.includes(label)) problems.push(`/contact: missing field/option "${label}"`);
    }
  }

  // Task 12: free tools lead capture
  if (route.startsWith('/free-tools/')) {
    if (body.includes('Email me my results')) stats.toolLeadForms++;
    else problems.push(`${route}: missing optional Email me my results form`);
  }
}

// Task 5: sitemap check
const sitemap = fs.readFileSync(path.resolve('public/sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const lastmods = new Set([...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]));
if (lastmods.size < 10) problems.push(`sitemap.xml: only ${lastmods.size} distinct lastmod dates`);
for (const forbidden of ['/case-studies', '/products', '/logistics', '/services/paid-ads', '/services/google-business-profile', '/free-tools/ai-readiness-check']) {
  if (locs.some((u) => u.includes(forbidden))) problems.push(`sitemap.xml: contains forbidden/noindex/redirected URL ${forbidden}`);
}

console.log({ ...stats, sitemapUrls: locs.length, distinctLastmods: lastmods.size });
console.log(problems.length ? problems.join('\n') : 'ALL CHECKS PASSED');
process.exit(problems.length ? 1 : 0);
