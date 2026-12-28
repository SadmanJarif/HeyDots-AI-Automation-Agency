import React from 'react';
import { MARQUEE_TAGLINES, PLATFORM_ROWS, PROCESS_STEPS, WHY_CHOOSE_US_PILLARS } from '../data/clavionData';
import { PixelIcon, PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { BookCallCta, CONTAINER, Marquee, Reveal, SectionHead } from './services/shared';

const PILLAR: Record<string, [PixelIconName, Accent]> = {
  'custom-strategies': ['flag', 'sun'],
  'seamless-integration': ['plug', 'mint'],
  'human-ai-approach': ['people', 'pink'],
  'end-to-end-delivery': ['layers', 'cobalt'],
};

export const WhyChooseUs: React.FC = () => (
  <>
    <section id="about" className={`${CONTAINER} py-11 sm:py-24`}>
      <SectionHead label="Why choose us" title="Built for AI search. Run by people." body="We get you recommended, then build the agents that handle the demand. A person checks everything before it goes out." />
      <ul className="swipe mt-8 grid gap-3 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {WHY_CHOOSE_US_PILLARS.map((p, i) => (
          <li key={p.id}>
            <Reveal delay={i * 0.06} className="h-full">
              <div className="group h-full rounded-panel border border-white/15 p-5 max-sm:grid max-sm:grid-cols-[48px_1fr] max-sm:gap-x-4 sm:p-7 transition-colors duration-300 hover:border-[#8b7bff]" style={{ background: 'linear-gradient(180deg,#141a3c,#0a0e22)' }}>
                <PixelTile name={PILLAR[p.id][0]} accent={PILLAR[p.id][1]} size={48} className="transition-transform max-sm:row-span-2 duration-300 group-hover:-translate-y-1" />
                <h3 className="text-[20px] font-medium leading-[1.2] sm:mt-10 sm:text-[22px] tracking-[-0.03em] text-white">{p.title}</h3>
                <p className="mt-1.5 text-[15.5px] leading-[1.55] text-soft sm:mt-2.5 sm:text-[16px] sm:leading-[1.6]">{p.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
    <div className="border-y border-white/15 bg-[#070a1e]/80 py-6">
      <Marquee seconds={36} gap={44}>
        {MARQUEE_TAGLINES.map((t) => (
          <span key={t} className="display flex shrink-0 items-center gap-11 text-[30px] sm:text-[38px]">
            {t.replace(/[[\]]/g, '').trim()}
            <PixelIcon name="spark" size={24} className="text-lilac" />
          </span>
        ))}
      </Marquee>
    </div>
  </>
);

/** The four steps behind every project. Sits right under "How it works". */
export const ProcessSteps: React.FC = () => (
  <section id="process" className={`${CONTAINER} pb-11 sm:pb-24`}>
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionHead title="From first check to steady growth" body="The same four steps every time, whether we are fixing AI answers or building an agent." />
      <BookCallCta />
    </div>
    <ol className="swipe mt-8 grid gap-x-6 gap-y-10 sm:mt-11 md:grid-cols-2 lg:grid-cols-4">
      {PROCESS_STEPS.map((s, i) => (
        <li key={s.id}>
          <Reveal delay={i * 0.07}>
            <span aria-hidden="true" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-control bg-lilac text-[18px] font-semibold text-[#1b1147]">{i + 1}</span>
              <span className="grow-x h-[3px] flex-1" style={{ background: 'linear-gradient(90deg,#c4b5fd,#0c38ff)', '--d': `${i * 0.18}s` } as React.CSSProperties} />
            </span>
            <h3 className="display mt-6 text-[36px]">{s.title}</h3>
            <p className="mt-2 text-[16px] leading-[1.6] text-soft">{s.description}</p>
            <p className="mt-5 text-[16px] font-medium text-white">{s.toggleLabel}</p>
            {s.expandedParagraph ? (
              <p className="mt-2 text-[15.5px] leading-[1.6] text-soft">{s.expandedParagraph}</p>
            ) : (
              <ul className="mt-2.5 space-y-1.5 text-[15.5px] leading-[1.45] text-soft">
                {s.expandedItems?.map((x) => (
                  <li key={x} className="flex gap-3"><span aria-hidden="true" className="mt-[8px] h-1.5 w-1.5 shrink-0 bg-lilac" />{x}</li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

export const Platforms: React.FC = () => (
  <section id="featured-video" className="py-11 sm:py-24">
    <div className={CONTAINER}>
      <SectionHead label="Platforms we use" title="The engine behind AI" body="The tools we connect and build with. If yours is missing, ask us." align="center" />
    </div>
    <div className="mt-10 space-y-4">
      {PLATFORM_ROWS.map((row, i) => (
        <Marquee key={i} seconds={42 + i * 8} gap={14} reverse={i === 1}>
          {row.map((p) => (
            <span key={p.name} className="flex h-[62px] shrink-0 items-center gap-3 rounded-inner border border-white/15 bg-surface px-5 text-[16.5px] font-medium text-white">
              <img src={p.icon} alt="" width={22} height={22} loading="lazy" decoding="async" className="h-[22px] w-auto" />
              {p.name}
            </span>
          ))}
        </Marquee>
      ))}
    </div>
    <div className="mt-9 flex justify-center"><BookCallCta /></div>
  </section>
);
