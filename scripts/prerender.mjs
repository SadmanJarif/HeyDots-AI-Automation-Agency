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
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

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
  ]) doc = set(doc, new RegExp(`(<meta\\s+${key}\\s+content=")[^"]*(")`), value);
  doc = set(doc, /(<link rel="canonical" href=")[^"]*(")/, SITE + meta.canonicalPath);
  const schema = [meta.jsonLd ?? []].flat()
    .map((b) => `<script type="application/ld+json" data-route-schema>${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`).join('\n    ');
  return doc.replace('</head>', () => `  ${schema}\n  </head>`).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
}

let count = 0;
for (const route of [...ROUTES, '/404']) {
  const file = route === '/404' ? path.join(dist, '404.html') : path.join(dist, route, 'index.html');
  const doc = page(await render(route), route);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, doc);
  count += 1;
}
console.log(`Pre-rendered ${count} pages`);
process.exit(0);
