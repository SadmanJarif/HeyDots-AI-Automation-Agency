import React, { useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useTicker } from '../lib/useTicker';
import { PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { BookCallCta, CONTAINER, FILL, GLOW, Initials, Reveal, SectionHead } from './services/shared';

/* ------------------------------------------- Chatbot, script or agent? */

const REQUEST = 'Can you move my Tuesday visit to Friday, and add my colleague?';
const KINDS = [
  { name: 'Chatbot', good: false, reply: 'Here is a link to our booking help page.', steps: ['Matches a keyword', 'Shares a link', 'The customer does the work'] },
  { name: 'Script', good: false, reply: 'Sorry, I did not understand. Press 1 for bookings.', steps: ['Follows one fixed path', 'Stops at anything new', 'The customer gives up'] },
  { name: 'Agent', good: true, reply: 'Done. You are both booked for Friday at 10:00. A new invite is in your inbox.', steps: ['Understand context', 'Follow rules and logic', 'Connect to your existing systems', 'Execute tasks without constant supervision'] },
];

const Compare: React.FC = () => {
  const [on, setOn] = useState(2);
  const k = KINDS[on];
  return (
    <div className="rounded-panel border border-[#8b7bff]/60 p-4 sm:p-8" style={{ background: GLOW.violet }}>
      <div className="grid grid-cols-3 gap-1.5 rounded-inner bg-[#080a1c]/60 p-1.5" role="group" aria-label="Compare how each one replies">
        {KINDS.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`min-h-[48px] cursor-pointer rounded-control text-[16px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${i === on ? 'bg-white text-[#1b1147]' : 'text-[#ddd6ff] hover:bg-white/10'}`}>
            {x.name}
          </button>
        ))}
      </div>
      <p className="ml-auto mt-5 w-fit max-w-[88%] rounded-inner rounded-br-[5px] bg-[#d9d0ff] px-4 py-3 text-[16px] font-medium leading-[1.4] text-[#1b1147]">{REQUEST}</p>
      <p key={`r${on}`} className="enter mt-3 w-fit max-w-[88%] rounded-inner rounded-bl-[5px] bg-white px-4 py-3 text-[16px] leading-[1.45] text-navy">{k.reply}</p>
      <ul key={on} className="mt-5 min-h-[216px] space-y-2">
        {k.steps.map((s, i) => (
          <li key={s} className="enter flex items-center gap-3 rounded-control bg-white px-4 py-3 text-[15.5px] font-medium text-navy" style={{ '--d': `${0.1 + i * 0.09}s` } as React.CSSProperties}>
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full" style={k.good ? FILL.violet : { background: '#ffd9e1', color: '#8f0f2f' }}>
              {k.good ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
            </span>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
};

const BENEFITS: { title: string; body: string; icon: PixelIconName; accent: Accent }[] = [
  { title: 'Faster execution across teams', body: 'Agents coordinate workflows across tools and teams, removing delays caused by manual reviews, follow-ups and handoffs.', icon: 'bolt', accent: 'sun' },
  { title: 'Reduced operational costs', body: 'Automating repetitive operational tasks reduces overhead while maintaining accuracy and consistency.', icon: 'tag', accent: 'mint' },
  { title: 'Consistent performance, 24/7', body: 'Agents operate continuously without fatigue, so critical workflows run reliably at all hours.', icon: 'clock', accent: 'sky' },
  { title: 'Fewer manual handoffs', body: 'Workflows move automatically between systems and teams, eliminating bottlenecks.', icon: 'people', accent: 'cobalt' },
  { title: 'Systems that scale with demand', body: 'Agents handle increased volume without additional headcount, adapting execution as workload grows.', icon: 'chart', accent: 'pink' },
  { title: 'Predictable decision-making', body: 'Agents follow defined logic and rules, producing outcomes that are consistent, explainable and aligned with business processes.', icon: 'shield', accent: 'violet' },
];

export const AgentSystemAndFeaturesSection: React.FC<{ onOpenContact?: (plan?: string) => void }> = () => (
  <section className={`${CONTAINER} space-y-14 py-11 sm:space-y-28 sm:py-24`}>
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
      <Reveal className="max-lg:order-2"><Compare /></Reveal>
      <div>
        <SectionHead label="What we mean by “AI agent”" title="Not a chatbot. Not a script. A system that actually works." />
        <Reveal className="mt-5 max-w-[500px] space-y-4 text-[17px] leading-[1.65] text-soft">
          <p>An AI agent is a software system designed to observe information, make decisions and take action inside your business, automatically.</p>
          <p className="font-medium text-white">They don’t replace your team.</p>
          <p>They remove repetitive work so your team can operate at a higher level.</p>
        </Reveal>
        <div className="mt-8"><BookCallCta /></div>
      </div>
    </div>
    <div>
      <SectionHead label="Benefits" title="More output and fewer constraints" />
      <ul className="mt-7 grid border-white/15 sm:mt-10 sm:grid-cols-2 sm:border-l sm:border-t lg:grid-cols-3">
        {BENEFITS.map((b, i) => (
          <li key={b.title} className="group border-white/15 py-5 transition max-sm:border-t sm:border-b sm:border-r sm:p-9 lg:p-9 transition-colors duration-300 sm:hover:bg-white/[0.06]">
            <Reveal delay={(i % 3) * 0.06} className="max-sm:grid max-sm:grid-cols-[48px_1fr] max-sm:gap-x-4">
              <PixelTile name={b.icon} accent={b.accent} size={48} className="transition-transform max-sm:row-span-2 duration-300 group-hover:-translate-y-1" />
              <h3 className="text-[19px] font-medium leading-[1.25] tracking-[-0.025em] text-white sm:mt-7 sm:text-[21px]">{b.title}</h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.55] text-soft sm:mt-2.5 sm:text-[16px] sm:leading-[1.6]">{b.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------------------------------------------------- Workflow examples */

const LEADS: [string, string, 'ok' | 'mid' | 'hot'][] = [['Luca Bianchi', 'Cold', 'mid'], ['Daniel Weiss', 'Hot', 'hot'], ['Sofia Novak', 'Qualified', 'ok'], ['Marcus Reed', 'Cold', 'mid']];
const LEAD_TONE = { ok: 'bg-[#c9f5e1] text-[#0b4a33]', mid: 'bg-[#e6e8f5] text-[#414a70]', hot: 'bg-[#ffd9e1] text-[#8f0f2f]' };

const LeadsArt: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [a] = useTicker(ref, LEADS.length, 2200, false, 1);
  return (
    <div ref={ref} className="space-y-2">
      {LEADS.map(([n, s, t], i) => (
        <p key={n} className={`flex items-center gap-3 rounded-control bg-white px-3 py-2 text-[14.5px] font-medium text-navy transition-transform duration-500 ${i === a ? 'translate-x-2' : ''}`}>
          <Initials name={n} size={28} /> <span className="flex-1">{n}</span>
          <span className={`rounded-chip px-2 py-0.5 text-[13px] ${LEAD_TONE[t]}`}>{s}</span>
        </p>
      ))}
    </div>
  );
};
const BoardArt: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [a] = useTicker(ref, 3, 2000);
  return (
    <div ref={ref} className="relative grid h-[176px] grid-cols-3 gap-2 rounded-inner bg-white p-2.5 text-center text-[13px] font-medium text-navy">
      {[['New', '#e2c2fb'], ['In progress', '#c9d5ff'], ['Closed', '#c9f5e1']].map(([n, c]) => <span key={n} className="rounded-chip pt-2" style={{ background: c }}>{n}</span>)}
      <span className="absolute bottom-6 left-2.5 w-[calc((100%-36px)/3)] rounded-chip bg-[#1b1147] px-2 py-3 text-white transition-transform duration-700" style={{ transform: `translateX(calc(${a * 100}% + ${a * 8}px))` }}>New deal<br />$12,000</span>
    </div>
  );
};
const SupportArt: React.FC = () => (
  <div className="space-y-2 text-[14.5px] font-medium leading-[1.4]">
    <p className="w-fit rounded-inner rounded-bl-[5px] bg-white px-3.5 py-2.5 text-navy">How do I reset my password?</p>
    <p className="w-fit rounded-inner rounded-bl-[5px] bg-white px-3.5 py-2.5 text-navy">From the mobile app</p>
    <p className="ml-auto w-fit max-w-[84%] rounded-inner rounded-br-[5px] bg-[#1b1147] px-3.5 py-2.5 text-white">Open Settings, then Account. I have sent you a link too.</p>
  </div>
);

const FEATURES = [
  { title: 'Lead qualification and routing', body: 'Each enquiry is scored against your rules and sent to the right person, with the reason written next to it.', art: LeadsArt },
  { title: 'Pipeline management', body: 'Deals move when something real happens: a reply, a booked call or a signed quote.', art: BoardArt },
  { title: 'Customer support and FAQ handling', body: 'Common questions are answered from your own help pages. Anything unusual goes to your team.', art: SupportArt },
];

export const FeaturesWorkflowSection: React.FC<{ onOpenContact?: (plan?: string) => void }> = () => (
  <section id="features" className={`${CONTAINER} py-11 sm:py-24`}>
    <SectionHead title="Real workflows. Real automation." body="Three jobs teams hand over first: service providers, SaaS companies, agencies and online shops." />
    <div className="mt-11 grid gap-5 md:grid-cols-3">
      {FEATURES.map((f, i) => (
        <Reveal key={f.title} delay={i * 0.06} className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-panel border border-white/15 bg-surface">
            <div aria-hidden="true" className="flex h-[252px] flex-col justify-center p-6" style={{ background: i === 1 ? GLOW.cobalt : GLOW.violet }}><f.art /></div>
            <div className="p-7">
              <h3 className="text-[21px] font-medium leading-[1.25] tracking-[-0.025em] text-white">{f.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-soft">{f.body}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

export default AgentSystemAndFeaturesSection;
