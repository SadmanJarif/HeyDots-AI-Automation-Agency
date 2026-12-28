import React from 'react';
import { Check } from 'lucide-react';
import type { ServiceEngine } from '../../data/serviceVisuals';
import { Wordmark } from '../Wordmark';
import { FILL, PANEL } from './shared';
import './EngineDiagram.css';

const Connector: React.FC<{ accent: string }> = ({ accent }) => (
  <div aria-hidden="true" className="eng-wire" style={{ '--eng-accent': accent } as React.CSSProperties} />
);

/** Window-framed diagram: what goes in, what HeyDots does, what comes out. */
export const EngineDiagram: React.FC<{ engine: ServiceEngine; name: string; accent: string }> = ({ engine, name, accent }) => (
  <figure className={`${PANEL} overflow-hidden border border-white/10 bg-[#0c0f19] text-left`}>
    <figcaption className="flex items-center gap-4 border-b border-white/10 px-6 py-4 text-[14.5px] text-soft">
      <span aria-hidden="true" className="flex gap-1.5">
        {['#5b3df5', '#8b7bff', '#a9bdff'].map((c) => (
          <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
        ))}
      </span>
      How {name} works
    </figcaption>
    <div
      className="grid items-center p-6 sm:p-10 lg:grid-cols-[1fr_72px_1.25fr_72px_1fr] lg:px-12 lg:py-14"
      style={{ background: `radial-gradient(60% 90% at 50% 50%, color-mix(in srgb, ${accent} 26%, transparent), transparent)` }}
    >
      <div>
        <p className="mb-4 text-[14.5px] text-dim">{engine.inputsLabel}</p>
        <ul className="flex flex-wrap gap-2.5 lg:flex-col">
          {engine.inputs.map((i) => (
            <li key={i} className="rounded-inner border border-white/12 bg-[#171b28] px-4 py-3 text-[15px] text-[#edf0f5]">
              {i}
            </li>
          ))}
        </ul>
      </div>
      <Connector accent={accent} />
      <div className="rounded-panel p-6 text-[#14172b] sm:p-8" style={{ background: `color-mix(in srgb, ${accent} 62%, white)` }}>
        <Wordmark title="HeyDots" className="h-[36px] w-auto" />
        <ol className="mt-4 space-y-2">
          {engine.work.map((w, i) => (
            <li key={w} className="flex items-center gap-3 rounded-control bg-white/70 px-4 py-3 text-[15.5px] font-medium">
              <span className="w-4 tabular-nums">{i + 1}</span>
              {w}
            </li>
          ))}
        </ol>
      </div>
      <Connector accent={accent} />
      <div>
        <p className="mb-4 text-[14.5px] text-dim">What we work toward</p>
        <ul className="space-y-2.5">
          {engine.outcomes.map((o) => (
            <li key={o} className="flex items-center gap-3 rounded-inner border border-white/12 bg-[#171b28] px-4 py-4 text-[15.5px] font-medium leading-[1.35] text-white">
              <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full" style={FILL.sky}>
                <Check size={14} strokeWidth={3} />
              </span>
              {o}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </figure>
);
