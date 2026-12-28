import React, { useRef, useState } from 'react';
import sadman from '../assets/sadman-small.jpg';
import hasin from '../assets/hasin-small.jpg';
import { useTicker } from '../lib/useTicker';
import { PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { BookCallCta, CONTAINER, GLOW, PANEL, Reveal } from './services/shared';

const FIELDS: { name: string; icon: PixelIconName; accent: Accent; ask: string; job: string }[] = [
  { name: 'Healthcare', icon: 'heart', accent: 'rose', ask: 'Which clinic near me can see me this week?', job: 'An agent answers, checks the calendar and books the visit.' },
  { name: 'Finance', icon: 'chart', accent: 'mint', ask: 'Which accountant understands small online shops?', job: 'An agent collects the documents and reminds people what is missing.' },
  { name: 'Logistics', icon: 'box', accent: 'sun', ask: 'Who ships fragile goods with same-day pickup?', job: 'An agent quotes, books the pickup and answers “where is it?”' },
];

/** The same work, shown through the questions buyers ask in three fields. */
export const IndustriesSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(false);
  const [i, setI] = useTicker(ref, FIELDS.length, 3800, picked);
  const f = FIELDS[i];
  return (
    <section className={`${CONTAINER} py-8`}>
      <Reveal>
        <div ref={ref} className={`${PANEL} grid gap-8 border border-[#7ea4ff]/60 p-5 sm:p-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16`} style={{ background: GLOW.cobalt }}>
          <div>
            <h2 className="display text-[clamp(2.3rem,4.6vw,3.7rem)]">
              AI visibility and automation for <span key={f.name} className="enter block text-[#c9d5ff]">{f.name}</span>
            </h2>
            <p className="mt-4 max-w-[460px] text-[17px] leading-[1.6] text-[#dfe6ff]">Your buyers ask different questions in every field. We learn yours first, then build around them.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <BookCallCta />
              <span className="flex items-center gap-3 text-[15.5px] text-white">
                <span className="flex">
                  <img src={sadman} alt="" width={40} height={40} loading="lazy" className="h-10 w-10 rounded-full border-2 border-white object-cover object-top" />
                  <img src={hasin} alt="" width={40} height={40} loading="lazy" className="-ml-2.5 h-10 w-10 rounded-full border-2 border-white object-cover" />
                </span>
                Sadman and Hasin, founders
              </span>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Field">
              {FIELDS.map((x, k) => (
                <button key={x.name} type="button" aria-pressed={k === i} onClick={() => { setPicked(true); setI(k); }} className={`flex min-h-[104px] cursor-pointer flex-col items-center justify-center gap-2.5 rounded-card text-[14px] sm:text-[15.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${k === i ? 'bg-white text-navy' : 'bg-[#060b2e]/60 text-white hover:bg-[#060b2e]/90'}`}>
                  <PixelTile name={x.icon} accent={x.accent} size={42} />
                  {x.name}
                </button>
              ))}
            </div>
            <div key={i} className="enter mt-3 rounded-card bg-[#f7f7fd] p-6 text-navy">
              <p className="text-[15px] text-[#525b80]">A buyer asks AI</p>
              <p className="mt-1 text-[20px] font-medium leading-[1.35] tracking-[-0.02em]">“{f.ask}”</p>
              <p className="mt-4 border-t border-[#d6d9ec] pt-4 text-[16px] leading-[1.5]">{f.job}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default IndustriesSection;
