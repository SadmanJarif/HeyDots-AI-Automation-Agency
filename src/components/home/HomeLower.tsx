import React from 'react';
import { AgentProcessTimelineSection } from '../AgentProcessTimelineSection';
import { AgentSystemAndFeaturesSection } from '../AgentSystemAndFeaturesSection';
import { CapabilitiesBento } from '../CapabilitiesBento';
import { CaseStudiesAndPricing } from '../CaseStudiesAndPricing';
import { ComparisonSection } from '../ComparisonAndTransformationSection';
import { GrowthShowcaseBento } from '../GrowthShowcaseBento';
import { PricingPreviewSection } from '../HomeGrowthSections';
import { ManualProcessesSection } from '../ManualProcessesSection';
import { TestimonialsFaqBlog } from '../TestimonialsFaqBlog';
import { WhatWeBuildSection } from '../WhatWeBuildSection';
import { WhyChooseUsAndProcess } from '../WhyChooseUsAndProcess';
import type { Navigate } from '../services/shared';
import { IntelligentLayerSection } from './IntelligentLayerSection';
import { WhoItsForSection } from './WhoItsForSection';
import { ServicesShowcase } from './ServicesShowcase';

/** Everything below the AI visibility story. Loaded separately so the top of the page opens fast. */
const HomeLower: React.FC<{
  onNavigate: Navigate;
  onOpenContact: (plan?: string) => void;
}> = ({ onNavigate, onOpenContact }) => (
  <>
    <GrowthShowcaseBento />
    <ServicesShowcase onNavigate={onNavigate} />

    {/* AI automation */}
    <ManualProcessesSection onOpenContact={onOpenContact} />
    <IntelligentLayerSection />
    <AgentSystemAndFeaturesSection onOpenContact={onOpenContact} />
    <CapabilitiesBento onOpenContact={onOpenContact} />
    <WhatWeBuildSection onOpenContact={onOpenContact} />
    <AgentProcessTimelineSection />

    {/* Why HeyDots, prices and questions */}
    <WhoItsForSection />
    <WhyChooseUsAndProcess onOpenContact={onOpenContact} />
    <ComparisonSection />
    <CaseStudiesAndPricing onOpenContact={onOpenContact} />
    <PricingPreviewSection onNavigate={onNavigate} />
    <TestimonialsFaqBlog onOpenContact={onOpenContact} />
  </>
);

export default HomeLower;
