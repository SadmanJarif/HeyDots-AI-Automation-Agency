import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_INDEX } from '../../data/serviceIndex';
import { TOOL_PAGES } from '../../data/toolPages';
import { TOOLS, getTool, toolPath, type ToolInfo } from '../../data/tools';
import { SITE_URL, usePageMeta } from '../../lib/usePageMeta';
import { PageHero } from '../PageHero';
import { PixelTile } from '../PixelIcon';
import { BookCallCta, CONTAINER, FaqList, GLOW, PANEL, Reveal, RouteLink, SectionHead, breadcrumbSchema, faqSchema, type Navigate } from '../services/shared';
import { ToolPanel } from './ToolViews';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

const ToolCard: React.FC<{ t: ToolInfo; onNavigate: Navigate }> = ({ t, onNavigate }) => (
  <RouteLink to={toolPath(t.slug)} onNavigate={onNavigate} className="group flex h-full flex-col rounded-panel border border-white/15 bg-surface p-7 transition-colors hover:border-[#8b7bff] hover:bg-raised focus-visible:outline-2 focus-visible:outline-[#c4b5fd]">
    <PixelTile name={t.icon} accent={t.accent} size={56} />
    <span className="display mt-7 text-[31px]">{t.hook}</span>
    <span className="mt-2.5 text-[16px] leading-[1.6] text-soft">{t.blurb}</span>
    <span className="mt-auto flex items-center gap-2 pt-6 text-[16px] font-medium text-lilac">{t.name}, {t.time} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></span>
  </RouteLink>
);

const Hub: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Free tools', path: '/free-tools' }]),
      { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free AI search and marketing tools', itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: SITE_URL + toolPath(t.slug) })) },
    ],
    []
  );
  usePageMeta({
    title: 'Free AI Search, SEO and Growth Tools | HeyDots',
    description: 'Nine free tools: check if AI can read your site, build buyer questions, preview search results and plan your numbers. No sign-up, no email.',
    canonicalPath: '/free-tools',
    jsonLd,
  });
  return (
    <>
      <PageHero onNavigate={onNavigate} trail={[{ label: 'Home', to: '/' }, { label: 'Free tools' }]} lines={['Useful first.', 'Sales call later.']} body="Nine small tools we built for our own work. No sign-up and no email. Start with the check most people run first." seed={6120} visual={<ToolPanel slug="ai-readiness-check" />} />
      <section className={SECTION}>
        <SectionHead title="One for every part of the job" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.slice(1).map((t, i) => <li key={t.slug}><Reveal delay={(i % 4) * 0.05} className="h-full"><ToolCard t={t} onNavigate={onNavigate} /></Reveal></li>)}
        </ul>
      </section>
    </>
  );
};

const Tool: React.FC<{ tool: ToolInfo; onNavigate: Navigate }> = ({ tool, onNavigate }) => {
  const copy = TOOL_PAGES[tool.slug];
  const path = toolPath(tool.slug);
  const service = SERVICE_INDEX.find((s) => s.slug === tool.service)!;
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Free tools', path: '/free-tools' }, { label: tool.name, path }]),
      { '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.name, url: SITE_URL + path, description: copy.description, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, provider: { '@id': `${SITE_URL}/#organization` } },
      faqSchema(copy.faqs),
    ],
    [tool, path, copy]
  );
  usePageMeta({ title: copy.title, description: copy.description, canonicalPath: path, jsonLd, image: `/assets/social/${tool.slug}.jpg` });
  return (
    <>
      <PageHero onNavigate={onNavigate} trail={[{ label: 'Home', to: '/' }, { label: 'Free tools', to: '/free-tools' }, { label: tool.name }]} lines={copy.lines} body={tool.blurb} seed={6200 + tool.slug.length * 37} visual={<ToolPanel slug={tool.slug} />} />

      <section className={SECTION}>
        <SectionHead title="How to use it" />
        <ol className="mt-9 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {copy.how.map((h, i) => (
            <li key={h}><Reveal delay={i * 0.06} className="border-t-[3px] border-lilac pt-5"><span aria-hidden="true" className="display text-[44px]">{i + 1}</span><p className="mt-2 text-[17.5px] leading-[1.5] text-white">{h}</p></Reveal></li>
          ))}
        </ol>
      </section>

      <section className={`${SECTION} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <SectionHead title={copy.aboutTitle} />
        <Reveal className="space-y-5 text-[17.5px] leading-[1.7] text-soft">
          {copy.about.map((p) => <p key={p}>{p}</p>)}
          <p><RouteLink to={copy.guide.to} onNavigate={onNavigate} className="font-medium text-lilac underline underline-offset-4 hover:text-white">{copy.guide.label}</RouteLink></p>
        </Reveal>
      </section>

      <section className={SECTION}>
        <SectionHead title="Three things that help most" />
        <ul className="mt-9 grid gap-5 md:grid-cols-3">
          {copy.tips.map((t, i) => <li key={t.title}><Reveal delay={i * 0.06} className="h-full"><div className="h-full rounded-panel border border-white/15 bg-surface p-7 sm:p-8"><h3 className="text-[22px] font-medium tracking-[-0.025em] text-white">{t.title}</h3><p className="mt-3 text-[16.5px] leading-[1.6] text-soft">{t.body}</p></div></Reveal></li>)}
        </ul>
      </section>

      <section className={`${CONTAINER} py-6`}>
        <div className={`${PANEL} flex flex-wrap items-center justify-between gap-8 border border-[#8b7bff]/60 p-7 sm:p-12`} style={{ background: GLOW.violet }}>
          <div className="max-w-[620px]"><h2 className="display text-[clamp(2.1rem,4vw,3.2rem)]">Want us to do the fixing?</h2><p className="mt-3 text-[17px] leading-[1.6] text-[#e4deff]">{service.name}: {service.tagline[0].toLowerCase() + service.tagline.slice(1)}. On a 30-minute call, a founder looks at your case and tells you what they would do first.</p></div>
          <div className="flex flex-wrap gap-3"><BookCallCta /><RouteLink to={`/services/${service.slug}`} onNavigate={onNavigate} className="aph-btn-secondary">See the service</RouteLink></div>
        </div>
      </section>

      <section className={`${SECTION} grid items-start gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
        <SectionHead title="Questions about this tool" />
        <FaqList items={copy.faqs} />
      </section>

      <section className={SECTION}>
        <SectionHead title="More free tools" />
        <ul className="mt-9 grid gap-5 md:grid-cols-3">
          {TOOLS.filter((t) => t.slug !== tool.slug).sort((a, b) => Number(b.service === tool.service) - Number(a.service === tool.service)).slice(0, 3).map((t) => <li key={t.slug}><ToolCard t={t} onNavigate={onNavigate} /></li>)}
        </ul>
      </section>
    </>
  );
};

const ToolsPage: React.FC<{ slug?: string; onNavigate: Navigate }> = ({ slug, onNavigate }) => {
  const tool = slug ? getTool(slug) : undefined;
  return tool ? <Tool tool={tool} onNavigate={onNavigate} /> : <Hub onNavigate={onNavigate} />;
};

export default ToolsPage;
