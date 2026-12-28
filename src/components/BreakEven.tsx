import React, { useState } from 'react';
import { MONTHLY_PLANS } from '../data/plans';
import { BookCallCta, CONTAINER, Reveal, SectionHead } from './services/shared';

const Slider: React.FC<{ label: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; text: string }> = ({ label, value, onChange, min, max, step, text }) => (
  <label className="block">
    <span className="flex justify-between gap-4 text-[17px] font-medium">
      <span>{label}</span>
      <span className="tabular-nums">{text}</span>
    </span>
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={text} className="mt-3 h-11 w-full cursor-pointer accent-[#3417c9]" />
  </label>
);

/** How many new customers a plan needs to bring in to cover its own price. */
export const BreakEven: React.FC = () => {
  const [plan, setPlan] = useState(0);
  const [value, setValue] = useState(6000);
  const [margin, setMargin] = useState(60);
  const price = Number(MONTHLY_PLANS[plan].price.replace(/\D/g, ''));
  const need = price / ((value * margin) / 100);
  const shown = need < 10 ? Math.ceil(need * 10) / 10 : Math.ceil(need);
  const verdict =
    need <= 1
      ? 'One customer a month covers it.'
      : need <= 4
        ? 'Realistic if buyers already look for what you sell.'
        : 'That is a lot. Start with our free tools, or a single agent build, and grow from there.';

  return (
    <section id="break-even" className={`${CONTAINER} py-16 sm:py-24`}>
      <SectionHead title="Will it pay for itself?" body="Work it out before you talk to us. If the answer is no, do not buy it." />
      <Reveal className="mt-10">
        <div className="grid overflow-hidden rounded-panel lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-8 bg-ice p-6 text-navy sm:p-12">
            <div role="group" aria-label="Plan" className="grid grid-cols-3 gap-2">
              {MONTHLY_PLANS.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  aria-pressed={i === plan}
                  onClick={() => setPlan(i)}
                  className={`min-h-[68px] cursor-pointer rounded-control text-[16px] font-semibold leading-[1.3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d4aff] ${i === plan ? 'bg-[#1b1147] text-white' : 'bg-white hover:bg-[#f1eeff]'}`}
                >
                  {p.short}
                  <span className="block text-[15px] font-normal">{p.price}</span>
                </button>
              ))}
            </div>
            <Slider label="What a new customer is worth" value={value} onChange={setValue} min={500} max={50000} step={500} text={`$${value.toLocaleString('en-US')}`} />
            <Slider label="Your gross margin" value={margin} onChange={setMargin} min={10} max={100} step={5} text={`${margin}%`} />
          </div>
          <div className="flex flex-col bg-[#1b1147] p-6 text-white sm:p-12" aria-live="polite">
            <p className="text-[17px] text-[#ddd6ff]">To cover {MONTHLY_PLANS[plan].short}, it needs to bring you</p>
            <p className="display mt-2 text-[clamp(5rem,12vw,9rem)] !leading-[0.9]">{shown}</p>
            <p className="mt-2 text-[19px] font-medium">new {shown === 1 ? 'customer' : 'customers'} a month</p>
            <p className="mt-5 text-[17px] leading-[1.6] text-[#ddd6ff]">{verdict}</p>
            <div className="mt-auto pt-9">
              <BookCallCta />
            </div>
          </div>
        </div>
        <p className="mt-4 text-[15px] text-dim">This is arithmetic, not a forecast. We do not promise a number of customers.</p>
      </Reveal>
    </section>
  );
};
