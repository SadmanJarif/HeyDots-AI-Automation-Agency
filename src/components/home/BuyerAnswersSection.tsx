import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from '../../lib/motion';
import { Check, FileText, Sparkles } from 'lucide-react';
import { useTicker } from '../../lib/useTicker';
import { CONTAINER, FILL, GLOW, Reveal, SectionHead } from '../services/shared';
import { ENGINES, EngineIcon, type EngineId } from './engines';

const Card: React.FC<{
  title: string;
  body: string;
  delay?: number;
  background?: string;
  children: React.ReactNode;
}> = ({ title, body, delay = 0, background, children }) => {
  const lit = Boolean(background);
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className="home-card flex h-full flex-col overflow-hidden rounded-panel border border-white/[0.09]"
        style={background ? { background, borderColor: 'rgba(167,139,250,.5)' } : undefined}
      >
        <div aria-hidden="true" className="relative min-h-[280px] sm:min-h-[320px]">
          {children}
        </div>
        <div className="mt-auto px-6 pb-8 pt-5 sm:px-10 sm:pb-10">
          <h3 className="text-[21px] font-medium tracking-[-0.025em] text-white sm:text-[23px]">{title}</h3>
          <p className={`mt-2 max-w-[440px] text-[15.5px] leading-[1.6] ${lit ? 'text-white' : 'text-soft'}`}>{body}</p>
        </div>
      </article>
    </Reveal>
  );
};

/* ---------------------------------------------- 1. Magnifier over an answer */

/** Smaller on phones, so the whole lens fits inside the card. */
const lensFor = (width: number) => (width < 420 ? { size: 150, zoom: 1.2 } : { size: 188, zoom: 1.35 });

const AnswerText: React.FC<{ wrongRef?: React.Ref<HTMLSpanElement>; lens?: boolean }> = ({ wrongRef, lens }) => (
  <p className={`text-[16.5px] leading-[2] sm:text-[18.5px] ${lens ? 'text-[#1a1d33]' : 'text-[#6d7690]'}`}>
    Your brand is scheduling software for small clinics. It covers bookings, reminders and staff rotas. However, it has{' '}
    <span ref={wrongRef} className={`whitespace-nowrap ${lens ? 'home-wavy text-[#c0133d]' : 'text-[#c98aa0]'}`}>
      no mobile app
    </span>{' '}
    and only works in a desktop browser. Plans start at $9 a month. Other options are Vendor A and Vendor B, which suit
    larger teams with several sites. Reviews mention quick support and a simple calendar view.
  </p>
);

const Magnifier: React.FC = () => {
  const box = useRef<HTMLDivElement>(null);
  const wrong = useRef<HTMLSpanElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  const place = useCallback((x: number, y: number) => {
    if (!lens.current || !inner.current) return;
    const { size, zoom } = lensFor(box.current?.clientWidth ?? 0);
    lens.current.style.width = lens.current.style.height = `${size}px`;
    lens.current.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
    inner.current.style.transform = `translate3d(${size / 2 - x * zoom}px, ${size / 2 - y * zoom}px, 0) scale(${zoom})`;
  }, []);

  const rest = useCallback(() => {
    if (!box.current || !wrong.current || !inner.current) return;
    const b = box.current.getBoundingClientRect();
    // The wrong phrase can wrap onto two lines, so aim at its first line.
    const w = wrong.current.getClientRects()[0];
    if (!w) return;
    inner.current.style.width = `${b.width}px`;
    inner.current.style.height = `${b.height}px`;
    const edge = lensFor(b.width).size / 2 + 10;
    const x = w.left - b.left + w.width / 2;
    place(Math.min(b.width - edge, Math.max(edge, x)), w.top - b.top + w.height / 2);
  }, [place]);

  useEffect(() => {
    rest();
    const ro = new ResizeObserver(rest);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(rest);
    return () => ro.disconnect();
  }, [rest]);

  return (
    <div
      ref={box}
      className="absolute inset-0 overflow-hidden"
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        place(e.clientX - b.left, e.clientY - b.top);
      }}
      onPointerLeave={rest}
    >
      <div className="home-fade-y absolute inset-0 px-7 pt-9 sm:px-10">
        <AnswerText wrongRef={wrong} />
      </div>
      <div ref={lens} className="home-lens absolute left-0 top-0" style={{ width: 188, height: 188 }}>
        <span className="home-lens-handle" />
        <div className="absolute inset-0 overflow-hidden rounded-full bg-[#f7f7fd]">
          <div ref={inner} className="absolute left-0 top-0 origin-top-left px-7 pt-9 sm:px-10">
            <AnswerText lens />
          </div>
        </div>
        <span className="home-lens-ring" />
      </div>
    </div>
  );
};

/* -------------------------------------------------- 2. Same check, 5 engines */

const RESULTS: Record<EngineId, { label: string; tone: 'good' | 'ok' | 'bad' }> = {
  chatgpt: { label: 'Named first', tone: 'good' },
  gemini: { label: 'Named second', tone: 'good' },
  claude: { label: 'Cited as a source', tone: 'ok' },
  perplexity: { label: 'Not named', tone: 'bad' },
  google: { label: 'Named third', tone: 'ok' },
};
const TONE = { good: '#6ee7b7', ok: '#a9bdff', bad: '#fda4af' } as const;

const EngineCheck: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active] = useTicker(ref, ENGINES.length, 1600);
  return (
    <div ref={ref} className="home-window mx-4 mt-4 overflow-hidden sm:mx-10 sm:mt-9">
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5 text-[14px] sm:px-5">
        <span className="font-medium text-white">Latest check</span>
        <span className="flex items-center gap-2 text-soft">
          5 of 5 engines
          <span className="grid h-5 w-5 place-items-center rounded-full" style={FILL.violet}>
            <Check size={12} strokeWidth={3.4} />
          </span>
        </span>
      </div>
      <ul>
        {ENGINES.map((e, i) => (
          <li
            key={e.id}
            className="flex items-center min-h-[45px] gap-3 border-b border-white/[0.06] px-4 py-[7px] last:border-b-0 text-[14.5px] transition-colors duration-500 sm:px-5"
            style={{ background: active === i ? 'rgba(139,92,246,.17)' : undefined }}
          >
            <EngineIcon id={e.id} size={27} />
            <span className="min-w-0 flex-1 leading-[1.2] text-[#edf0f5]">{e.name}</span>
            <span className="flex shrink-0 items-center gap-2" style={{ color: TONE[RESULTS[e.id].tone] }}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {RESULTS[e.id].label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ----------------------------------------------------- 3. The fix, on a page */

const Bar: React.FC<{ w: string }> = ({ w }) => <span className="block h-2 rounded-full bg-white/[0.09]" style={{ width: w }} />;

const PageFix: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [step] = useTicker(ref, 2, 2600, false, 1);
  const live = step === 1;
  return (
    <div ref={ref} className="home-window home-fade-b mx-4 mt-4 rounded-b-none border-b-0 pb-5 sm:mx-10 sm:mt-9">
      <div className="flex items-center justify-between gap-x-3 gap-y-2 border-b border-white/[0.08] px-4 py-3 text-[14px] text-soft max-[430px]:flex-col max-[430px]:items-start sm:px-5 md:max-lg:flex-col md:max-lg:items-start">
        <span className="flex min-w-0 items-center gap-2">
          <FileText size={15} className="shrink-0 text-[#a9bdff]" />
          <span className="truncate">yourbrand.com/mobile-app</span>
        </span>
        <span
          className="shrink-0 rounded-full px-3 py-1 text-[13px] font-medium transition-colors duration-500"
          style={live ? FILL.violet : { background: 'rgba(255,255,255,.1)', color: '#d5dce6' }}
        >
          {live ? 'Live on your site' : 'Waiting for your OK'}
        </span>
      </div>
      <div className="space-y-3 px-4 pt-5 sm:px-5">
        <Bar w="38%" />
        <Bar w="88%" />
        <Bar w="70%" />
        <div className="!my-5 flex gap-3.5">
          <motion.span
            className="w-[3px] shrink-0 origin-top rounded-full bg-[#8b5cf6]"
            animate={{ scaleY: live ? 1 : 0.35 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="text-[14.5px] leading-[1.55]">
            <p className="flex flex-wrap items-center gap-2 font-medium text-white">
              Is there a mobile app?
              <span className="inline-flex items-center gap-1 rounded-full bg-[#8b5cf6]/25 px-2 py-0.5 text-[12px] font-normal text-[#d9d0ff]">
                <Sparkles size={11} /> New answer
              </span>
            </p>
            <p className="mt-1 text-soft">Yes. Your brand is on iOS and Android, and rotas sync with the web version.</p>
          </div>
        </div>
        <Bar w="92%" />
        <Bar w="54%" />
      </div>
    </div>
  );
};

/* -------------------------------------------------------- 4. Share of answers */

const SHARE = [
  { name: 'Your brand', value: 31, color: '#ffffff' },
  { name: 'Vendor A', value: 27, color: '#b9a8ff' },
  { name: 'Vendor B', value: 24, color: '#8b7bff' },
  { name: 'Others', value: 18, color: 'rgba(255,255,255,.28)' },
];

const Share: React.FC = () => (
  <div className="px-6 pt-8 sm:px-10 sm:pt-12">
    <p className="text-[15px] text-[#c9c2f5]">How often each brand is named</p>
    <p className="mt-2 flex flex-wrap items-baseline gap-x-4">
      <span className="text-[70px] font-medium leading-none tracking-[-0.055em] text-white sm:text-[84px]">31%</span>
      <span className="text-[15px] text-[#d9d0ff]">of the questions buyers ask</span>
    </p>
    <div className="mt-7 flex h-3.5 gap-1">
      {SHARE.map((s, i) => (
        <motion.span
          key={s.name}
          className="h-full origin-left rounded-full"
          style={{ width: `${s.value}%`, background: s.color }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
    <ul className="mt-6 grid gap-x-5 gap-y-2.5 text-[14.5px] text-white min-[350px]:grid-cols-2 sm:gap-x-8">
      {SHARE.map((s) => (
        <li key={s.name} className="flex items-center gap-2 whitespace-nowrap sm:gap-2.5">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.color }} />
          <span className="flex-1">{s.name}</span>
          <span className="tabular-nums">{s.value}%</span>
        </li>
      ))}
    </ul>
  </div>
);

export const BuyerAnswersSection: React.FC = () => (
  <section id="ai-visibility" className={`${CONTAINER} py-11 sm:py-20`}>
    <SectionHead
      title="See what AI tells your buyers"
      body="We ask the questions your customers ask, in every major engine. Then we fix what stops the answer from naming you."
      align="center"
    />
    <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2">
      <Card title="Catch the wrong answers" body="We read every answer about you and flag what is false or out of date, along with the page that caused it.">
        <Magnifier />
      </Card>
      <Card title="Check every engine the same way" body="The same buyer questions go to five engines, so you can see where you are named and where you are missing." delay={0.06}>
        <EngineCheck />
      </Card>
      <Card title="Get the fix, not a report" body="Each lost answer comes with the page to change and the new copy. You approve it, and we publish it.">
        <PageFix />
      </Card>
      <Card
        title="Win the shortlist"
        body="Track how often AI names you next to your competitors, and which sources put them there."
        delay={0.06}
        background={GLOW.violet}
      >
        <Share />
      </Card>
    </div>
    <p className="mt-6 text-center text-[14px] text-dim">These screens show a made-up brand, not a client result.</p>
  </section>
);
