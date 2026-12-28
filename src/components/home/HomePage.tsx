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

const HowItWorks = lazySection<object>('how', () => import('./HowItWorksSection').then((m) => ({ default: m.HowItWorksSection })));
const Services = lazySection<Nav>('services-grid', () => import('./ServicesShowcase').then((m) => ({ default: m.ServicesShowcase })));
const Growth = lazySection<{ compact?: boolean }>('growth-bento', () => import('../GrowthShowcaseBento').then((m) => ({ default: m.GrowthShowcaseBento })));
const Clients = lazySection<object>('clients', () => import('../TestimonialsFaqBlog').then((m) => ({ default: m.Testimonials })));
const Pricing = lazySection<Nav>('plans', () => import('./PricingPreview').then((m) => ({ default: m.PricingPreviewSection })));
const Questions = lazySection<Open>('questions', () => import('../TestimonialsFaqBlog').then((m) => ({ default: m.Questions })));

/** Memoised: the sections must not redraw while their code is still loading. */
export const HomePage: React.FC<Props> = memo(({ onNavigate, onOpenContact }) => (
  <>
    <HomeMeta />
    <HeroSection onNavigate={onNavigate} />

    {/* The problem, then how we fix it */}
    <ShiftSection />
    <HowItWorks />

    {/* What we do and what it earns */}
    <Services onNavigate={onNavigate} />
    <Growth compact />

    {/* Proof, price, last questions */}
    <Clients />
    <Pricing onNavigate={onNavigate} />
    <Questions onOpenContact={onOpenContact} />
  </>
));
