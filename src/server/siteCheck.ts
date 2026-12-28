import dns from 'node:dns';
import https from 'node:https';
import net from 'node:net';
import zlib from 'node:zlib';
import type { CheckItem, CheckStatus, CrawlerResult, SiteCheckResponse } from '../lib/siteCheckTypes.ts';

/** Reads one public web page the way an AI crawler does: plain HTML, no JavaScript. Returns findings, never page content. */

const MAX_BYTES = 1_500_000;
const TIMEOUT = 7000;

const CRAWLERS: Omit<CrawlerResult, 'allowed'>[] = [
  { agent: 'OAI-SearchBot', owner: 'ChatGPT search', use: 'answers' },
  { agent: 'ChatGPT-User', owner: 'ChatGPT, when a person asks', use: 'answers' },
  { agent: 'Claude-SearchBot', owner: 'Claude search', use: 'answers' },
  { agent: 'Claude-User', owner: 'Claude, when a person asks', use: 'answers' },
  { agent: 'PerplexityBot', owner: 'Perplexity', use: 'answers' },
  { agent: 'Googlebot', owner: 'Google and AI Overviews', use: 'answers' },
  { agent: 'bingbot', owner: 'Bing and Copilot', use: 'answers' },
  { agent: 'GPTBot', owner: 'OpenAI training', use: 'training' },
  { agent: 'ClaudeBot', owner: 'Anthropic training', use: 'training' },
  { agent: 'Google-Extended', owner: 'Gemini training', use: 'training' },
];

function isPublicAddress(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return !(
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && (b === 168 || b === 0)) ||
      (a === 198 && (b === 18 || b === 19 || b === 51)) ||
      (a === 203 && b === 0)
    );
  }
  // Global unicast only (2000::/3), without the ranges that wrap an IPv4 address.
  const v6 = ip.toLowerCase();
  return /^[23]/.test(v6) && !v6.startsWith('2002:') && !v6.startsWith('2001:0:') && !v6.startsWith('2001::');
}

/** Checked at connection time, so a name cannot resolve to one address for the check and another for the request. */
const safeLookup: net.LookupFunction = (host, _options, done) => {
  dns.lookup(host, { all: true }, (err, list) => {
    if (err) return done(err, '', 4);
    if (!list.length || list.some((x) => !isPublicAddress(x.address))) return done(new Error('blocked address'), '', 4);
    const first = list.find((x) => x.family === 4) ?? list[0];
    const wantsAll = typeof _options === 'object' && _options?.all;
    if (wantsAll) (done as unknown as (e: null, l: dns.LookupAddress[]) => void)(null, [first]);
    else done(null, first.address, first.family);
  });
};

export function cleanHost(input: string): string | null {
  const raw = input.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').split(/[/?#]/)[0];
  const host = raw.replace(/\.$/, '');
  if (host.length > 253 || net.isIP(host)) return null;
  return /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,24}|xn--[a-z0-9-]{2,59})$/.test(host) && !/\.(local|localhost|internal|lan|test|invalid|example|onion)$/.test(host) ? host : null;
}

interface Page { status: number; body: string; url: string; ms: number }

function getOnce(url: URL): Promise<{ status: number; body: string; location?: string }> {
  return new Promise((resolve, reject) => {
    const req = https.request(
      url,
      { lookup: safeLookup, headers: { 'user-agent': 'Mozilla/5.0 (compatible; SiteReadinessCheck/1.0)', accept: 'text/html,text/plain,*/*', 'accept-encoding': 'gzip, br' } },
      (res) => {
        const status = res.statusCode ?? 0;
        if (status >= 300 && status < 400 && res.headers.location) {
          res.destroy();
          resolve({ status, body: '', location: res.headers.location });
          return;
        }
        const enc = res.headers['content-encoding'];
        const stream = enc === 'br' ? res.pipe(zlib.createBrotliDecompress()) : enc === 'gzip' ? res.pipe(zlib.createGunzip()) : res;
        const parts: Buffer[] = [];
        let size = 0;
        const finish = () => resolve({ status, body: Buffer.concat(parts).toString('utf8') });
        stream.on('data', (d: Buffer) => {
          size += d.length;
          parts.push(d);
          if (size > MAX_BYTES) {
            finish();
            res.destroy();
          }
        });
        stream.on('end', finish);
        stream.on('error', reject);
      }
    );
    const timer = setTimeout(() => req.destroy(new Error('timeout')), TIMEOUT);
    req.on('close', () => clearTimeout(timer));
    req.on('error', reject);
    req.end();
  });
}

async function get(start: string): Promise<Page> {
  let url = new URL(start);
  const t0 = Date.now();
  for (let hop = 0; hop < 5; hop += 1) {
    const r = await getOnce(url);
    if (!r.location) return { status: r.status, body: r.body, url: url.href, ms: Date.now() - t0 };
    const next = new URL(r.location, url);
    if (next.protocol === 'http:') next.protocol = 'https:';
    if (next.protocol !== 'https:' || next.port || next.username || !cleanHost(next.hostname)) throw new Error('blocked redirect');
    url = next;
  }
  throw new Error('too many redirects');
}

/** Longest matching rule wins, and Allow wins a tie, as in RFC 9309. */
export function robotsAllows(robots: string, agent: string, path = '/'): boolean {
  const groups: { agents: string[]; rules: [boolean, string][] }[] = [];
  let open = false;
  for (const line of robots.split(/\r?\n/)) {
    const m = line.replace(/#.*/, '').match(/^\s*(user-agent|allow|disallow)\s*:\s*(.*?)\s*$/i);
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === 'user-agent') {
      if (!open) groups.push({ agents: [], rules: [] });
      groups[groups.length - 1].agents.push(m[2].toLowerCase());
      open = true;
    } else if (groups.length) {
      open = false;
      if (m[2]) groups[groups.length - 1].rules.push([key === 'allow', m[2]]);
    }
  }
  const name = agent.toLowerCase();
  const own = groups.filter((g) => g.agents.includes(name));
  const rules = (own.length ? own : groups.filter((g) => g.agents.includes('*'))).flatMap((g) => g.rules);
  let best: [boolean, number] = [true, -1];
  for (const [allow, pattern] of rules) {
    const end = pattern.endsWith('$');
    const parts = (end ? pattern.slice(0, -1) : pattern).split('*');
    let at = 0;
    let hit = path.startsWith(parts[0]);
    if (hit) {
      at = parts[0].length;
      for (const p of parts.slice(1)) {
        const k = path.indexOf(p, at);
        if (k < 0) { hit = false; break; }
        at = k + p.length;
      }
      if (hit && end && at !== path.length && parts[parts.length - 1] !== '') hit = false;
    }
    if (hit && (pattern.length > best[1] || (pattern.length === best[1] && allow))) best = [allow, pattern.length];
  }
  return best[0];
}

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'))?.slice(1).find((x) => x !== undefined)?.trim() ?? '';

export async function checkSite(input: string): Promise<SiteCheckResponse> {
  const host = cleanHost(input);
  if (!host) return { ok: false, error: 'Please enter a website address, such as yourcompany.com.' };

  let page: Page;
  try {
    page = await get(`https://${host}/`);
  } catch {
    try {
      page = await get(`https://${host.startsWith('www.') ? host.slice(4) : `www.${host}`}/`);
    } catch {
      return { ok: false, error: 'We could not open that site over https. Check the spelling, or try again in a minute.' };
    }
  }
  if (page.status >= 400)
    return { ok: false, error: `That site answered with error ${page.status}. It may block automated visits, which can also keep AI crawlers out.` };

  const origin = new URL(page.url).origin;
  const soft = (p: string) => get(origin + p).catch((): Page => ({ status: 0, body: '', url: '', ms: 0 }));
  const [robotsPage, sitemap] = await Promise.all([soft('/robots.txt'), soft('/sitemap.xml')]);
  const robots = robotsPage.status === 200 && !/^\s*</.test(robotsPage.body) ? robotsPage.body : '';
  const crawlers = CRAWLERS.map((c) => ({ ...c, allowed: robotsAllows(robots, c.agent) }));
  const blocked = crawlers.filter((c) => c.use === 'answers' && !c.allowed);

  const html = page.body;
  const metas = html.match(/<meta\b[^>]*>/gi) ?? [];
  const meta = (n: string) => attr(metas.find((m) => attr(m, 'name').toLowerCase() === n) ?? '', 'content');
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(/\s+/g, ' ').trim();
  const description = meta('description');
  const h1 = (html.match(/<h1\b[\s\S]*?<\/h1>/gi) ?? []).length;
  const words = html
    .replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .split(/\s+/)
    .filter((w) => /\p{L}{2,}/u.test(w)).length;
  const types = new Set<string>();
  for (const s of html.match(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) ?? [])
    for (const m of s.matchAll(/"@type"\s*:\s*(?:"([^"]{1,60})"|\[([^\]]{1,200})\])/g)) (m[1] ?? m[2]).replace(/"/g, '').split(',').forEach((t) => types.add(t.trim()));
  const noindex = /noindex/i.test(meta('robots')) || /noindex/i.test(meta('googlebot'));
  const hasPrice = /href\s*=\s*["'][^"']*pric/i.test(html);
  const hasAbout = /href\s*=\s*["'][^"']*(about|team|company)/i.test(html);

  const items: CheckItem[] = [];
  let score = 0;
  let total = 0;
  const add = (weight: number, status: CheckStatus, name: string, found: string, todo = '') => {
    total += weight;
    score += status === 'good' ? weight : status === 'warn' ? weight / 2 : 0;
    items.push({ title: name, status, found, todo });
  };

  add(25, blocked.length ? (blocked.length > 3 ? 'fix' : 'warn') : 'good', 'AI crawlers can enter',
    blocked.length ? `Blocked in robots.txt: ${blocked.map((b) => b.agent).join(', ')}.` : 'No AI search crawler is blocked in your robots.txt.',
    blocked.length ? 'Allow these crawlers in robots.txt. They power answers, not only training.' : '');
  add(25, words >= 250 ? 'good' : words >= 80 ? 'warn' : 'fix', 'Text is there without JavaScript',
    `We found about ${words} words in the raw page.`,
    words >= 250 ? '' : 'Many AI crawlers do not run JavaScript. Send your main text in the HTML itself.');
  add(10, noindex ? 'fix' : 'good', 'Page may be listed', noindex ? 'The page carries a “noindex” tag.' : 'Nothing asks engines to leave the page out.', noindex ? 'Remove “noindex” if you want this page to be found.' : '');
  add(12, title.length >= 15 && title.length <= 65 ? 'good' : title ? 'warn' : 'fix', 'Clear page title', title ? `Your title has ${title.length} characters.` : 'No title was found.', title.length >= 15 && title.length <= 65 ? '' : 'Say what you do and for whom in 15 to 65 characters.');
  add(8, description.length >= 70 && description.length <= 165 ? 'good' : description ? 'warn' : 'fix', 'Short description', description ? `Your description has ${description.length} characters.` : 'No description was found.', description.length >= 70 && description.length <= 165 ? '' : 'Write one plain sentence of 70 to 165 characters.');
  add(6, h1 === 1 ? 'good' : 'warn', 'One main heading', h1 === 1 ? 'The page has one main heading.' : `The page has ${h1} main headings.`, h1 === 1 ? '' : 'Use a single H1 that says what the page is about.');
  add(8, types.size ? 'good' : 'fix', 'Labelled facts (schema)', types.size ? `Found: ${[...types].slice(0, 6).join(', ')}.` : 'No schema markup was found on this page.', types.size ? '' : 'Add Organization schema with your name, address of the site and profiles.');
  add(6, hasPrice && hasAbout ? 'good' : 'warn', 'Links to key facts', `${hasPrice ? 'Pricing link found' : 'No pricing link found'}. ${hasAbout ? 'About link found' : 'No about link found'}.`, hasPrice && hasAbout ? '' : 'Link to your prices and an about page. Buyers ask AI about both.');
  const mapOk = sitemap.status === 200 && /<(urlset|sitemapindex)/i.test(sitemap.body);
  add(5, mapOk || /^\s*sitemap\s*:/im.test(robots) ? 'good' : 'warn', 'Sitemap', mapOk || /^\s*sitemap\s*:/im.test(robots) ? 'Your sitemap can be found.' : 'We did not find a sitemap in the usual place.', mapOk || /^\s*sitemap\s*:/im.test(robots) ? '' : 'Publish sitemap.xml and name it in robots.txt.');
  add(5, page.ms < 1500 ? 'good' : page.ms < 3500 ? 'warn' : 'fix', 'Quick first answer', `Your server answered in ${(page.ms / 1000).toFixed(1)} seconds.`, page.ms < 1500 ? '' : 'Use caching or a CDN. Slow pages are fetched less often.');

  return { ok: true, url: origin.replace('https://', ''), score: Math.round((score / total) * 100), items, crawlers };
}

/* ---- a small limit per visitor, so the check cannot be used to flood other sites ---- */
const hits = new Map<string, number[]>();
export function allowRequest(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 8) return false;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}
