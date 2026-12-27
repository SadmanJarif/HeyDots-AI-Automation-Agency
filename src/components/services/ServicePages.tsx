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
import { SERVICE_ARTIFACTS, SERVICE_COMPARISONS, SERVICE_ENGINES, SERVICE_SIGNALS, getServiceAccent } from '../../data/serviceVisuals';
import { usePageMeta } from '../../lib/usePageMeta';
import { AgentProcessTimelineSection } from '../AgentProcessTimelineSection';
import { AgentSystemAndFeaturesSection, FeaturesWorkflowSection } from '../AgentSystemAndFeaturesSection';
import { CapabilitiesBento } from '../CapabilitiesBento';
import { ManualProcessesSection } from '../ManualProcessesSection';
import { GrowthShowcaseBento } from '../GrowthShowcaseBento';
import { WhatWeBuildSection } from '../WhatWeBuildSection';
import { SystemSection, TeamSection } from '../HomeGrowthSections';
import { VisibilityCheckForm } from '../VisibilityCheckForm';
import { EngineDiagram } from './EngineDiagram';
import { PromptBuilder } from './PromptBuilder';
import { IncludedTabs, Signals, WithWithout } from './ServiceSections';
import { ArtifactView, PillarDemo } from './ServiceDemos';
import {
  ArrowTile,
  BookCallCta,
  CONTAINER,
  FILL,
  FaqList,
  HighlightHeadline,
  PANEL,
  PageTop,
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
const VISIBILITY_SLUGS = ['aeo-geo', 'seo', 'content-authority'];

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
                <span className="grid h-14 w-14 place-items-center rounded-[17px] text-[20px] font-semibold tabular-nums" style={FILLS[i % 4]}>
                  {i + 1}
                </span>
                <span className="rounded-full bg-white/10 px-4 py-1.5 text-[14.5px] text-[#edf0f5]">{step.window}</span>
              </div>
              <h3 className="mt-9 text-[25px] font-medium tracking-[-0.03em] text-white sm:text-[28px]">{step.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#d5dce6]">{step.detail}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

const PriceStrip: React.FC<{ name: string; paidAds?: boolean } & PageProps> = ({
  name,
  paidAds,
  onNavigate,
  onOpenContact,
}) => (
  <section className={`${CONTAINER} py-6`}>
    <Reveal>
      <div className={`${PANEL} flex flex-col gap-8 p-7 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-14`} style={FILL.violet}>
        <div className="max-w-[600px]">
          <h2 className="font-medium leading-[1.12] tracking-[-0.035em]" style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.6rem)', textWrap: 'balance' }}>
            From $5,000 a month, 90-day first term
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[#35286b]">
            {name} is part of the HeyDots Growth System. We agree the scope on a call before you commit.
            {paidAds && ' Ad spend is separate and paid straight to the platform.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpenContact(name)}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-[13px] bg-[#1b1147] px-6 text-[16px] font-semibold text-white transition-colors hover:bg-[#2b1d66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b1147]"
          >
            Get a plan <ArrowTile color="#a9bdff" />
          </button>
          <RouteLink
            to="/pricing"
            onNavigate={onNavigate}
            className="inline-flex min-h-[52px] items-center rounded-[13px] border border-[#1b1147] px-6 text-[16px] font-semibold transition-colors hover:bg-white/30"
          >
            See pricing
          </RouteLink>
        </div>
      </div>
    </Reveal>
  </section>
);

const Faq: React.FC<{ title: string; items: ServiceItem['faqs'] }> = ({ title, items }) => (
  <section className={SECTION}>
    <SectionHead label="FAQ" title={title} align="center" />
    <Reveal className="mx-auto mt-10 max-w-[1000px]">
      <FaqList items={items} />
    </Reveal>
  </section>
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
          url: `https://heydots.com/services/${s.slug}`,
        })),
      },
    ],
    []
  );
  usePageMeta({
    title: 'Services: AEO/GEO, SEO, Content, AI Agents, Ads & GTM | HeyDots',
    description:
      'Seven services from one founder-led team: AEO/GEO, SEO, content, AI agents, paid ads, product marketing and go-to-market. From $5,000/month.',
    canonicalPath: '/services',
    jsonLd,
  });

  return (
    <>
      <PageTop onNavigate={onNavigate} trail={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
      <header className={`${CONTAINER} pb-10 pt-12 text-center sm:pt-16`}>
        <Reveal>
          <HighlightHeadline
            lines={['Get found, get chosen,', 'and follow up fast.']}
            accent="#a78bfa"
            className="mx-auto max-w-[860px]"
          />
          <p className="mx-auto mt-6 max-w-[580px] text-[16.5px] leading-[1.6] text-[#c5ccd8]">
            Seven services, one team. Start with the one you need most and add others when they will help.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookCallCta />
            <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
              See pricing
            </RouteLink>
          </div>
        </Reveal>
      </header>

      <section className={`${CONTAINER} space-y-5 py-10`} aria-label="All services">
        {SERVICES_DATA.map((s) => {
          const accent = getServiceAccent(s.slug);
          return (
            <Reveal key={s.slug}>
              <div
                className={`${PANEL} grid gap-8 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16`}
                style={{ background: `linear-gradient(120deg, color-mix(in srgb, ${accent} 24%, #0d101a), #10131d 62%)` }}
              >
              <div>
                <ServiceIcon name={s.icon} accent={accent} />
                <h2 className="mt-5 text-[27px] font-medium tracking-[-0.03em] sm:text-[32px]">
                  <RouteLink
                    to={`/services/${s.slug}`}
                    onNavigate={onNavigate}
                    className="text-[#f3f5fa] transition-colors hover:text-white"
                  >
                    {s.name}
                  </RouteLink>
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#aeb5c0]">{s.description}</p>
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
      <VisibilityCheckForm source="services-hub" />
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
          className="group flex min-h-[60px] items-center justify-between gap-4 py-3 text-[16px] text-[#d5dce6] transition-colors hover:text-white"
        >
          {sub.name}
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="shrink-0 text-[#858b94] transition-transform group-hover:translate-x-1 group-hover:text-white"
          />
        </RouteLink>
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------ Service page */

export const ServicePage: React.FC<PageProps & { slug: string }> = ({ slug, onNavigate, onOpenContact }) => {
  const service = getServiceBySlug(slug)!;
  const accent = getServiceAccent(slug);
  const compare = SERVICE_COMPARISONS[slug];
  const path = `/services/${slug}`;
  const showCheck = VISIBILITY_SLUGS.includes(slug);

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
        url: `https://heydots.com${path}`,
        provider: { '@type': 'Organization', name: 'HeyDots', url: 'https://heydots.com' },
      },
      faqSchema(service.faqs),
    ],
    [service, path]
  );
  usePageMeta({
    title: `${service.name} Services | HeyDots`,
    description: service.heroSub.length > 158 ? `${service.tagline}. ${service.outcome}.` : service.heroSub,
    canonicalPath: path,
    jsonLd,
  });

  return (
    <>
      <PageTop
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]}
      />

      <header className={`${CONTAINER} pb-8 pt-12 text-center sm:pt-16`}>
        <Reveal>
          <HighlightHeadline lines={service.heroHeadline} accent={accent} className="mx-auto max-w-[920px]" />
          <p className="mx-auto mt-6 max-w-[660px] text-[16.5px] leading-[1.65] text-[#c5ccd8] sm:text-[18px]">{service.heroSub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookCallCta />
            <a href={showCheck ? '#visibility-check' : '#capabilities'} className="aph-btn-secondary">
              {showCheck ? 'Free AI visibility check' : 'See what we do'}
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <EngineDiagram engine={SERVICE_ENGINES[slug]} name={service.name} accent={accent} />
        </Reveal>
      </header>

      <section className={SECTION}>
        <SplitHead label="The problem" title="Sound familiar?" body={`${service.outcome}. That is what we work toward, starting with what is in the way today.`} />
        <div className="mt-11 grid gap-5 md:grid-cols-3">
          {service.painPoints.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="h-full rounded-[28px] p-7 sm:p-9" style={{ background: TINT.slate }}>
                <h3 className="text-[21px] font-medium leading-[1.3] tracking-[-0.02em] text-[#f3f5fa]">{p.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#c5ccd8]">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="capabilities" className={`${SECTION} scroll-mt-6`}>
        <SectionHead label="What we do" title={`Everything inside ${service.name}`} align="center" />
        <div className="mt-11 grid gap-5 md:grid-cols-2">
          {service.subServices.map((sub, i) => (
            <Reveal key={sub.slug} delay={(i % 2) * 0.06} className="h-full">
              <RouteLink
                to={`${path}/${sub.slug}`}
                onNavigate={onNavigate}
                className={`${PANEL} group flex h-full min-h-[290px] flex-col p-7 transition-[filter] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-[#c4b5fd] sm:p-10`}
                style={{ background: TINTS[(i + 1) % 4] }}
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="text-[25px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[29px]" style={{ textWrap: 'balance' }}>
                    {sub.name}
                  </span>
                  <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] transition-transform group-hover:translate-x-1" style={FILLS[(i + 1) % 4]}>
                    <ArrowRight size={20} />
                  </span>
                </span>
                <span className="mt-auto pt-10 text-[16px] leading-[1.65] text-[#d5dce6]">{sub.blurb}</span>
              </RouteLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={SECTION}>
        <div className={`${PANEL} grid items-center gap-9 p-4 pt-8 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14 lg:p-14`} style={{ background: `linear-gradient(130deg, color-mix(in srgb, ${accent} 30%, #0d101a), #10131d 75%)` }}>
          <div className="px-2 sm:px-0">
            <SectionHead label="See it work" title={service.tagline} />
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#d5dce6]">Best for: {service.bestFor}.</p>
          </div>
          <div className="min-w-0">
            <PillarDemo slug={slug} accent={accent} />
          </div>
        </div>
      </section>

      {showCheck && <PromptBuilder />}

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

      <Playbook service={service} title="Your first 90 days" />
      <IncludedTabs items={service.deliverables} title="What you get" />
      <Signals signals={SERVICE_SIGNALS[slug]} />
      <PriceStrip
        name={service.name}
        paidAds={slug === 'paid-ads'}
        onNavigate={onNavigate}
        onOpenContact={onOpenContact}
      />
      <Faq title="Common questions" items={service.faqs} />
      {showCheck && <VisibilityCheckForm source={`service-${slug}`} />}

      <section className={SECTION}>
        <SectionHead title="Works well with" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {getRelatedServices(slug).map((rel) => (
            <RouteLink
              key={rel.slug}
              to={`/services/${rel.slug}`}
              onNavigate={onNavigate}
              className="group flex flex-col rounded-[28px] p-7 transition-[filter] hover:brightness-125 sm:p-8"
              style={{ background: TINT.slate }}
            >
              <ServiceIcon name={rel.icon} accent={getServiceAccent(rel.slug)} />
              <span className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-[#f3f5fa]">{rel.name}</span>
              <span className="mt-2 text-[14.5px] leading-[1.6] text-[#aeb5c0]">{rel.tagline}</span>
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
  const accent = getServiceAccent(slug);
  const path = `/services/${slug}/${subSlug}`;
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
        url: `https://heydots.com${path}`,
        provider: { '@type': 'Organization', name: 'HeyDots', url: 'https://heydots.com' },
      },
      faqSchema(sub.faqs),
    ],
    [service, sub, slug, path]
  );
  usePageMeta({ title: `${sub.name} | HeyDots`, description: sub.blurb, canonicalPath: path, jsonLd });

  return (
    <>
      <PageTop
        onNavigate={onNavigate}
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.name, to: `/services/${slug}` },
          { label: sub.name },
        ]}
      />

      <header className={`${CONTAINER} pb-12 pt-12 text-center sm:pt-16`}>
        <Reveal>
          <HighlightHeadline lines={sub.headline} accent={accent} className="mx-auto max-w-[900px]" />
          <p className="mx-auto mt-6 max-w-[620px] text-[16.5px] leading-[1.65] text-[#c5ccd8]">{sub.blurb}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <BookCallCta />
            <button type="button" onClick={() => onOpenContact(sub.name)} className="aph-btn-secondary">
              Ask a question
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-14 max-w-[820px]">
          <ArtifactView artifact={SERVICE_ARTIFACTS[subSlug]} accent={accent} />
        </Reveal>
      </header>

      <section className={`${SECTION} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <Reveal className="lg:col-span-7">
          <h2 className="text-[13.5px] text-[#aeb5c0]">Why it matters</h2>
          <p
            className="mt-3 font-medium leading-[1.4] tracking-[-0.02em] text-[#edf0f5]"
            style={{ fontSize: 'clamp(1.25rem, 2.3vw, 1.65rem)' }}
          >
            {sub.problemSummary}
          </p>
        </Reveal>
        <Reveal delay={0.08} className="space-y-7 lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-10">
          <div>
            <h3 className="text-[16px] font-medium text-[#f3f5fa]">Who it is for</h3>
            <p className="mt-1.5 text-[15px] leading-[1.65] text-[#aeb5c0]">{sub.buyer}</p>
          </div>
          <div>
            <h3 className="text-[16px] font-medium text-[#f3f5fa]">What you end up with</h3>
            <p className="mt-1.5 text-[15px] leading-[1.65] text-[#aeb5c0]">{sub.outcome}</p>
          </div>
        </Reveal>
      </section>

      <section className={SECTION}>
        <SectionHead title="What we deliver" />
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {sub.deliverables.map((d, i) => (
            <Reveal key={d.title} delay={(i % 2) * 0.06} className="h-full">
              <div className="h-full rounded-[28px] p-7 sm:p-10" style={{ background: TINTS[i % 4] }}>
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-[14px]" style={FILLS[i % 4]}>
                <Check size={20} strokeWidth={2.6} />
              </span>
              <h3 className="mt-7 text-[23px] font-medium tracking-[-0.02em] text-[#f3f5fa]">{d.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.65] text-[#d5dce6]">{d.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <WithWithout compare={SERVICE_COMPARISONS[slug]} />
      <Playbook service={service} title={`How ${service.name} runs over 90 days`} />
      <Signals signals={SERVICE_SIGNALS[slug]} />
      <PriceStrip
        name={sub.name}
        paidAds={slug === 'paid-ads'}
        onNavigate={onNavigate}
        onOpenContact={onOpenContact}
      />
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
