import React, { useMemo } from 'react';
import { Check, Minus, X } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { getServiceAccent } from '../data/serviceVisuals';
import { ComparisonSection, TransformationSection } from './ComparisonAndTransformationSection';
import { usePageMeta } from '../lib/usePageMeta';
import {
  BookCallCta,
  CARD,
  CONTAINER,
  FaqList,
  HighlightHeadline,
  PageTop,
  Reveal,
  RouteLink,
  SectionHead,
  breadcrumbSchema,
  faqSchema,
  type Navigate,
} from './services/shared';

interface Plan {
  name: string;
  price: string;
  prefix?: string;
  period: string;
  summary: string;
  features: string[];
  bestFor: string;
  featured?: boolean;
}

export const PLANS: Plan[] = [
  {
    name: 'Essential Automation',
    price: '$499',
    period: 'one time',
    summary: 'Take one or two repetitive tasks off your team.',
    features: ['1–2 basic automations', 'Light chatbot', 'Integration with 1 tool', 'Workflow testing', '1 revision', 'Email support'],
    bestFor: 'Small teams trying automation for the first time',
  },
  {
    name: 'Advanced AI Build',
    price: '$1,500',
    period: 'one time',
    summary: 'A custom AI agent connected to the tools you use.',
    features: ['Custom AI agent', 'Multi-tool integrations', 'Automated workflows', 'Full testing and optimization', 'Documentation', '2 revisions'],
    bestFor: 'Teams with one clear process to hand over',
  },
  {
    name: 'Growth System',
    prefix: 'From',
    price: '$5,000',
    period: 'a month',
    summary: 'Our team runs your growth, across the services you need.',
    features: [
      'AEO/GEO, SEO and content',
      'Product marketing and GTM',
      'AI agents and automation',
      'ChatGPT Ads and Reddit Ads management',
      'New work shipped every week',
      'Written 90-day plan before you commit',
    ],
    bestFor: 'B2B and SaaS companies that need steady pipeline',
    featured: true,
  },
  {
    name: 'Custom',
    price: 'Let’s talk',
    period: '',
    summary: 'For several brands, larger builds or special requirements.',
    features: ['Everything in Growth System', 'Several brands or markets', 'Custom integrations', 'NDA and DPA available', 'Scope and price agreed up front'],
    bestFor: 'Larger companies and complex systems',
  },
];

const MATRIX: { label: string; note?: string; values: (string | boolean)[] }[] = [
  { label: 'Billing', values: ['One time', 'One time', 'Monthly', 'Agreed up front'] },
  { label: 'First term', values: ['None', 'None', '90 days', 'Agreed up front'] },
  { label: 'AI and automation', values: ['1–2 basic automations', 'Custom AI agent', 'Ongoing builds', 'Custom systems'] },
  { label: 'Tool integrations', values: ['1 tool', 'Several tools', 'Several tools', 'Custom'] },
  { label: 'Revisions', values: ['1', '2', 'Weekly updates', 'Agreed up front'] },
  { label: 'Testing before launch', values: [true, true, true, true] },
  { label: 'AEO/GEO and SEO', values: [false, false, true, true] },
  { label: 'Content and product marketing', values: [false, false, true, true] },
  { label: 'GTM strategy and agents', values: [false, false, true, true] },
  { label: 'Paid ads management', note: 'Ad spend is paid to the platform', values: [false, false, true, true] },
  { label: 'You own the code and workflows', values: [true, true, true, true] },
];

const GOOD_FIT = [
  'You have a product or service people already pay for',
  'Buyers compare options before they talk to you',
  'Someone on your team can approve work within a few days',
  'You can commit to 90 days before judging the result',
];

const NOT_FIT = [
  'You need guaranteed rankings or AI recommendations',
  'You are still testing whether anyone wants the product',
  'You only want an automated audit PDF',
  'Results have to arrive in the first two weeks',
];

const FAQS = [
  { question: 'Is ad spend included?', answer: 'No. You pay ChatGPT Ads or Reddit Ads directly, from your own account. Our fee covers strategy, creative, landing pages, tracking and management.' },
  { question: 'Do I get every service for $5,000 a month?', answer: 'You can use any of them, but not all at full volume. On the call we agree which services will help you most in the first 90 days, and put that in a written plan with the price.' },
  { question: 'Can I start small and move up?', answer: 'Yes. Many teams can start with a one-time automation. If you want ongoing help later, we build on what is already in place.' },
  { question: 'What happens after the first 90 days?', answer: 'We review what worked, what did not, and what we would do next. Then you decide whether to continue.' },
  { question: 'Can you guarantee results?', answer: 'No. Google, AI engines and ad platforms make their own decisions, and nobody can promise a position in them. We commit to the work, the schedule and honest reporting.' },
  { question: 'Who owns what you build?', answer: 'You do. Code, workflows, content and ad accounts all belong to you.' },
];

const Value: React.FC<{ v: string | boolean }> = ({ v }) =>
  typeof v === 'string' ? (
    <>{v}</>
  ) : v ? (
    <>
      <Check size={18} aria-hidden="true" className="text-[#a78bfa]" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <Minus size={18} aria-hidden="true" className="text-[#858b94]" />
      <span className="sr-only">Not included</span>
    </>
  );

export const PlanCards: React.FC<{ onOpenContact: (plan?: string) => void }> = ({ onOpenContact }) => (
  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
    {PLANS.map((p, i) => (
      <Reveal key={p.name} delay={i * 0.05} className="h-full">
        <article
          className={`flex h-full flex-col rounded-[28px] border p-6 sm:p-7 ${
            p.featured ? 'border-[#a78bfa]/70' : 'border-[#858b94]/20 bg-clavion-card'
          }`}
          style={p.featured ? { background: 'linear-gradient(180deg, #2b1d66 0%, #0f1122 70%)' } : undefined}
        >
          <h3 className="text-[18px] font-medium text-[#f3f5fa]">{p.name}</h3>
          <p className="mt-4 min-h-[60px] text-white">
            <span className="block h-[20px] text-[14px] text-[#c5ccd8]">{p.prefix}</span>
            <span className="text-[38px] font-medium leading-none tracking-[-0.04em]">{p.price}</span>{' '}
            <span className="whitespace-nowrap text-[14.5px] text-[#c5ccd8]">{p.period}</span>
          </p>
          <p className="mt-4 text-[14.5px] leading-[1.55] text-[#c5ccd8]">{p.summary}</p>
          <ul className="mt-6 flex-1 space-y-3 border-t border-white/12 pt-6">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[14.5px] leading-[1.45] text-[#edf0f5]">
                <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#a78bfa]" />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13.5px] leading-[1.5] text-[#aeb5c0]">Best for: {p.bestFor}</p>
          <button
            type="button"
            onClick={() => onOpenContact(p.name)}
            aria-label={`Get started with ${p.name}`}
            className={`mt-5 w-full ${p.featured ? 'aph-btn-primary' : 'aph-btn-secondary'}`}
          >
            {p.name === 'Custom' ? 'Talk to us' : 'Get started'}
          </button>
        </article>
      </Reveal>
    ))}
  </div>
);

export const PricingPage: React.FC<{ onNavigate: Navigate; onOpenContact: (plan?: string) => void }> = ({
  onNavigate,
  onOpenContact,
}) => {
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Pricing', path: '/pricing' },
      ]),
      faqSchema(FAQS),
    ],
    []
  );
  usePageMeta({
    title: 'Pricing: AI Automation & Growth Plans | HeyDots',
    description:
      'One-time AI automation from $499, custom AI agents at $1,500, and a done-for-you growth system from $5,000/month. See exactly what each plan includes.',
    canonicalPath: '/pricing',
    jsonLd,
  });

  return (
    <>
      <PageTop onNavigate={onNavigate} trail={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]} />
      <header className={`${CONTAINER} pb-12 pt-12 text-center sm:pt-16`}>
        <Reveal>
          <HighlightHeadline
            lines={['Pay once for a build,', 'or monthly for growth.']}
            accent="#a78bfa"
            className="mx-auto max-w-[820px]"
          />
          <p className="mx-auto mt-6 max-w-[540px] text-[16.5px] leading-[1.6] text-[#c5ccd8]">
            Start with a single automation, or have our team run your search, content, ads and go-to-market.
          </p>
        </Reveal>
      </header>

      <section aria-label="Plans" className={CONTAINER}>
        <PlanCards onOpenContact={onOpenContact} />
      </section>

      <section className={`${CONTAINER} py-16 sm:py-24`}>
        <SectionHead title="Compare the plans" />
        <Reveal className="mt-9">
          <div
            role="region"
            aria-label="Plan comparison"
            tabIndex={0}
            className={`${CARD} overflow-x-auto focus-visible:outline-2 focus-visible:outline-[#c4b5fd]`}
          >
            <table className="w-full min-w-[820px] border-collapse text-left text-[14.5px]">
              <thead>
                <tr className="border-b border-white/12">
                  <td className="p-5" />
                  {PLANS.map((p) => (
                    <th
                      key={p.name}
                      scope="col"
                      className={`p-5 align-top font-medium text-[#f3f5fa] ${p.featured ? 'bg-[#a78bfa]/[0.13]' : ''}`}
                    >
                      {p.name}
                      <span className="mt-1 block text-[13.5px] font-normal text-[#aeb5c0]">
                        {[p.prefix, p.price, p.period].filter(Boolean).join(' ')}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row) => (
                  <tr key={row.label} className="border-b border-white/[0.07] last:border-0">
                    <th scope="row" className="p-5 font-normal text-[#edf0f5]">
                      {row.label}
                      {row.note && <span className="mt-0.5 block text-[13px] text-[#aeb5c0]">{row.note}</span>}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`p-5 text-[#c5ccd8] ${PLANS[i].featured ? 'bg-[#a78bfa]/[0.13]' : ''}`}>
                        <Value v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className={CONTAINER}>
        <SectionHead title="What the Growth System can cover" body="We pick the mix with you. Each service has its own page with the details." />
        <ul className="mt-9 grid gap-x-10 sm:grid-cols-2">
          {SERVICES_DATA.map((s) => (
            <li key={s.slug} className="border-t border-white/12">
              <RouteLink to={`/services/${s.slug}`} onNavigate={onNavigate} className="group flex min-h-[76px] items-center gap-4 py-4">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: getServiceAccent(s.slug) }}
                />
                <span>
                  <span className="block text-[17px] font-medium text-[#f3f5fa] group-hover:underline">{s.name}</span>
                  <span className="block text-[14px] text-[#aeb5c0]">{s.tagline}</span>
                </span>
              </RouteLink>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${CONTAINER} py-16 sm:py-24`}>
        <SectionHead title="Is this a good fit?" align="center" />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            { title: 'We can help if', items: GOOD_FIT, ok: true },
            { title: 'Look elsewhere if', items: NOT_FIT, ok: false },
          ].map((col) => (
            <Reveal key={col.title} className={`${CARD} p-7 sm:p-9`}>
              <h3 className="text-[21px] font-medium tracking-[-0.02em] text-[#f3f5fa]">{col.title}</h3>
              <ul className="mt-5 space-y-3.5">
                {col.items.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.5] text-[#c5ccd8]">
                    {col.ok ? (
                      <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#34d399]" />
                    ) : (
                      <X size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#fb7185]" />
                    )}
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <ComparisonSection />
      <TransformationSection onOpenContact={onOpenContact} />

      <section className={`${CONTAINER} grid gap-8 py-10 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-4">
          <SectionHead title="Pricing questions" />
          <div className="mt-6">
            <BookCallCta />
          </div>
        </div>
        <Reveal className="lg:col-span-8">
          <FaqList items={FAQS} />
        </Reveal>
      </section>
    </>
  );
};
