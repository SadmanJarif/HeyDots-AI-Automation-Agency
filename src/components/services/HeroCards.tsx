import React from 'react';
import { AlertCircle, ArrowRight, ArrowUpRight, CalendarCheck, Check, MapPin, Mic, Search, X } from 'lucide-react';
import type { Cell, ServiceArtifact, ServiceEngine } from '../../data/serviceVisuals';
import { getServiceBySlug } from '../../data/servicesData';
import { ENGINES, EngineIcon } from '../home/engines';
import { RouteLink, ServiceIcon, type Navigate } from './shared';
import './HeroCards.css';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

/** [deep, vivid] colour the stage, [soft, ink] the pastel card and its text. */
const LOOKS: Record<string, [string, string, string, string]> = {
  'aeo-geo': ['#1d1268', '#6a45f5', '#c4b5fd', '#1b1147'],
  seo: ['#0a1c74', '#2f63f5', '#a9bdff', '#0a1a5c'],
  'content-authority': ['#4a1263', '#a743cf', '#efc0f5', '#3a0f4d'],
  'ai-agents-automation': ['#053553', '#0f82c4', '#a5dcf7', '#07283d'],
  'product-marketing': ['#6b1433', '#d2446c', '#ffc1cf', '#4a0d24'],
  gtm: ['#06403a', '#0f8a6e', '#a4f0d3', '#06352d'],
};

const look = (slug: string): Vars => {
  const [deep, vivid, soft, ink] = LOOKS[slug] ?? LOOKS['aeo-geo'];
  return { '--deep': deep, '--vivid': vivid, '--soft': soft, '--ink': ink };
};
const step = (n: number): Vars => ({ '--n-in': n });

/* ------------------------------------------ One small scene per service */

const AnswerScene = () => (
  <div className="mx-auto w-full max-w-[590px]">
    <p className="hc-note hc-in ml-auto w-fit max-w-[88%] rounded-br-[4px] px-5 py-3 text-[16.5px] font-medium" style={step(1)}>
      Which scheduling tool is best for a small clinic?
    </p>
    <div className="hc-paper hc-in mt-4 p-5 sm:p-6" style={step(3)}>
      <p className="text-[15.5px] text-[#41475f]">Three that fit a small clinic:</p>
      <ol className="mt-3 space-y-2">
        <li className="hc-in flex items-center gap-4 rounded-inner bg-[#6a45f5] p-4 text-white" style={step(5)}>
          <span className="text-[30px] font-semibold leading-none">1</span>
          <span className="flex-1">
            <span className="block text-[20px] font-semibold tracking-[-0.02em]">Your brand</span>
            <span className="block text-[15px]">Built for clinics, set up in a week</span>
          </span>
          <span className="rounded-chip bg-white px-2.5 py-1 text-[13.5px] font-semibold text-[#1b1147] max-sm:hidden">Cited source</span>
        </li>
        {['Vendor A', 'Vendor B'].map((v, i) => (
          <li key={v} className="flex items-center gap-4 px-4 py-1.5 text-[16px] text-[#59607c]">
            <span className="w-[18px] text-center font-semibold">{i + 2}</span>
            {v}
          </li>
        ))}
      </ol>
    </div>
  </div>
);

const SearchScene = () => (
  <div className="mx-auto w-full max-w-[620px]">
    <p className="hc-paper hc-in flex items-center gap-3 !rounded-full px-5 py-3.5 text-[17px]" style={step(1)}>
      <Search size={19} aria-hidden="true" className="text-[#2f63f5]" />
      dental clinic near me
    </p>
    <div className="mt-4 grid gap-3 sm:grid-cols-[1.35fr_1fr]">
      <div className="hc-paper hc-in p-5 sm:p-6" style={step(3)}>
        <p className="text-[14px] text-[#41475f]">yourbrand.com › services</p>
        <p className="mt-1 text-[21px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#1c45d6]">Your brand: same-week dental visits</p>
        <p className="mt-2 text-[15px] leading-[1.5] text-[#41475f]">Prices, opening hours and online booking on one page.</p>
        <div aria-hidden="true" className="mt-5 space-y-2 border-t border-[#e3e6f3] pt-4 opacity-60">
          <div className="h-2.5 w-3/4 rounded-full bg-[#ccd3ea]" />
          <div className="h-2.5 w-1/2 rounded-full bg-[#e3e6f3]" />
        </div>
      </div>
      <div className="hc-note hc-in flex flex-col justify-between gap-6 !rounded-[22px] p-5" style={step(5)}>
        <MapPin size={44} strokeWidth={1.7} aria-hidden="true" />
        <span>
          <span className="block text-[20px] font-semibold tracking-[-0.02em]">Your brand</span>
          <span className="block text-[15px]">On the map, open today, booking link added</span>
        </span>
      </div>
    </div>
  </div>
);

const ContentScene = () => (
  <div className="mx-auto grid w-full max-w-[640px] items-center gap-4 sm:grid-cols-[1fr_1.15fr] sm:gap-7">
    <figure className="hc-note hc-in !rounded-[22px] p-6 sm:-rotate-2" style={step(1)}>
      <Mic size={26} aria-hidden="true" />
      <blockquote className="mt-4 text-[21px] font-medium leading-[1.25] tracking-[-0.025em]">“Most clinics don’t need more staff. They can’t see that Tuesday is empty.”</blockquote>
      <figcaption className="mt-4 text-[15px]">Founder, in a 20-minute call</figcaption>
    </figure>
    <ul className="space-y-2.5">
      {[
        ['Guide', 'The hidden cost of an empty Tuesday'],
        ['LinkedIn', 'You don’t have a staffing problem'],
        ['Sales', 'One page to send after the first call'],
      ].map(([where, title], i) => (
        <li key={where} className="hc-paper hc-in p-4 px-5" style={step(3 + i)}>
          <span className="text-[14px] font-semibold text-[#8a2bb0]">{where}</span>
          <span className="mt-0.5 block text-[17px] font-semibold leading-[1.25] tracking-[-0.02em]">{title}</span>
        </li>
      ))}
    </ul>
  </div>
);

const AgentScene = () => (
  <div className="mx-auto w-full max-w-[600px] space-y-3">
    <p className="hc-note hc-in ml-auto w-fit max-w-[86%] rounded-br-[4px] px-5 py-3 text-[16.5px] font-medium" style={step(1)}>
      Hi, can someone show me this tomorrow?
    </p>
    <p className="hc-paper hc-in w-fit max-w-[88%] rounded-bl-[4px] px-5 py-3.5 text-[16.5px] leading-[1.45]" style={step(3)}>
      Yes. How many people are on your team, and is 10:00 or 14:00 better?
    </p>
    <p className="hc-note hc-in ml-auto w-fit rounded-br-[4px] px-5 py-3 text-[16.5px] font-medium" style={step(5)}>
      12 of us. 10:00 please.
    </p>
    <div className="hc-paper hc-in flex items-center gap-4 p-4 sm:p-5" style={step(7)}>
      <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-inner bg-[#0a6ba3] text-white">
        <CalendarCheck size={27} />
      </span>
      <span>
        <span className="block text-[19px] font-semibold tracking-[-0.02em]">Call booked, Thursday at 10:00</span>
        <span className="block text-[15px] text-[#41475f]">Saved in the CRM with the whole chat</span>
      </span>
    </div>
  </div>
);

const MessageScene = () => (
  <div className="mx-auto w-full max-w-[620px]">
    <p className="hc-in rounded-[22px] bg-[#28061a]/60 px-6 pb-10 pt-5 text-[18px] leading-[1.4] text-[#ffdbe3] line-through decoration-2" style={step(1)}>
      An all-in-one platform for modern healthcare teams
    </p>
    <div className="hc-paper hc-in relative -mt-5 p-6 sm:ml-8 sm:p-8" style={step(3)}>
      <p className="text-[27px] font-semibold leading-[1.12] tracking-[-0.035em] sm:text-[36px]" style={{ textWrap: 'balance' }}>
        Fill every clinic shift without a phone call
      </p>
      <ul className="mt-6 flex flex-wrap gap-2 text-[15px] font-medium">
        {['Who it is for', 'What it does', 'Why switch'].map((x, i) => (
          <li key={x} className="hc-in flex items-center gap-2 rounded-chip bg-[#ffc1cf] px-3 py-1.5 text-[#4a0d24]" style={step(5 + i)}>
            <Check size={15} strokeWidth={3} aria-hidden="true" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const SignalScene = () => (
  <div className="mx-auto grid w-full max-w-[660px] items-center gap-4 sm:grid-cols-[1fr_1.2fr]">
    <ul className="space-y-2.5">
      {[
        ['North Clinic', 'Hiring four people', true],
        ['Harbor Health', 'New location', false],
        ['Elm Street Care', 'Changed CRM', false],
      ].map(([name, why, on], i) => (
        <li
          key={String(name)}
          className={`hc-in rounded-inner px-5 py-3.5 ${on ? 'bg-[#a4f0d3] text-[#06352d] sm:-mr-9 sm:pr-12' : 'bg-[#021f1b]/55 text-white'}`}
          style={step(1 + i)}
        >
          <span className="block text-[17px] font-semibold tracking-[-0.02em]">{name}</span>
          <span className="block text-[15px]">{why}</span>
        </li>
      ))}
    </ul>
    <div className="hc-paper hc-in relative p-5 sm:p-6" style={step(5)}>
      <p className="text-[14.5px] text-[#41475f]">Draft to North Clinic</p>
      <p className="mt-2 text-[17.5px] leading-[1.45] tracking-[-0.01em]">
        You are hiring four front-desk people. Here is how clinics your size cover those shifts in the meantime.
      </p>
      <p className="mt-5 flex items-center justify-between gap-3 rounded-control bg-[#06352d] px-4 py-3 text-[15.5px] font-semibold text-white">
        Waiting for your approval
        <ArrowRight size={18} aria-hidden="true" />
      </p>
    </div>
  </div>
);

const SCENES: Record<string, React.FC> = {
  'aeo-geo': AnswerScene,
  seo: SearchScene,
  'content-authority': ContentScene,
  'ai-agents-automation': AgentScene,
  'product-marketing': MessageScene,
  gtm: SignalScene,
};

/** Service page: what comes in and what it turns into, the results we work toward, and the four steps. */
export const ServiceHeroBoard: React.FC<{ slug: string; engine: ServiceEngine }> = ({ slug, engine }) => {
  const Scene = SCENES[slug] ?? AnswerScene;
  const icon = getServiceBySlug(slug)?.icon;
  return (
    <div className="hc hc-board" style={look(slug)}>
      <div className="hc-stage">
        <p className="mb-3 text-[15px] font-medium">{engine.inputsLabel}</p>
        <ul className="hc-inputs">
          {engine.inputs.map((item) => {
            const known = ENGINES.find((e) => e.name === item);
            return (
              <li key={item}>
                {known ? <EngineIcon id={known.id} size={26} /> : <i aria-hidden="true" />}
                {item}
              </li>
            );
          })}
        </ul>
        <div className="hc-scene">
          <Scene />
        </div>
      </div>
      <div className="hc-result">
        {icon && <ServiceIcon name={icon} size={56} />}
        <h2 className="display mt-6 !text-inherit text-[36px] sm:text-[42px]">What we work toward</h2>
        <ul className="mt-auto pt-8">
          {engine.outcomes.map((o) => (
            <li key={o}>
              <span aria-hidden="true" className="hc-tick">
                <Check size={18} strokeWidth={3} />
              </span>
              {o}
            </li>
          ))}
        </ul>
      </div>
      <ol className="hc-steps" aria-label="How we do it">
        {engine.work.map((w, i) => (
          <li key={w}>
            <span aria-hidden="true" className="hc-pixels">
              {engine.work.map((x, j) => (
                <i key={x} data-on={j <= i || undefined} />
              ))}
            </span>
            {w}
          </li>
        ))}
      </ol>
    </div>
  );
};

/* ------------------------------------------------------ Sub-service pages */

const Value: React.FC<{ cell: Cell }> = ({ cell }) => {
  if (typeof cell === 'string') return <span>{cell}</span>;
  return (
    <span className="hc-pill" data-tone={cell.tone}>
      {cell.tone === 'good' && <Check size={14} strokeWidth={3} aria-hidden="true" />}
      {cell.tone === 'bad' && <X size={14} strokeWidth={3} aria-hidden="true" />}
      {cell.tone === 'warn' && <AlertCircle size={14} strokeWidth={2.6} aria-hidden="true" />}
      {cell.text}
    </span>
  );
};

const Artifact: React.FC<{ a: ServiceArtifact }> = ({ a }) => {
  switch (a.kind) {
    case 'table':
      return (
        <div className="hc-paper relative overflow-hidden">
          <table className="hc-table">
            <thead>
              <tr>
                {a.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.rows.map(([first, ...rest], r) => (
                <tr key={r} className="hc-in" style={step(r + 1)}>
                  <th scope="row">
                    <Value cell={first} />
                  </th>
                  {rest.map((cell, c) => (
                    <td key={c} data-label={a.columns[c + 1]}>
                      <Value cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return (
        <div className="hc-code" tabIndex={0} role="region" aria-label={a.title}>
          {a.lines.map((l, i) => (
            <div key={i} data-tone={l.tone}>
              {l.text || ' '}
            </div>
          ))}
        </div>
      );
    case 'chat':
      return (
        <div className="mx-auto max-w-[680px] space-y-3">
          {a.messages.map((m, i) => {
            const right = m.side === 'right';
            return (
              <div key={i} className={`hc-in w-fit max-w-[88%] ${right ? 'ml-auto' : ''}`} style={step(i * 2)}>
                <p className={`mb-1 text-[14px] font-medium ${right ? 'text-right' : ''}`}>{m.from}</p>
                <p className={`px-5 py-3.5 text-[16.5px] leading-[1.45] ${right ? 'hc-note rounded-br-[4px]' : 'hc-paper rounded-bl-[4px]'}`}>{m.text}</p>
              </div>
            );
          })}
        </div>
      );
    case 'flow':
      return (
        <ol className="hc-flow" style={{ '--n': a.steps.length } as Vars}>
          {a.steps.map((s, i) => (
            <li key={i} className="hc-paper hc-in" data-tone={s.tone} style={{ '--i': i, '--n-in': i } as Vars}>
              <span aria-hidden="true" className="hc-flow-mark">
                {s.tone === 'good' ? <Check size={18} strokeWidth={3} /> : s.tone === 'warn' ? <AlertCircle size={18} strokeWidth={2.5} /> : i + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] font-semibold leading-[1.25] tracking-[-0.02em]">{s.label}</span>
                <span className="mt-1 block text-[15px] leading-[1.45] text-[#41475f] [overflow-wrap:anywhere]">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      );
    case 'compare':
      return (
        <div className="hc-compare">
          <div className="hc-in" style={step(0)}>
            <p className="text-[15px] font-medium">{a.beforeLabel}</p>
            <p className="mt-2.5 text-[17px] leading-[1.5]">{a.before}</p>
          </div>
          <div className="hc-paper hc-in" style={step(3)}>
            <p className="hc-pill" data-tone="good">
              <Check size={14} strokeWidth={3} aria-hidden="true" />
              {a.afterLabel}
            </p>
            <p className="mt-4 text-[22px] font-semibold leading-[1.27] tracking-[-0.03em] sm:text-[27px]">{a.after}</p>
          </div>
        </div>
      );
  }
};

/** Sub-service page: one worked example, drawn as what it is (ledger, code, chat, steps or rewrite). */
export const SubServiceHeroCard: React.FC<{ slug: string; artifact: ServiceArtifact }> = ({ slug, artifact }) => (
  <figure className="hc hc-sheet mx-auto max-w-[1040px]" style={look(slug)}>
    <h2 className="display mb-6 px-2 text-[34px] sm:mb-8 sm:px-0 sm:text-[44px]">{artifact.title}</h2>
    <Artifact a={artifact} />
    <figcaption className="mt-6 px-2 text-[16px] font-medium leading-[1.5] sm:mt-7 sm:px-0 sm:text-[17px]">
      <span className="inline-block rounded-control bg-[#04061c]/55 px-4 py-2.5">{artifact.caption}</span>
    </figcaption>
  </figure>
);

/* ----------------------------------------------------------- Services hub */

const NEEDS = [
  { need: 'AI recommends my competitors', to: 'aeo-geo' },
  { need: 'We do not show up on Google or Maps', to: 'seo' },
  { need: 'We never find time to publish', to: 'content-authority' },
  { need: 'New leads wait too long for a reply', to: 'ai-agents-automation' },
  { need: 'People do not get what we do', to: 'product-marketing' },
  { need: 'We need a plan for getting customers', to: 'gtm' },
];

/** Start from the problem instead of the service name. */
export const ServiceFinder: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <div className="hc">
    <h2 className="sr-only">What sounds most like you?</h2>
    <ul className="hc-finder grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {NEEDS.map((n, i) => {
        const s = getServiceBySlug(n.to)!;
        return (
          <li key={n.to} className="hc-in" style={{ ...look(n.to), ...step(i) }}>
            <RouteLink to={`/services/${n.to}`} onNavigate={onNavigate}>
              <span className="flex items-start justify-between gap-3">
                <ServiceIcon name={s.icon} size={52} />
                <ArrowUpRight size={28} aria-hidden="true" />
              </span>
              <span>
                <span className="display block !text-inherit text-[31px] sm:text-[35px]">{n.need}</span>
                <span className="mt-3 block text-[16px] font-semibold">{s.name}</span>
              </span>
            </RouteLink>
          </li>
        );
      })}
    </ul>
  </div>
);
