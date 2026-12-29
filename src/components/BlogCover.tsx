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

export const coverTitle = (p: Pick<BlogPost, 'title' | 'coverTitle'>) => {
  if (p.coverTitle) return p.coverTitle;
  const short = p.title.split(/[:—?]/)[0].trim();
  return short.length > 58 ? `${short.slice(0, 55).replace(/\s+\S*$/, '')}…` : short;
};

/** Cover text drawn with CSS only. */
const T: React.FC<{ t: string }> = ({ t }) => <span className="bc-t" data-t={t} />;

const Answer = ({ v }: { v: number }) => (
  <>
    <p className="bc-row">
      <EngineIcon id={(['chatgpt', 'gemini', 'claude', 'perplexity'] as const)[v % 4]} size={22} /> <b><T t="Who should I use?" /></b>
    </p>
    {['Your brand', 'Vendor A', 'Vendor B'].map((n, i) => (
      <p key={n} className={`bc-item ${i === v % 2 ? 'bc-on' : ''}`}>
        <T t={String(i + 1)} /> <T t={i === v % 2 ? 'Your brand' : i === 0 ? 'Vendor A' : n === 'Your brand' ? 'Vendor A' : n} />
        {i === v % 2 && <Check size={13} strokeWidth={3} />}
      </p>
    ))}
  </>
);

const Named = () => (
  <>
    <p className="bc-row">
      <b><T t="Times named" /></b>
    </p>
    <span className="bc-bars">
      {[18, 26, 24, 45, 66, 100].map((h, i) => (
        <i key={i} style={{ height: `${h}%` }} className={i === 5 ? 'bc-bar-on' : ''} />
      ))}
    </span>
  </>
);

// Decorative only: the text is drawn by CSS (see .bc-t), so it never reaches article text, reader view or crawlers.
const AiSearch = ({ v }: { v: number }) => (v % 2 === 0 ? <Answer v={v} /> : <Named />);

const Chat = ({ v }: { v: number }) => (
  <>
    <p className="bc-bubble"><T t={['Can you help tonight?', 'Is Thursday free?', 'Where is my order?'][v % 3]} /></p>
    <p className="bc-bubble bc-me"><T t={['Yes. What do you need?', 'Yes, at 10:00. Booked.', 'It arrives tomorrow.'][v % 3]} /></p>
    <p className="bc-item bc-on">
      <T t="Logged in your CRM" />
      <Check size={13} strokeWidth={3} />
    </p>
  </>
);

const Flow = ({ v }: { v: number }) => (
  <>
    {[['New form', 'Invoice in', 'Email in'][v % 3], 'AI reads it', ['CRM updated', 'Payment matched', 'Reply drafted'][v % 3]].map((n, i) => (
      <p key={n} className={`bc-item ${i === 1 ? 'bc-on' : ''}`}>
        <T t={n} />
        <ArrowRight size={13} />
      </p>
    ))}
  </>
);

const Bars = ({ v }: { v: number }) => (
  <>
    <p className="bc-row">
      <b><T t={['Hours saved', 'Cost per task', 'Time to reply'][v % 3]} /></b>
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
        {i === 2 && v % 2 ? <X size={13} strokeWidth={3} /> : <Check size={13} strokeWidth={3} />} <T t={n} />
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


/* Hand-made product UI art for featured AEO guides. All text rendered via CSS ::before so none enters reader view or article text. */
const Plan90 = () => (
  <>
    <div className="bc-s-head">
      <b className="bc-s-title"><T t="90-day AEO plan" /></b>
      <span className="bc-s-pill bc-s-pill--ok"><T t="Day 90" /></span>
    </div>
    <div className="bc-s-track" aria-hidden="true">
      <i style={{ width: '100%' }} />
    </div>
    <div className="bc-s-steps">
      {[
        ['D14', 'Baseline audit', false],
        ['D60', 'Key pages live', false],
        ['D90', 'Named by AI', true],
      ].map(([day, label, hi]) => (
        <p key={day as string} className={`bc-s-step ${hi ? 'bc-s-step--hi' : ''}`}>
          <em className="bc-s-day"><T t={day as string} /></em>
          <span className="bc-s-label"><T t={label as string} /></span>
          <span className={`bc-s-check ${hi ? 'bc-s-check--hi' : ''}`}>
            <Check size={10} strokeWidth={3.2} />
          </span>
        </p>
      ))}
    </div>
  </>
);

const AiLead = () => (
  <>
    <div className="bc-s-head">
      <span className="bc-s-engine">
        <EngineIcon id="chatgpt" size={18} />
        <b className="bc-s-title"><T t="ChatGPT lead" /></b>
      </span>
      <span className="bc-s-pill bc-s-pill--ok">
        <i className="bc-s-dot" /> <T t="2m" />
      </span>
    </div>
    <div className="bc-s-chat">
      <p className="bc-s-msg"><T t="Found you on ChatGPT. Free Thu?" /></p>
      <p className="bc-s-msg bc-s-msg--me"><T t="Yes — Thu 10:00 works." /></p>
    </div>
    <p className="bc-s-booked">
      <span className="bc-s-check bc-s-check--mint">
        <Check size={10} strokeWidth={3.2} />
      </span>
      <T t="Booked · Synced in CRM" />
    </p>
  </>
);

const Crawlers = () => (
  <>
    <div className="bc-s-head">
      <b className="bc-s-title bc-s-mono"><T t="robots.txt" /></b>
      <span className="bc-s-pill bc-s-pill--muted"><T t="3 allow · 1 block" /></span>
    </div>
    <div className="bc-s-bots">
      {[
        ['OAI-SearchBot', true],
        ['PerplexityBot', true],
        ['Claude-SearchBot', true],
        ['GPTBot', false],
      ].map(([bot, allow]) => (
        <p key={bot as string} className={`bc-s-bot ${allow ? '' : 'bc-s-bot--block'}`}>
          <span className="bc-s-bot-name"><T t={bot as string} /></span>
          <span className={`bc-s-badge ${allow ? 'bc-s-badge--allow' : 'bc-s-badge--block'}`}>
            {allow ? <Check size={9} strokeWidth={3.2} /> : <X size={9} strokeWidth={3.2} />}
            <T t={allow ? 'Allow' : 'Block'} />
          </span>
        </p>
      ))}
    </div>
  </>
);

const LlmsTxt = () => (
  <>
    <div className="bc-s-bar">
      <span className="bc-s-dots" aria-hidden="true">
        <i style={{ background: '#fb7185' }} />
        <i style={{ background: '#fcd34d' }} />
        <i style={{ background: '#34d399' }} />
      </span>
      <span className="bc-s-tab"><T t="/llms.txt" /></span>
    </div>
    <div className="bc-s-editor">
      <p><i><T t="1" /></i><span className="bc-c-h1"><T t="# Your Brand" /></span></p>
      <p><i><T t="2" /></i><span className="bc-c-q"><T t="> One-line summary" /></span></p>
      <p><i><T t="3" /></i><span className="bc-c-h2"><T t="## Key pages" /></span></p>
      <p><i><T t="4" /></i><span className="bc-c-li"><T t="- /services" /></span></p>
      <p><i><T t="5" /></i><span className="bc-c-li"><T t="- /pricing" /></span></p>
    </div>
    <div className="bc-s-foot">
      <i className="bc-s-dot" />
      <T t="Markdown" />
      <em><T t="200 OK" /></em>
    </div>
  </>
);

const SPECIAL: Record<string, { art: React.FC; mod: string; theme: { bg: string; ink: string } }> = {
  'first-90-days-of-aeo': {
    art: Plan90,
    mod: 'bc--special bc--plan',
    theme: { bg: 'linear-gradient(145deg,#e0e7ff 0%,#c7d2fe 46%,#ddd6fe 100%)', ink: '#14133b' },
  },
  'what-to-do-when-ai-sends-you-a-lead': {
    art: AiLead,
    mod: 'bc--special bc--lead',
    theme: { bg: 'linear-gradient(145deg,#d1fae5 0%,#8ff0cd 50%,#a5f3fc 100%)', ink: '#062c29' },
  },
  'which-ai-crawlers-to-allow': {
    art: Crawlers,
    mod: 'bc--special bc--bots',
    theme: { bg: 'linear-gradient(145deg,#0d1240 0%,#261a7d 52%,#5b3df5 100%)', ink: '#ffffff' },
  },
  'do-you-need-llms-txt': {
    art: LlmsTxt,
    mod: 'bc--special bc--code',
    theme: { bg: 'linear-gradient(145deg,#cffafe 0%,#bae6fd 52%,#c7d2fe 100%)', ink: '#0c1938' },
  },
};

/** Featured image drawn from the post itself, so each one is sharp, light and different. */
export const BlogCover: React.FC<{ post: Pick<BlogPost, 'slug' | 'category' | 'title' | 'coverTitle'>; className?: string }> = ({ post, className = '' }) => {
  const h = hash(post.slug);
  const sp = SPECIAL[post.slug];
  const theme = sp?.theme ?? THEMES[h % THEMES.length];
  const Art: React.FC<{ v: number }> = sp ? sp.art : ART[post.category];
  return (
    <div aria-hidden="true" className={`bc ${sp?.mod ?? ''} ${className}`} style={{ background: theme.bg, color: theme.ink }}>
      <div className="bc-copy">
        <Wordmark className="bc-brand" />
        <span className={`bc-title ${coverTitle(post).length > 40 ? 'bc-title--long' : ''}`}><T t={coverTitle(post)} /></span>
      </div>
      <div className="bc-art">
        <Art v={h >>> 4} />
      </div>
    </div>
  );
};
