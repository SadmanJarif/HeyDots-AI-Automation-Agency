import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_INDEX } from '../../data/serviceIndex';
import { CONTAINER, GLOW, Reveal, RouteLink, ServiceIcon, SplitHead, type Navigate } from '../services/shared';

/** The two services most visitors come for are tinted. */
const TINTED: Record<string, string> = { 'aeo-geo': GLOW.violet, 'ai-agents-automation': GLOW.cobalt };

export const ServicesShowcase: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <section id="service" className={`${CONTAINER} py-11 sm:py-20`}>
    <SplitHead
      title="Six services. One system that works together."
      body="Getting recommended by AI is where we start. The others make sure there is something worth recommending, and that no lead is lost afterwards."
    />
    <div className="swipe mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
      {SERVICE_INDEX.map((s, i) => {
        const background = TINTED[s.slug];
        const path = `/services/${s.slug}`;
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.06} className="h-full min-w-0">
            <article
              className="home-card group flex h-full flex-col rounded-panel border border-white/[0.09] p-6 sm:p-7"
              style={background ? { background, borderColor: 'rgba(167,139,250,.5)' } : undefined}
            >
              <div className="flex items-start justify-between gap-4">
                <ServiceIcon name={s.icon} />
                <RouteLink
                  to={path}
                  onNavigate={onNavigate}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-colors group-hover:border-transparent group-hover:bg-white group-hover:text-[#1b1147]"
                >
                  <ArrowRight size={18} />
                </RouteLink>
              </div>
              <h3 className="mt-5 text-[23px] font-medium tracking-[-0.03em] text-white sm:text-[25px]">
                <RouteLink to={path} onNavigate={onNavigate} className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4b5fd]">
                  {s.name}
                </RouteLink>
              </h3>
              <p className={`mt-2 text-[15px] leading-[1.55] ${background ? 'text-[#dcd9f7]' : 'text-soft'}`}>{s.tagline}.</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {s.subServices.map((sub) => (
                  <li key={sub.slug}>
                    <RouteLink
                      to={`${path}/${sub.slug}`}
                      onNavigate={onNavigate}
                      className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 text-[13.5px] leading-[1.25] text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
                        background ? 'bg-[#0b0c22]/45 hover:bg-[#0b0c22]/80' : 'bg-white/[0.08] hover:bg-white/[0.17]'
                      }`}
                    >
                      {sub.name}
                    </RouteLink>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  </section>
);
