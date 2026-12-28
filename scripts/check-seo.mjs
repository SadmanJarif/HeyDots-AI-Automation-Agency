// Checks every pre-rendered page in dist. Run after a build: npm run check:seo
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []));
const pages = new Map(walk(dist).map((f) => ['/' + path.relative(dist, path.dirname(f)).replace(/\\/g, '/'), fs.readFileSync(f, 'utf8')]).map(([p, h]) => [p === '/' ? '/' : p, h]));
const un = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<');
const problems = [];
const seen = { title: new Map(), description: new Map() };
const bad = (p, m) => problems.push(`${p}: ${m}`);

for (const [p, h] of pages) {
  const title = un(h.match(/<title>([^<]*)/)?.[1] ?? '');
  const desc = un(h.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? '');
  const canonical = h.match(/rel="canonical" href="([^"]*)"/)?.[1];
  if (title.length < 20 || title.length > 70) bad(p, `title has ${title.length} characters: ${title}`);
  if (desc.length < 70 || desc.length > 165) bad(p, `description has ${desc.length} characters`);
  for (const [k, v] of [['title', title], ['description', desc]]) {
    if (seen[k].has(v)) bad(p, `same ${k} as ${seen[k].get(v)}`);
    seen[k].set(v, p);
  }
  if (canonical !== `https://www.heydots.com${p}`) bad(p, `canonical is ${canonical}`);
  const h1 = (h.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) bad(p, `${h1} main headings`);
  for (const img of h.match(/<img\b[^>]*>/g) ?? []) if (!/\balt=/.test(img)) bad(p, `image without alt: ${img.slice(0, 80)}`);
  for (const s of h.match(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g) ?? []) {
    try { JSON.parse(s.replace(/^<script[^>]*>|<\/script>$/g, '')); } catch { bad(p, 'broken structured data'); }
  }
  const og = h.match(/property="og:image"\s+content="https:\/\/www\.heydots\.com([^"]*)"/)?.[1];
  if (!og || !fs.existsSync(path.join(dist, og))) bad(p, `share image missing: ${og}`);
  const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of h.matchAll(/<a\b[^>]*?href="([/#][^"]*)"/g)) {
    const [to, hash] = m[1].split('#');
    if (to && !pages.has(to) && !fs.existsSync(path.join(dist, to))) bad(p, `broken link: ${m[1]}`);
    if (!to && hash && !ids.has(hash)) bad(p, `no section for link #${hash}`);
    if (to && hash && pages.has(to) && !pages.get(to).includes(`id="${hash}"`)) bad(p, `no section for link ${m[1]}`);
  }
}
const unique = [...new Set(problems)];
console.log(`${pages.size} pages checked, ${unique.length} problems`);
unique.slice(0, 60).forEach((x) => console.log(' -', x));
process.exit(unique.length ? 1 : 0);
