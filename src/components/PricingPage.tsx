import React, { useMemo, useState } from 'react';
import { BarChart3, Bot, Check, FileText, KeyRound, ListChecks, MessagesSquare, Minus, ScanSearch, Wrench, X } from 'lucide-react';
import { PLANS } from '../data/plans';
import { SERVICES_DATA } from '../data/servicesData';
import { SITE_URL, usePageMeta } from '../lib/usePageMeta';
import { ComparisonSection } from './ComparisonAndTransformationSection';
import { BreakEven } from './BreakEven';
import { MonthStatement } from './MonthStatement';
import { PageHero } from './PageHero';
import { PlanCards } from './PlanCards';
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
} from './services/shared';

const GOALS = [
  { label: 'Get recommended by AI', plan: 'AEO/GEO Growth' },
  { label: 'Win a crowded category', plan: 'AEO/GEO Scale' },
  { label: 'Own the whole category', plan: 'AEO/GEO Dominate' },
  { label: 'Automate one process', plan: 'AI Agent Build' },
];

const MATRIX: { label: string; note?: string; values: (string | boolean)[] }[] = [
  { label: 'Price', values: ['$5,000 a month', '$7,500 a month', '$9,500 a month', 'From $3,000 one time'] },
  { label: 'Term', values: ['90-day first term, then month to month', '90-day first term, then month to month', '90-day first term, then month to month', 'One-time project'] },
  { label: 'Finished pages', values: ['6 a month', '9 a month', '12 a month', false] },
  { label: 'Buyer questions tracked', note: 'In five AI engines', values: ['25', '45', '75', false] },
  { label: 'AEO/GEO, SEO and content', values: ['Shipped weekly', 'More pages, markets or a second brand', 'Full category coverage', false] },
  { label: 'Google Business Profile management', note: 'Part of SEO', values: ['1 location', 'Up to 3 locations', 'Up to 5 locations', false] },
  { label: 'Monthly report and next steps', values: [true, true, true, false] },
  { label: 'Digital PR and authority content', values: [false, '20 publications contacted a month', '40 publications contacted a month', false] },
  { label: 'AI agents and automation', values: [false, '1 build every 90 days', '2 builds every 90 days', 'One custom build'] },
  { label: 'Community contributions', values: [false, '4 a month', '8 a month', false] },
  { label: 'Written updates', values: ['Every week', 'Every week', 'Every week', 'Every week during the build'] },
  { label: 'Strategy calls', values: ['Monthly', 'Every two weeks', 'Weekly', 'As the build needs'] },
  { label: 'Delivery', values: ['Weekly', 'Weekly', 'Priority', 'Date agreed up front'] },
  { label: 'Testing and documentation', values: [true, true, true, true] },
  { label: 'You own the code, content and accounts', values: [true, true, true, true] },
];

const INSIDE = [
  { icon: ScanSearch, title: 'A full audit first', body: 'What five AI engines say about you, what blocks your site, and who is named instead.' },
  { icon: ListChecks, title: 'A written 90-day plan', body: 'Pages, dates and owners, agreed before the work begins.' },
  { icon: FileText, title: 'Finished pages', body: 'Researched, written, designed and published. Not briefs for someone else to finish.' },
  { icon: Wrench, title: 'Technical work done for you', body: 'Schema, speed, structure and crawler access, fixed in your site.' },
  { icon: BarChart3, title: 'Reports you can use', body: 'What changed, what did not, and what we do next. In plain words.' },
  { icon: MessagesSquare, title: 'A direct line', body: 'A shared Slack channel, and founders on your calls.' },
  { icon: Bot, title: 'AI doing the slow parts', body: 'Our own agents run the checks and research, so your budget goes into the work.' },
  { icon: KeyRound, title: 'Everything is yours', body: 'You own the code, content and accounts from the first day.' },
];

const START = [
  { when: 'Day 1', title: 'We agree the mix', body: 'Which services come first, and what a good result looks like.' },
  { when: 'Week 2', title: 'You see the audit', body: 'Your starting point, the gaps, and the plan for 90 days.' },
  { when: 'Week 3', title: 'Work goes live', body: 'The first fixes and pages are published, then more each week.' },
  { when: 'Day 90', title: 'You decide', body: 'We compare the answers with day one. After that it is month to month.' },
];

const CONTROL = [
  { title: 'You approve the plan', body: 'Every month starts with a short list of pages, fixes and dates. Nothing begins without your yes.' },
  { title: 'We do the work', body: 'We write, build and publish it. Your part is quick answers and approvals.' },
  { title: 'You see it every week', body: 'A written update with links to what went live, so you can check each item yourself.' },
  { title: 'Effort goes where it is needed', body: 'We score access, content, facts and outside sources, then work on the weakest one next.' },
];

const ON_CALL = [
  'Who AI names today when your buyers ask',
  'The two or three gaps we would close first',
  'Which plan fits, or an honest no if none does',
  'What the first 90 days would look like',
];

const QUOTED = ['Software', 'SaaS products', 'CRM work', 'Websites', 'Bundles'];

const GOOD_FIT = [
  'People already pay for what you sell',
  'Buyers compare options before they talk to you',
  'Someone can approve work within a few days',
  'You can give it 90 days before you judge it',
];
const NOT_FIT = [
  'You need a promised ranking or AI mention',
  'You are still testing whether anyone wants the product',
  'You only want an automated report',
  'Results have to arrive in the first two weeks',
];

const FAQS = [
  { question: 'Do I get every service for $5,000 a month?', answer: 'No. Growth covers AEO/GEO, SEO, content and one Google Business Profile, in the amounts listed on this page. Scale and Dominate add more services. We agree the priorities with you on the call.' },
  { question: 'Why does it cost more than a tool or a freelancer?', answer: 'A tool tells you what is wrong, and a freelancer usually covers one skill. Here one price covers research, writing, design, technical work, tracking and reporting, all finished for you and led by the founders.' },
  { question: 'What counts as a finished page?', answer: 'A page that is researched, written, designed, checked and live on your site, with one round of changes included. It can be a new page or a full rewrite of an old one. An outline or a draft does not count.' },
  { question: 'Can we swap one kind of work for another?', answer: 'Yes. If you do not need a Google Business Profile, for example, we agree on other work of similar size at the start of the month.' },
  { question: 'Can I start small and move up?', answer: 'Yes. You can start with one AI Agent Build, from $3,000 one time, or with AEO/GEO Growth at $5,000 a month. You can move to a larger plan when you need more.' },
  { question: 'What happens after the first 90 days?', answer: 'We compare the results with your starting point and agree what to do next. From then on the plan runs month to month.' },
  { question: 'Can you guarantee results?', answer: 'No. AI engines and Google make their own decisions. We commit to the work, the schedule and honest reporting.' },
  { question: 'Who owns what you build?', answer: 'You own the code, content and accounts, along with every workflow we build.' },
  { question: 'What about software, SaaS, CRM or website projects?', answer: 'These differ too much for a fixed price, so they are quoted on a call. The same goes for bundles.' },
];

const Value: React.FC<{ v: string | boolean }> = ({ v }) =>
  typeof v === 'string' ? (
    <>{v}</>
  ) : v ? (
    <>
      <Check size={20} strokeWidth={2.6} aria-hidden="true" className="text-[#c4b5fd]" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <Minus size={20} aria-hidden="true" className="text-[#6f7890]" />
      <span className="sr-only">Not included</span>
    </>
  );

export const PricingPage: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const [pick, setPick] = useState<string | null>(null);
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Pricing', path: '/pricing' }]),
      {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: 'HeyDots plans',
        url: `${SITE_URL}/pricing`,
        itemListElement: PLANS.map((p) => ({
          '@type': 'Offer',
          name: p.name,
          description: `${p.summary} ${p.term}.`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            [p.prefix ? 'minPrice' : 'price']: p.price.replace(/[^0-9]/g, ''),
            priceCurrency: 'USD',
            ...(p.prefix ? {} : { unitText: 'MONTH' }),
          },
        })),
      },
      faqSchema(FAQS),
    ],
    []
  );
  usePageMeta({
    title: 'Pricing: AEO/GEO Plans from $5,000 a Month | HeyDots',
    description:
      'AEO/GEO Growth $5,000, Scale $7,500 and Dominate $9,500 a month with a 90-day first term. Custom AI agent builds from $3,000 one time.',
    canonicalPath: '/pricing',
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Pricing' }]}
        lines={['Serious work,', 'clearly priced.']}
        body="Three plans to become the name AI recommends, and one price for a single AI agent. What do you want to do?"
        seed={24601}
        visual={
          <>
            <div role="group" aria-label="What do you want to do?" className="mb-6 flex flex-wrap justify-center gap-2">
              {GOALS.map((g) => (
                <button
                  key={g.plan}
                  type="button"
                  aria-pressed={pick === g.plan}
                  onClick={() => setPick(pick === g.plan ? null : g.plan)}
                  className={`min-h-[48px] cursor-pointer rounded-full border px-5 text-[15.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    pick === g.plan ? 'border-white bg-white text-[#0620bd]' : 'border-white/35 bg-[#03104f] text-white hover:bg-[#0a1f86]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <p role="status" className="sr-only">
              {pick ? `Best match: ${pick}` : ''}
            </p>
            <PlanCards pick={pick} />
          </>
        }
      />

      <BreakEven />

      <MonthStatement />

      <section className={`${CONTAINER} py-16 sm:py-24`}>
        <SplitHead
          title="What is inside every monthly plan"
          body="You are paying for finished work, not advice. This is what you get before we add anything from Scale or Dominate."
        />
        <ul className="mt-12 grid overflow-hidden rounded-panel border border-white/12 bg-[#0b0e19] sm:grid-cols-2 lg:grid-cols-4">
          {INSIDE.map((x, i) => (
            <li
              key={x.title}
              className={`border-white/12 p-7 sm:p-8 ${i ? 'border-t' : ''} ${i < 2 ? 'sm:border-t-0' : ''} ${i < 4 ? 'lg:border-t-0' : ''} ${i % 2 ? 'sm:border-l' : ''} ${i % 4 ? 'lg:border-l' : ''}`}
            >
              <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-inner" style={FILL.violet}>
                <x.icon size={24} />
              </span>
              <h3 className="mt-9 text-[21px] font-medium leading-[1.2] tracking-[-0.03em] text-white">{x.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-soft">{x.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${CONTAINER} pb-16 sm:pb-24`}>
        <div className={`${PANEL} grid border border-[#7ea4ff]/50 p-7 sm:p-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:p-16`} style={{ background: 'radial-gradient(90% 120% at 0% 0%,#3d5cff,#0523cc 50%,#03158a)' }}>
          <h2 className="aph-serif-title text-[48px] sm:text-[72px]" style={{ lineHeight: 0.96, textWrap: 'balance' }}>
            You always know where the money goes.
          </h2>
          <ol className="mt-10 lg:mt-0">
            {CONTROL.map((c, i) => (
              <li key={c.title} className="grid grid-cols-[44px_1fr] gap-4 border-t border-white/30 py-6 last:pb-0 lg:first:border-t-0 lg:first:pt-0">
                <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-control bg-white text-[17px] font-semibold text-[#0620bd]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-white">{c.title}</h3>
                  <p className="mt-1.5 text-[16.5px] leading-[1.55] text-[#e1e8ff]">{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${CONTAINER} pb-16 sm:pb-24`}>
        <SectionHead title="Compare the plans" />
        <Reveal className="mt-10">
          <div
            role="region"
            aria-label="Plan comparison"
            tabIndex={0}
            data-lenis-prevent-horizontal
            className="overflow-x-auto rounded-panel border border-white/12 bg-[#0b0e19] focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
          >
            <table className="w-full min-w-[980px] border-collapse text-left text-[16px] leading-[1.45]">
              <thead>
                <tr>
                  <td className="w-[22%] p-6" />
                  {PLANS.map((p, i) => (
                    <th key={p.name} scope="col" className={`p-6 align-bottom text-[18.5px] font-medium tracking-[-0.02em] text-white ${i === 1 ? 'bg-[#1d1654]' : ''}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row) => (
                  <tr key={row.label} className="border-t border-white/10 align-top">
                    <th scope="row" className="p-6 font-medium text-white">
                      {row.label}
                      {row.note && <span className="mt-1 block text-[14.5px] font-normal text-dim">{row.note}</span>}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`p-6 text-soft ${i === 1 ? 'bg-[#1d1654]' : ''}`}>
                        <Value v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal className="mt-5">
          <div className="flex flex-col gap-6 rounded-panel p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between" style={FILL.violet}>
            <div>
              <h3 className="text-[25px] font-medium leading-[1.15] tracking-[-0.035em] sm:text-[31px]">Bigger builds are quoted on a call</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {QUOTED.map((q) => (
                  <li key={q} className="rounded-full bg-[#1b1147]/12 px-4 py-2 text-[16px] font-medium">
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <BookCallCta />
          </div>
        </Reveal>
      </section>

      <section className={`${CONTAINER} pb-16 sm:pb-24`}>
        <SectionHead title="Your first 90 days" align="center" />
        <ol className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {START.map((s, i) => (
            <li key={s.when}>
              <Reveal delay={i * 0.06} className="h-full">
                <div
                  className="flex h-full min-h-[280px] flex-col rounded-panel border border-white/12 p-7"
                  style={{ background: i === 3 ? GLOW.violet : [TINT.slate, '#121638', '#171848'][i] }}
                >
                  <span className="aph-serif-title text-[44px]" style={{ lineHeight: 1 }}>
                    {s.when}
                  </span>
                  <h3 className="mt-auto pt-12 text-[22px] font-medium tracking-[-0.03em] text-white">{s.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.6] text-[#e3e7f5]">{s.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className={CONTAINER}>
        <SectionHead title="The six services in the mix" body="We agree with you which ones come first." />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((x) => (
            <li key={x.slug}>
              <RouteLink
                to={`/services/${x.slug}`}
                onNavigate={onNavigate}
                className="flex h-full min-h-[150px] flex-col justify-between rounded-card border border-white/10 bg-[#0d1129] p-5 transition-colors hover:border-[#a78bfa] focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
              >
                <ServiceIcon name={x.icon} />
                <span className="mt-6 text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">{x.name}</span>
              </RouteLink>
            </li>
          ))}
          <li className="flex min-h-[110px] flex-col justify-center gap-1 rounded-card p-5 sm:col-span-2 lg:col-span-3 lg:px-7 text-[18px] font-medium leading-[1.25] tracking-[-0.02em]" style={FILL.cobalt}>
            <span>Most teams start with two</span>
            <span className="text-[15.5px] font-normal leading-[1.45]">You can change the mix as you learn.</span>
          </li>
        </ul>
      </section>

      <section className={`${CONTAINER} py-16 sm:py-24`}>
        <SectionHead title="Is this a good fit?" align="center" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { title: 'We can help if', items: GOOD_FIT, ok: true },
            { title: 'Look elsewhere if', items: NOT_FIT, ok: false },
          ].map((col) => (
            <Reveal key={col.title} className="h-full">
              <div
                className={`${PANEL} h-full border p-7 sm:p-12 ${col.ok ? 'border-[#7ea4ff]/50' : 'border-white/10 bg-[#0d1129]'}`}
                style={col.ok ? { background: GLOW.cobalt } : undefined}
              >
                <h3 className="text-[28px] font-medium tracking-[-0.035em] text-white">{col.title}</h3>
                <ul className="mt-7 space-y-4">
                  {col.items.map((t) => (
                    <li key={t} className="flex gap-3.5 text-[16.5px] leading-[1.5] text-white">
                      {col.ok ? (
                        <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
                      ) : (
                        <X size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-[#fda4af]" />
                      )}
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${CONTAINER} pb-4`}>
        <div className={`${PANEL} grid gap-9 bg-[#f6f6fe] p-7 text-[#14172b] sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-16`}>
          <div>
            <h2 className="aph-serif-title text-[46px] sm:text-[68px]" style={{ lineHeight: 0.96, color: 'inherit', textShadow: 'none', textWrap: 'balance' }}>
              What you get from the first call
            </h2>
            <p className="mt-5 text-[17px] leading-[1.6] text-[#41475f]">30 minutes with a founder. You leave with something useful, even if we do not work together.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <BookCallCta />
              <RouteLink
                to="/case-studies"
                onNavigate={onNavigate}
                className="inline-flex min-h-[50px] items-center rounded-[14px] border border-[#14172b]/25 px-5 text-[16px] font-semibold text-[#14172b] transition-colors hover:bg-[#14172b]/5"
              >
                See case studies
              </RouteLink>
            </div>
          </div>
          <ul>
            {ON_CALL.map((t) => (
              <li key={t} className="flex gap-4 border-t border-[#14172b]/20 py-5 text-[18.5px] font-medium leading-[1.4] first:border-t-0">
                <Check size={22} strokeWidth={2.6} aria-hidden="true" className="mt-0.5 shrink-0 text-[#5b3df5]" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ComparisonSection />

      <section className={`${CONTAINER} grid gap-10 py-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
        <div>
          <SectionHead title="Pricing questions" />
          <div className="mt-7">
            <BookCallCta />
          </div>
        </div>
        <Reveal>
          <FaqList items={FAQS} />
        </Reveal>
      </section>
    </>
  );
};
