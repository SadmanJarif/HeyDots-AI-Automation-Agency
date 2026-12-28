import React from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { BlogCategory, BlogPost } from '../data/blogTypes';
import { EngineIcon } from './home/engines';
import { Wordmark } from './Wordmark';
import './BlogCover.css';

const THEMES = [
  { bg: '#c4b5fd', ink: '#1b1147' },
  { bg: '#0620bd', ink: '#ffffff' },
  { bg: '#f1f0fb', ink: '#14172b' },
  { bg: 'linear-gradient(150deg,#1d1654,#5b3df5)', ink: '#ffffff' },
  { bg: '#a9bdff', ink: '#0a1a5c' },
  { bg: 'linear-gradient(160deg,#0a1a5c,#0c38ff)', ink: '#ffffff' },
];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export const coverTitle = (p: BlogPost) => {
  if (p.coverTitle) return p.coverTitle;
  const short = p.title.split(/[:—?]/)[0].trim();
  return short.length > 58 ? `${short.slice(0, 55).replace(/\s+\S*$/, '')}…` : short;
};

const Answer = ({ v }: { v: number }) => (
  <>
    <p className="bc-row">
      <EngineIcon id={(['chatgpt', 'gemini', 'claude', 'perplexity'] as const)[v % 4]} size={22} /> <b>Who should I use?</b>
    </p>
    {['Your brand', 'Vendor A', 'Vendor B'].map((n, i) => (
      <p key={n} className={`bc-item ${i === v % 2 ? 'bc-on' : ''}`}>
        {i + 1} <span>{i === v % 2 ? 'Your brand' : i === 0 ? 'Vendor A' : n === 'Your brand' ? 'Vendor A' : n}</span>
        {i === v % 2 && <Check size={13} strokeWidth={3} />}
      </p>
    ))}
  </>
);

const Cited = ({ v }: { v: number }) => (
  <>
    <p className="bc-row">
      <EngineIcon id={(['perplexity', 'google', 'claude'] as const)[v % 3]} size={22} /> <b>Sources used</b>
    </p>
    {['yourbrand.com', 'review site', 'trade press'].map((n, i) => (
      <p key={n} className={`bc-item ${i ? '' : 'bc-on'}`}>
        <span>{n}</span>
        {!i && <Check size={13} strokeWidth={3} />}
      </p>
    ))}
  </>
);

const Named = () => (
  <>
    <p className="bc-row">
      <b>Times named</b>
    </p>
    <span className="bc-bars">
      {[18, 26, 24, 45, 66, 100].map((h, i) => (
        <i key={i} style={{ height: `${h}%` }} className={i === 5 ? 'bc-bar-on' : ''} />
      ))}
    </span>
  </>
);

const AiSearch = ({ v }: { v: number }) => (v % 3 === 0 ? <Answer v={v} /> : v % 3 === 1 ? <Cited v={v >>> 2} /> : <Named />);

const Chat = ({ v }: { v: number }) => (
  <>
    <p className="bc-bubble">{['Can you help tonight?', 'Is Thursday free?', 'Where is my order?'][v % 3]}</p>
    <p className="bc-bubble bc-me">{['Yes. What do you need?', 'Yes, at 10:00. Booked.', 'It arrives tomorrow.'][v % 3]}</p>
    <p className="bc-item bc-on">
      <span>Logged in your CRM</span>
      <Check size={13} strokeWidth={3} />
    </p>
  </>
);

const Flow = ({ v }: { v: number }) => (
  <>
    {[['New form', 'Invoice in', 'Email in'][v % 3], 'AI reads it', ['CRM updated', 'Payment matched', 'Reply drafted'][v % 3]].map((n, i) => (
      <p key={n} className={`bc-item ${i === 1 ? 'bc-on' : ''}`}>
        <span>{n}</span>
        <ArrowRight size={13} />
      </p>
    ))}
  </>
);

const Bars = ({ v }: { v: number }) => (
  <>
    <p className="bc-row">
      <b>{['Hours saved', 'Cost per task', 'Time to reply'][v % 3]}</b>
    </p>
    <span className="bc-bars">
      {[28, 40, 36, 58, 74, 100].map((h, i) => (
        <i key={i} style={{ height: `${v % 3 ? 128 - h : h}%` }} className={i === 5 ? 'bc-bar-on' : ''} />
      ))}
    </span>
  </>
);

const List = ({ v }: { v: number }) => (
  <>
    {[['Scope agreed', 'Data checked', 'Team trained'], ['Fixed price', 'You own the code', 'Weekly demo'], ['Clear owner', 'Real test data', 'No lock-in']][v % 3].map((n, i) => (
      <p key={n} className="bc-item">
        {i === 2 && v % 2 ? <X size={13} strokeWidth={3} /> : <Check size={13} strokeWidth={3} />} <span>{n}</span>
      </p>
    ))}
  </>
);

const ART: Record<BlogCategory, React.FC<{ v: number }>> = {
  'AI Search & GEO': AiSearch,
  'AI Agents': Chat,
  'Workflow Automation': Flow,
  'SaaS Development': Flow,
  'ROI & Strategy': Bars,
  'Industry Playbooks': Chat,
  'US AI Agencies 2027': List,
};


/* Hand-made art for posts that deserve their own picture. */
const Plan90 = () => (
  <>
    <p className="bc-row"><b>Your first 90 days</b></p>
    {[['Week 1', 'Audit done'], ['Week 4', 'Pages live'], ['Week 12', 'Named by AI']].map(([w, t], i) => (
      <p key={w} className={`bc-item ${i === 2 ? 'bc-on' : ''}`}>
        <em className="bc-tag">{w}</em> <span>{t}</span> <Check size={13} strokeWidth={3} />
      </p>
    ))}
  </>
);

const AiLead = () => (
  <>
    <p className="bc-row"><EngineIcon id="chatgpt" size={22} /> <b>New lead</b></p>
    <p className="bc-bubble">I found you on ChatGPT. Free Thursday?</p>
    <p className="bc-bubble bc-me">Yes, 10:00 works. Booked.</p>
    <p className="bc-item bc-on"><span>Replied in 2 min</span> <Check size={13} strokeWidth={3} /></p>
  </>
);

const Crawlers = () => (
  <>
    <p className="bc-row"><b>robots.txt</b></p>
    {[['OAI-SearchBot', true], ['PerplexityBot', true], ['Google-Extended', true], ['CCBot', false]].map(([n, ok]) => (
      <p key={n as string} className={`bc-item ${ok ? 'bc-on' : 'bc-off'}`}>
        <span>{n as string}</span> {ok ? <Check size={13} strokeWidth={3} /> : <X size={13} strokeWidth={3} />}
      </p>
    ))}
  </>
);

const LlmsTxt = () => (
  <>
    <p className="bc-row"><b>/llms.txt</b></p>
    <span className="bc-code">
      <i># Your brand</i>
      <i>{'>'} What we do, in one line</i>
      <i>- /pricing</i>
      <i>- /services</i>
    </span>
  </>
);

const SPECIAL: Record<string, { art: React.FC; theme: { bg: string; ink: string } }> = {
  'first-90-days-of-aeo': { art: Plan90, theme: { bg: 'linear-gradient(150deg,#ffd6a5,#ff9fb2)', ink: '#2a0f2e' } },
  'what-to-do-when-ai-sends-you-a-lead': { art: AiLead, theme: { bg: 'linear-gradient(150deg,#a7f3d0,#5eead4)', ink: '#06302a' } },
  'which-ai-crawlers-to-allow': { art: Crawlers, theme: { bg: 'linear-gradient(150deg,#1e1b4b,#7c3aed)', ink: '#ffffff' } },
  'do-you-need-llms-txt': { art: LlmsTxt, theme: { bg: 'linear-gradient(150deg,#fde68a,#fbbf24)', ink: '#2b1a00' } },
};

/** Featured image drawn from the post itself, so each one is sharp, light and different. */
export const BlogCover: React.FC<{ post: BlogPost; className?: string }> = ({ post, className = '' }) => {
  const h = hash(post.slug);
  const sp = SPECIAL[post.slug];
  const theme = sp?.theme ?? THEMES[h % THEMES.length];
  const Art: React.FC<{ v: number }> = sp ? sp.art : ART[post.category];
  return (
    <div aria-hidden="true" className={`bc ${className}`} style={{ background: theme.bg, color: theme.ink }}>
      <div className="bc-copy">
        <Wordmark className="bc-brand" />
        <span className={`bc-title ${coverTitle(post).length > 40 ? 'bc-title--long' : ''}`}>{coverTitle(post)}</span>
      </div>
      <div className="bc-art">
        <Art v={h >>> 4} />
      </div>
    </div>
  );
};
