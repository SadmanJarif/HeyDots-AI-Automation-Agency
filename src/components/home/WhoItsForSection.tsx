import React from 'react';
import { BookCallCta, CONTAINER, Reveal, SectionHead } from '../services/shared';

const WHO = [
  {
    title: 'Founders and small teams',
    body: 'You know the product better than anyone, but there is no time to write, publish and follow up.',
    help: 'We run the plan each week. You approve the work and keep building.',
  },
  {
    title: 'Marketing and growth leads',
    body: 'You are asked what the company is doing about AI search, and you need more than a screenshot to answer.',
    help: 'You get a clear starting point, regular checks and numbers you can take to your boss.',
  },
  {
    title: 'Sales and operations leads',
    body: 'Enquiries arrive, but replies are slow and the CRM is never up to date.',
    help: 'AI agents answer, qualify and log each one, and ask your team when it matters.',
  },
];

export const WhoItsForSection: React.FC = () => (
  <section className={`${CONTAINER} py-14 sm:py-20`}>
    <SectionHead title="Made for teams with a good product and too little time" />
    <ol className="mt-12 border-b border-white/[0.14]">
      {WHO.map((w, i) => (
        <li key={w.title} className="border-t border-white/[0.14]">
          <Reveal className="grid gap-x-10 gap-y-4 py-9 sm:grid-cols-[110px_1fr] sm:py-11 lg:grid-cols-[150px_1fr_1.25fr]">
            <span
              aria-hidden="true"
              className="bg-clip-text text-[64px] font-medium leading-[0.95] tracking-[-0.06em] text-transparent sm:text-[88px]"
              style={{ backgroundImage: 'linear-gradient(180deg,#e4deff,#8b7bff 60%,#2f4dff)' }}
            >
              {i + 1}
            </span>
            <h3 className="text-[25px] font-medium leading-[1.2] tracking-[-0.03em] text-white sm:text-[31px]" style={{ textWrap: 'balance' }}>
              {w.title}
            </h3>
            <div className="text-[16.5px] leading-[1.65] sm:col-start-2 lg:col-start-3">
              <p className="text-[#bac2d0]">{w.body}</p>
              <p className="mt-3 text-white">{w.help}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
    <div className="mt-9">
      <BookCallCta />
    </div>
  </section>
);
