import React from 'react';
import { Check, Plus } from 'lucide-react';
import { AUDIT, BUILD_PLAN, MONTHLY_PLANS } from '../data/plans';
import { INTRO_CALL_URL } from '../lib/introCall';
import { ArrowTile, GLOW, PANEL, Reveal } from './services/shared';
import './AboutPixelHero.css';

const LOOK = [
  { background: 'linear-gradient(180deg,#171b2c,#0b0e19)', border: 'rgba(255,255,255,.16)' },
  { background: GLOW.violet, border: 'rgba(196,181,253,.75)' },
  { background: 'linear-gradient(180deg,#f9f9ff 0%,#dcd6ff 62%,#a9bdff 100%)', border: '#fff' },
];

/** The three monthly plans side by side, with the one-time build underneath. */
export const PlanCards: React.FC<{ pick?: string | null }> = ({ pick }) => (
  <div>
    <div className="swipe swipe-tablet grid gap-5 lg:grid-cols-3">
      {MONTHLY_PLANS.map((p, i) => {
        const light = i === 2;
        const soft = light ? 'text-[#393f63]' : 'text-soft';
        const line = light ? 'border-[#14172b]/20' : 'border-white/20';
        const on = pick === p.name;
        return (
          <Reveal key={p.name} delay={i * 0.06} className={`h-full ${on ? 'max-lg:order-first' : ''}`}>
            <article
              className={`relative flex h-full flex-col rounded-panel border p-6 sm:p-9 ${light ? 'text-[#14172b]' : 'text-white'} ${on ? 'ring-4 ring-white ring-offset-4 ring-offset-[#0620bd]' : ''}`}
              style={{ background: LOOK[i].background, borderColor: LOOK[i].border }}
            >
              <h3 className="flex min-h-[34px] items-center justify-between gap-3 text-[20px] font-medium tracking-[-0.025em]">
                {p.name}
                {on && <span className={`rounded-full px-3 py-1 text-[14.5px] ${light ? 'bg-[#1b1147] text-white' : 'bg-white text-[#0620bd]'}`}>Best match</span>}
              </h3>
              <p className="mt-6 flex items-end gap-2.5 sm:mt-8">
                <span className="aph-serif-title text-[66px] sm:text-[84px]" style={{ lineHeight: 0.86, color: 'inherit', textShadow: 'none' }}>
                  {p.price}
                </span>
                <span className={`pb-1 text-[16px] ${soft}`}>{p.period}</span>
              </p>
              <p className="mt-5 text-[16px] font-medium">{p.term}</p>
              <p className={`mt-6 min-h-[54px] text-[17px] leading-[1.55] ${soft}`}>{p.summary}</p>
              <a
                href={INTRO_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Book a call about ${p.name}`}
                className={`mt-7 flex min-h-[56px] items-center justify-between rounded-inner px-6 text-[16.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa] ${
                  light ? 'bg-[#1b1147] text-white hover:bg-[#2b1d66]' : 'bg-white text-[#120b3d] hover:bg-[#e4deff]'
                }`}
              >
                Book a call <ArrowTile color={light ? '#c4b5fd' : undefined} />
              </a>
              <dl className={`mt-8 divide-y border-t ${line} ${light ? 'divide-[#14172b]/20' : 'divide-white/20'}`}>
                {p.capacity.map((c) => (
                  <div key={c.label} className="grid grid-cols-[58px_1fr] items-center gap-3 py-3.5">
                    <dt className="order-2 text-[16.5px] font-medium leading-[1.3]">{c.label}</dt>
                    <dd className="aph-serif-title order-1 text-[42px]" style={{ lineHeight: 0.9, color: light ? '#3d22d6' : '#d9ceff', textShadow: 'none' }}>
                      {c.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className={`space-y-3.5 border-t pt-8 ${line}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3.5 text-[16.5px] font-medium leading-[1.45]">
                    <Check size={20} strokeWidth={2.6} aria-hidden="true" className={`mt-0.5 shrink-0 ${light ? 'text-[#5b3df5]' : 'text-[#c4b5fd]'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[16px] font-medium">Also included</p>
              <ul className={`mt-3 space-y-2.5 text-[16px] ${light ? 'text-[#2c3153]' : 'text-[#e6e9f5]'}`}>
                {p.extras.map((f) => (
                  <li key={f} className="flex gap-3.5 leading-[1.45]">
                    <Plus size={18} aria-hidden="true" className="mt-0.5 shrink-0 opacity-75" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className={`mt-auto pt-9 text-[15.5px] leading-[1.5] ${light ? 'text-[#1b2044]' : 'text-white'}`}>
                <p>
                  <span className="font-medium">Best for:</span> {p.bestFor[0].toLowerCase() === 'b' ? p.bestFor : p.bestFor[0].toLowerCase() + p.bestFor.slice(1)}
                </p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>

    <Reveal className="mt-5">
      <article
        className={`${PANEL} grid gap-7 border p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.35fr_auto] lg:items-center lg:gap-12 ${pick === BUILD_PLAN.name ? 'ring-4 ring-white' : ''}`}
        style={{ background: 'linear-gradient(100deg,#0b1a4d,#0d1129 70%)', borderColor: 'rgba(126,164,255,.45)' }}
      >
        <div>
          <h3 className="text-[20px] font-medium tracking-[-0.025em]">{BUILD_PLAN.name}</h3>
          <p className="mt-4 flex flex-wrap items-end gap-x-2.5">
            <span className="pb-1 text-[16px] text-soft">from</span>
            <span className="aph-serif-title text-[62px]" style={{ lineHeight: 0.9, textShadow: 'none' }}>
              {BUILD_PLAN.price}
            </span>
            <span className="pb-1 text-[16px] text-soft">{BUILD_PLAN.period}</span>
          </p>
          <p className="mt-4 text-[15.5px] leading-[1.5] text-soft">
            <span className="font-medium text-white">Best for:</span> one clear process you want automated
          </p>
        </div>
        <ul className="space-y-3">
          {BUILD_PLAN.features.map((f) => (
            <li key={f} className="flex gap-3.5 text-[16.5px] leading-[1.45]">
              <Check size={20} strokeWidth={2.6} aria-hidden="true" className="mt-0.5 shrink-0 text-[#a9bdff]" />
              {f}
            </li>
          ))}
        </ul>
        <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" aria-label={`Book a call about ${BUILD_PLAN.name}`} className="aph-btn-primary gap-2">
          Book a call <ArrowTile />
        </a>
      </article>
    </Reveal>

    <Reveal className="mt-4">
      <article className={`${PANEL} grid gap-7 border border-white/15 p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.35fr_auto] lg:items-center lg:gap-12`}>
        <div>
          <h3 className="text-[20px] font-medium tracking-[-0.025em]">{AUDIT.name}</h3>
          <p className="mt-4 flex flex-wrap items-end gap-x-2.5">
            <span className="aph-serif-title text-[62px]" style={{ lineHeight: 0.9, textShadow: 'none' }}>
              {AUDIT.price}
            </span>
            <span className="pb-1 text-[16px] text-soft">{AUDIT.period}</span>
          </p>
          <p className="mt-4 text-[15.5px] leading-[1.5] text-soft">
            <span className="font-medium text-white">Best for:</span> seeing where you stand before a monthly plan
          </p>
        </div>
        <ul className="space-y-3">
          {AUDIT.features.map((f) => (
            <li key={f} className="flex gap-3.5 text-[16.5px] leading-[1.45]">
              <Check size={20} strokeWidth={2.6} aria-hidden="true" className="mt-0.5 shrink-0 text-[#a9bdff]" />
              {f}
            </li>
          ))}
        </ul>
        <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" aria-label={`Book a call about the ${AUDIT.name}`} className="aph-btn-primary gap-2">
          Book a call <ArrowTile />
        </a>
      </article>
    </Reveal>
  </div>
);
