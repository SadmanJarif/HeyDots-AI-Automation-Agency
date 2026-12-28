import React, { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SERVICES_DATA,
  getRelatedServices,
  getServiceBySlug,
  getSubServiceBySlugs,
  type ServiceItem,
  type SubServiceItem,
} from '../../data/servicesData';
import { SERVICE_ARTIFACTS, SERVICE_COMPARISONS, SERVICE_ENGINES, SERVICE_SIGNALS, getServiceAccent, getServiceTone } from '../../data/serviceVisuals';
import { MONTHLY_PLANS, SERVICE_IN_PLANS } from '../../data/plans';
import { usePageMeta } from '../../lib/usePageMeta';
import { AgentProcessTimelineSection } from '../AgentProcessTimelineSection';
import { AgentSystemAndFeaturesSection, FeaturesWorkflowSection } from '../AgentSystemAndFeaturesSection';
import { CapabilitiesBento } from '../CapabilitiesBento';
import { ManualProcessesSection } from '../ManualProcessesSection';
import { GrowthShowcaseBento } from '../GrowthShowcaseBento';
import { WhatWeBuildSection } from '../WhatWeBuildSection';
import { SystemSection, TeamSection } from '../HomeGrowthSections';
import { PageHero } from '../PageHero';
import { EngineDiagram } from './EngineDiagram';
import { SERVICE_DEPTH, SUB_DEPTH } from '../../data/serviceDepth';
import { AloneOrHelp, AvoidAndAsk, Checklist, DoItYourself, FreeTool, Guides, Hook, Mistakes, Steps } from './DepthSections';
import { IncludedTabs, Signals, WithWithout } from './ServiceSections';
import { SubServiceIcon } from './subServices';
import { ArtifactView, PillarDemo } from './ServiceDemos';
import {
  BookCallCta,
  CONTAINER,
  FILL,
  FaqList,
  GLOW,
  PANEL,
  Reveal,
  RouteLink,
  SectionHead,
  ServiceIcon,
  SplitHead,
  TINT,
  breadcrumbSchema,
  faqSchema,
  type Navigate,
} from './shared';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

/** Search results show about 158 characters, so end on a whole word. */
const clip = (t: string) => (t.length <= 158 ? t : `${t.slice(0, 156).replace(/[\s,;:–—-]+\S*$/, '')}…`);

interface PageProps {
  onNavigate: Navigate;
  onOpenContact: (plan?: string) => void;
}

/* ------------------------------------------------------- Shared sections */

const TINTS = [TINT.cobalt, TINT.violet, TINT.sky, TINT.plum];
const FILLS = [FILL.cobalt, FILL.violet, FILL.sky, FILL.plum];

/** Numbered, tinted playbook cards. */
const Playbook: React.FC<{ service: ServiceItem; title: string }> = ({ service, title }) => (
  <section className={SECTION}>
    <SectionHead label="The playbook" title={title} align="center" />
    <ol className="mt-11 grid gap-5 md:grid-cols-2">
      {service.processSteps.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={(i % 2) * 0.06} className="h-full">
            <div className={`${PANEL} h-full p-7 sm:p-10`} style={{ background: TINTS[i % 4] }}>
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-inner text-[20px] font-semibold tabular-nums" style={FILLS[i % 4]}>
                  {i + 1}
                </span>
                <span className="rounded-full bg-white/10 px-4 py-1.5 text-[14.5px] text-[#edf0f5]">{step.window}</span>
              </div>
              <h3 className="mt-9 text-[25px] font-medium tracking-[-0.03em] text-white sm:text-[28px]">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-soft">{step.detail}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

/** Which plan covers which service. */
const PRICE_FOR: Record<string, { title: string; body: string }> = {
  'ai-agents-automation': {
    title: 'From $3,000 one time, or included from $7,500 a month',
    body: 'Start with one AI Agent Build, scoped and priced before we begin. AEO/GEO Scale and Dominate include agent builds, with a 90-day first term.',
  },
  'product-marketing': {
    title: 'Included in AEO/GEO Dominate, $9,500 a month',
    body: 'On Growth and Scale you can swap it in for some of your monthly pages. 90-day first term, then month to month.',
  },
  gtm: {
    title: 'Included in AEO/GEO Dominate, $9,500 a month',
    body: 'On Growth and Scale you can swap it in for some of your monthly pages. 90-day first term, then month to month.',
  },
};
const PRICE_DEFAULT = {
  title: 'Plans from $5,000 a month',
  body: '90-day first term, then month to month. This is what each plan includes for this service.',
};

const PriceStrip: React.FC<{ slug: string; onNavigate: Navigate }> = ({ slug, onNavigate }) => {
  const p = PRICE_FOR[slug] ?? PRICE_DEFAULT;
  return (
    <section id="price" className={`${CONTAINER} py-6`}>
      <Reveal>
        <div className={`${PANEL} p-5 pt-8 sm:p-12 lg:p-14`} style={FILL.violet}>
          <div className="flex flex-col gap-8 max-sm:px-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[640px]">
            <h2 className="font-medium leading-[1.12] tracking-[-0.035em]" style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.6rem)', textWrap: 'balance' }}>
              {p.title}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#35286b]">{p.body}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <BookCallCta />
            <RouteLink
              to="/pricing"
              onNavigate={onNavigate}
              className="inline-flex min-h-[48px] items-center rounded-control border border-[#1b1147] px-6 text-[16px] font-semibold transition-colors hover:bg-white/30"
            >
              See pricing
            </RouteLink>
          </div>
          </div>
          <ul className="mt-9 grid gap-3 md:grid-cols-3">
            {MONTHLY_PLANS.map((plan, i) => (
              <li key={plan.name} className="flex flex-col rounded-card bg-[#f7f7fd] p-6 text-[#14172b]">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3 text-[16px]">
                  <span className="font-semibold">{plan.short}</span>
                  <span className="text-[#41475f]">
                    {plan.price} {plan.period}
                  </span>
                </span>
                <span className="mt-6 text-[19px] font-medium leading-[1.3] tracking-[-0.02em]">{SERVICE_IN_PLANS[slug][i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

const Faq: React.FC<{ title: string; items: ServiceItem['faqs'] }> = ({ title, items }) => (
  <section className={`${SECTION} grid items-start gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
    <div className="lg:sticky lg:top-20">
      <SectionHead title={title} body="Not answered here? Ask us on a call." />
      <div className="mt-7">
        <BookCallCta />
      </div>
    </div>
    <Reveal>
      <FaqList items={items} />
    </Reveal>
  </section>
);

const JUMPS = [
  ['free-tool', 'Free tool'],
  ['capabilities', 'What we do'],
  ['playbook', 'Do it yourself'],
  ['plan', 'First 90 days'],
  ['included', 'What you get'],
  ['price', 'Price'],
  ['questions', 'Questions'],
];

/** Small sticky index, because these pages are long. */
const PageJump: React.FC = () => (
  <nav aria-label="On this page" className="sticky top-3 z-30 mx-auto mt-10 w-fit max-w-[calc(100%-2rem)]">
    <ul className="flex gap-1 overflow-x-auto rounded-full border border-white/15 bg-[#0c1020] p-1.5 [scrollbar-width:none]">
      {JUMPS.map(([id, label]) => (
        <li key={id} className="shrink-0">
          <a href={`#${id}`} className="flex min-h-[42px] items-center rounded-full px-4 text-[15px] text-soft transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c4b5fd]">
            {label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

const NEEDS = [
  { need: 'AI recommends my competitors', to: 'aeo-geo' },
  { need: 'We do not show up on Google or Maps', to: 'seo' },
  { need: 'We never find time to publish', to: 'content-authority' },
  { need: 'New leads wait too long for a reply', to: 'ai-agents-automation' },
  { need: 'People do not get what we do', to: 'product-marketing' },
  { need: 'We need a plan for getting customers', to: 'gtm' },
];

/** Start from the problem instead of the service name. */
const ServiceFinder: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <div
    className={`${PANEL} relative overflow-hidden border border-[#8b7bff]/30 text-left shadow-[0_34px_90px_-28px_rgba(1,6,36,0.92),inset_0_1px_0_rgba(255,255,255,0.12)]`}
    style={{
      background:
        'radial-gradient(90% 60% at 100% 0%, rgba(124, 92, 255, 0.24), transparent 62%), radial-gradient(70% 55% at 0% 100%, rgba(56, 189, 248, 0.14), transparent 65%), linear-gradient(180deg, #101536 0%, #080c1f 100%)',
    }}
  >
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[2px]"
      style={{ background: 'linear-gradient(90deg, transparent 4%, #7c5cff 30%, #7dd3fc 55%, #a78bfa 80%, transparent 96%)' }}
    />
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] bg-white/[0.025] px-5 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#fcd34d]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />
        <h2 className="text-[16px] font-semibold tracking-[-0.015em] text-white sm:text-[18px]">What sounds most like you?</h2>
      </div>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.11em] text-[#d6e3ff]">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#34d399] shadow-[0_0_10px_#34d399]" />
        6 services · 1 system
      </span>
    </div>
    <ul
      className="grid gap-3.5 p-5 sm:p-8 md:grid-cols-2 lg:grid-cols-3"
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {NEEDS.map((n) => {
        const s = getServiceBySlug(n.to)!;
        const glow = getServiceAccent(n.to);
        return (
          <li key={n.to}>
            <RouteLink
              to={`/services/${n.to}`}
              onNavigate={onNavigate}
              className="group relative flex h-full min-h-[164px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/[0.1] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
              style={{
                background: `radial-gradient(95% 80% at 100% 0%, ${glow}2c 0%, transparent 62%), linear-gradient(180deg, rgba(20, 26, 62, 0.92) 0%, rgba(10, 14, 34, 0.95) 100%)`,
                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <ServiceIcon name={s.icon} size={40} />
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/12 bg-white/[0.06] text-white/80 transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white"
                >
                  <ArrowRight size={15} />
                </span>
              </div>
              <div className="mt-5">
                <span className="block text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-white">{n.need}</span>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: glow }}>
                  {s.name}
                </span>
              </div>
            </RouteLink>
          </li>
        );
      })}
    </ul>
  </div>
);

/* ------------------------------------------------------------- Services hub */

export const ServicesHubPage: React.FC<PageProps> = ({ onNavigate }) => {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Services', path: '/services' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: SERVICES_DATA.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.name,
          url: `https://www.heydots.com/services/${s.slug}`,
        })),
      },
    ],
    []
  );
  usePageMeta({
    title: 'Services: AEO/GEO, SEO, Google Profile & AI Agents | HeyDots',
    description:
      'Six services in one system: AEO/GEO, SEO with Google Business Profile, content, AI agents, product marketing and GTM. Plans from $5,000 a month.',
    canonicalPath: '/services',
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        lines={['Get found, get chosen,', 'and follow up fast.']}
        body="Six services, one system. Start with the one you need most and add others when they will help."
        seed={31007}
        visual={<ServiceFinder onNavigate={onNavigate} />}
      >
        <BookCallCta />
        <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
          See pricing
        </RouteLink>
      </PageHero>

      <section className={`${CONTAINER} space-y-5 py-10`} aria-label="All services">
        {SERVICES_DATA.map((s) => {
          const accent = getServiceTone(s.slug);
          return (
            <Reveal key={s.slug}>
              <div
                className={`${PANEL} grid gap-8 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16`}
                style={{ background: `linear-gradient(120deg, color-mix(in srgb, ${accent} 24%, #0d101a), #10131d 62%)` }}
              >
              <div>
                <ServiceIcon name={s.icon} />
                <h2 className="mt-5 text-[27px] font-medium tracking-[-0.03em] sm:text-[32px]">
                  <RouteLink
                    to={`/services/${s.slug}`}
                    onNavigate={onNavigate}
                    className="text-[#f3f5fa] transition-colors hover:text-white"
                  >
                    {s.name}
                  </RouteLink>
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-dim">{s.description}</p>
                <RouteLink
                  to={`/services/${s.slug}`}
                  onNavigate={onNavigate}
                  aria-label={`See ${s.name}`}
                  className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium"
                  style={{ color: accent }}
                >
                  See the service
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </RouteLink>
              </div>
              <CapabilityLinks service={s} onNavigate={onNavigate} />
              </div>
            </Reveal>
          );
        })}
      </section>
      <SystemSection />
      <TeamSection />
    </>
  );
};

const CapabilityLinks: React.FC<{ service: ServiceItem; onNavigate: Navigate }> = ({ service, onNavigate }) => (
  <ul className="self-center divide-y divide-white/[0.08] border-y border-white/[0.08]">
    {service.subServices.map((sub) => (
      <li key={sub.slug}>
        <RouteLink
          to={`/services/${service.slug}/${sub.slug}`}
          onNavigate={onNavigate}
          className="group flex min-h-[60px] items-center justify-between gap-4 py-3 text-[16px] text-soft transition-colors hover:text-white"
        >
          {sub.name}
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="shrink-0 text-dim transition-transform group-hover:translate-x-1 group-hover:text-white"
          />
        </RouteLink>
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------ Service page */

export const ServicePage: React.FC<PageProps & { slug: string }> = ({ slug, onNavigate, onOpenContact }) => {
  const service = getServiceBySlug(slug)!;
  const accent = getServiceTone(slug);
  const compare = SERVICE_COMPARISONS[slug];
  const path = `/services/${slug}`;
  const depth = SERVICE_DEPTH[slug];

  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Services', path: '/services' },
        { label: service.name, path },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: `https://www.heydots.com${path}`,
        provider: { '@id': 'https://www.heydots.com/#organization' },
        areaServed: 'Worldwide',
      },
      faqSchema(service.faqs),
    ],
    [service, path]
  );
  usePageMeta({
    title: service.metaTitle ?? `${service.name} Services | HeyDots`,
    description: clip(service.heroSub.length > 158 ? `${service.tagline}. ${service.outcome}.` : service.heroSub),
    canonicalPath: path,
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]}
        lines={service.heroHeadline}
        body={service.heroSub}
        seed={7000 + SERVICES_DATA.indexOf(service) * 911}
        visual={<EngineDiagram engine={SERVICE_ENGINES[slug]} name={service.name} accent={accent} />}
      >
        <BookCallCta />
        <a href="#capabilities" className="aph-btn-secondary">
          See what we do
        </a>
      </PageHero>

      <PageJump />

      <Hook line={depth.hook} story={depth.story} />
      <FreeTool service={slug} onNavigate={onNavigate} />

      <section className={SECTION}>
        <SplitHead label="The problem" title="Sound familiar?" body={`${service.outcome}. That is what we work toward, starting with what is in the way today.`} />
        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {service.painPoints.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-panel border border-white/10 p-7 sm:p-9" style={{ background: `linear-gradient(200deg, ${[TINT.cobalt, TINT.violet, TINT.plum][i % 3]}, #0c0f1b 75%)` }}>
                <span aria-hidden="true" className="text-[58px] font-medium leading-none tracking-[-0.06em] text-[#c4b5fd]">{i + 1}</span>
                <h3 className="mt-12 text-[24px] font-medium leading-[1.2] tracking-[-0.03em] text-white">{p.title}</h3>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-soft">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="capabilities" className={`${SECTION} `}>
        <SectionHead label="What we do" title={`Everything inside ${service.name}`} align="center" />
        <div className="mt-11 grid gap-5 md:grid-cols-2">
          {service.subServices.map((sub, i) => (
            <Reveal key={sub.slug} delay={(i % 2) * 0.06} className="h-full md:last:odd:col-span-2">
              <RouteLink
                to={`${path}/${sub.slug}`}
                onNavigate={onNavigate}
                className={`${PANEL} group flex h-full min-h-[290px] flex-col p-7 transition-[filter] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-[#c4b5fd] sm:p-10`}
                style={{ background: TINTS[(i + 1) % 4] }}
              >
                <SubServiceIcon slug={sub.slug} size={27} className="mb-8" />
                <span className="flex items-start justify-between gap-4">
                  <span className="text-[25px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[29px]" style={{ textWrap: 'balance' }}>
                    {sub.name}
                  </span>
                  <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-inner transition-transform group-hover:translate-x-1" style={FILLS[(i + 1) % 4]}>
                    <ArrowRight size={20} />
                  </span>
                </span>
                <span className="mt-auto pt-10 text-[16px] leading-[1.65] text-soft">{sub.blurb}</span>
              </RouteLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={SECTION}>
        <div className={`${PANEL} grid items-center gap-9 p-4 pt-8 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14 lg:p-14`} style={{ background: `linear-gradient(130deg, color-mix(in srgb, ${accent} 30%, #0d101a), #10131d 75%)` }}>
          <div className="px-2 sm:px-0">
            <SectionHead label="See it work" title={service.tagline} />
            <p className="mt-4 text-[16.5px] leading-[1.65] text-soft">Best for: {service.bestFor}.</p>
          </div>
          <div className="min-w-0">
            <PillarDemo slug={slug} accent={accent} />
          </div>
        </div>
      </section>

      <DoItYourself depth={depth} name={service.name} />
      <Mistakes depth={depth} />
      <AloneOrHelp depth={depth} />

      <WithWithout compare={compare} />

      {slug === 'seo' && <GrowthShowcaseBento />}

      {slug === 'ai-agents-automation' && (
        <>
          <WhatWeBuildSection onOpenContact={onOpenContact} />
          <CapabilitiesBento onOpenContact={onOpenContact} />
          <AgentSystemAndFeaturesSection onOpenContact={onOpenContact} />
          <AgentProcessTimelineSection />
          <FeaturesWorkflowSection onOpenContact={onOpenContact} />
          <ManualProcessesSection onOpenContact={onOpenContact} />
        </>
      )}

      <div id="plan" className="">
        <Playbook service={service} title="Your first 90 days" />
      </div>
      <div id="included" className="">
        <IncludedTabs items={service.deliverables} title="What you get" />
      </div>
      <Signals signals={SERVICE_SIGNALS[slug]} />
      <PriceStrip slug={slug} onNavigate={onNavigate} />
      <div id="questions" className="">
        <Faq title="Common questions" items={service.faqs} />
      </div>

      <Guides depth={depth} onNavigate={onNavigate} />

      <section className={SECTION}>
        <SectionHead title="Works well with" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {getRelatedServices(slug).map((rel) => (
            <RouteLink
              key={rel.slug}
              to={`/services/${rel.slug}`}
              onNavigate={onNavigate}
              className="group flex flex-col rounded-panel p-7 transition-[filter] hover:brightness-125 sm:p-8"
              style={{ background: TINT.slate }}
            >
              <ServiceIcon name={rel.icon} />
              <span className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[#f3f5fa]">{rel.name}</span>
              <span className="mt-2 text-[14.5px] leading-[1.6] text-dim">{rel.tagline}</span>
            </RouteLink>
          ))}
        </div>
      </section>
    </>
  );
};

/* --------------------------------------------------------- Capability page */

export const SubServicePage: React.FC<PageProps & { slug: string; subSlug: string }> = ({
  slug,
  subSlug,
  onNavigate,
  onOpenContact,
}) => {
  const { service, subService: sub } = getSubServiceBySlugs(slug, subSlug) as {
    service: ServiceItem;
    subService: SubServiceItem;
  };
  const accent = getServiceTone(slug);
  const path = `/services/${slug}/${subSlug}`;
  const depth = SUB_DEPTH[subSlug];
  const siblings = service.subServices.filter((s) => s.slug !== subSlug);

  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Services', path: '/services' },
        { label: service.name, path: `/services/${slug}` },
        { label: sub.name, path },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: sub.name,
        description: sub.blurb,
        url: `https://www.heydots.com${path}`,
        provider: { '@id': 'https://www.heydots.com/#organization' },
        areaServed: 'Worldwide',
      },
      faqSchema(sub.faqs),
    ],
    [service, sub, slug, path]
  );
  usePageMeta({ title: `${sub.name} ${sub.name.length < 28 ? 'Services ' : ''}| HeyDots`, description: clip(sub.blurb), canonicalPath: path, jsonLd });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.name, to: `/services/${slug}` },
          { label: sub.name },
        ]}
        lines={sub.headline}
        body={sub.blurb}
        seed={9000 + sub.slug.length * 173}
        visual={
          <div className="mx-auto max-w-[860px]">
            <ArtifactView artifact={SERVICE_ARTIFACTS[subSlug]} accent={accent} />
          </div>
        }
      >
        <BookCallCta />
        <button type="button" onClick={() => onOpenContact(sub.name)} className="aph-btn-secondary">
          Ask a question
        </button>
      </PageHero>

      <Hook line={depth.hook} />

      <section className={SECTION}>
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="h-full">
            <div className={`${PANEL} flex h-full flex-col border border-[#8b7bff]/50 p-7 sm:p-12`} style={{ background: GLOW.violet }}>
              <h2 className="text-[17px] text-[#d9d0ff]">Why it matters</h2>
              <p className="mt-5 text-[24px] leading-[1.34] tracking-[-0.03em] text-white sm:text-[31px]" style={{ textWrap: 'pretty' }}>
                {sub.problemSummary}
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:gap-5">
            {[
              { title: 'Who it is for', body: sub.buyer, bg: TINT.slate },
              { title: 'What you end up with', body: sub.outcome, bg: TINT.cobalt },
            ].map((x, i) => (
              <Reveal key={x.title} delay={0.06 + i * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-center rounded-panel p-7 sm:p-9" style={{ background: x.bg }}>
                  <h3 className="text-[21px] font-medium tracking-[-0.025em] text-white">{x.title}</h3>
                  <p className="mt-2.5 text-[16.5px] leading-[1.6] text-soft">{x.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={SECTION}>
        <SectionHead title="What we deliver" />
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {sub.deliverables.map((d, i) => (
            <Reveal key={d.title} delay={(i % 2) * 0.06} className="h-full">
              <div className="h-full rounded-panel p-7 sm:p-10" style={{ background: TINTS[i % 4] }}>
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-inner" style={FILLS[i % 4]}>
                <Check size={20} strokeWidth={2.6} />
              </span>
              <h3 className="mt-7 text-[23px] font-medium tracking-[-0.02em] text-[#f3f5fa]">{d.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-soft">{d.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Steps depth={depth} />
      <Checklist depth={depth} name={sub.name} />
      <AvoidAndAsk depth={depth} />
      <WithWithout compare={SERVICE_COMPARISONS[slug]} />
      <FreeTool service={slug} onNavigate={onNavigate} />
      <Playbook service={service} title={`How ${service.name} runs over 90 days`} />
      <Signals signals={SERVICE_SIGNALS[slug]} />
      <PriceStrip slug={slug} onNavigate={onNavigate} />
      <Faq title="Common questions" items={sub.faqs} />

      <section className={`${SECTION} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
        <SectionHead title={`More in ${service.name}`} className="lg:col-span-4" />
        <div className="lg:col-span-8">
          <CapabilityLinks service={{ ...service, subServices: siblings }} onNavigate={onNavigate} />
        </div>
      </section>
    </>
  );
};
