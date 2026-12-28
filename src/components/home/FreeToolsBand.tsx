import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TOOLS, toolPath } from '../../data/tools';
import { PixelTile } from '../PixelIcon';
import { CONTAINER, Reveal, RouteLink, SectionHead, type Navigate } from '../services/shared';

const PICKS = ['buyer-question-builder', 'slow-reply-calculator', 'search-snippet-preview', 'google-profile-scorecard'];

/** Useful before anyone talks to us: four of the free tools. */
const FreeToolsBand: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <section id="free-tools" className={`${CONTAINER} py-16 sm:py-24`}>
    <div className="flex flex-wrap items-end justify-between gap-6">
      <SectionHead label="Free, no sign-up" title="Get something useful before you talk to us" body="We built these for our own work. Use them as often as you like, whether or not you ever hire us." />
      <RouteLink to="/free-tools" onNavigate={onNavigate} className="aph-btn-secondary">All {TOOLS.length} free tools</RouteLink>
    </div>
    <ul className="mt-11 grid gap-4 sm:grid-cols-2">
      {PICKS.map((slug, i) => {
        const t = TOOLS.find((x) => x.slug === slug)!;
        return (
          <li key={slug}>
            <Reveal delay={(i % 2) * 0.06} className="h-full">
              <RouteLink to={toolPath(slug)} onNavigate={onNavigate} className="group flex h-full items-start gap-5 rounded-panel bg-ice p-6 text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd] sm:p-8">
                <PixelTile name={t.icon} accent={t.accent} size={60} />
                <span className="flex-1">
                  <span className="display block text-[30px] !text-navy sm:text-[34px]">{t.hook}</span>
                  <span className="mt-2 block text-[16px] leading-[1.55] text-[#414a70]">{t.blurb}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-[16px] font-semibold text-[#3417c9]">Start, {t.time} <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></span>
                </span>
              </RouteLink>
            </Reveal>
          </li>
        );
      })}
    </ul>
  </section>
);

export default FreeToolsBand;
