import React, { useId, useState } from 'react';
import { AlertTriangle, Check, Copy, ExternalLink, X } from 'lucide-react';
import type { SiteCheckResponse, SiteReport } from '../../lib/siteCheckTypes';
import { BookCallCta } from '../services/shared';

/* -------------------------------------------------------- Shared pieces */

const Split: React.FC<{ form: React.ReactNode; result: React.ReactNode }> = ({ form, result }) => (
  <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
    <div className="space-y-4">{form}</div>
    <div className="rounded-card bg-[#1b1147] p-5 text-white sm:p-8" aria-live="polite">{result}</div>
  </div>
);

const Field: React.FC<{ label: string; hint?: string; children: (id: string) => React.ReactNode }> = ({ label, hint, children }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[16px] font-medium">{label}</label>
      {children(id)}
      {hint && <p className="mt-1.5 text-[14.5px] text-[#525b80]">{hint}</p>}
    </div>
  );
};

const Text: React.FC<{ label: string; value: string; onChange: (v: string) => void; placeholder?: string; max?: number }> = ({ label, value, onChange, placeholder, max = 70 }) => (
  <Field label={label}>{(id) => <input id={id} value={value} maxLength={max} autoComplete="off" placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="field" />}</Field>
);

const Num: React.FC<{ label: string; value: number; onChange: (v: number) => void; unit?: string; max?: number; step?: number; hint?: string }> = ({ label, value, onChange, unit, max = 1e7, step = 1, hint }) => (
  <Field label={label} hint={hint}>
    {(id) => (
      <span className="relative block">
        <input id={id} type="number" inputMode="decimal" min={0} max={max} step={step} value={Number.isNaN(value) ? '' : value} onChange={(e) => onChange(e.target.value === '' ? NaN : Math.min(max, Math.max(0, Number(e.target.value))))} className="field pr-16" />
        {unit && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15.5px] text-[#525b80]">{unit}</span>}
      </span>
    )}
  </Field>
);
const n = (v: number) => (Number.isFinite(v) ? v : 0);
const money = (v: number) => (Number.isFinite(v) ? `$${Math.round(v).toLocaleString('en-US')}` : '–');

const Big: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div>
    <p className="display text-[clamp(3.2rem,8vw,5.4rem)] !leading-[0.95] [overflow-wrap:anywhere]">{value}</p>
    <p className="mt-2 text-[17px] leading-[1.45] text-[#ddd6ff]">{label}</p>
  </div>
);
const Lines: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <dl className="mt-6 divide-y divide-white/20 border-y border-white/20 text-[16px]">
    {rows.map(([a, b]) => <div key={a} className="flex justify-between gap-4 py-3"><dt className="text-[#ddd6ff]">{a}</dt><dd className="text-right font-medium tabular-nums">{b}</dd></div>)}
  </dl>
);

const CopyButton: React.FC<{ text: string; label?: string; dark?: boolean }> = ({ text, label = 'Copy', dark }) => {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1800);
        } catch {
          setDone(false);
        }
      }}
      className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-control px-4 text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa] ${dark ? 'bg-[#1b1147] text-white' : 'bg-white text-[#1b1147]'}`}
    >
      {done ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />} {done ? 'Copied' : label}
    </button>
  );
};

/* --------------------------------------------------- 1. AI readiness check */

const ICON = { good: Check, warn: AlertTriangle, fix: X };
const TONE = { good: 'bg-[#c9f5e1] text-[#0b4a33]', warn: 'bg-[#ffe7b8] text-[#5c3d00]', fix: 'bg-[#ffd9e1] text-[#8f0f2f]' };
const WORD = { good: 'Good', warn: 'Improve', fix: 'Fix first' };

const Report: React.FC<{ r: SiteReport }> = ({ r }) => {
  const order = { fix: 0, warn: 1, good: 2 };
  const items = [...r.items].sort((a, b) => order[a.status] - order[b.status]);
  const open = items.filter((i) => i.status !== 'good').length;
  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-[300px_1fr]">
      <div className="flex flex-col rounded-card bg-[#1b1147] p-7 text-white">
        <p className="text-[16px] text-[#ddd6ff] [overflow-wrap:anywhere]">{r.url}</p>
        <p className="mt-3"><span className="display text-[104px] !leading-[0.85]">{r.score}</span><span className="text-[18px] text-[#ddd6ff]"> of 100</span></p>
        <p className="mt-4 text-[17px] leading-[1.5]">{open === 0 ? 'AI can read this page well.' : `${open} ${open === 1 ? 'thing' : 'things'} to improve.`}</p>
        <p className="mt-3 text-[15px] leading-[1.55] text-[#ddd6ff]">This shows whether AI can read you. Whether it recommends you is the next question.</p>
        <div className="mt-auto pt-6"><BookCallCta label="See what AI says" /></div>
      </div>
      <ul className="space-y-2">
        {items.map((i) => {
          const I = ICON[i.status];
          return (
            <li key={i.title} className="rounded-inner bg-white p-4 sm:p-5">
              <p className="flex flex-wrap items-center gap-3 text-[17px] font-semibold tracking-[-0.015em]">
                <span className={`inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1 text-[14px] ${TONE[i.status]}`}><I size={14} strokeWidth={3} aria-hidden="true" />{WORD[i.status]}</span>
                {i.title}
              </p>
              <p className="mt-2 text-[15.5px] leading-[1.5] text-[#414a70]">{i.found}{i.todo && <span className="font-medium text-navy"> {i.todo}</span>}</p>
            </li>
          );
        })}
      </ul>
      <details className="rounded-inner bg-white p-5 lg:col-span-2">
        <summary className="cursor-pointer text-[16.5px] font-semibold">Every crawler we checked</summary>
        <ul className="mt-4 grid gap-x-8 gap-y-2 text-[15.5px] sm:grid-cols-2">
          {r.crawlers.map((c) => (
            <li key={c.agent} className="flex items-center justify-between gap-3 border-t border-[#d6d9ec] py-2.5">
              <span><span className="font-medium">{c.agent}</span> <span className="text-[#525b80]">{c.owner}</span></span>
              <span className={`shrink-0 rounded-chip px-2 py-0.5 text-[14px] font-medium ${c.allowed ? TONE.good : c.use === 'training' ? TONE.warn : TONE.fix}`}>{c.allowed ? 'Allowed' : 'Blocked'}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] text-[#525b80]">Blocking training crawlers is a fair choice. It does not remove you from AI search answers.</p>
      </details>
    </div>
  );
};

const ReadinessCheck: React.FC = () => {
  const id = useId();
  const [site, setSite] = useState('');
  const [busy, setBusy] = useState(false);
  const [data, setData] = useState<SiteCheckResponse | null>(null);
  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!site.trim()) return;
    setBusy(true);
    setData(null);
    try {
      const r = await fetch(`/api/site-check?site=${encodeURIComponent(site.trim())}`);
      setData((await r.json()) as SiteCheckResponse);
    } catch {
      setData({ ok: false, error: 'The check did not answer. Please try again in a minute.' });
    }
    setBusy(false);
  };
  return (
    <div>
      <form onSubmit={run}>
        <label htmlFor={id} className="mb-2 block text-[17px] font-medium">Your website</label>
        <div className="flex gap-3 max-sm:flex-col">
          <input id={id} value={site} onChange={(e) => setSite(e.target.value)} inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder="yourcompany.com" className="field !min-h-[62px] text-[19px]" />
          <button type="submit" disabled={busy} className="min-h-[62px] shrink-0 cursor-pointer rounded-control bg-[#2a14b8] px-8 text-[17px] font-semibold text-white transition-colors hover:bg-[#1b0b8c] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d4aff]">{busy ? 'Reading your page…' : 'Check my site'}</button>
        </div>
        <p className="mt-3 text-[15px] text-[#525b80]">We open your home page once. Nothing is saved, and there is no sign-up.</p>
      </form>
      <div role="status">{data && (data.ok === true ? <Report r={data} /> : <p className="mt-5 rounded-inner bg-[#ffd9e1] p-5 text-[16.5px] font-medium text-[#6d0a23]">{(data as { error: string }).error}</p>)}</div>
    </div>
  );
};

/* -------------------------------------------------- 2. Buyer question builder */

const QuestionBuilder: React.FC = () => {
  const [v, setV] = useState({ sell: '', to: '', care: '', rival: '' });
  const [sell, to, care, rival] = [v.sell.trim() || 'scheduling software', v.to.trim() || 'small clinics', v.care.trim() || 'a quick setup', v.rival.trim() || 'our main competitor'];
  const groups: [string, string[]][] = [
    ['Finding options', [`What is the best ${sell} for ${to}?`, `Which ${sell} do ${to} recommend?`, `Give me a shortlist of three options for ${sell} for ${to}.`, `Who are the most trusted names in ${sell}?`]],
    ['Comparing', [`Compare the top options for ${sell}, with ${care} as the priority.`, `What are good alternatives to ${rival} for ${to}?`, `${rival} or something else: what should ${to} choose?`, `What are the downsides of ${rival}?`]],
    ['Price and fit', [`How much does ${sell} cost for ${to}?`, `Is ${sell} worth it for ${to}?`, `I work with ${to} and need ${care}. Which ${sell} should I look at, and why?`, `What should ${to} check before choosing ${sell}?`]],
    ['Your own name', ['What does [your brand] do, and who is it for?', `Is [your brand] a good choice for ${to}?`, 'What do reviews say about [your brand]?', `How does [your brand] compare with ${rival}?`]],
  ];
  const all = groups.flatMap(([, q]) => q);
  const set = (k: keyof typeof v) => (x: string) => setV((o) => ({ ...o, [k]: x }));
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Text label="I sell" value={v.sell} onChange={set('sell')} placeholder="scheduling software" />
        <Text label="To" value={v.to} onChange={set('to')} placeholder="small clinics" />
        <Text label="They care about" value={v.care} onChange={set('care')} placeholder="a quick setup" />
        <Text label="Main competitor" value={v.rival} onChange={set('rival')} placeholder="their name" />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p className="text-[16px] text-[#414a70]">Ask each one in a new chat, so earlier answers do not colour the next.</p><CopyButton text={all.join('\n')} label="Copy all 16" dark /></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {groups.map(([g, qs]) => (
          <section key={g} className="rounded-card bg-white p-5 sm:p-6">
            <h3 className="text-[18px] font-semibold tracking-[-0.02em]">{g}</h3>
            <ul className="mt-3 divide-y divide-[#d6d9ec]">
              {qs.map((q) => (
                <li key={q} className="flex items-center justify-between gap-3 py-3 text-[16px] leading-[1.45]">
                  <span className="min-w-0 [overflow-wrap:anywhere]">{q}</span>
                  <a href={`https://chatgpt.com/?q=${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer" aria-label={`Ask ChatGPT: ${q}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-control bg-[#e4deff] text-[#2a14b8] hover:bg-[#d3ccff]"><ExternalLink size={17} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------- 3. Snippet preview */

const Meter: React.FC<{ label: string; len: number; lo: number; hi: number }> = ({ label, len, lo, hi }) => {
  const word = !len ? 'Empty' : len < lo ? 'Could say more' : len > hi ? 'May be cut off' : 'Good length';
  return (
    <div>
      <p className="flex justify-between gap-3 text-[15.5px]"><span>{label}</span><span className="font-medium">{word}, {len} characters</span></p>
      <span className="mt-2 block h-2.5 overflow-hidden rounded-full bg-white/20"><span className="block h-full rounded-full transition-[width]" style={{ width: `${Math.min(100, (len / hi) * 100)}%`, background: len >= lo && len <= hi ? '#8ff0cd' : len > hi ? '#ffb3c4' : '#ffd48a' }} /></span>
    </div>
  );
};
const SnippetPreview: React.FC = () => {
  const [t, setT] = useState('');
  const [d, setD] = useState('');
  const [u, setU] = useState('');
  const title = t.trim() || 'Clinic scheduling software for teams of 5 to 50';
  const desc = d.trim() || 'Bookings, reminders and staff rotas in one place. Set up in a week, from $9 a month. See how it works for clinics.';
  return (
    <Split
      form={<>
        <Text label="Page title" value={t} onChange={setT} max={120} placeholder="Clinic scheduling software for teams of 5 to 50" />
        <Field label="Description">{(id) => <textarea id={id} value={d} maxLength={320} onChange={(e) => setD(e.target.value)} placeholder="Say what the page gives, and to whom." className="field" />}</Field>
        <Text label="Web address" value={u} onChange={setU} placeholder="yourcompany.com/pricing" max={90} />
      </>}
      result={<>
        <div className="rounded-inner bg-white p-5 font-[Arial] text-[#202124]">
          <p className="truncate text-[14px] text-[#4d5156]">{u.trim() || 'yourcompany.com'}</p>
          <p className="mt-1 text-[20px] leading-[1.3] text-[#1a0dab]">{title.length > 60 ? `${title.slice(0, 57).trimEnd()} …` : title}</p>
          <p className="mt-1 text-[14px] leading-[1.55] text-[#4d5156]">{desc.length > 158 ? `${desc.slice(0, 155).trimEnd()} …` : desc}</p>
        </div>
        <div className="mt-6 space-y-5"><Meter label="Title" len={title.length} lo={30} hi={60} /><Meter label="Description" len={desc.length} lo={90} hi={158} /></div>
        <p className="mt-6 text-[15.5px] leading-[1.55] text-[#ddd6ff]">Google measures width, not letters, and sometimes writes its own text. Put the important words first.</p>
      </>}
    />
  );
};

/* ---------------------------------------------------------- 4. Profile scorecard */

const JOBS: [string, number, string][] = [
  ['The profile is claimed and verified', 14, 'Claim and verify it. Nothing else counts until you do.'],
  ['The main category is the most exact one', 13, 'Change the main category to the most exact match for what you sell.'],
  ['Opening hours are right, holidays included', 10, 'Correct your hours. Wrong hours cost visits and reviews.'],
  ['Name, address and phone match the website', 10, 'Use one version of your name, address and phone everywhere.'],
  ['All services are listed with short descriptions', 9, 'List each service in the words customers use.'],
  ['There are 10 or more real photos', 9, 'Add ten real photos: outside, inside, team and work.'],
  ['We ask every customer for a review', 13, 'Ask every customer, soon after the visit, with a direct link.'],
  ['We reply to every review', 9, 'Reply to each review, starting with the unhappy ones.'],
  ['We post an update at least twice a month', 7, 'Post twice a month: an offer, a tip or a finished job.'],
  ['The website and booking links work', 6, 'Test your links from a phone and fix any that fail.'],
];
const ProfileScore: React.FC = () => {
  const [on, setOn] = useState<boolean[]>(() => JOBS.map(() => false));
  const score = JOBS.reduce((s, [, w], i) => s + (on[i] ? w : 0), 0);
  const next = JOBS.filter((_, i) => !on[i]).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return (
    <Split
      form={<fieldset><legend className="mb-3 text-[17px] font-medium">Tick what is true today</legend><ul className="space-y-2">{JOBS.map(([q], i) => (
        <li key={q}><label className="flex min-h-[52px] cursor-pointer items-center gap-3.5 rounded-control bg-white px-4 py-2 text-[16px] leading-[1.4] has-[:checked]:bg-[#d8f7e9]"><input type="checkbox" checked={on[i]} onChange={() => setOn((o) => o.map((x, k) => (k === i ? !x : x)))} className="h-5 w-5 shrink-0 accent-[#2a14b8]" />{q}</label></li>
      ))}</ul></fieldset>}
      result={<>
        <Big value={`${score} of 100`} label={score === 100 ? 'Finished. Now keep it fresh.' : score >= 70 ? 'Strong. A few jobs are left.' : score >= 35 ? 'A fair start, with easy wins waiting.' : 'Plenty of room to grow.'} />
        {next.length > 0 && <><p className="mt-8 text-[17px] font-medium">Do these next</p><ol className="mt-3 space-y-2">{next.map(([, , fix], i) => <li key={fix} className="flex gap-4 rounded-control bg-white/12 bg-white/10 p-4 text-[16px] leading-[1.5]"><span className="display text-[28px] !leading-none text-mint">{i + 1}</span>{fix}</li>)}</ol></>}
      </>}
    />
  );
};

/* ------------------------------------------------------------ 5. Writing check */

const EMPTY_WORDS = ['world-class', 'leading', 'innovative', 'cutting-edge', 'seamless', 'seamlessly', 'robust', 'synergy', 'leverage', 'next-generation', 'best-in-class', 'revolutionary', 'solutions', 'empower', 'empowering', 'unlock', 'holistic', 'state-of-the-art', 'game-changing', 'premier', 'unparalleled', 'transformative', 'end-to-end', 'scalable', 'passionate'];
const SAMPLE = 'We are a leading provider of innovative scheduling solutions. Our seamless platform empowers healthcare organizations to unlock efficiency across their operations, and it is trusted by many clinics around the world who want a better way to manage their time and their teams.';
const WritingCheck: React.FC = () => {
  const [t, setT] = useState(SAMPLE);
  const sentences = t.split(/(?<=[.!?])\s+/).filter((s) => /\p{L}/u.test(s));
  const words = t.match(/[\p{L}\p{N}’'-]+/gu) ?? [];
  const avg = sentences.length ? words.length / sentences.length : 0;
  const empty = [...new Set(words.map((w) => w.toLowerCase()).filter((w) => EMPTY_WORDS.includes(w)))];
  const facts = (t.match(/[$€£]?\d[\d.,]*\s?(%|percent|days?|weeks?|months?|years?|hours?|minutes?|people|staff|clients?|customers?)?/gi) ?? []).length;
  const long = sentences.filter((s) => (s.match(/\s+/g) ?? []).length > 24).length;
  const checks: [boolean, string, string][] = [
    [avg > 0 && avg <= 20, `Average sentence: ${avg.toFixed(0)} words`, avg > 20 ? 'Aim for under 20. Split sentences at “and”.' : 'Easy to follow.'],
    [long === 0, `${long} very long ${long === 1 ? 'sentence' : 'sentences'}`, long ? 'Engines quote short, complete statements.' : 'Nothing to split.'],
    [empty.length === 0, `${empty.length} empty ${empty.length === 1 ? 'word' : 'words'}`, empty.length ? `Swap for facts: ${empty.slice(0, 6).join(', ')}.` : 'No filler found.'],
    [facts >= 2, `${facts} ${facts === 1 ? 'number' : 'numbers'} or dates`, facts < 2 ? 'Add a price, a size, a time or a date.' : 'Good. Facts are what get quoted.'],
  ];
  const passed = checks.filter(([ok]) => ok).length;
  return (
    <Split
      form={<Field label="Paste a paragraph from your site" hint="It stays in your browser.">{(id) => <textarea id={id} value={t} maxLength={4000} onChange={(e) => setT(e.target.value)} className="field !min-h-[300px]" />}</Field>}
      result={<>
        <Big value={`${passed} of 4`} label={passed === 4 ? 'Clear, factual and easy to quote.' : passed >= 2 ? 'Close. Fix the points below.' : 'Hard to quote as it is.'} />
        <ul className="mt-7 space-y-2">{checks.map(([ok, a, b]) => <li key={a} className="flex gap-3.5 rounded-control bg-white/10 p-4"><span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${ok ? 'bg-mint text-[#0b4a33]' : 'bg-[#ffd48a] text-[#5c3d00]'}`}>{ok ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : <AlertTriangle size={13} strokeWidth={3} aria-hidden="true" />}</span><span className="text-[16px] leading-[1.45]"><span className="font-medium">{a}.</span> <span className="text-[#ddd6ff]">{b}</span></span></li>)}</ul>
      </>}
    />
  );
};

/* ------------------------------------------------------------- 6–9. Calculators */

const SlowReply: React.FC = () => {
  const [leads, setLeads] = useState(60);
  const [late, setLate] = useState(40);
  const [close, setClose] = useState(20);
  const [deal, setDeal] = useState(2500);
  const [lost, setLost] = useState(25);
  const lateLeads = (n(leads) * n(late)) / 100;
  const gone = (lateLeads * n(lost)) / 100;
  const cost = gone * (n(close) / 100) * n(deal);
  return (
    <Split
      form={<><Num label="New leads a month" value={leads} onChange={setLeads} max={100000} /><Num label="Answered late, or outside office hours" value={late} onChange={setLate} unit="%" max={100} /><Num label="Late leads you lose" value={lost} onChange={setLost} unit="%" max={100} hint="Your own guess. Check it against last month’s inbox." /><Num label="Leads that normally become customers" value={close} onChange={setClose} unit="%" max={100} /><Num label="What a customer is worth" value={deal} onChange={setDeal} unit="$" /></>}
      result={<><Big value={money(cost)} label="a month that slow replies may be costing you" /><Lines rows={[['Leads answered late', lateLeads.toFixed(0)], ['Leads lost to the wait', gone.toFixed(1)], ['Over a year', money(cost * 12)]]} /><p className="mt-5 text-[15.5px] leading-[1.55] text-[#ddd6ff]">This is your estimate, not a promise. Answering faster will not win every one of them back.</p></>}
    />
  );
};
const AdBudget: React.FC = () => {
  const [budget, setBudget] = useState(3000);
  const [cpc, setCpc] = useState(4);
  const [lead, setLead] = useState(5);
  const [close, setClose] = useState(15);
  const [value, setValue] = useState(2500);
  const [margin, setMargin] = useState(60);
  const clicks = n(cpc) ? n(budget) / n(cpc) : 0;
  const leads = (clicks * n(lead)) / 100;
  const won = (leads * n(close)) / 100;
  const profit = (n(value) * n(margin)) / 100;
  const maxCpc = profit * (n(lead) / 100) * (n(close) / 100);
  const net = won * profit - n(budget);
  return (
    <Split
      form={<><div className="grid gap-4 sm:grid-cols-2"><Num label="Monthly ad budget" value={budget} onChange={setBudget} unit="$" /><Num label="Cost per click" value={cpc} onChange={setCpc} unit="$" step={0.1} /><Num label="Visitors who become leads" value={lead} onChange={setLead} unit="%" max={100} step={0.5} /><Num label="Leads who buy" value={close} onChange={setClose} unit="%" max={100} /><Num label="Customer value" value={value} onChange={setValue} unit="$" /><Num label="Gross margin" value={margin} onChange={setMargin} unit="%" max={100} /></div><p className="text-[15px] text-[#525b80]">The starting numbers are placeholders. Replace them with yours.</p></>}
      result={<><Big value={`${net >= 0 ? '+' : '−'}${money(Math.abs(net))}`} label={net >= 0 ? 'left after ad spend, each month' : 'short of paying for itself, each month'} /><Lines rows={[['Leads', leads.toFixed(0)], ['Cost per lead', leads ? money(n(budget) / leads) : '–'], ['New customers', won.toFixed(1)], ['Cost per customer', won ? money(n(budget) / won) : '–'], ['Most you can pay per click', `$${maxCpc.toFixed(2)}`]]} /></>}
    />
  );
};
const Pipeline: React.FC = () => {
  const [goal, setGoal] = useState(50000);
  const [deal, setDeal] = useState(5000);
  const [win, setWin] = useState(25);
  const [meet, setMeet] = useState(10);
  const deals = n(deal) ? Math.ceil(n(goal) / n(deal)) : 0;
  const meetings = n(win) ? Math.ceil(deals / (n(win) / 100)) : 0;
  const talks = n(meet) ? Math.ceil(meetings / (n(meet) / 100)) : 0;
  return (
    <Split
      form={<><Num label="New revenue you want this quarter" value={goal} onChange={setGoal} unit="$" max={1e9} /><Num label="Average deal" value={deal} onChange={setDeal} unit="$" /><Num label="Meetings that become customers" value={win} onChange={setWin} unit="%" max={100} /><Num label="First messages or enquiries that become meetings" value={meet} onChange={setMeet} unit="%" max={100} /></>}
      result={<><Big value={Math.ceil(talks / 13).toLocaleString('en-US')} label="new conversations to start each week" /><Lines rows={[['Deals to win', String(deals)], ['Meetings to hold', String(meetings)], ['Conversations this quarter', talks.toLocaleString('en-US')], ['Meetings a week', (meetings / 13).toFixed(1)]]} /><p className="mt-5 text-[15.5px] leading-[1.55] text-[#ddd6ff]">Too many? Raising the deal size or the meeting rate moves this number faster than sending more messages.</p></>}
    />
  );
};
const Positioning: React.FC = () => {
  const [v, setV] = useState({ who: '', problem: '', what: '', result: '', unlike: '' });
  const set = (k: keyof typeof v) => (x: string) => setV((o) => ({ ...o, [k]: x }));
  const g = { who: v.who.trim() || 'clinics with 5 to 50 staff', problem: v.problem.trim() || 'building the weekly rota by hand', what: v.what.trim() || 'scheduling software', result: v.result.trim() || 'next week’s rota in ten minutes', unlike: v.unlike.trim() || 'a shared spreadsheet' };
  const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  const out: [string, string][] = [['Headline', `${cap(g.result)}. Made for ${g.who}.`], ['Pitch', `We help ${g.who} stop ${g.problem}. Our ${g.what} gives you ${g.result}. Unlike ${g.unlike}, it is built for this one job.`], ['Opening line for a call', `Most ${g.who} we talk to are tired of ${g.problem}. Is that true for you as well?`]];
  return (
    <Split
      form={<><Text label="Who is it for, exactly?" value={v.who} onChange={set('who')} placeholder="clinics with 5 to 50 staff" /><Text label="What are they tired of doing?" value={v.problem} onChange={set('problem')} placeholder="building the weekly rota by hand" /><Text label="What do you sell, in plain words?" value={v.what} onChange={set('what')} placeholder="scheduling software" /><Text label="What do they end up with?" value={v.result} onChange={set('result')} placeholder="next week’s rota in ten minutes" /><Text label="What do they use today?" value={v.unlike} onChange={set('unlike')} placeholder="a shared spreadsheet" /></>}
      result={<ul className="space-y-3">{out.map(([a, b]) => <li key={a} className="rounded-inner bg-white/10 p-5"><p className="text-[15px] text-[#ddd6ff]">{a}</p><p className="mb-4 mt-1.5 text-[19px] font-medium leading-[1.4] tracking-[-0.015em] [overflow-wrap:anywhere]">{b}</p><CopyButton text={b} /></li>)}<li className="text-[15.5px] leading-[1.55] text-[#ddd6ff]">Test it: show the headline to someone for five seconds, then ask what you sell.</li></ul>}
    />
  );
};

export const TOOL_VIEWS: Record<string, React.FC> = {
  'ai-readiness-check': ReadinessCheck,
  'buyer-question-builder': QuestionBuilder,
  'search-snippet-preview': SnippetPreview,
  'google-profile-scorecard': ProfileScore,
  'quotable-writing-check': WritingCheck,
  'slow-reply-calculator': SlowReply,
  'ad-budget-calculator': AdBudget,
  'positioning-builder': Positioning,
  'pipeline-planner': Pipeline,
};

/** A tool on its light panel, for tool pages and service pages. */
export const ToolPanel: React.FC<{ slug: string }> = ({ slug }) => {
  const View = TOOL_VIEWS[slug];
  return <div className="rounded-panel bg-ice p-4 text-left text-navy shadow-[0_50px_110px_-40px_rgba(0,2,40,0.95)] sm:p-10"><View /></div>;
};
