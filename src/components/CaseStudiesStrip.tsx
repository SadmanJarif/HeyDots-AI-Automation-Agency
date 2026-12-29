import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTAINER, RouteLink, type Navigate } from './services/shared';

/** Compact strip placed directly beneath the home hero without removing or reordering any existing section. */
export const CaseStudiesStrip: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <section aria-label="Case studies" className={`${CONTAINER} pt-10 sm:pt-14`}>
    <div className="flex flex-col items-start justify-between gap-4 rounded-panel border border-white/15 bg-[#0d1129]/90 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
      <div className="min-w-0">
        <p className="eyebrow">Case studies</p>
        <p className="mt-1.5 text-[16px] leading-[1.55] text-soft">
          Client before-and-after write-ups are being prepared (<span className="text-white">TODO: real data</span>). See the template structure we publish for every project.
        </p>
      </div>
      <RouteLink
        to="/case-studies"
        onNavigate={onNavigate}
        className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-control border border-white/25 px-4 py-2 text-[15px] font-medium text-white transition-colors hover:border-[#a78bfa] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
      >
        View case studies
        <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
      </RouteLink>
    </div>
  </section>
);
