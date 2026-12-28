import React, { useState } from 'react';
import { ArrowRight, Check, Printer, X } from 'lucide-react';
import type { ServiceDepth, SubDepth } from '../../data/serviceDepth';
import { toolForService } from '../../data/tools';
import { ToolPanel } from '../tools/ToolViews';
import { BookCallCta, CONTAINER, FILL, GLOW, PANEL, Reveal, RouteLink, SectionHead, type Navigate } from './shared';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

/** The opening line of a page: one big sentence, then why it matters. */
export const Hook: React.FC<{ line: string; story?: string }> = ({ line, story }) => (
  <section className={SECTION}>
    <Reveal className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
      <h2 className="display text-[clamp(2.7rem,6.4vw,5.6rem)] !leading-[0.99]">{line}</h2>
      {story && <p className="text-[17.5px] leading-[1.7] text-soft">{story}</p>}
    </Reveal>
  </section>
);

/** The free tool that belongs to a service, ready to use on the page. */
export const FreeTool: React.FC<{ service: string; onNavigate: Navigate }> = ({ service, onNavigate }) => {
  const t = toolForService(service);
  return (
    <section id="free-tool" className={SECTION}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead label="Free, no sign-up" title={t.hook} body={t.blurb} />
        <RouteLink to="/free-tools" onNavigate={onNavigate} className="aph-btn-secondary">More free tools</RouteLink>
      </div>
      <Reveal className="mt-10"><ToolPanel slug={t.slug} /></Reveal>
    </section>
  );
};

/** How to do the job without us, step by step. */
export const DoItYourself: React.FC<{ depth: ServiceDepth; name: string }> = ({ depth, name }) => (
  <section id="playbook" className={SECTION}>
    <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div className="lg:sticky lg:top-20 lg:self-start">
        <SectionHead label="Our playbook, free" title="Do it yourself" body={`The order we follow for ${name}. Take it, use it, and come back if you get stuck.`} />
        <button type="button" onClick={() => window.print()} className="aph-btn-secondary mt-7"><Printer size={18} aria-hidden="true" /> Print this page</button>
      </div>
      <ol className="border-t border-white/20">
        {depth.playbook.map(([t, b], i) => (
          <li key={t} className="border-b border-white/20">
            <Reveal className="grid grid-cols-[52px_1fr] gap-4 py-7 sm:grid-cols-[84px_1fr]">
              <span aria-hidden="true" className="display text-[46px] !leading-[0.9] !text-lilac sm:text-[64px]">{i + 1}</span>
              <span><h3 className="text-[21px] font-medium leading-[1.25] tracking-[-0.025em] text-white sm:text-[24px]">{t}</h3><p className="mt-2 text-[16.5px] leading-[1.6] text-soft">{b}</p></span>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Mistakes: React.FC<{ depth: ServiceDepth }> = ({ depth }) => (
  <section className={SECTION}>
    <SectionHead title="Three mistakes that cost the most" />
    <ul className="mt-10 grid gap-5 md:grid-cols-3">
      {depth.mistakes.map(([t, b], i) => (
        <li key={t}><Reveal delay={i * 0.06} className="h-full"><div className="h-full rounded-panel border border-[#ffb3c4]/35 p-7 sm:p-8" style={{ background: 'linear-gradient(170deg,#3a1233,#0d1129 62%)' }}><X size={30} strokeWidth={2.6} aria-hidden="true" className="text-rose" /><h3 className="mt-8 text-[22px] font-medium leading-[1.25] tracking-[-0.025em] text-white">{t}</h3><p className="mt-3 text-[16.5px] leading-[1.6] text-soft">{b}</p></div></Reveal></li>
      ))}
    </ul>
  </section>
);

/** An honest answer to "should we hire you?" */
export const AloneOrHelp: React.FC<{ depth: ServiceDepth }> = ({ depth }) => (
  <section className={`${CONTAINER} py-6`}>
    <Reveal>
      <div className="grid overflow-hidden rounded-panel border border-white/20 md:grid-cols-2">
        <div className="bg-surface p-7 sm:p-12"><h2 className="display text-[38px]">Do it alone if</h2><p className="mt-4 text-[18px] leading-[1.6] text-soft">{depth.alone}</p></div>
        <div className="p-7 sm:p-12" style={{ background: GLOW.violet }}><h2 className="display text-[38px]">Get help if</h2><p className="mt-4 text-[18px] leading-[1.6] text-white">{depth.help}</p><div className="mt-7"><BookCallCta /></div></div>
      </div>
    </Reveal>
  </section>
);

export const Guides: React.FC<{ depth: ServiceDepth; onNavigate: Navigate }> = ({ depth, onNavigate }) => (
  <section className={SECTION}>
    <SectionHead title="Read next" />
    <ul className="mt-8 border-t border-white/20">
      {depth.guides.map(([t, to]) => (
        <li key={to} className="border-b border-white/20"><RouteLink to={to} onNavigate={onNavigate} className="group flex min-h-[84px] items-center justify-between gap-6 py-5 text-[21px] font-medium leading-[1.3] tracking-[-0.025em] text-white transition-colors hover:text-lilac sm:text-[25px]">{t}<ArrowRight size={24} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1.5" /></RouteLink></li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------ Sub-service pages */

export const Steps: React.FC<{ depth: SubDepth }> = ({ depth }) => (
  <section className={SECTION}>
    <SectionHead title="How we do it" />
    <ol className="mt-11 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {depth.steps.map(([t, b], i) => (
        <li key={t}><Reveal delay={i * 0.07}><span aria-hidden="true" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-control text-[18px] font-semibold" style={FILL.violet}>{i + 1}</span><span className="grow-x h-[3px] flex-1 bg-gradient-to-r from-[#c4b5fd] to-[#0c38ff]" /></span><h3 className="mt-6 text-[22px] font-medium tracking-[-0.03em] text-white">{t}</h3><p className="mt-2 text-[16.5px] leading-[1.6] text-soft">{b}</p></Reveal></li>
      ))}
    </ol>
  </section>
);

/** A checklist people can tick on the page. Progress lives only in this tab. */
export const Checklist: React.FC<{ depth: SubDepth; name: string }> = ({ depth, name }) => {
  const [on, setOn] = useState<boolean[]>(() => depth.checklist.map(() => false));
  const n = on.filter(Boolean).length;
  return (
    <section id="checklist" className={`${CONTAINER} py-6`}>
      <Reveal>
        <div className={`${PANEL} grid gap-8 bg-ice p-5 text-navy sm:p-12 lg:grid-cols-[1fr_1.35fr] lg:gap-14`}>
          <div className="flex flex-col max-sm:px-2 max-sm:pt-3">
            <p className="text-[16px] font-medium text-[#3417c9]">Free checklist</p>
            <h2 className="display mt-3 text-[clamp(2.3rem,4.4vw,3.5rem)] !text-navy">{name}, in one afternoon</h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#414a70]">Six things you can do today without hiring anyone.</p>
            <p className="mt-auto pt-8 text-[17px] font-medium" role="status">{n === 6 ? 'All done. Good work.' : `${n} of 6 done`}<span aria-hidden="true" className="mt-3 flex gap-1.5">{on.map((_, i) => <span key={i} className="h-3 flex-1 transition-colors" style={{ background: i < n ? '#3417c9' : '#b9c4ee' }} />)}</span></p>
          </div>
          <ul className="space-y-2">
            {depth.checklist.map((c, i) => (
              <li key={c}><label className="flex min-h-[60px] cursor-pointer items-center gap-4 rounded-inner bg-white px-5 py-3 text-[17px] font-medium leading-[1.4] has-[:checked]:bg-[#d8f7e9]"><input type="checkbox" checked={on[i]} onChange={() => setOn((o) => o.map((x, k) => (k === i ? !x : x)))} className="h-5 w-5 shrink-0 accent-[#3417c9]" />{c}</label></li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

export const AvoidAndAsk: React.FC<{ depth: SubDepth }> = ({ depth }) => (
  <section className={`${SECTION} grid gap-5 lg:grid-cols-2`}>
    {([['Avoid these', depth.avoid, X, 'text-rose'], ['Ask any provider, including us', depth.ask, Check, 'text-mint']] as const).map(([t, items, Icon, tone]) => (
      <Reveal key={t} className="h-full"><div className="h-full rounded-panel border border-white/15 bg-surface p-7 sm:p-10"><h2 className="display text-[36px]">{t}</h2><ul className="mt-6 divide-y divide-white/15 border-t border-white/15">{items.map((x) => <li key={x} className="flex gap-4 py-4 text-[17px] leading-[1.5] text-white"><Icon size={21} strokeWidth={2.6} aria-hidden="true" className={`mt-0.5 shrink-0 ${tone}`} />{x}</li>)}</ul></div></Reveal>
    ))}
  </section>
);
