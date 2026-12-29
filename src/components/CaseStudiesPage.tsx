import React, { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CASE_STUDIES, CASE_STUDIES_NOINDEX, getCaseStudy, type CaseStudy } from '../data/caseStudies';
import { usePageMeta } from '../lib/usePageMeta';
import { PageHero } from './PageHero';
import {
  ArrowTile,
  BookCallCta,
  CONTAINER,
  FILL,
  GLOW,
  PANEL,
  Reveal,
  RouteLink,
  SectionHead,
  TINT,
  breadcrumbSchema,
  type Navigate,
} from './services/shared';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

export const CaseStudiesHubPage: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const jsonLd = useMemo(
    () => [breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Case studies', path: '/case-studies' }])],
    []
  );
  usePageMeta({
    title: 'Case Studies: Client Results & Write-Ups | HeyDots',
    description:
      'Client case studies from HeyDots showing the starting problem, what we shipped, and verified before-and-after results across AEO/GEO and AI agents.',
    canonicalPath: '/case-studies',
    noindex: CASE_STUDIES_NOINDEX,
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Case studies' }]}
        lines={['Client work,', 'measured honestly.']}
        body="Template ready for verified client write-ups (TODO: real data). This page stays noindex until real client numbers and quotes are published."
        seed={51903}
        compact
      >
        <BookCallCta />
        <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
          See pricing
        </RouteLink>
      </PageHero>

      <section className={SECTION}>
        <SectionHead
          label="Template preview"
          title="Case study structure"
          body="Every published write-up uses the same fields: client or industry, starting problem, what we did, before/after numbers, client quote, and date."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {CASE_STUDIES.map((cs) => (
            <li key={cs.slug}>
              <Reveal className="h-full">
                <RouteLink
                  to={`/case-studies/${cs.slug}`}
                  onNavigate={onNavigate}
                  className={`${PANEL} group flex h-full flex-col border border-white/15 bg-surface p-7 transition-colors hover:border-[#a78bfa] sm:p-9`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-lilac">
                    <span>{cs.industry}</span>
                    <span className="text-dim">{cs.date}</span>
                  </div>
                  <h3 className="display mt-4 text-[30px] sm:text-[36px]">{cs.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-soft">{cs.summary}</p>
                  <p className="mt-4 text-[14.5px] text-dim">Client: {cs.client}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15.5px] font-medium text-white">
                    Open case study template
                    <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </RouteLink>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

const CaseStudyArticle: React.FC<{ cs: CaseStudy; onNavigate: Navigate }> = ({ cs, onNavigate }) => {
  const path = `/case-studies/${cs.slug}`;
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Case studies', path: '/case-studies' },
        { label: cs.title, path },
      ]),
    ],
    [cs.title, path]
  );
  usePageMeta({
    title: 'Case Study Template: Client Results | HeyDots',
    description:
      'Case study template showing client or industry, starting problem, what HeyDots delivered, before-and-after metrics, client quote, and project date.',
    canonicalPath: path,
    noindex: CASE_STUDIES_NOINDEX,
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Case studies', to: '/case-studies' },
          { label: cs.client },
        ]}
        lines={['Case study', 'template.']}
        body={cs.summary}
        seed={52417}
        compact
      >
        <BookCallCta />
        <RouteLink to="/case-studies" onNavigate={onNavigate} className="aph-btn-secondary">
          All case studies
        </RouteLink>
      </PageHero>

      <article className={`${CONTAINER} space-y-10 py-14 sm:py-20`}>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Client / Industry', cs.client],
            ['Market', cs.industry],
            ['Services', cs.service],
            ['Date', cs.date],
          ].map(([k, v]) => (
            <div key={k} className="rounded-card border border-white/15 bg-surface p-6">
              <dt className="text-[13.5px] uppercase tracking-[0.08em] text-lilac">{k}</dt>
              <dd className="mt-2 text-[16.5px] font-medium leading-[1.45] text-white">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className={`${PANEL} border border-white/15 p-7 sm:p-10`} style={{ background: TINT.cobalt }}>
            <h2 className="display text-[36px]">The problem</h2>
            <p className="mt-4 text-[17px] leading-[1.7] text-soft">{cs.problem}</p>
          </section>

          <section className={`${PANEL} border border-white/15 p-7 sm:p-10`} style={{ background: TINT.violet }}>
            <h2 className="display text-[36px]">What we did</h2>
            <ul className="mt-5 space-y-3.5">
              {cs.whatWeDid.map((step) => (
                <li key={step} className="flex gap-3.5 text-[16.5px] leading-[1.6] text-[#e4e1f7]">
                  <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full" style={FILL.violet}>
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <SectionHead title="Results (before and after)" body="Replace these placeholders with verified numbers from client analytics and AI answer checks." />
          <div className="mt-8 overflow-x-auto rounded-panel border border-white/15 bg-[#0d1129]">
            <table className="w-full min-w-[540px] border-collapse text-left text-[16px]">
              <thead className="bg-white/[0.06] text-white">
                <tr>
                  <th scope="col" className="p-5 font-medium">Metric</th>
                  <th scope="col" className="p-5 font-medium">Before</th>
                  <th scope="col" className="p-5 font-medium">After</th>
                </tr>
              </thead>
              <tbody>
                {cs.results.map((r) => (
                  <tr key={r.metric} className="border-t border-white/10">
                    <td className="p-5 font-medium text-white">{r.metric}</td>
                    <td className="p-5 text-soft">{r.before}</td>
                    <td className="p-5 font-medium text-mint">{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <figure className={`${PANEL} border border-[#8b7bff]/50 p-7 sm:p-12`} style={{ background: GLOW.violet }}>
          <blockquote className="text-[24px] leading-[1.35] tracking-[-0.025em] text-white sm:text-[32px]">
            “{cs.quote.text}”
          </blockquote>
          <figcaption className="mt-6 text-[16px] text-[#e4deff]">{cs.quote.author}</figcaption>
        </figure>
      </article>
    </>
  );
};

export const CaseStudyDetailPage: React.FC<{ slug: string; onNavigate: Navigate }> = ({ slug, onNavigate }) => {
  const cs = getCaseStudy(slug);
  if (cs) return <CaseStudyArticle cs={cs} onNavigate={onNavigate} />;
  usePageMeta({
    title: 'Case Study Not Found | HeyDots',
    description: 'This case study does not exist yet. View all HeyDots case studies and templates.',
    canonicalPath: '/case-studies',
    noindex: true,
  });
  return (
    <section className={`${CONTAINER} grid min-h-[70vh] place-content-center text-center`}>
      <h1 className="aph-serif-title text-[52px]">Case study not found</h1>
      <div className="mt-8">
        <RouteLink to="/case-studies" onNavigate={onNavigate} className="aph-btn-primary gap-2">
          Back to case studies <ArrowTile />
        </RouteLink>
      </div>
    </section>
  );
};
