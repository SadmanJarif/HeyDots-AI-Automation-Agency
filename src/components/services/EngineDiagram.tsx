import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import type { ServiceEngine } from '../../data/serviceVisuals';
import { EngineIcon, type EngineId } from '../home/engines';
import { Wordmark } from '../Wordmark';
import { PANEL } from './shared';
import './EngineDiagram.css';

const ENGINE_BY_INPUT: Record<string, EngineId> = {
  ChatGPT: 'chatgpt',
  Gemini: 'gemini',
  Claude: 'claude',
  Perplexity: 'perplexity',
  'Google AI Overviews': 'google',
};

const Connector: React.FC<{ accent: string }> = ({ accent }) => (
  <div aria-hidden="true" className="eng-wire" style={{ '--eng-accent': accent } as React.CSSProperties}>
    <span className="eng-packet" />
    <span className="eng-arrow">
      <ChevronRight size={14} strokeWidth={2.5} />
    </span>
  </div>
);

/** Window-framed architecture deck: what goes in, what HeyDots executes, and what comes out. */
export const EngineDiagram: React.FC<{ engine: ServiceEngine; name: string; accent: string }> = ({ engine, name, accent }) => (
  <figure
    className={`${PANEL} eng-deck relative overflow-hidden border text-left`}
    style={
      {
        '--eng-accent': accent,
        borderColor: `color-mix(in srgb, ${accent} 38%, rgba(255, 255, 255, 0.12))`,
      } as React.CSSProperties
    }
  >
    <div aria-hidden="true" className="eng-beam" />
    <figcaption className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] bg-white/[0.025] px-5 py-3.5 sm:px-7">
      <span className="flex items-center gap-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#fcd34d]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
        </span>
        <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
        <span className="text-[14px] font-medium tracking-[-0.01em] text-white">How {name} works</span>
      </span>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.11em] text-[#d6e3ff]">
        <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34d399] shadow-[0_0_10px_#34d399]" />
        3-stage system
      </span>
    </figcaption>

    <div className="eng-stage relative grid items-center p-5 sm:p-8 lg:grid-cols-[1fr_54px_1.3fr_54px_1fr] lg:px-10 lg:py-11">
      {/* Stage 01: Inputs */}
      <div className="relative z-10">
        <p className="mb-3.5 flex items-center gap-2 text-[13px] font-medium text-[#b9c6ea]">
          <span className="rounded-md border border-white/12 bg-white/[0.06] px-1.5 py-0.5 font-mono-tech text-[10.5px] text-white/85">01</span>
          {engine.inputsLabel}
        </p>
        <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-2.5">
          {engine.inputs.map((item) => {
            const engId = ENGINE_BY_INPUT[item];
            return (
              <li
                key={item}
                className="eng-input-item flex items-center gap-2.5 rounded-inner border border-white/[0.1] bg-[#12183a]/85 px-3.5 py-2.5 text-[14.5px] font-medium text-[#eef2ff]"
              >
                {engId ? (
                  <EngineIcon id={engId} size={24} className="ring-1 ring-white/15" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-5 w-5 shrink-0 place-items-center rounded-full"
                    style={{ background: `color-mix(in srgb, ${accent} 22%, transparent)` }}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: accent, boxShadow: `0 0 10px ${accent}` }} />
                  </span>
                )}
                <span className="flex-1 leading-snug">{item}</span>
                <span aria-hidden="true" className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-white/25 lg:block" />
              </li>
            );
          })}
        </ul>
      </div>

      <Connector accent={accent} />

      {/* Stage 02: HeyDots Core Engine */}
      <div className="eng-core-shell relative z-10 rounded-[26px] p-[1.5px]">
        <div className="eng-core relative overflow-hidden rounded-[24.5px] p-5 sm:p-6">
          <div aria-hidden="true" className="eng-core-sheen" />
          <div className="relative z-10 flex items-center justify-between gap-3">
            <Wordmark title="HeyDots" className="h-[30px] w-auto text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]" />
            <span className="rounded-full border border-white/20 bg-white/[0.1] px-2.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-white">
              02 · Core
            </span>
          </div>
          <ol className="relative z-10 mt-5 space-y-2.5">
            {engine.work.map((step, i) => (
              <li
                key={step}
                className="eng-work-row flex items-center gap-3 rounded-control border border-white/[0.12] bg-[#0a0e29]/65 px-3.5 py-3 text-[15px] font-medium text-white backdrop-blur-sm"
              >
                <span
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono-tech text-[11px] font-semibold tabular-nums text-white"
                  style={{
                    background: `color-mix(in srgb, ${accent} 34%, #1a1f4d)`,
                    boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${accent} 65%, white)`,
                  }}
                >
                  {i + 1}
                </span>
                <span className="flex-1 leading-snug">{step}</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7dd3fc] opacity-80" />
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Connector accent={accent} />

      {/* Stage 03: Outcomes */}
      <div className="relative z-10">
        <p className="mb-3.5 flex items-center gap-2 text-[13px] font-medium text-[#b9c6ea]">
          <span className="rounded-md border border-[#34d399]/35 bg-[#34d399]/15 px-1.5 py-0.5 font-mono-tech text-[10.5px] text-[#6ee7b7]">03</span>
          What we work toward
        </p>
        <ul className="space-y-2.5">
          {engine.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="eng-outcome-item flex items-center gap-3 rounded-inner border border-[#34d399]/25 px-4 py-3.5 text-[15px] font-medium leading-[1.35] text-white"
            >
              <span
                aria-hidden="true"
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#6ee7b7] to-[#10b981] text-[#03241c] shadow-[0_0_16px_-2px_rgba(52,211,153,0.75)]"
              >
                <Check size={13} strokeWidth={3.2} />
              </span>
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3.5 flex items-center gap-2 px-1 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#8fa0cc]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          Tracked weekly in your report
        </p>
      </div>
    </div>
  </figure>
);
