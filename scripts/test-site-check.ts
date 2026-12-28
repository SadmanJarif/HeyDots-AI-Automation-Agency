// Safety and parsing tests for the free website check. Run: npm test
import { checkSite, cleanHost, robotsAllows } from '../src/server/siteCheck.ts';

let failed = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  if (got !== want) failed += 1;
  console.log(got === want ? 'ok  ' : 'FAIL', name, got === want ? '' : `got ${String(got)}`);
};

for (const h of ['localhost', '127.0.0.1', 'http://169.254.169.254/latest', 'foo.internal', '[::1]', '10.0.0.1:80', 'a b.com', 'x.local', 'user@evil.com'])
  eq(`rejects ${h}`, cleanHost(h), null);
eq('accepts a normal address', cleanHost('https://Example.com/path?q'), 'example.com');

eq('blocked for all', robotsAllows('User-agent: *\nDisallow: /', 'GPTBot'), false);
eq('own group wins', robotsAllows('User-agent: *\nDisallow: /\n\nUser-agent: OAI-SearchBot\nAllow: /', 'OAI-SearchBot'), true);
eq('empty disallow allows', robotsAllows('User-agent: *\nDisallow:', 'GPTBot'), true);
eq('subfolder does not block home', robotsAllows('User-agent: *\nDisallow: /admin', 'GPTBot'), true);
eq('shared group', robotsAllows('User-agent: GPTBot\nUser-agent: ClaudeBot\nDisallow: /', 'ClaudeBot'), false);
eq('allow wins a tie', robotsAllows('User-agent: *\nDisallow: /\nAllow: /', 'x'), true);
eq('no robots.txt allows', robotsAllows('', 'x'), true);

const main = async () => {
  // Public names that point at this computer must be refused when connecting.
  const [local, live] = await Promise.all([checkSite('localtest.me'), checkSite('example.com')]);
  eq('refuses a name that resolves to a private address', local.ok, false);
  eq('reads a public page', live.ok, true);
  if (live.ok) console.log('     example.com score', live.score, live.items.map((i) => `${i.title}: ${i.status}`).join(' | '));
  process.exit(failed ? 1 : 0);
};
void main();
