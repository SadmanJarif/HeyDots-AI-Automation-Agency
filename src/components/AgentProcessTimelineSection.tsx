import React, { useRef } from 'react';
import { ArrowDown, Check } from 'lucide-react';
import { useTicker } from '../lib/useTicker';
import { BookCallCta, CONTAINER, FILL, GLOW, Reveal, SectionHead } from './services/shared';

const BOX = 'rounded-control border border-[#d6d9ec] bg-white px-3.5 py-2.5 text-[14.5px] font-medium text-navy';

const MapArt: React.FC<{ tick: number }> = ({ tick }) => (
  <ol className="space-y-1 text-center">
    {['New lead comes in', 'Check the details', 'Does it fit your rules?', 'Send to the right person'].map((t, i) => (
      <li key={t}>
        <p className={`${BOX} transition-colors duration-500 ${tick === i ? '!border-[#5b3df5] !bg-[#e4deff]' : ''}`}>{t}</p>
        {i < 3 && <ArrowDown size={14} className="mx-auto mt-1 text-[#5b3df5]" />}
      </li>
    ))}
  </ol>
);
const DesignArt: React.FC<{ tick: number }> = ({ tick }) => (
  <div className="text-center">
    <p className={BOX}>Is the lead score 70 or more?</p>
    <div className="mt-3 grid grid-cols-2 gap-3">
      {[['Yes', 'Assign to sales'], ['No', 'Send helpful emails']].map(([a, b], i) => (
        <div key={a}><p className="mb-2 text-[14px] font-medium text-[#525b80]">{a}</p><p className={`${BOX} min-h-[66px] transition-colors duration-500 ${tick % 2 === i ? '!border-[#5b3df5] !bg-[#e4deff]' : ''}`}>{b}</p></div>
      ))}
    </div>
  </div>
);
const BuildArt: React.FC<{ tick: number }> = ({ tick }) => (
  <ul className="space-y-2">
    {['Connected to your CRM', 'Tested on 50 real examples', 'Limits agreed with you', 'Passed to a person when unsure'].map((t, i) => (
      <li key={t} className={`${BOX} flex items-center gap-3`}>
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full transition-colors duration-500" style={i <= tick ? FILL.violet : { background: '#e6e8f5' }}>{i <= tick && <Check size={12} strokeWidth={3.4} />}</span>
        {t}
      </li>
    ))}
  </ul>
);
const RunArt: React.FC<{ tick: number }> = ({ tick }) => (
  <div>
    <div className="flex h-[132px] items-end gap-2">
      {[38, 46, 52, 60, 71, 83, 94].map((h, i) => <span key={i} className="flex-1 rounded-chip transition-[height] duration-700" style={{ height: `${h - ((tick + i) % 3) * 3}%`, background: i === 6 ? '#5b3df5' : '#d3ccff' }} />)}
    </div>
    <p className="mt-3 text-[14px] font-medium text-[#525b80]">Answered without help, week by week. Example.</p>
  </div>
);

const STEPS = [
  { title: 'Discovery and workflow mapping', body: 'We analyze your processes, identify bottlenecks and define what should be automated.', when: 'Week 1', art: MapArt },
  { title: 'Agent design and architecture', body: 'We design the logic, decision-making rules and integrations needed for your agent to work reliably.', when: 'Week 1 to 2', art: DesignArt },
  { title: 'Development and integration', body: 'The agent is built, tested and connected to your existing tools and systems.', when: 'Week 2 to 4', art: BuildArt },
  { title: 'Launch, monitoring and improvement', body: 'We deploy, monitor performance and continuously improve results over time.', when: 'After launch', art: RunArt },
];

export const AgentProcessTimelineSection: React.FC = () => {
  const ref = useRef<HTMLOListElement>(null);
  const [tick] = useTicker(ref, 4, 1900);
  return (
    <section className={`${CONTAINER} py-11 sm:py-24`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead title="From first call to a working agent" body="Most builds take two to four weeks, depending on scope." />
        <BookCallCta />
      </div>
      <ol ref={ref} className="swipe mt-8 grid gap-5 sm:mt-12 md:grid-cols-2">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={(i % 2) * 0.07} className="h-full">
              <div className="grid h-full overflow-hidden rounded-panel border border-white/15 bg-surface lg:grid-cols-2">
                <div className="flex flex-col p-6 sm:p-8">
                  <span className="flex items-center gap-3 text-[15px] text-soft"><span className="display text-[46px]">{i + 1}</span>{s.when}</span>
                  <h3 className="mt-5 text-[23px] font-medium leading-[1.2] tracking-[-0.03em] text-white">{s.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-soft">{s.body}</p>
                </div>
                <div aria-hidden="true" className="grid min-h-[290px] place-items-center p-5 sm:p-6" style={{ background: i % 3 ? GLOW.cobalt : GLOW.violet }}>
                  <div className="w-full max-w-[290px] rounded-inner bg-[#f7f7fd] p-4"><s.art tick={tick} /></div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default AgentProcessTimelineSection;
