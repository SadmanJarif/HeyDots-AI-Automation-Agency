import React from 'react';
import { PlanCards } from '../PlanCards';
import { BookCallCta, CONTAINER, RouteLink, SectionHead, type Navigate } from '../services/shared';

const SECTION = `${CONTAINER} py-11 sm:py-20`;

export const PricingPreviewSection: React.FC<{
  onNavigate: Navigate;
}> = ({ onNavigate }) => (
  <section id="pricing" className={`${SECTION} `}>
    <SectionHead title="Clear prices, before the call" body="Three plans to become the name AI recommends, and one price for a single AI agent." align="center" />
    <div className="mt-8 sm:mt-11">
      <PlanCards compact />
    </div>
    <div className="mt-9 flex flex-wrap justify-center gap-3">
      <BookCallCta />
      <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
        Compare plans
      </RouteLink>
    </div>
  </section>
);
