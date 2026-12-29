// Checks how readable B2B SaaS websites are for AI crawlers, from public pages only. Run: node scripts/study-ai-readability.mjs
// Reads robots.txt, llms.txt, the home page and /pricing once each, without running JavaScript.
import fs from 'node:fs';

const SITES = `hubspot.com salesforce.com intercom.com zendesk.com freshworks.com pipedrive.com close.com attio.com apollo.io outreach.io
gong.io lemlist.com instantly.ai clay.com zoominfo.com cognism.com drift.com calendly.com cal.com chilipiper.com
notion.so asana.com monday.com clickup.com linear.app airtable.com coda.io smartsheet.com wrike.com basecamp.com
slack.com zoom.us loom.com miro.com figma.com canva.com webflow.com framer.com typeform.com jotform.com
stripe.com chargebee.com paddle.com recurly.com brex.com ramp.com bill.com xero.com freshbooks.com expensify.com
gusto.com rippling.com deel.com remote.com bamboohr.com lattice.com cultureamp.com greenhouse.com lever.co workable.com
datadoghq.com newrelic.com sentry.io grafana.com pagerduty.com postman.com vercel.com netlify.com supabase.com mongodb.com
segment.com amplitude.com mixpanel.com posthog.com hotjar.com fullstory.com heap.io pendo.io optimizely.com launchdarkly.com
mailchimp.com klaviyo.com customer.io activecampaign.com braze.com brevo.com semrush.com ahrefs.com surferseo.com clearscope.io
zapier.com make.com n8n.io docusign.com pandadoc.com box.com dropbox.com okta.com 1password.com vanta.com`.split(/\s+/);
const BOTS = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];
const UA = 'Mozilla/5.0 (compatible; ReadabilityStudy/1.0)';

async function get(url) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,text/plain,*/*' }, redirect: 'follow', signal: AbortSignal.timeout(12000) });
    return { status: r.status, type: r.headers.get('content-type') ?? '', body: await r.text(), url: r.url };
  } catch {
    return { status: 0, type: '', body: '', url };
  }
}
/** True when the group that applies to this bot disallows the whole site. */
export function blocked(robots, bot) {
  const groups = [];
  let cur = null, inRules = true;
  for (const raw of robots.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, '').match(/^\s*([a-z-]+)\s*:\s*(.*?)\s*$/i);
    if (!m) continue;
    const k = m[1].toLowerCase();
    if (k === 'user-agent') {
      if (inRules || !cur) { cur = { agents: [], rules: [] }; groups.push(cur); inRules = false; }
      cur.agents.push(m[2].toLowerCase());
    } else if ((k === 'allow' || k === 'disallow') && cur) { inRules = true; cur.rules.push([k, m[2]]); }
  }
  const own = groups.filter((g) => g.agents.includes(bot.toLowerCase()));
  const rules = (own.length ? own : groups.filter((g) => g.agents.includes('*'))).flatMap((g) => g.rules);
  return rules.some(([k, v]) => k === 'disallow' && (v === '/' || v === '/*')) && !rules.some(([k, v]) => k === 'allow' && (v === '/' || v === '/*'));
}
const text = (h) => h.replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&\w+;|&#\d+;/g, ' ').replace(/\s+/g, ' ').trim();

async function check(site) {
  const [robots, llms, home, pricing] = await Promise.all(['robots.txt', 'llms.txt', '', 'pricing'].map((p) => get(`https://${site.includes('cal.com') || site.split('.').length > 2 ? '' : 'www.'}${site}/${p}`)));
  const ok = (r) => r.status === 200;
  // Some sites send /pricing to another page; only a page that is still about prices or plans counts.
  const isPricing = ok(pricing) && /pric|plan/i.test(new URL(pricing.url).pathname);
  const robotsOk = ok(robots) && !/<html/i.test(robots.body);
  const words = ok(home) ? text(home.body).split(' ').length : '';
  return {
    site,
    home_status: home.status,
    robots_status: robots.status,
    ...Object.fromEntries(BOTS.map((b) => [`blocks_${b}`, robotsOk ? (blocked(robots.body, b) ? 'yes' : 'no') : robots.status === 404 ? 'no' : ''])),
    home_words_without_js: words,
    home_h1: ok(home) ? (/<h1[\s>]/i.test(home.body) ? 'yes' : 'no') : '',
    home_json_ld: ok(home) ? (/application\/ld\+json/i.test(home.body) ? 'yes' : 'no') : '',
    llms_txt: llms.status === 200 ? (/<html/i.test(llms.body) ? 'no' : 'yes') : llms.status === 404 ? 'no' : '',
    pricing_status: pricing.status,
    price_readable_without_js: isPricing ? (/[$€£]\s?\d/.test(text(pricing.body)) ? 'yes' : 'no') : '',
  };
}
const rows = [];
const queue = [...SITES];
await Promise.all(Array.from({ length: 12 }, async () => { while (queue.length) rows.push(await check(queue.shift())); }));
rows.sort((a, b) => SITES.indexOf(a.site) - SITES.indexOf(b.site));
const cols = Object.keys(rows[0]);
fs.writeFileSync('public/data/b2b-saas-ai-readability-2026-12.csv', [cols.join(','), ...rows.map((r) => cols.map((c) => r[c]).join(','))].join('\n') + '\n');
for (const c of cols.slice(1)) {
  const v = rows.map((r) => r[c]);
  if (c === 'home_words_without_js') { const n = v.filter((x) => x !== '').sort((a, b) => a - b); console.log(c, 'n', n.length, 'median', n[n.length >> 1], '<100:', n.filter((x) => x < 100).length, '<300:', n.filter((x) => x < 300).length); continue; }
  const t = {}; v.forEach((x) => (t[x === '' ? 'unmeasured' : x] = (t[x === '' ? 'unmeasured' : x] ?? 0) + 1)); console.log(c, JSON.stringify(t));
}
const any = rows.filter((r) => BOTS.some((b) => r[`blocks_${b}`] === 'yes')); console.log('blocks any:', any.map((r) => r.site + ':' + BOTS.filter((b) => r[`blocks_${b}`] === 'yes').join('+')).join(' '));
