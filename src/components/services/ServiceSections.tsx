import React, { useId, useRef, useState } from 'react';
import { motion } from '../../lib/motion';
import { Check } from 'lucide-react';
import type { ServiceCardDetail } from '../../data/servicesData';
import type { ServiceComparison, ServiceSignals } from '../../data/serviceVisuals';
import { CONTAINER, FILL, GLOW, PANEL, Reveal, SectionHead, TINT } from './shared';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

/** Without / with, paired row by row along a numbered spine. */
export const WithWithout: React.FC<{ compare: ServiceComparison }> = ({ compare }) => (
  <section className={SECTION}>
    <SectionHead title={compare.heading} align="center" />
    <div className="mx-auto mt-12 max-w-[1000px]">
      <div className="grid grid-cols-2 gap-4 text-[15px] sm:grid-cols-[1fr_120px_1fr] sm:gap-0">
        <p className="text-dim sm:text-right">{compare.oldTitle}</p>
        <span className="hidden sm:block" />
        <p className="font-medium text-[#c4b5fd]">With HeyDots</p>
      </div>
      <ol className="mt-5">
        {compare.newWay.map((t, i) => (
          <li key={t} className="border-t border-white/[0.12]">
            <Reveal className="grid grid-cols-2 items-center gap-4 py-7 sm:grid-cols-[1fr_120px_1fr] sm:gap-0 sm:py-8">
              <p className="text-[16px] leading-[1.45] text-dim sm:text-right sm:text-[19px]">{compare.oldWay[i]}</p>
              <span
                aria-hidden="true"
                className="hidden bg-clip-text text-center text-[58px] font-medium leading-none tracking-[-0.05em] text-transparent sm:block"
                style={{ backgroundImage: 'linear-gradient(180deg,#e4deff,#8b7bff 60%,#2f4dff)' }}
              >
                {i + 1}
              </span>
              <p className="text-[16px] font-medium leading-[1.45] text-white sm:text-[19px]">{t}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/** What is included, one item at a time. All text stays in the page for crawlers. */
export const IncludedTabs: React.FC<{ items: ServiceCardDetail[]; title: string }> = ({ items, title }) => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const move = (to: number) => {
    const next = (to + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <section className={SECTION}>
      <SectionHead title={title} />
      <div className="mt-11 grid gap-5 lg:grid-cols-[1fr_1.35fr] lg:gap-7">
        <div role="tablist" aria-label={title} aria-orientation="vertical" className="flex flex-col">
          {items.map((d, i) => {
            const on = i === active;
            return (
              <button
                key={d.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={on}
                aria-controls={`${id}-p${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); move(i + 1); }
                  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); move(i - 1); }
                }}
                className={`flex min-h-[60px] cursor-pointer items-center gap-4 border-b border-white/[0.12] py-3 text-left text-[17px] leading-[1.35] tracking-[-0.015em] transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
                  on ? 'font-medium text-white' : 'text-dim hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] transition-colors"
                  style={{ background: on ? '#a78bfa' : 'rgba(255,255,255,.18)' }}
                />
                {d.title}
              </button>
            );
          })}
        </div>
        <div className={`${PANEL} grid min-h-[300px] border border-[#8b7bff]/50 p-7 sm:p-12`} style={{ background: GLOW.violet }}>
          {items.map((d, i) => (
            <div
              key={d.title}
              role="tabpanel"
              id={`${id}-p${i}`}
              aria-labelledby={`${id}-t${i}`}
              className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-300 ${i === active ? 'opacity-100' : 'invisible opacity-0'}`}
            >
              <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-inner" style={FILL.violet}>
                <Check size={24} strokeWidth={2.6} />
              </span>
              <h3 className="mt-8 text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[34px]">{d.title}</h3>
              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.65] text-white">{d.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LINES = ['M0 78 L50 70 L100 62 L150 44 L200 30 L250 12', 'M0 74 L50 76 L100 60 L150 56 L200 34 L250 18', 'M0 84 L50 82 L100 74 L150 62 L200 40 L250 20', 'M0 86 L50 80 L100 78 L150 58 L200 46 L250 16'];

const SignalChart: React.FC<{ kind: number; id: string }> = ({ kind, id }) =>
  kind % 2 ? (
    <div aria-hidden="true" className="flex h-[92px] items-end gap-2">
      {[22, 30, 28, 44, 52, 70, 92].map((h, i) => (
        <motion.span
          key={i}
          className="flex-1 origin-bottom rounded-chip"
          style={{ height: `${h}%`, background: i === 6 ? 'linear-gradient(180deg,#d9d0ff,#8b5cf6 60%,#0c38ff)' : 'rgba(255,255,255,.12)' }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 250 92" preserveAspectRatio="none" className="h-[92px] w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#8b5cf6" stopOpacity=".5" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${LINES[kind % 4]} V92 H0 Z`} fill={`url(#${id})`} />
      <path d={LINES[kind % 4]} fill="none" stroke="#c4b5fd" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );

/** Early signs first, business results second. */
export const Signals: React.FC<{ signals: ServiceSignals }> = ({ signals }) => {
  const id = useId();
  return (
    <section className={SECTION}>
      <SectionHead
        title="How you will know it is working"
        body="Some numbers move in the first weeks. The ones that pay the bills take longer. We report both, so you never wait in the dark."
        align="center"
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="h-full">
          <div className="relative h-full overflow-hidden rounded-[28px] border border-[#a78bfa]/30 p-6 sm:p-8" style={{ background: 'radial-gradient(90% 60% at 0% 0%, rgba(167,139,250,0.32), transparent 65%), linear-gradient(180deg,#151033,#0b0a1f)' }}>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#a78bfa]/15 px-3 py-1 text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#d8ccff]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c4b5fd]" /> Weeks 1 to 6
            </p>
            <h3 className="mt-4 text-[26px] font-medium tracking-[-0.03em] text-white">Early signs</h3>
            <ol className="relative mt-7 space-y-5 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-gradient-to-b before:from-[#c4b5fd] before:to-transparent">
              {signals.early.map((x, i) => (
                <li key={x.name} className="relative flex gap-4">
                  <span className="relative z-[1] grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c4b5fd]/60 bg-[#1d1650] text-[14px] font-semibold text-[#e4dcff] shadow-[0_0_20px_-4px_rgba(167,139,250,0.8)]">{i + 1}</span>
                  <span className="rounded-[18px] border border-white/[0.07] bg-white/[0.04] p-4">
                    <span className="block text-[17px] font-medium leading-[1.3] text-white">{x.name}</span>
                    <span className="mt-1 block text-[15px] leading-[1.55] text-[#c9c3e6]">{x.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal className="h-full">
          <div className="relative h-full overflow-hidden rounded-[28px] border border-[#5b7dff]/35 p-6 sm:p-8" style={{ background: 'radial-gradient(90% 60% at 100% 0%, rgba(56,189,248,0.25), transparent 65%), linear-gradient(180deg,#0a1b5e,#06103a)' }}>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#38bdf8]/15 px-3 py-1 text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#bfe9ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" /> Months 2 to 6
            </p>
            <h3 className="mt-4 text-[26px] font-medium tracking-[-0.03em] text-white">Business results</h3>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {signals.results.map((x, i) => (
                <li key={x.name} className="flex flex-col rounded-[20px] border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-5">
                  <SignalChart kind={2 + i} id={`${id}-${2 + i}`} />
                  <p className="mt-5 text-[17px] font-medium leading-[1.3] text-white">{x.name}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#c3d2f5]">{x.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <p className="mt-6 text-center text-[14px] text-dim">Charts are drawings of the report, not client data.</p>
    </section>
  );
};
