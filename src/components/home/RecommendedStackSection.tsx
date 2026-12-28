import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useReducedMotion } from '../../lib/inView';
import { scrollToTarget } from '../../lib/smoothScroll';
import { ACCENTS, PixelTile, type Accent, type PixelIconName } from '../PixelIcon';
import { BookCallCta, CONTAINER, SectionHead } from '../services/shared';
import { ENGINES, EngineIcon } from './engines';

/** Bottom to top in the 3D tower; scrolled top to bottom from Recommended down to Found. */
const LEVELS: { name: string; icon: PixelIconName; accent: Accent; body: string; proof: string[] }[] = [
  { name: 'Found', icon: 'search', accent: 'sky', body: 'Engines can reach your pages and read them without errors.', proof: ['Crawlers allowed', 'Text in the HTML', 'Fast pages'] },
  { name: 'Understood', icon: 'doc', accent: 'cobalt', body: 'Your site says clearly what you sell, who it is for and what it costs.', proof: ['Plain wording', 'Real prices', 'Schema'] },
  { name: 'Trusted', icon: 'shield', accent: 'mint', body: 'Other sites describe you the same way: reviews, directories and press.', proof: ['Reviews', 'Matching facts', 'Press'] },
  { name: 'Cited', icon: 'chat', accent: 'sun', body: 'Your pages answer the question well enough to be used as a source.', proof: ['Direct answers', 'Comparisons', 'Original data'] },
  { name: 'Recommended', icon: 'heart', accent: 'pink', body: 'You are one of the few names the buyer is given.', proof: ['Named first', 'Described right', 'Chosen'] },
];

/** Top-down scroll order: Recommended (4) -> Cited (3) -> Trusted (2) -> Understood (1) -> Found (0). */
const SCROLL_ORDER = [4, 3, 2, 1, 0] as const;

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

const Tower: React.FC<{ active: number; onPick: (i: number) => void; idPrefix: string; compact?: boolean }> = ({
  active,
  onPick,
  idPrefix,
  compact = false,
}) => (
  <svg viewBox="0 0 600 720" className="h-auto w-full overflow-visible" aria-hidden="true">
    <defs>
      <pattern id={`${idPrefix}-dots`} width="21" height="21" patternUnits="userSpaceOnUse" patternTransform="matrix(1 .5 -1 .5 300 0)">
        <rect width="3" height="3" fill="#fff" opacity=".16" />
      </pattern>
      <radialGradient id={`${idPrefix}-floor`}>
        <stop stopColor="#4f6bff" stopOpacity=".75" />
        <stop offset="1" stopColor="#0c38ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-beam`} x1="0" y1="1" x2="0" y2="0">
        <stop stopColor="#c4b5fd" stopOpacity=".55" />
        <stop offset="1" stopColor="#c4b5fd" stopOpacity="0" />
      </linearGradient>
    </defs>
    <ellipse cx={CX} cy={BASE + 60} rx="300" ry="118" fill={`url(#${idPrefix}-floor)`} />
    {LEVELS.map((l, i) => {
      const y = BASE - i * STEP;
      const on = i === active;
      const done = i < active;
      const c = ACCENTS[l.accent];
      const mix = (n: number) => `color-mix(in srgb, ${c} ${n}%, #0a1038)`;
      return (
        <g
          key={l.name}
          className="tower-layer"
          style={{ transform: `translateY(${i > active ? -LIFT : 0}px)`, cursor: 'pointer' }}
          onClick={() => onPick(i)}
        >
          {on && (
            <path
              d={`M${CX - W} ${y}L${CX} ${y - H}L${CX + W} ${y}V${y - 150}L${CX} ${y - H - 150}L${CX - W} ${y - 150}Z`}
              fill={`url(#${idPrefix}-beam)`}
              className="enter"
            />
          )}
          <path d={left(y)} fill={on ? mix(64) : mix(done ? 30 : 13)} />
          <path d={right(y)} fill={on ? mix(46) : mix(done ? 21 : 8)} />
          <path d={top(y)} fill={on ? c : mix(done ? 42 : 18)} stroke={on ? '#fff' : mix(done ? 80 : 46)} strokeWidth={on ? 2.5 : 1.5} strokeLinejoin="round" />
          <path d={top(y)} fill={`url(#${idPrefix}-dots)`} />
          {!compact && (
            <g transform={`matrix(.866 .433 -.866 .433 ${CX} ${y})`}>
              {on ? (
                <text textAnchor="middle" y="13" fontSize={l.name.length > 9 ? 33 : 42} fontWeight="600" letterSpacing="-1.4" fill="#0b0f2e">
                  {l.name}
                </text>
              ) : null}
            </g>
          )}
          {/* Name tag on the side face, readable at every height of the stack. */}
          {!compact && (
            <g transform={`translate(${CX + W + 14} ${y + 6})`} opacity={on ? 0 : 1}>
              <rect x="-8" y="-3" width="6" height="6" fill={done ? c : '#7683bd'} />
              <text x="6" y="6" fontSize="17" fontWeight="500" fill={done ? '#fff' : '#a9b5e6'} className="max-sm:hidden">
                {i + 1}
              </text>
            </g>
          )}
        </g>
      );
    })}
  </svg>
);

export const RecommendedStackSection: React.FC = () => {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const mobileCardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(4);

  // Sync active layer top-down (Recommended -> Cited -> Trusted -> Understood -> Found) on scroll.
  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop) {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const span = Math.max(1, rect.height - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / span));
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
        }
        const step = Math.min(SCROLL_ORDER.length - 1, Math.floor(progress * SCROLL_ORDER.length));
        const idx = SCROLL_ORDER[step];
        setActive((prev) => (prev === idx ? prev : idx));
        return;
      }

      // Mobile: activate whichever layer card is closest to the comfortable reading line below the sticky tower card.
      const focusY = window.innerHeight * 0.44;
      let bestStep = 0;
      let bestDist = Infinity;
      mobileCardRefs.current.forEach((el, step) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height * 0.42;
        const dist = Math.abs(center - focusY);
        if (dist < bestDist) {
          bestDist = dist;
          bestStep = step;
        }
      });
      const idx = SCROLL_ORDER[bestStep];
      setActive((prev) => (prev === idx ? prev : idx));
    };

    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  const pick = useCallback(
    (levelIdx: number) => {
      setActive(levelIdx);
      if (reduced || typeof window === 'undefined') return;
      const step = LEVELS.length - 1 - levelIdx;
      if (window.innerWidth >= 1024) {
        const track = trackRef.current;
        if (!track) return;
        const rect = track.getBoundingClientRect();
        const trackTop = rect.top + window.scrollY;
        const span = Math.max(1, rect.height - window.innerHeight);
        const targetY = trackTop + ((step + 0.5) / LEVELS.length) * span;
        scrollToTarget(Math.round(targetY));
        return;
      }
      const el = mobileCardRefs.current[step];
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 170;
        scrollToTarget(Math.max(0, Math.round(y)));
      }
    },
    [reduced]
  );

  const currentStep = LEVELS.length - 1 - active;
  const current = LEVELS[active];
  const currentAccent = ACCENTS[current.accent];

  return (
    <section
      id="layers"
      ref={trackRef}
      className={`relative ${reduced ? '' : 'lg:h-[290vh]'}`}
    >
      {/* Desktop sticky scroll-driven stage */}
      <div className={`${reduced ? 'py-16 sm:py-24' : 'py-16 sm:py-24 lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:items-center lg:py-12 lg:pb-24'}`}>
        <div className={`${CONTAINER} w-full`}>
          <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_1.08fr]">
            <div className="lg:self-end">
              <SectionHead
                title="Five layers between you and the answer"
                body="Google finds your pages. AI decides whether it trusts you enough to say your name. Each layer rests on the one below it, so we build from the ground up."
              />
              {!reduced && (
                <div className="mt-5 hidden items-center gap-3.5 lg:flex">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300"
                    style={{
                      borderColor: `${currentAccent}66`,
                      background: `${currentAccent}1f`,
                      color: '#ffffff',
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: currentAccent }} />
                    Layer {currentStep + 1} / {LEVELS.length} · {current.name}
                  </span>
                  <span className="relative h-1.5 w-28 overflow-hidden rounded-full bg-white/12">
                    <span
                      ref={progressBarRef}
                      className="absolute inset-0 origin-left rounded-full transition-colors duration-300"
                      style={{
                        background: `linear-gradient(90deg, ${ACCENTS.pink}, ${currentAccent})`,
                        transform: `scaleX(${(currentStep + 1) / LEVELS.length})`,
                      }}
                    />
                  </span>
                  <span className="text-[13px] text-dim">Scroll to explore</span>
                </div>
              )}
            </div>

            {/* Desktop interactive + scroll-synced layer list (Recommended -> Cited -> Trusted -> Understood -> Found) */}
            <div className="hidden lg:col-start-1 lg:block">
              <ol className="flex flex-col-reverse gap-1.5">
                {LEVELS.map((l, i) => {
                  const on = i === active;
                  const visited = i > active;
                  const c = ACCENTS[l.accent];
                  return (
                    <li
                      key={l.name}
                      className={`rounded-card border transition-colors duration-300 ${
                        on ? 'bg-white/[0.09]' : 'border-transparent'
                      }`}
                      style={on ? { borderColor: `${c}55` } : undefined}
                    >
                      <button
                        type="button"
                        aria-expanded={on}
                        onClick={() => pick(i)}
                        className={`flex min-h-[58px] w-full cursor-pointer items-center gap-4 rounded-card px-3 text-left text-[19.5px] font-medium tracking-[-0.025em] focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
                          on || visited ? 'text-white' : 'text-dim hover:text-white'
                        }`}
                      >
                        <PixelTile name={l.icon} accent={l.accent} size={40} className={i < active ? 'opacity-55' : ''} />
                        <span className="flex-1">{l.name}</span>
                        {visited && <Check size={18} strokeWidth={2.8} aria-hidden="true" className="mr-2 text-mint" />}
                      </button>
                      <div hidden={!on} className="min-h-[104px] pb-4 pl-[68px] pr-4">
                        <p className="text-[16px] leading-[1.55] text-soft">{l.body}</p>
                        <ul className="mt-3 flex flex-wrap gap-2 text-[14px] text-white">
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
              <div className="mt-7">
                <BookCallCta />
              </div>
            </div>

            {/* Desktop isometric Tower */}
            <div className="relative mx-auto hidden w-full max-w-[600px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block lg:self-center">
              <Tower active={active} onPick={pick} idPrefix="tower-d" />
              <div
                aria-hidden="true"
                className={`absolute left-0 top-[3%] flex items-center gap-2 rounded-inner bg-[#f7f7fd] p-2.5 pr-4 text-[15px] font-medium text-navy shadow-[0_26px_50px_-18px_rgba(0,0,0,0.9)] transition-[opacity,transform] duration-500 ${
                  active === 4 ? '' : 'translate-y-3 opacity-0'
                }`}
              >
                <span className="flex -space-x-2">
                  {ENGINES.slice(0, 3).map((e) => (
                    <EngineIcon key={e.id} id={e.id} size={30} className="ring-2 ring-[#f7f7fd]" />
                  ))}
                </span>
                “We suggest your brand.”
              </div>
            </div>
          </div>

          {/* Mobile & tablet scroll-driven experience: compact sticky Tower + auto-activating cards (Recommended -> Found) */}
          <div className="mt-6 lg:hidden">
            <div
              className="sticky top-3 z-20 mb-5 flex items-center gap-4 rounded-[22px] border bg-[#090d22]/92 px-4 py-3 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-colors duration-300"
              style={{ borderColor: `${currentAccent}55` }}
            >
              <div className="w-[96px] shrink-0 sm:w-[114px]">
                <Tower active={active} onPick={pick} idPrefix="tower-m" compact />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#a9b6dc]">
                  Layer {currentStep + 1} of {LEVELS.length}
                </p>
                <p className="mt-0.5 text-[22px] font-semibold tracking-[-0.03em] text-white">{current.name}</p>
                <div className="mt-2.5 flex items-center gap-1.5" role="group" aria-label="Jump to layer">
                  {SCROLL_ORDER.map((levelIdx, step) => {
                    const l = LEVELS[levelIdx];
                    return (
                      <button
                        key={l.name}
                        type="button"
                        onClick={() => pick(levelIdx)}
                        aria-label={`Layer ${step + 1}: ${l.name}`}
                        aria-pressed={levelIdx === active}
                        className="h-2 flex-1 cursor-pointer rounded-full transition-all duration-300"
                        style={{
                          background: step <= currentStep ? ACCENTS[l.accent] : 'rgba(255,255,255,0.16)',
                          opacity: step === currentStep ? 1 : step < currentStep ? 0.65 : 0.45,
                        }}
                      />
                    );
                  })}
                </div>
                {active === 4 && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#f7f7fd] px-2.5 py-1 text-[12px] font-semibold text-navy">
                    <EngineIcon id="chatgpt" size={16} />
                    “We suggest your brand.”
                  </p>
                )}
              </div>
            </div>

            <ol className="space-y-3">
              {SCROLL_ORDER.map((levelIdx, step) => {
                const l = LEVELS[levelIdx];
                const on = levelIdx === active;
                const visited = step < currentStep;
                const c = ACCENTS[l.accent];
                return (
                  <li
                    key={l.name}
                    ref={(el) => {
                      mobileCardRefs.current[step] = el;
                    }}
                    onClick={() => setActive(levelIdx)}
                    className="rounded-[22px] border p-5 transition-all duration-300"
                    style={{
                      borderColor: on ? `${c}77` : 'rgba(255,255,255,0.1)',
                      background: on
                        ? `linear-gradient(145deg, color-mix(in srgb, ${c} 18%, #0e1330), #0b0f26)`
                        : 'rgba(13, 17, 41, 0.72)',
                    }}
                  >
                    <div className="flex items-center gap-3.5">
                      <PixelTile name={l.icon} accent={l.accent} size={42} className={step > currentStep ? 'opacity-65' : ''} />
                      <div className="min-w-0 flex-1">
                        <span className="block font-mono-tech text-[11px] uppercase tracking-[0.11em] text-dim">
                          0{step + 1}
                        </span>
                        <span className="block text-[20px] font-medium tracking-[-0.025em] text-white">{l.name}</span>
                      </div>
                      {visited && (
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#10b981]/20 text-mint">
                          <Check size={15} strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[15.5px] leading-[1.55] text-soft">{l.body}</p>
                    <ul className="mt-3 flex flex-wrap gap-2 text-[13.5px] text-white">
                      {l.proof.map((p) => (
                        <li key={p} className="rounded-chip bg-white/[0.11] px-2.5 py-1">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8">
              <BookCallCta />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
