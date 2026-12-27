import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useTicker } from '../../lib/useTicker';
import { CONTAINER, Reveal, SectionHead } from '../services/shared';
import { EngineIcon } from './engines';
import { UrlCheckForm } from './UrlCheckForm';

/** Bottom to top: what has to be true before an engine recommends a brand. */
const LEVELS = [
  { name: 'Found', body: 'Engines can reach your pages and read them without errors.' },
  { name: 'Understood', body: 'Your site says clearly what you sell, who it is for and what it costs.' },
  { name: 'Trusted', body: 'Other sites describe you the same way: reviews, directories and press.' },
  { name: 'Cited', body: 'Your pages answer the question well enough to be used as a source.' },
  { name: 'Recommended', body: 'You are one of the few names the buyer is given.' },
];

const CX = 270;
const W = 196;
const H = 104;
const GAP = 58;
const BASE = 470;

const rhombus = (cy: number) => `M${CX} ${cy - H} L${CX + W} ${cy} L${CX} ${cy + H} L${CX - W} ${cy} Z`;

const Stack: React.FC<{ active: number }> = ({ active }) => (
  <svg viewBox="0 0 540 600" className="h-auto w-full overflow-visible" aria-hidden="true">
    <defs>
      <linearGradient id="stack-on" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#a78bfa" />
        <stop offset=".5" stopColor="#5b3df5" />
        <stop offset="1" stopColor="#0c38ff" />
      </linearGradient>
      <linearGradient id="stack-done" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#5b3df5" stopOpacity=".34" />
        <stop offset="1" stopColor="#0c38ff" stopOpacity=".2" />
      </linearGradient>
    </defs>
    <g className="home-floor" stroke="#4a5cb8" strokeOpacity=".38" fill="none">
      {Array.from({ length: 13 }, (_, i) => i - 6).map((k) => (
        <React.Fragment key={k}>
          <path d={`M${CX + k * 49 - 300} ${BASE + k * 26 + 159} L${CX + k * 49 + 300} ${BASE + k * 26 - 159}`} />
          <path d={`M${CX + k * 49 - 300} ${BASE - k * 26 - 159} L${CX + k * 49 + 300} ${BASE - k * 26 + 159}`} />
        </React.Fragment>
      ))}
    </g>
    {[-W, 0, W].map((dx) => (
      <path
        key={dx}
        d={`M${CX + dx} ${BASE + (dx === 0 ? H : 0)} V${BASE - GAP * 4 + (dx === 0 ? H : 0)}`}
        stroke="#8b7bff"
        strokeOpacity=".5"
        strokeWidth="1.4"
      />
    ))}
    {LEVELS.map((l, i) => {
      const cy = BASE - i * GAP;
      const on = i === active;
      const lift = i > active ? -20 : 0;
      return (
        <g key={l.name} className="home-plate" style={{ transform: `translateY(${lift}px)` }}>
          <path
            className="home-plate"
            d={rhombus(cy)}
            fill={on ? 'url(#stack-on)' : i < active ? 'url(#stack-done)' : 'rgba(12,16,34,.82)'}
            stroke={i <= active ? '#c4b5fd' : '#59629a'}
            strokeWidth={on ? 2.2 : 1.4}
            strokeLinejoin="round"
          />
          {[0, 1, 2, 3].map((c) => (
            <circle
              key={c}
              cx={CX + [0, W, 0, -W][c]}
              cy={cy + [-H, 0, H, 0][c]}
              r="3.4"
              fill={i <= active ? '#e4deff' : '#59629a'}
            />
          ))}
          {on && (
            <text x={CX} y={cy + 8} textAnchor="middle" fill="#fff" fontSize="25" fontWeight="500" letterSpacing="-.6">
              {l.name}
            </text>
          )}
        </g>
      );
    })}
  </svg>
);

export const RecommendedStackSection: React.FC<{ onCheck: (domain: string) => void }> = ({ onCheck }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(false);
  const [active, setActive] = useTicker(ref, LEVELS.length, 2600, picked, 4);

  return (
    <section className={`${CONTAINER} overflow-hidden py-14 sm:py-20`}>
      <div ref={ref} className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div>
          <SectionHead
            title="From indexed to recommended"
            body="Google finds your pages. AI decides whether it trusts you enough to say your name. Each step rests on the one below it."
          />
          <ol className="mt-8 flex max-w-[480px] flex-col-reverse">
            {LEVELS.map((l, i) => {
              const on = i === active;
              return (
                <li key={l.name} className="border-b border-white/[0.1] first:border-b-0">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => {
                      setPicked(true);
                      setActive(i);
                    }}
                    className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 text-left text-[18px] tracking-[-0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
                      on ? 'font-medium text-white' : 'text-[#98a1b2] hover:text-white'
                    }`}
                  >
                    {l.name}
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rotate-45 rounded-[2px] transition-colors"
                      style={{ background: i <= active ? '#a78bfa' : 'rgba(255,255,255,.18)' }}
                    />
                  </button>
                  <p hidden={!on} className="min-h-[66px] pb-4 text-[15.5px] leading-[1.6] text-[#bac2d0]">
                    {l.body}
                  </p>
                </li>
              );
            })}
          </ol>
          <div className="mt-9">
            <UrlCheckForm onCheck={onCheck} />
          </div>
        </div>

        <Reveal className="relative mx-auto w-full max-w-[560px] pt-24 sm:pt-0">
          <Stack active={active} />
          <div aria-hidden="true">
            <div className="absolute right-0 top-0 flex sm:top-[1%] max-w-[230px] items-start gap-2.5 rounded-[18px] rounded-br-[5px] bg-[#c4b5fd] px-4 py-3 text-[14px] leading-[1.45] text-[#1b1147] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.9)] sm:text-[15px]">
              Best scheduling software for a small clinic?
            </div>
            <motion.div
              animate={{ opacity: active === 4 ? 1 : 0.35 }}
              transition={{ duration: 0.5 }}
              className="absolute left-0 top-[68px] flex sm:top-[15%] max-w-[248px] items-start gap-3 rounded-[18px] rounded-bl-[5px] bg-[#f7f7fd] px-4 py-3 text-[14px] leading-[1.45] text-[#14172b] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.9)] sm:text-[15px]"
            >
              <EngineIcon id="chatgpt" size={26} className="mt-0.5" />
              <span>
                <strong className="font-semibold">Your brand.</strong> It is built for clinics under 50 people.
              </span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
