// Turns the built single-page app into one real HTML file per route, so search engines
// and AI crawlers that do not run JavaScript can read every page.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const dist = path.resolve('dist');
const out = path.resolve('node_modules/.cache/heydots-ssr');
await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: out, emptyOutDir: true, rollupOptions: { output: { entryFileNames: 'entry.mjs' } } },
  ssr: { noExternal: ['lenis'] },
});
const { ROUTES, render } = await import(pathToFileURL(path.join(out, 'entry.mjs')).href);

const SITE = 'https://www.heydots.com';
// Inline stylesheets into pre-rendered HTML so there are zero render-blocking CSS requests on first paint.
const rawTemplate = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const inlinedInTemplate = new Set();
const cssCache = new Map();
const inlineCssFile = (relPath, isTemplate = false) => {
  const clean = relPath.replace(/^\//, '');
  if (!cssCache.has(clean)) {
    const cssPath = path.join(dist, clean);
    cssCache.set(clean, fs.existsSync(cssPath) ? `<style>${fs.readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style')}</style>` : null);
  }
  const tag = cssCache.get(clean);
  if (tag && isTemplate) inlinedInTemplate.add(clean);
  return tag;
};
const template = rawTemplate.replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g,
  (tag, href) => inlineCssFile(href, true) ?? tag
);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Each page links its own styles and code, so it is fully styled before any script runs.
const manifestFile = path.join(dist, '.vite/manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const groupOf = Object.fromEntries(JSON.parse(fs.readFileSync('src/data/blogIndex.json', 'utf8')).map((p) => ['/blog/' + p.slug, p.group]));
const BLOG_FILES = { visibility: 'Visibility', new: 'New', agents: 'Agents', growth: 'Growth', saas: 'Saas', us: 'US' };
const LEGAL = ['/privacy', '/terms', '/cookie-policy', '/data-protection', '/disclaimer'];
const sourcesFor = (route) => {
  if (route === '/' || route === '/404') return [];
  if (route.startsWith('/services')) return ['src/components/services/ServicePages.tsx'];
  if (route.startsWith('/case-studies')) return ['src/components/CaseStudiesPage.tsx'];
  if (route.startsWith('/free-tools')) return ['src/components/tools/ToolsPage.tsx'];
  if (groupOf[route]) return ['src/components/BlogPostPage.tsx', `src/data/blogPosts${BLOG_FILES[groupOf[route]]}.ts`];
  if (LEGAL.includes(route)) return ['src/components/LegalPage.tsx'];
  return [`src/components/${route[1].toUpperCase()}${route.slice(2)}Page.tsx`];
};
function headLinks(route) {
  const js = new Set();
  const css = new Set();
  const visit = (key) => {
    // A page that another page also uses is listed as a shared chunk, under its name.
    const chunk = manifest[key] ?? Object.values(manifest).find((c) => c.name === path.basename(key).replace(/\.tsx?$/, ''));
    if (!chunk) throw new Error(`${route}: ${key} is not in the build manifest`);
    if (js.has(chunk.file)) return;
    js.add(chunk.file);
    chunk.css?.forEach((f) => css.add(f));
    chunk.imports?.forEach(visit);
  };
  sourcesFor(route).forEach(visit);
  const cssTags = [...css]
    .filter((f) => !inlinedInTemplate.has(f))
    .map((f) => inlineCssFile(f) ?? `<link rel="stylesheet" crossorigin href="/${f}">`);
  const jsTags = [...js]
    .map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
    .filter((tag) => !rawTemplate.includes(tag.match(/href="([^"]+)"/)[1]));
  return [...cssTags, ...jsTags].join('\n    ');
}

function page({ html, meta }, route) {
  if (!meta) throw new Error(`No page meta for ${route}`);
  const set = (doc, re, value) => {
    if (!re.test(doc)) throw new Error(`Tag missing in index.html: ${re}`);
    return doc.replace(re, (_, a, b) => a + esc(value) + b);
  };
  const image = SITE + (meta.image ?? '/assets/social/heydots.jpg');
  let doc = template.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(meta.title)}</title>`);
  for (const [key, value] of [
    ['name="description"', meta.description],
    ['name="robots"', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'],
    ['property="og:type"', meta.type ?? 'website'],
    ['property="og:title"', meta.title],
    ['property="og:description"', meta.description],
    ['property="og:url"', SITE + meta.canonicalPath],
    ['property="og:image"', image],
    ['name="twitter:title"', meta.title],
    ['name="twitter:description"', meta.description],
    ['name="twitter:image"', image],
    ['property="og:image:alt"', meta.title],
    ['name="twitter:image:alt"', meta.title],
  ]) doc = set(doc, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), value);
  doc = set(doc, /(<link rel="canonical" href=")[^"]*(")/, SITE + meta.canonicalPath);
  const schema = [meta.jsonLd ?? []].flat()
    .map((b) => `<script type="application/ld+json" data-route-schema>${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`).join('\n    ');
  return doc.replace('</head>', () => `  ${headLinks(route)}\n    ${schema}\n  </head>`).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
}

let count = 0;
for (const route of [...ROUTES, '/404']) {
  const file = route === '/404' ? path.join(dist, '404.html') : path.join(dist, route, 'index.html');
  const doc = page(await render(route), route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, doc);
  count += 1;
}
fs.rmSync(path.join(dist, '.vite'), { recursive: true });
console.log(`Pre-rendered ${count} pages`);
process.exit(0);
