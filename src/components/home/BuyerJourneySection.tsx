import React, { useRef } from 'react';
import { motion } from '../../lib/motion';
import { Globe, MessagesSquare, Play, Sparkles, Star } from 'lucide-react';
import { useTicker } from '../../lib/useTicker';
import { CONTAINER, FILL, GLOW, Reveal, SplitHead, TINT } from '../services/shared';

const JOURNEY = [
  { icon: Sparkles, title: 'Asks AI', note: 'Your brand is one of three names' },
  { icon: MessagesSquare, title: 'Reads a forum', note: 'Someone describes using you' },
  { icon: Play, title: 'Watches a review', note: 'Sees how the product works' },
  { icon: Star, title: 'Checks ratings', note: 'Compares you with the other two' },
  { icon: Globe, title: 'Opens your website', note: 'Your analytics says: Direct' },
];

const SOURCES: { title: string; share: string; parts: [string, number, string][] }[] = [
  {
    title: 'What your analytics shows',
    share: '4%',
    parts: [['AI answers', 4, '#ffffff'], ['Search', 26, '#a9bdff'], ['Direct', 58, '#5168c9'], ['Other', 12, 'rgba(255,255,255,.2)']],
  },
  {
    title: 'What buyers say when you ask them',
    share: '38%',
    parts: [['AI answers', 38, '#ffffff'], ['Search', 24, '#a9bdff'], ['Direct', 14, '#5168c9'], ['Other', 24, 'rgba(255,255,255,.2)']],
  },
];

export const BuyerJourneySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active] = useTicker(ref, JOURNEY.length, 1700, false, 4);
  return (
    <section className={`${CONTAINER} py-11 sm:py-20`}>
      <SplitHead
        title="Most of the decision happens before your website"
        body="By the time someone visits, they have already asked, read and compared. Your analytics only sees the last step, so the work that won them gets no credit."
      />
      <div className="mt-8 grid sm:mt-12 gap-4 sm:gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <div ref={ref} className="h-full rounded-panel border border-white/[0.09] p-5 sm:p-8" style={{ background: TINT.slate }}>
            <h3 className="text-[21px] font-medium tracking-[-0.025em] text-white sm:text-[23px]">The steps you never see</h3>
            <ol className="relative mt-6 space-y-2.5">
              <span aria-hidden="true" className="absolute bottom-9 left-[37px] top-9 w-[2px] bg-white/10" />
              <motion.span
                aria-hidden="true"
                className="absolute left-[37px] top-9 h-[calc(100%-72px)] w-[2px] origin-top bg-[#a78bfa]"
                animate={{ scaleY: active / (JOURNEY.length - 1) }}
                initial={false}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              {JOURNEY.map((j, i) => {
                const last = i === JOURNEY.length - 1;
                const on = i <= active;
                return (
                  <li
                    key={j.title}
                    className="flex items-center gap-4 rounded-inner border px-4 py-3.5 transition-colors duration-500"
                    style={{
                      borderColor: last ? '#a78bfa' : i === active ? 'rgba(167,139,250,.55)' : 'rgba(255,255,255,.07)',
                      background: last ? 'rgba(139,92,246,.16)' : 'rgba(255,255,255,.03)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-500"
                      style={on ? FILL.violet : { background: '#232842', color: '#bac2d0' }}
                    >
                      <j.icon size={19} />
                    </span>
                    <span>
                      <span className="block text-[17px] font-medium leading-[1.3] text-white">{j.title}</span>
                      <span className="block text-[14.5px] leading-[1.4] text-soft">{j.note}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
        <Reveal delay={0.06} className="h-full">
          <div className="flex h-full flex-col rounded-panel border border-[#7ea4ff]/50 p-6 sm:p-8" style={{ background: GLOW.cobalt }}>
            <h3 className="text-[21px] font-medium tracking-[-0.025em] text-white sm:text-[23px]">We measure both sides</h3>
            <p className="mt-2 text-[15.5px] leading-[1.6] text-[#d9e1ff]">
              Tracking tools catch the clicks. A simple “How did you find us?” on your forms catches the rest. Together they
              show what AI search really brings in.
            </p>
            <div className="mt-7 flex-1 space-y-8 rounded-card bg-[#070b22]/70 p-5 sm:p-7">
              {SOURCES.map((s) => (
                <div key={s.title}>
                  <div className="flex items-end justify-between gap-4">
                    <p className="max-w-[190px] text-[15px] leading-[1.4] text-[#e6ebff]">{s.title}</p>
                    <p className="text-right text-[13.5px] text-[#c5cffa]">
                      <span className="block text-[40px] font-medium leading-none tracking-[-0.045em] text-white sm:text-[48px]">{s.share}</span>
                      from AI answers
                    </p>
                  </div>
                  <div aria-hidden="true" className="mt-4 flex h-3.5 gap-1">
                    {s.parts.map(([n, v, c], i) => (
                      <motion.span
                        key={n}
                        className="h-full origin-left rounded-full"
                        style={{ width: `${v}%`, background: c }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ))}
                  </div>
                </div>
              ))}
              <ul aria-hidden="true" className="flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-[#d9e1ff]">
                {SOURCES[0].parts.map(([n, , c]) => (
                  <li key={n} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: c }} /> {n}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-[14px] text-white">Example numbers, not a client result.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
