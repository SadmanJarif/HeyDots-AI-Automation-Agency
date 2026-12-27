import React, { useState } from 'react';
import { AD_SPEND_NOTE, MONTHLY_PLANS } from '../data/plans';
import { BookCallCta, CONTAINER, SectionHead } from './services/shared';

/** An itemised statement: exactly what one month of each plan pays for. */
export const MonthStatement: React.FC = () => {
  const [i, setI] = useState(0);
  const plan = MONTHLY_PLANS[i];
  return (
    <section className={`${CONTAINER} grid grid-cols-1 gap-10 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.45fr] lg:gap-16`}>
      <div className="lg:sticky lg:top-16 lg:self-start">
        <SectionHead title="See what a month pays for" body="Every line is finished work. Choose a plan to see what we deliver in a normal month." />
        <div role="group" aria-label="Choose a plan" className="mt-8 grid grid-cols-3 gap-2 lg:grid-cols-1">
          {MONTHLY_PLANS.map((p, n) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={i === n}
              onClick={() => setI(n)}
              className={`flex min-h-[64px] cursor-pointer flex-col justify-center rounded-[18px] border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd] lg:flex-row lg:items-center lg:justify-between lg:px-6 ${
                i === n ? 'border-[#c4b5fd] bg-[#c4b5fd] text-[#1b1147]' : 'border-white/20 text-white hover:border-white/50'
              }`}
            >
              <span className="text-[16.5px] font-semibold sm:text-[18px]">{p.short}</span>
              <span className="text-[15.5px] tabular-nums">{p.price}</span>
            </button>
          ))}
        </div>
        <div className="mt-8 hidden lg:block">
          <BookCallCta />
        </div>
      </div>

      <div className="rounded-[32px] bg-[#f6f6fe] p-6 text-[#14172b] sm:rounded-[40px] sm:p-12" aria-live="polite">
        <h3 className="aph-serif-title text-[40px] sm:text-[58px]" style={{ lineHeight: 0.98, color: 'inherit', textShadow: 'none' }}>
          One month of {plan.short}
        </h3>
        <dl className="mt-8">
          {plan.month.map((m) => (
            <div key={m.what} className="grid grid-cols-[74px_1fr] gap-4 border-t border-[#14172b]/20 py-5 sm:grid-cols-[104px_1fr] sm:gap-6">
              <dt className="order-2 text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] sm:text-[20px]">
                {m.what}
                <span className="mt-1 block text-[16px] font-normal leading-[1.5] tracking-normal text-[#41475f]">{m.detail}</span>
              </dt>
              <dd className="aph-serif-title order-1 text-[40px] sm:text-[52px]" style={{ lineHeight: 0.9, color: '#3d22d6', textShadow: 'none' }}>
                {m.qty}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t-2 border-[#14172b] pt-6">
          <p className="text-[17px] font-semibold">
            Total
            <span className="mt-0.5 block text-[15.5px] font-normal text-[#41475f]">{plan.term}</span>
          </p>
          <p className="aph-serif-title text-[56px] sm:text-[72px]" style={{ lineHeight: 0.9, color: 'inherit', textShadow: 'none' }}>
            {plan.price}
          </p>
        </div>
        {i === 2 && <p className="mt-5 text-[15.5px] text-[#41475f]">{AD_SPEND_NOTE}</p>}
      </div>
      <div className="lg:hidden">
        <BookCallCta />
      </div>
    </section>
  );
};
