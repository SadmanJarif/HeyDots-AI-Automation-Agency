import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Search } from 'lucide-react';
import { useTicker } from '../../lib/useTicker';
import { ArrowTile, BookCallCta, CONTAINER, FILL, Reveal, SectionHead } from '../services/shared';
import { ENGINES, EngineIcon, type EngineId } from './engines';

const STEP_MS = 6500;

const STEPS = [
  {
    title: 'See where you stand',
    body: 'We collect the questions your buyers ask and run them in every engine. You see who gets named, why, and which searches the AI made first.',
  },
  {
    title: 'Write what is missing',
    body: 'We find the facts the answer needs, then write or fix the page that gives them: comparisons, pricing, use cases and FAQs.',
  },
  {
    title: 'Publish and check again',
    body: 'Once you approve, the page goes live with the right schema. We ask the same questions again and show you what changed.',
  },
];

/* ------------------------------------------------------ Window: run history */

const RUNS: { when: string; id: EngineId; result: string; good: boolean }[] = [
  { when: 'Today', id: 'chatgpt', result: 'Named first', good: true },
  { when: 'Today', id: 'claude', result: 'Not named', good: false },
  { when: 'Today', id: 'gemini', result: 'Named second', good: true },
  { when: 'Today', id: 'perplexity', result: 'Not named', good: false },
  { when: 'Last week', id: 'google', result: 'Named third', good: true },
  { when: 'Last week', id: 'chatgpt', result: 'Not named', good: false },
  { when: 'Last week', id: 'claude', result: 'Not named', good: false },
  { when: 'Last week', id: 'gemini', result: 'Not named', good: false },
];

const WindowSearch: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4 text-[14.5px] text-[#edf0f5]">
    <Search size={16} className="shrink-0 text-[#98a1b2]" />
    <span className="truncate">{text}</span>
  </div>
);

const StandWindow: React.FC = () => (
  <>
    <div className="home-window home-fade-b absolute bottom-0 left-5 right-5 top-6 overflow-hidden rounded-b-none sm:left-8 sm:right-[22%] sm:top-10">
      <WindowSearch text="best scheduling software for small clinics" />
      <p className="px-5 pb-1 pt-3.5 text-[13px] text-[#98a1b2]">Answers we collected</p>
      <ul>
        {RUNS.map((r, i) => (
          <li key={i} className={`flex items-center gap-3 px-5 py-2.5 text-[14px] ${i === 0 ? 'bg-[#8b5cf6]/20' : ''}`}>
            <span className="hidden w-[78px] text-[#98a1b2] sm:block">{r.when}</span>
            <EngineIcon id={r.id} size={24} />
            <span className="min-w-0 flex-1 truncate text-[#edf0f5]">{ENGINES.find((e) => e.id === r.id)!.name}</span>
            <span className="sm:hidden" style={{ color: r.good ? '#6ee7b7' : '#fda4af' }}>
              {r.result}
            </span>
          </li>
        ))}
      </ul>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-5 left-8 right-8 rounded-[20px] bg-[#f7f7fd] p-4 text-[#14172b] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)] sm:bottom-auto sm:left-auto sm:right-8 sm:top-[74px] sm:w-[318px] sm:p-5"
    >
      <p className="flex items-center gap-2.5 text-[14px] font-medium">
        <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-white shadow-[0_0_0_1px_#dfe1ee]">
          <EngineIcon id="chatgpt" size={24} className="!bg-transparent" />
        </span>
        What ChatGPT answered
      </p>
      <ul className="mt-3.5 space-y-1 text-[14px]">
        {[
          ['Your brand', 'Bookings and rotas for clinics, from $9'],
          ['Vendor A', 'Strong for teams with many sites'],
          ['Vendor B', 'Lowest price, basic features'],
        ].map(([n, d], i) => (
          <li key={n} className="rounded-[12px] px-3 py-2" style={i === 0 ? { background: '#e4deff' } : undefined}>
            <span className="font-medium">{n}</span>
            <span className="block text-[13px] leading-[1.4] text-[#4c5268]">{d}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 hidden text-[13px] text-[#4c5268] sm:block">Searches it made first</p>
      <p className="mt-2 hidden flex-wrap gap-1.5 text-[12.5px] sm:flex">
        {['clinic scheduling software', 'your brand vs vendor a'].map((q) => (
          <span key={q} className="inline-flex items-center gap-1.5 rounded-full bg-[#e9eaf4] px-2.5 py-1">
            <Search size={11} /> {q}
          </span>
        ))}
      </p>
    </motion.div>
  </>
);

/* ------------------------------------------------------- Window: page writer */

const NEEDS = ['Who it is for', 'Price, in plain numbers', 'How it compares', 'Is there a mobile app?'];

const WriteWindow: React.FC = () => (
  <div className="home-window home-fade-b absolute bottom-0 left-5 right-5 top-6 overflow-hidden rounded-b-none sm:left-8 sm:right-8 sm:top-10">
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4 text-[14.5px]">
      <span className="truncate text-[#edf0f5]">yourbrand.com/scheduling-for-clinics</span>
      <span className="shrink-0 rounded-full px-3 py-1 text-[13px] font-medium" style={FILL.cobalt}>
        Draft for your review
      </span>
    </div>
    <div className="grid h-full sm:grid-cols-[1fr_232px]">
      <div className="space-y-4 p-5 sm:p-7">
        <p className="text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-white sm:text-[24px]">Scheduling software for clinics with 5 to 50 staff</p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="rounded-[14px] border-l-[3px] border-[#8b5cf6] bg-[#8b5cf6]/15 p-4 text-[14.5px] leading-[1.6] text-[#e4deff]"
        >
          Your brand handles bookings, reminders and staff rotas for small clinics. Plans start at $9 a month, setup takes
          about a week, and there are apps for iOS and Android.
        </motion.p>
        <div className="overflow-hidden rounded-[14px] border border-white/[0.09] text-[13.5px]">
          {[
            ['', 'Your brand', 'Vendor A'],
            ['Best for', '5 to 50 staff', '100+ staff'],
            ['Setup', 'About a week', 'Two months'],
            ['Mobile app', 'Yes', 'Yes'],
          ].map((row, i) => (
            <div key={i} className={`grid grid-cols-3 gap-2 px-4 py-2.5 ${i ? 'border-t border-white/[0.07] text-[#d5dce6]' : 'bg-white/[0.05] font-medium text-white'}`}>
              {row.map((c, j) => (
                <span key={j}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hidden border-l border-white/[0.08] bg-white/[0.025] p-6 sm:block">
        <p className="text-[13.5px] text-[#98a1b2]">What the answer needs</p>
        <ul className="mt-4 space-y-3.5 text-[14.5px] text-[#edf0f5]">
          {NEEDS.map((n, i) => (
            <motion.li key={n} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.22 }} className="flex gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={FILL.violet}>
                <Check size={12} strokeWidth={3.4} />
              </span>
              {n}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------ Window: before/after */

const CHANGES: { id: EngineId; before: string; after: string }[] = [
  { id: 'chatgpt', before: 'Not named', after: 'Named first' },
  { id: 'claude', before: 'Not named', after: 'Named second' },
  { id: 'gemini', before: 'Named third', after: 'Named second' },
  { id: 'perplexity', before: 'Not named', after: 'Cited as a source' },
];

const AgainWindow: React.FC = () => (
  <div className="home-window absolute bottom-6 left-5 right-5 top-6 overflow-hidden sm:bottom-10 sm:left-8 sm:right-8 sm:top-10">
    <WindowSearch text="Same questions, before and after the new page" />
    <div className="px-5 pt-5 sm:px-7">
      <svg viewBox="0 0 600 130" className="h-[104px] w-full sm:h-[130px]" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hiw-area" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#8b5cf6" stopOpacity=".5" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 108 C60 104 100 110 160 100 S250 96 300 82 S390 46 440 44 S540 22 600 14 V130 H0 Z" fill="url(#hiw-area)" />
        <motion.path
          d="M0 108 C60 104 100 110 160 100 S250 96 300 82 S390 46 440 44 S540 22 600 14"
          fill="none"
          stroke="#b9a8ff"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
        />
        <path d="M250 0V130" stroke="#a9bdff" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="relative mt-2 flex justify-between text-[13px] text-[#98a1b2]">
        <span>First check</span>
        <span className="absolute left-[41.7%] -translate-x-1/2 text-[#c9d5ff]">Page goes live</span>
        <span>Latest check</span>
      </p>
    </div>
    <ul className="mt-3 sm:mt-5">
      {CHANGES.map((c, i) => (
        <motion.li
          key={c.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + i * 0.14 }}
          className="flex items-center gap-3 border-t border-white/[0.07] px-5 py-2.5 text-[14px] sm:px-7 sm:py-3"
        >
          <EngineIcon id={c.id} size={25} />
          <span className="flex-1 text-[#edf0f5]">{ENGINES.find((e) => e.id === c.id)!.name}</span>
          <span className="hidden text-[#98a1b2] sm:block">{c.before}</span>
          <span aria-hidden="true" className="hidden text-[#98a1b2] sm:block">
            →
          </span>
          <span className="rounded-full px-3 py-1 text-[13px] font-medium" style={FILL.violet}>
            {c.after}
          </span>
        </motion.li>
      ))}
    </ul>
  </div>
);

const WINDOWS = [StandWindow, WriteWindow, AgainWindow];

export const HowItWorksSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [picked, setPicked] = useState(false);
  const [active, setActive, running] = useTicker(ref, STEPS.length, STEP_MS, hover || picked);
  const reduced = useReducedMotion();
  const Window = WINDOWS[active];

  return (
    <section id="how-it-works" className={`${CONTAINER} scroll-mt-6 py-14 sm:py-20`}>
      <SectionHead
        title="Find the gap. Fix the page. Get named."
        body="We find the questions where AI names someone else, write the page that changes the answer, and check again after it goes live."
        align="center"
      />
      <Reveal className="mt-7 flex flex-wrap justify-center gap-3">
        <a href="#visibility-check" className="aph-btn-primary gap-2">
          Check my visibility <ArrowTile />
        </a>
        <BookCallCta secondary />
      </Reveal>
      <Reveal className="mt-12">
        <div
          ref={ref}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          className="home-card grid overflow-hidden rounded-[28px] border border-white/[0.09] lg:grid-cols-[360px_1fr]"
        >
          <ol className="flex flex-col lg:border-r lg:border-white/[0.09]">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className={`relative border-b border-white/[0.09] lg:last:border-b-0 ${on ? 'lg:flex-1' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => {
                      setPicked(true);
                      setActive(i);
                    }}
                    className="flex min-h-[68px] w-full cursor-pointer items-center gap-4 px-6 text-left text-[18px] font-medium tracking-[-0.02em] text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#c4b5fd] sm:px-8"
                  >
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] text-[14px] tabular-nums transition-colors"
                      style={on ? FILL.violet : { background: 'rgba(255,255,255,.08)', color: '#bac2d0' }}
                    >
                      {i + 1}
                    </span>
                    {s.title}
                  </button>
                  {on && (
                    <motion.p
                      initial={reduced ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="min-h-[164px] px-6 pb-7 text-[15.5px] sm:min-h-[104px] lg:min-h-0 leading-[1.65] text-[#bac2d0] sm:px-8 lg:pl-20"
                    >
                      {s.body}
                    </motion.p>
                  )}
                  {on && running && (
                    <span
                      key={active}
                      aria-hidden="true"
                      className="home-progress absolute inset-x-0 bottom-0 h-[2px] bg-[#a78bfa]"
                      style={{ animationDuration: `${STEP_MS}ms` }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
          <div
            aria-hidden="true"
            className="relative h-[470px] overflow-hidden sm:h-[540px]"
            style={{ background: 'radial-gradient(90% 100% at 70% 110%, #0c38ff 0%, #1d1654 48%, #0b0e1b 86%)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, y: reduced ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Window />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
