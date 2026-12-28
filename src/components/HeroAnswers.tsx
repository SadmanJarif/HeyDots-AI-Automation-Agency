import React, { useRef } from 'react';
import { AnimatePresence, motion } from '../lib/motion';
import { Check } from 'lucide-react';
import { useTicker } from '../lib/useTicker';
import { EngineIcon, type EngineId } from './home/engines';

const ROUNDS: { id: EngineId; engine: string; ask: string; reply: string }[] = [
  { id: 'chatgpt', engine: 'ChatGPT', ask: 'Best booking tool for a small clinic?', reply: 'A good fit for teams under 50.' },
  { id: 'gemini', engine: 'Gemini', ask: 'Who can build our AI sales agent?', reply: 'Often named for B2B software.' },
  { id: 'perplexity', engine: 'Perplexity', ask: 'Which CRM is easiest to set up?', reply: 'Most teams are ready in a week.' },
];

/** Question on the left, answer on the right. Only where there is empty sky beside the headline. */
export const HeroAnswers: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [i] = useTicker(ref, ROUNDS.length, 4200);
  const r = ROUNDS[i];
  const pop = {
    initial: { opacity: 0, y: 14, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -10, scale: 0.98 },
  };
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[8] mx-auto hidden max-w-[1440px] min-[1240px]:block">
      <div className="absolute left-[3%] top-[27%] w-[226px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            {...pop}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-card rounded-bl-[6px] bg-[#c4b5fd] px-5 py-4 text-[17px] font-medium leading-[1.35] text-[#1b1147] shadow-[0_24px_50px_-16px_rgba(1,8,60,0.8)]"
          >
            {r.ask}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="absolute right-[3%] top-[41%] w-[244px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            {...pop}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-card rounded-br-[6px] bg-white p-4 text-[#14172b] shadow-[0_24px_50px_-16px_rgba(1,8,60,0.8)]"
          >
            <p className="flex items-center gap-2 text-[14px] text-[#4c5268]">
              <EngineIcon id={r.id} size={26} /> {r.engine}
            </p>
            <p className="mt-2.5 flex w-fit items-center gap-1.5 rounded-chip bg-[#e4deff] px-2.5 py-1 text-[17px] font-semibold">
              <Check size={16} strokeWidth={3} /> Your brand
            </p>
            <p className="mt-2 text-[15.5px] leading-[1.4]">{r.reply}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
