import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from '../../lib/motion';
import { CalendarCheck, Check, FileText, Globe, Mail, MessageSquare, Phone, Search, UserRound, Users } from 'lucide-react';
import { useTicker } from '../../lib/useTicker';
import { Wordmark } from '../Wordmark';
import { CONTAINER, FILL, GLOW, Reveal, SectionHead } from '../services/shared';

const Card: React.FC<{ className?: string; background?: string; delay?: number; children: React.ReactNode }> = ({
  className = '',
  background,
  delay,
  children,
}) => (
  <Reveal delay={delay} className={`min-w-0 ${className}`}>
    <article
      className="home-card relative flex h-full flex-col overflow-hidden rounded-panel border border-white/[0.09] p-6 sm:p-8"
      style={background ? { background, borderColor: 'rgba(126,164,255,.5)' } : undefined}
    >
      {children}
    </article>
  </Reveal>
);

const Title: React.FC<{ title: string; body: string; light?: boolean }> = ({ title, body, light }) => (
  <div>
    <h3 className="text-[21px] font-medium leading-[1.25] tracking-[-0.025em] text-white sm:text-[23px]">{title}</h3>
    <p className={`mt-2 max-w-[460px] text-[15px] leading-[1.6] ${light ? 'text-[#d9e1ff]' : 'text-soft'}`}>{body}</p>
  </div>
);

/* --------------------------------------------------- The layer, as a diagram */

const IN = [
  { icon: Globe, label: 'Website form' },
  { icon: Mail, label: 'Email' },
  { icon: Phone, label: 'Phone call' },
  { icon: MessageSquare, label: 'Slack' },
];
const OUT = [
  { icon: CalendarCheck, label: 'Call booked' },
  { icon: MessageSquare, label: 'Reply sent' },
  { icon: Users, label: 'CRM updated' },
  { icon: UserRound, label: 'Person asked' },
];
/** Each run: which input, which output, and what happened in words. */
const RUNS: [number, number, string][] = [
  [0, 0, 'A new enquiry comes in at night. The agent answers, checks fit and books a call.'],
  [1, 1, 'A customer asks about an invoice. The agent finds it and replies from your inbox.'],
  [2, 2, 'A call ends. The notes and next step go straight into the CRM.'],
  [3, 3, 'A refund is above the limit you set. The agent stops and asks a person.'],
];

const Y = [34, 98, 162, 226];
const inPath = (i: number) => `M150 ${Y[i]} C230 ${Y[i]} 220 130 300 130`;
const outPath = (i: number) => `M380 130 C460 130 450 ${Y[i]} 530 ${Y[i]}`;

const Node: React.FC<{ icon: React.ElementType; label: string; on: boolean }> = ({ icon: Icon, label, on }) => (
  <span
    className="flex h-[48px] items-center gap-2 rounded-inner px-2.5 text-[13px] leading-[1.15] transition-colors duration-500 sm:gap-3 sm:px-3.5 sm:text-[14.5px]"
    style={on ? { background: '#f7f7fd', color: '#14172b' } : { background: 'rgba(8,12,34,.72)', color: '#c5cffa' }}
  >
    <Icon size={17} className="shrink-0 max-[374px]:hidden" />
    {label}
  </span>
);

const LayerDiagram: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [run] = useTicker(ref, RUNS.length, 3200);
  const [from, to, text] = RUNS[run];
  return (
    <div ref={ref} aria-hidden="true">
      <div className="relative grid h-[260px] grid-cols-[minmax(0,1fr)_60px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[150px_1fr_150px] sm:gap-0">
        <svg viewBox="0 0 680 260" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full sm:block" fill="none">
          {Y.map((_, i) => (
            <React.Fragment key={i}>
              <path d={inPath(i)} stroke="#a9bdff" strokeOpacity=".28" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path d={outPath(i)} stroke="#a9bdff" strokeOpacity=".28" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </React.Fragment>
          ))}
          <path className="home-flow" d={inPath(from)} stroke="#fff" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
          <path className="home-flow" d={outPath(to)} stroke="#fff" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative flex h-full flex-col justify-between py-[10px]">
          {IN.map((n, i) => (
            <Node key={n.label} {...n} on={i === from} />
          ))}
        </div>
        <div className="relative grid place-items-center">
          <span className="home-pulse absolute h-[60px] w-[60px] sm:h-[72px] sm:w-[72px] rounded-panel bg-[#a9bdff]/40" />
          <span className="relative grid h-[60px] w-[60px] place-items-center rounded-inner bg-[#f7f7fd] text-[#1b1147] shadow-[0_20px_50px_-10px_rgba(5,10,50,0.95)] sm:h-[88px] sm:w-[88px] sm:rounded-card">
            <Wordmark className="h-auto w-[74%]" />
          </span>
        </div>
        <div className="relative flex h-full flex-col justify-between py-[10px]">
          {OUT.map((n, i) => (
            <Node key={n.label} {...n} on={i === to} />
          ))}
        </div>
      </div>
      <p key={run} className="mt-6 min-h-[74px] rounded-inner bg-[#070b22]/65 px-5 py-3.5 text-[14.5px] leading-[1.6] text-[#e6ebff] sm:min-h-0">
        {text}
      </p>
    </div>
  );
};

/* ----------------------------------------------------------------- Run log */

const LOG = [
  { t: '9:47 pm', what: 'Enquiry answered', by: 'Agent' },
  { t: '9:48 pm', what: 'Call booked for Thursday', by: 'Agent' },
  { t: '9:48 pm', what: 'CRM record created', by: 'Agent' },
  { t: '9:52 pm', what: 'Discount above 10% requested', by: 'Sent to you' },
  { t: '8:03 am', what: 'Discount approved', by: 'You' },
  { t: '8:03 am', what: 'Quote emailed', by: 'Agent' },
];

const RunLog: React.FC = () => {
  const ref = useRef<HTMLUListElement>(null);
  const [active] = useTicker(ref, LOG.length, 1600);
  return (
    <ul ref={ref} aria-hidden="true" className="mt-7 flex-1 space-y-1.5">
      {LOG.map((l, i) => (
        <li
          key={i}
          className="flex flex-wrap items-center gap-x-3 rounded-control px-3.5 py-3 sm:flex-nowrap text-[14px] transition-colors duration-500"
          style={{ background: i === active ? 'rgba(139,92,246,.24)' : 'rgba(255,255,255,.035)' }}
        >
          <span className="w-[58px] shrink-0 tabular-nums text-dim">{l.t}</span>
          <span className="min-w-0 flex-1 text-[#edf0f5]">{l.what}</span>
          <span className={`shrink-0 text-[13px] max-sm:basis-full max-sm:pl-[70px] ${l.by === 'Agent' ? 'text-dim' : 'text-[#c4b5fd]'}`}>{l.by}</span>
        </li>
      ))}
    </ul>
  );
};

/* ------------------------------------------------------------- Hours chart */

const HOURS = [2, 3, 5, 6, 8, 9, 11];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const HoursChart: React.FC = () => (
  <div className="mt-auto pt-8">
    <div className="flex h-[168px] items-end gap-2" role="img" aria-label="Example week: hours saved add up from 2 on Monday to 11 on Sunday">
      {HOURS.map((h, i) => {
        const last = i === HOURS.length - 1;
        return (
          <div key={DAYS[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-2.5 text-[12.5px]">
            <motion.span
              className="flex w-full origin-bottom justify-center rounded-control pt-2 font-medium tabular-nums"
              style={{
                height: `${(h / 11) * 100}%`,
                background: last ? 'linear-gradient(180deg,#d9d0ff,#8b5cf6 55%,#0c38ff)' : 'rgba(255,255,255,.085)',
                color: last ? '#1b1147' : '#bac2d0',
              }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {h > 2 ? h : ''}
            </motion.span>
            <span className={last ? 'text-white' : 'text-dim'}>{DAYS[i]}</span>
          </div>
        );
      })}
    </div>
  </div>
);

/* --------------------------------------------------------------- Approval */

const Approval: React.FC = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="mt-auto pt-8">
      <div className="rounded-card bg-[#f7f7fd] p-5 text-[#14172b]">
        <p className="flex items-center gap-2 text-[13.5px] text-[#4c5268]">
          <Mail size={15} aria-hidden="true" /> Reply to a customer
        </p>
        <p className="mt-2.5 text-[15px] leading-[1.55]">Hi Dana, your refund of $240 is ready to go. It should reach your card in three days.</p>
        <button
          type="button"
          onClick={() => setSent((v) => !v)}
          className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-control text-[14.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b3df5]"
          style={sent ? FILL.violet : { background: '#1b1147', color: '#fff' }}
        >
          {sent ? (
            <>
              <Check size={16} strokeWidth={3} aria-hidden="true" /> Approved. Undo?
            </>
          ) : (
            'Approve and send'
          )}
        </button>
      </div>
      <p className="mt-3 text-[13.5px] text-dim">Try it. This is only a demo.</p>
    </div>
  );
};

/* -------------------------------------------------------------------- Ask */

const ASKS = [
  { q: 'What did we promise Northside Clinic?', a: 'A two-week setup and one free month. Agreed on 4 March.', src: 'Contract, page 3' },
  { q: 'Which leads have gone quiet?', a: 'Six leads have had no reply for five days. Two of them asked for a quote.', src: 'CRM' },
  { q: 'How do we handle a late cancellation?', a: 'Offer a new date first. Charge the fee from the second time.', src: 'Team handbook' },
];

const AskCard: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [i] = useTicker(ref, ASKS.length, 4200);
  return (
    <div ref={ref} aria-hidden="true" className="mt-auto pt-8">
      <p className="flex min-h-[50px] items-center gap-3 rounded-inner border border-white/15 bg-[#080b18] px-4 py-2.5 text-[14.5px] leading-[1.35] text-white">
        <Search size={16} className="shrink-0 text-[#c4b5fd]" />
        {ASKS[i].q}
      </p>
      <div className="relative mt-3 h-[142px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col rounded-inner bg-[#8b5cf6]/20 p-4 text-[14.5px] leading-[1.55] text-[#ece8ff]"
          >
            {ASKS[i].a}
            <span className="mt-auto flex items-center gap-2 text-[13px] text-[#c4b5fd]">
              <FileText size={13} /> {ASKS[i].src}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export const IntelligentLayerSection: React.FC = () => (
  <section id="automation-mosaic" className={`${CONTAINER} py-11 sm:py-20`}>
    <SectionHead
      title="One intelligent layer for every workflow you run"
      body="Being recommended brings people in. AI agents make sure each one gets an answer, a follow-up and a place in your calendar."
      align="center"
    />
    <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
      <Card className="md:col-span-2 lg:col-span-7" background={GLOW.cobalt}>
        <Title title="It sits on top of the tools you already use" body="Work comes in from anywhere. The layer decides what to do, does it, and puts the result where your team expects it." light />
        <div className="mt-auto pt-9">
          <LayerDiagram />
        </div>
      </Card>
      <div className="swipe md:contents">
      <Card className="lg:col-span-5" delay={0.06}>
        <Title title="Every step is written down" body="You can always see what an agent did, when, and why it asked for help." />
        <RunLog />
      </Card>
      <Card className="lg:col-span-4">
        <Title title="Hours you get back" body="Small jobs add up over a week. This is an example team of five." />
        <HoursChart />
      </Card>
      <Card className="lg:col-span-4" delay={0.05}>
        <Title title="You keep the final say" body="Pick which actions need a person. The agent waits for a yes." />
        <Approval />
      </Card>
      <Card className="lg:col-span-4" delay={0.1}>
        <Title title="Ask your own documents" body="Get an answer from your files and CRM, with the source next to it." />
        <AskCard />
      </Card>
      </div>
    </div>
  </section>
);
