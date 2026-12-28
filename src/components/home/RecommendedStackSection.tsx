import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useTicker } from '../../lib/useTicker';
import { ACCENTS, PixelTile, type Accent, type PixelIconName } from '../PixelIcon';
import { BookCallCta, CONTAINER, Reveal, SectionHead } from '../services/shared';
import { ENGINES, EngineIcon } from './engines';

/** Bottom to top: what has to be true before an engine recommends a brand. */
const LEVELS: { name: string; icon: PixelIconName; accent: Accent; body: string; proof: string[] }[] = [
  { name: 'Found', icon: 'search', accent: 'sky', body: 'Engines can reach your pages and read them without errors.', proof: ['Crawlers allowed', 'Text in the HTML', 'Fast pages'] },
  { name: 'Understood', icon: 'doc', accent: 'cobalt', body: 'Your site says clearly what you sell, who it is for and what it costs.', proof: ['Plain wording', 'Real prices', 'Schema'] },
  { name: 'Trusted', icon: 'shield', accent: 'mint', body: 'Other sites describe you the same way: reviews, directories and press.', proof: ['Reviews', 'Matching facts', 'Press'] },
  { name: 'Cited', icon: 'chat', accent: 'sun', body: 'Your pages answer the question well enough to be used as a source.', proof: ['Direct answers', 'Comparisons', 'Original data'] },
  { name: 'Recommended', icon: 'heart', accent: 'pink', body: 'You are one of the few names the buyer is given.', proof: ['Named first', 'Described right', 'Chosen'] },
];

const CX = 300;
const W = 210;
const H = 105;
const THICK = 20;
const BASE = 566;
const STEP = 62;
/** Space opened above the active layer, so its top face and name are never covered. */
const LIFT = 104;

const top = (y: number) => `M${CX} ${y - H}L${CX + W} ${y}L${CX} ${y + H}L${CX - W} ${y}Z`;
const left = (y: number) => `M${CX - W} ${y}L${CX} ${y + H}V${y + H + THICK}L${CX - W} ${y + THICK}Z`;
const right = (y: number) => `M${CX + W} ${y}L${CX} ${y + H}V${y + H + THICK}L${CX + W} ${y + THICK}Z`;

const Tower: React.FC<{ active: number; onPick: (i: number) => void }> = ({ active, onPick }) => (
  <svg viewBox="0 0 600 720" className="h-auto w-full overflow-visible" aria-hidden="true">
    <defs>
      <pattern id="tower-dots" width="21" height="21" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .5 -1 .5 300 0)">
        <rect width="3" height="3" fill="#fff" opacity=".16" />
      </pattern>
      <radialGradient id="tower-floor">
        <stop stopColor="#4f6bff" stopOpacity=".75" />
        <stop offset="1" stopColor="#0c38ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="tower-beam" x1="0" y1="1" x2="0" y2="0">
        <stop stopColor="#c4b5fd" stopOpacity=".55" />
        <stop offset="1" stopColor="#c4b5fd" stopOpacity="0" />
      </linearGradient>
    </defs>
    <ellipse cx={CX} cy={BASE + 60} rx="300" ry="118" fill="url(#tower-floor)" />
    {LEVELS.map((l, i) => {
      const y = BASE - i * STEP;
      const on = i === active;
      const done = i < active;
      const c = ACCENTS[l.accent];
      const mix = (n: number) => `color-mix(in srgb, ${c} ${n}%, #0a1038)`;
      return (
        <g key={l.name} className="tower-layer" style={{ transform: `translateY(${i > active ? -LIFT : 0}px)`, cursor: 'pointer' }} onClick={() => onPick(i)}>
          {on && <path d={`M${CX - W} ${y}L${CX} ${y - H}L${CX + W} ${y}V${y - 150}L${CX} ${y - H - 150}L${CX - W} ${y - 150}Z`} fill="url(#tower-beam)" className="enter" />}
          <path d={left(y)} fill={on ? mix(64) : mix(done ? 30 : 13)} />
          <path d={right(y)} fill={on ? mix(46) : mix(done ? 21 : 8)} />
          <path d={top(y)} fill={on ? c : mix(done ? 42 : 18)} stroke={on ? '#fff' : mix(done ? 80 : 46)} strokeWidth={on ? 2.5 : 1.5} strokeLinejoin="round" />
          <path d={top(y)} fill="url(#tower-dots)" />
          <g transform={`matrix(.866 .433 -.866 .433 ${CX} ${y})`}>
            {on ? (
              <text textAnchor="middle" y="13" fontSize={l.name.length > 9 ? 33 : 42} fontWeight="600" letterSpacing="-1.4" fill="#0b0f2e">
                {l.name}
              </text>
            ) : null}
          </g>
          {/* Name tag on the side face, readable at every height of the stack. */}
          <g transform={`translate(${CX + W + 14} ${y + 6})`} opacity={on ? 0 : 1}>
            <rect x="-8" y="-3" width="6" height="6" fill={done ? c : '#7683bd'} />
            <text x="6" y="6" fontSize="17" fontWeight="500" fill={done ? '#fff' : '#a9b5e6'} className="max-sm:hidden">
              {i + 1}
            </text>
          </g>
        </g>
      );
    })}
  </svg>
);

export const RecommendedStackSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(false);
  const [active, setActive] = useTicker(ref, LEVELS.length, 3000, picked, 4);
  const pick = (i: number) => {
    setPicked(true);
    setActive(i);
  };

  return (
    <section id="layers" className={`${CONTAINER} py-16 sm:py-24`}>
      <div ref={ref} className="grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_1.08fr]">
        <div className="lg:self-end">
          <SectionHead
            title="Five layers between you and the answer"
            body="Google finds your pages. AI decides whether it trusts you enough to say your name. Each layer rests on the one below it, so we build from the ground up."
          />
        </div>
        <div className="max-lg:order-3 lg:col-start-1">
          <ol className="flex flex-col-reverse gap-1.5">
            {LEVELS.map((l, i) => {
              const on = i === active;
              return (
                <li key={l.name} className={`rounded-card transition-colors duration-500 ${on ? 'bg-white/[0.09]' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => pick(i)}
                    className={`flex min-h-[62px] w-full cursor-pointer items-center gap-4 rounded-card px-3 text-left text-[20px] font-medium tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${i <= active ? 'text-white' : 'text-dim hover:text-white'}`}
                  >
                    <PixelTile name={l.icon} accent={l.accent} size={42} className={i > active ? 'opacity-55' : ''} />
                    <span className="flex-1">{l.name}</span>
                    {i < active && <Check size={19} strokeWidth={2.8} aria-hidden="true" className="mr-2 text-mint" />}
                  </button>
                  <div hidden={!on} className="min-h-[112px] pb-5 pl-[70px] pr-4">
                    <p className="text-[16.5px] leading-[1.55] text-soft">{l.body}</p>
                    <ul className="mt-3 flex flex-wrap gap-2 text-[14.5px] text-white">
                      {l.proof.map((p) => (
                        <li key={p} className="rounded-chip bg-white/[0.12] px-2.5 py-1">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-8">
            <BookCallCta />
          </div>
        </div>

        <Reveal className="relative mx-auto w-full max-w-[620px] max-lg:max-w-[440px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <Tower active={active} onPick={pick} />
          <div aria-hidden="true" className={`absolute left-0 top-0 flex items-center gap-2 rounded-inner bg-[#f7f7fd] p-2.5 pr-4 text-[15px] font-medium text-navy shadow-[0_26px_50px_-18px_rgba(0,0,0,0.9)] transition-[opacity,transform] duration-500 sm:top-[3%] ${active === 4 ? '' : 'translate-y-3 opacity-0'}`}>
            <span className="flex -space-x-2">
              {ENGINES.slice(0, 3).map((e) => (
                <EngineIcon key={e.id} id={e.id} size={30} className="ring-2 ring-[#f7f7fd]" />
              ))}
            </span>
            “We suggest your brand.”
          </div>
        </Reveal>
      </div>
    </section>
  );
};
