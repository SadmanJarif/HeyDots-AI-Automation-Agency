import React, { useRef } from 'react';
import { CalendarDays, ListChecks, ScanSearch } from 'lucide-react';
import { INTRO_CALL_URL } from '../lib/introCall';
import { PixelCityBackdrop } from './PixelCityBackdrop';
import { ArrowTile, CONTAINER, Reveal, RouteLink, type Navigate } from './services/shared';
import './AboutPixelHero.css';
import './PageHero.css';

const NEXT = [
  { icon: CalendarDays, title: 'Pick a time', body: 'Thirty minutes with a founder.' },
  { icon: ScanSearch, title: 'See your answers', body: 'We ask AI about your market and look at who it names.' },
  { icon: ListChecks, title: 'Leave with a list', body: 'What we would fix first, whether or not you hire us.' },
];

export const ClosingCta: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const ref = useRef<HTMLElement | null>(null);
  return (
    <section ref={ref} id="contact" aria-labelledby="closing-heading" className="aph-hero closing-cta mt-10 sm:mt-24">
      <PixelCityBackdrop containerRef={ref} seed={88213} />
      <div className={`${CONTAINER} relative z-10 w-full pb-44 pt-14 text-center sm:pb-60 sm:pt-28`}>
        <Reveal>
          <h2 id="closing-heading" className="aph-serif-title page-hero-title mx-auto max-w-[900px]">
            Ready to be the name <span className="page-hero-mark">AI recommends?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[540px] text-[17px] leading-[1.6] text-[#e3ebff] sm:text-[18.5px]">
            Start with a call. Tell us what you sell and who buys it, and we will show you where you are missing out.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" className="aph-btn-primary gap-2">
              Book a call <ArrowTile />
            </a>
            <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
              See pricing
            </RouteLink>
          </div>
          <p className="mt-5 text-[16px] text-[#e3ebff]">
            Not ready to talk?{' '}
            <RouteLink to="/contact" onNavigate={onNavigate} className="font-medium text-white underline underline-offset-4">Send us a question</RouteLink>
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <ol className="mx-auto mt-10 grid sm:mt-14 max-w-[1000px] overflow-hidden rounded-panel border border-white/25 bg-[#03104f]/80 text-left md:grid-cols-3">
            {NEXT.map((n, i) => (
              <li key={n.title} className={`flex gap-4 p-5 sm:p-7 ${i ? 'border-t border-white/20 md:border-l md:border-t-0' : ''}`}>
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-inner bg-white text-[#0620bd]">
                  <n.icon size={21} />
                </span>
                <span>
                  <span className="block text-[18.5px] font-medium tracking-[-0.02em] text-white">{n.title}</span>
                  <span className="mt-1 block text-[15px] leading-[1.5] text-[#d3deff]">{n.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
};
