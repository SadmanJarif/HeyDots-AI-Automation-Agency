import { allowRequest, checkSite } from '../src/server/siteCheck';

export const config = { maxDuration: 25 };

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || 'unknown';
  if (!allowRequest(ip)) return res.status(429).json({ ok: false, error: 'That is a lot of checks. Please wait a minute.' });
  const site = Array.isArray(req.query.site) ? req.query.site[0] : req.query.site;
  const report = await checkSite(String(site ?? '').slice(0, 300));
  res.setHeader('Cache-Control', 'no-store');
  return res.status(report.ok ? 200 : 422).json(report);
}
