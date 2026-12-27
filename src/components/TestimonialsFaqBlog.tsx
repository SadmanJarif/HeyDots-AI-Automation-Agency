import React, { useId, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/clavionData';
import sadman from '../assets/sadman-small.jpg';
import hasin from '../assets/hasin-small.jpg';
import { BookCallCta, CONTAINER, FaqList, GLOW, PANEL, Reveal, SectionHead } from './services/shared';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const move = (to: number) => {
    const next = (to + TESTIMONIALS.length) % TESTIMONIALS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <section className={`${CONTAINER} py-14 sm:py-20`}>
      <SectionHead title="What our clients say" />
      <div className="mt-11 grid gap-4 sm:gap-5 lg:grid-cols-[1fr_340px]">
        <Reveal className="order-2 lg:order-1">
          <div className={`${PANEL} grid h-full border border-[#8b7bff]/50 p-7 sm:p-14`} style={{ background: GLOW.violet }}>
            {TESTIMONIALS.map((t, i) => (
              <figure
                key={t.id}
                role="tabpanel"
                id={`${id}-p${i}`}
                aria-labelledby={`${id}-t${i}`}
                className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-500 ${i === active ? 'opacity-100' : 'invisible opacity-0'}`}
              >
                <span aria-hidden="true" className="aph-serif-title h-[52px] text-[110px]" style={{ lineHeight: 0.9 }}>
                  “
                </span>
                <blockquote className="mt-4 text-[25px] leading-[1.28] tracking-[-0.03em] text-white sm:text-[38px] sm:leading-[1.2]" style={{ textWrap: 'pretty' }}>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-auto pt-10 text-[16px] leading-[1.6] text-white">
                  <span className="font-medium">What we did:</span> {t.summaryText}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
        <div role="tablist" aria-label="Clients" className="order-1 grid grid-cols-3 gap-3 sm:gap-4 lg:order-2 lg:grid-cols-1">
          {TESTIMONIALS.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={on}
                aria-controls={`${id}-p${i}`}
                aria-label={`${t.name}, ${t.role}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i + 1); }
                  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i - 1); }
                }}
                className={`flex cursor-pointer flex-col items-center gap-3 rounded-[24px] border p-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] sm:p-5 lg:flex-row lg:gap-4 lg:text-left ${
                  on ? 'border-[#a78bfa] bg-[#1a1440]' : 'border-white/10 bg-[#0f121d] hover:border-white/30'
                }`}
              >
                <img src={t.avatar} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover lg:h-16 lg:w-16" loading="lazy" />
                <span>
                  <span className="block text-[15px] font-medium leading-[1.25] text-white sm:text-[17px]">{t.name}</span>
                  <span className="mt-1 hidden text-[14.5px] leading-[1.4] text-[#bac2d0] sm:block">{t.role}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Questions: React.FC<{ onOpenContact: (plan?: string) => void }> = ({ onOpenContact }) => (
  <section id="faq" className={`${CONTAINER} scroll-mt-6 py-14 sm:py-20`}>
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <div className="lg:sticky lg:top-10">
        <SectionHead title="Your questions, answered" body="What people ask us about AI answers, automation and working together." />
        <Reveal delay={0.06}>
          <div className="mt-9 max-w-[400px] rounded-[28px] border border-[#7ea4ff]/50 p-6 sm:p-7" style={{ background: GLOW.cobalt }}>
            <div className="flex">
              <img src={sadman} alt="Sadman Jarif, founder" className="h-16 w-16 rounded-full border-[3px] border-[#f7f7fd] object-cover object-top" loading="lazy" />
              <img src={hasin} alt="Hasin Chowdhury, co-founder" className="-ml-4 h-16 w-16 rounded-full border-[3px] border-[#f7f7fd] object-cover object-center" loading="lazy" />
            </div>
            <p className="mt-5 text-[23px] font-medium leading-[1.2] tracking-[-0.03em] text-white">Ask Sadman or Hasin</p>
            <p className="mt-2 text-[15.5px] leading-[1.55] text-[#dfe6ff]">If your question is not here, talk to the people who run HeyDots.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <BookCallCta />
              <button type="button" onClick={() => onOpenContact('FAQ Inquiry')} className="aph-btn-secondary gap-2">
                <Mail size={16} aria-hidden="true" /> Write to us
              </button>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal>
        <FaqList items={FAQ_ITEMS} />
      </Reveal>
    </div>
  </section>
);

export const TestimonialsFaqBlog: React.FC<{ onOpenContact: (plan?: string) => void }> = ({ onOpenContact }) => (
  <>
    <Testimonials />
    <Questions onOpenContact={onOpenContact} />
  </>
);
