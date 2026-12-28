import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useTicker } from '../lib/useTicker';
import { PixelIcon, PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { BookCallCta, CONTAINER, FILL, GLOW, Marquee, Reveal, SectionHead } from './services/shared';

const Card: React.FC<{ icon: PixelIconName; accent: Accent; title: string; body: string; className?: string; background?: string; children: React.ReactNode }> = ({ icon, accent, title, body, className = '', background, children }) => (
  <Reveal className={`min-w-0 ${className}`}>
    <article className="flex h-full flex-col rounded-panel border border-white/15 p-6 sm:p-8" style={{ background: background ?? 'linear-gradient(180deg,#131938,#0a0e22)' }}>
      <div className="flex items-center gap-4">
        <PixelTile name={icon} accent={accent} size={48} />
        <h3 className="text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-white">{title}</h3>
      </div>
      <p className="mt-4 max-w-[460px] text-[16px] leading-[1.6] text-soft">{body}</p>
      <div className="mt-auto pt-7">{children}</div>
    </article>
  </Reveal>
);

/* ------------------------------------------------- Sketch an assistant */

const SKETCHES: { test: RegExp; steps: [string, string][] }[] = [
  { test: /support|ticket|help|faq|question|refund|return/i, steps: [['Reads', 'the question and the customer’s history'], ['Finds', 'the answer in your help pages'], ['Replies', 'or passes it to a person if unsure'], ['Logs', 'what happened in your helpdesk']] },
  { test: /invoice|report|sheet|finance|data|reconcil|expense/i, steps: [['Collects', 'the files and entries each day'], ['Checks', 'totals, dates and missing fields'], ['Flags', 'anything unusual for approval'], ['Sends', 'a short summary to your team']] },
  { test: /book|appoint|calendar|schedul|reserv|visit/i, steps: [['Asks', 'what the visitor needs, and when'], ['Checks', 'your calendar and booking rules'], ['Books', 'the slot and sends the invite'], ['Reminds', 'both sides the day before']] },
  { test: /./, steps: [['Answers', 'the first message in seconds'], ['Asks', 'two or three questions to check fit'], ['Books', 'a call, or sends a polite no'], ['Updates', 'your CRM with the full notes']] },
];
const IDEAS = ['Answer support questions', 'Book appointments', 'Check invoices', 'Qualify new leads'];

const Sketcher: React.FC = () => {
  const [text, setText] = useState('');
  const [plan, setPlan] = useState(SKETCHES[3]);
  const [run, setRun] = useState(0);
  const build = (t: string) => {
    setPlan(SKETCHES.find((s) => s.test.test(t)) ?? SKETCHES[3]);
    setRun((r) => r + 1);
  };
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); build(text); }} className="flex gap-2 max-sm:flex-col">
        <label htmlFor="sketch" className="sr-only">What should your assistant do?</label>
        <input id="sketch" value={text} onChange={(e) => setText(e.target.value)} placeholder="What should your assistant do?" className="field" />
        <button type="submit" className="aph-btn-primary shrink-0">Sketch it</button>
      </form>
      <ul className="mt-3 flex flex-wrap gap-2">
        {IDEAS.map((x) => (
          <li key={x}><button type="button" onClick={() => { setText(x); build(x); }} className="min-h-[44px] cursor-pointer rounded-control bg-white/10 px-3 text-[13.5px] text-white sm:px-3.5 sm:text-[14.5px] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[#c4b5fd]">{x}</button></li>
        ))}
      </ul>
      <ol key={run} aria-live="polite" className="mt-5 grid gap-2 sm:grid-cols-2">
        {plan.steps.map(([verb, rest], i) => (
          <li key={verb} className="enter flex items-start gap-3 rounded-inner bg-[#f7f7fd] p-4 text-[15.5px] leading-[1.45] text-navy" style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-chip text-[14px] font-semibold" style={FILL.violet}>{i + 1}</span>
            <span className="pt-[3px]"><span className="font-semibold">{verb}</span> {rest}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

/* ------------------------------------------------------------- Planning */

const Planning: React.FC = () => (
  <div aria-hidden="true" className="rounded-inner bg-[#f7f7fd] p-5 text-navy">
    <p className="text-[15px] font-medium">First process: replies to new enquiries</p>
    <dl className="mt-4 space-y-3 text-[15px]">
      {[['Runs', 'Every enquiry, day and night'], ['Limit', 'Discounts above 10% need a yes'], ['Good result', 'Reply in under a minute']].map(([a, b]) => (
        <div key={a} className="grid grid-cols-[96px_1fr] gap-3 border-t border-[#d6d9ec] pt-3"><dt className="text-[#525b80]">{a}</dt><dd className="font-medium">{b}</dd></div>
      ))}
    </dl>
  </div>
);

/* ---------------------------------------------------------- Optimisation */

const DAYS: [string, number][] = [['Mon', 40], ['Tue', 62], ['Wed', 34], ['Thu', 96], ['Fri', 48]];
const Bars: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [a] = useTicker(ref, DAYS.length, 1900, false, 3);
  return (
    <div ref={ref} aria-hidden="true">
      <div className="flex h-[190px] items-end gap-3">
        {DAYS.map(([d, h], i) => (
          <span key={d} className="flex h-full flex-1 flex-col justify-end gap-2 text-center text-[14px] text-soft">
            <span className="grow-y rounded-control transition-colors duration-500" style={{ height: `${h}%`, background: i === a ? 'linear-gradient(180deg,#fff,#c4b5fd)' : 'rgba(255,255,255,.16)', '--d': `${i * 0.06}s` } as React.CSSProperties} />
            {d}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[14px] text-soft">Tasks finished by an agent each day. Example data.</p>
    </div>
  );
};

/* ---------------------------------------------------------- Integrations */

const PILLS = [
  ['CRM integration', 'Workflow automation', 'API orchestration', 'Lead scoring', 'Chatbot deployment', 'Context memory'],
  ['Intelligent routing', 'Data synchronization', 'Smart webhooks', 'Analytics pipelines', 'RPA solutions', 'AI assistants'],
  ['Data pipelines', 'Model deployment', 'Vector indexing', 'Task automation', 'Process optimization', 'Live monitoring'],
];

export const CapabilitiesBento: React.FC<{ onOpenContact?: (plan?: string) => void }> = () => (
  <section id="ai-automation" className={`${CONTAINER} py-11 sm:py-24`}>
    <SectionHead label="AI automation" title="Solutions that drive intelligence" body="Once buyers find you, these are the systems that answer, qualify and follow up." />
    <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 sm:mt-11 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
      <Card className="md:col-span-2 lg:col-span-7" icon="chat" accent="violet" title="Custom AI chatbots" body="Design intelligent assistants tailored to automate support and sales workflows. Describe one and see how it would work." background={GLOW.violet}>
        <Sketcher />
      </Card>
      <div className="swipe md:contents">
      <Card className="lg:col-span-5" icon="list" accent="mint" title="Agent planning" body="Pick the right process first, set the limits, and agree what a good result looks like.">
        <Planning />
      </Card>
      <Card className="lg:col-span-5" icon="chart" accent="sun" title="Intelligent process optimization" body="Analyze workflows and deploy AI to increase efficiency, performance and profit.">
        <Bars />
      </Card>
      <Card className="md:col-span-2 lg:col-span-7" icon="plug" accent="sky" title="AI integration and automation" body="Connect AI tools to the platforms and systems you already run on.">
        <div className="-mx-6 space-y-3 sm:-mx-8">
          {PILLS.map((row, i) => (
            <Marquee key={i} seconds={34 + i * 7} gap={12} reverse={i === 1}>
              {row.map((p) => <span key={p} className="shrink-0 rounded-control bg-white/[0.11] px-4 py-3 text-[15px] text-white">{p}</span>)}
            </Marquee>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3"><BookCallCta /><span className="text-[15.5px] text-soft">Bring one process. We will map it with you.</span></div>
      </Card>
      </div>
    </div>
  </section>
);

/** Small flow mark reused by service pages. */
export const FlowMark: React.FC = () => (
  <span aria-hidden="true" className="inline-flex items-center gap-2 text-lilac"><PixelIcon name="chat" size={24} /><ArrowRight size={16} /><PixelIcon name="bot" size={24} /><ArrowDown size={16} /></span>
);

export default CapabilitiesBento;
