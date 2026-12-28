import React, { memo } from 'react';
import { lazySection } from '../../lib/lazySection';
import { HeroSection } from '../HeroSection';
import { ShiftSection } from '../HomeGrowthSections';
import { HomeMeta } from '../RouteMeta';
import type { Navigate } from '../services/shared';
import './home.css';

interface Props {
  onNavigate: Navigate;
  onOpenContact: (topic?: string) => void;
}
type Nav = Pick<Props, 'onNavigate'>;
type Open = Pick<Props, 'onOpenContact'>;

const BuyerJourney = lazySection<object>('journey', () => import('./BuyerJourneySection').then((m) => ({ default: m.BuyerJourneySection })));
const BuyerAnswers = lazySection<object>('answers', () => import('./BuyerAnswersSection').then((m) => ({ default: m.BuyerAnswersSection })));
const HowItWorks = lazySection<object>('how', () => import('./HowItWorksSection').then((m) => ({ default: m.HowItWorksSection })));
const Process = lazySection<object>('process-steps', () => import('../WhyChooseUsAndProcess').then((m) => ({ default: m.ProcessSteps })));
const Layers = lazySection<object>('stack', () => import('./RecommendedStackSection').then((m) => ({ default: m.RecommendedStackSection })));
const Growth = lazySection<object>('growth-bento', () => import('../GrowthShowcaseBento').then((m) => ({ default: m.GrowthShowcaseBento })));
const Services = lazySection<Nav>('services-grid', () => import('./ServicesShowcase').then((m) => ({ default: m.ServicesShowcase })));
const Pricing = lazySection<Nav>('plans', () => import('./PricingPreview').then((m) => ({ default: m.PricingPreviewSection })));
const Clients = lazySection<object>('clients', () => import('../TestimonialsFaqBlog').then((m) => ({ default: m.Testimonials })));
const Manual = lazySection<object>('manual', () => import('../ManualProcessesSection'));
const Layer = lazySection<object>('layer', () => import('./IntelligentLayerSection').then((m) => ({ default: m.IntelligentLayerSection })));
const Agent = lazySection<object>('agent', () => import('../AgentSystemAndFeaturesSection'));
const Capabilities = lazySection<object>('capabilities', () => import('../CapabilitiesBento'));
const Build = lazySection<object>('build', () => import('../WhatWeBuildSection'));
const Timeline = lazySection<object>('timeline', () => import('../AgentProcessTimelineSection'));
const WhoFor = lazySection<object>('who', () => import('./WhoItsForSection').then((m) => ({ default: m.WhoItsForSection })));
const Why = lazySection<object>('why', () => import('../WhyChooseUsAndProcess').then((m) => ({ default: m.WhyChooseUs })));
const Platforms = lazySection<object>('platforms', () => import('../WhyChooseUsAndProcess').then((m) => ({ default: m.Platforms })));
const Compare = lazySection<object>('compare', () => import('../ComparisonAndTransformationSection'));
const Industries = lazySection<object>('industries', () => import('../CaseStudiesAndPricing'));
const FreeTools = lazySection<Nav>('tools-band', () => import('./FreeToolsBand'));
const Questions = lazySection<Open>('questions', () => import('../TestimonialsFaqBlog').then((m) => ({ default: m.Questions })));

/** Memoised: the sections must not redraw while their code is still loading. */
export const HomePage: React.FC<Props> = memo(({ onNavigate, onOpenContact }) => (
  <>
    <HomeMeta />
    <HeroSection onNavigate={onNavigate} />

    {/* Being found by AI */}
    <ShiftSection />
    <BuyerJourney />
    <BuyerAnswers />
    <Layers />
    <HowItWorks />
    <Process />
    <Growth />

    {/* What we offer, and what it costs */}
    <Services onNavigate={onNavigate} />
    <Pricing onNavigate={onNavigate} />
    <Clients />
    <FreeTools onNavigate={onNavigate} />

    {/* AI agents */}
    <Manual />
    <Layer />
    <Agent />
    <Capabilities />
    <Build />
    <Timeline />

    {/* Why HeyDots */}
    <WhoFor />
    <Why />
    <Platforms />
    <Compare />
    <Industries />
    <Questions onOpenContact={onOpenContact} />
  </>
));
