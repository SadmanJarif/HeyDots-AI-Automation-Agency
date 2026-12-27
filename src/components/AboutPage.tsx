import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Check } from 'lucide-react';
import sadman from '../assets/sadman.jpg';
import hasin from '../assets/hasin.jpg';
import { SERVICES_DATA } from '../data/servicesData';
import { SITE_URL, usePageMeta } from '../lib/usePageMeta';
import { ENGINES, EngineIcon } from './home/engines';
import { PageHero } from './PageHero';
import {
  ArrowTile,
  BookCallCta,
  CONTAINER,
  PANEL,
  Reveal,
  RouteLink,
  SectionHead,
  ServiceIcon,
  SplitHead,
  breadcrumbSchema,
  type Navigate,
} from './services/shared';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

const FACTS = [
  { value: '2024', label: 'the year we started' },
  { value: '30+', label: 'clients so far' },
  { value: '8', label: 'services, one system' },
  { value: '5', label: 'AI engines we check' },
];

const FOUNDERS = [
  {
    photo: sadman,
    position: 'object-top',
    name: 'Sadman Jarif',
    role: 'Founder and Chief Executive Officer',
    title: 'Strategy and systems',
    body: [
      'Sadman Jarif founded HeyDots in 2024. He had seen companies lose deals because they could not respond quickly enough, even when their product was strong. Enquiries went cold overnight, and follow-ups were missed.',
      'He started the company to remove that dependency: sales should not rely on someone being awake. The first version was an AI system that answered, followed up and booked meetings.',
      'As Chief Executive Officer, he sets the direction of the company and leads client strategy and the design of the systems HeyDots delivers.',
    ],
  },
  {
    photo: hasin,
    position: 'object-top',
    name: 'Hasin Chowdhury',
    role: 'Co-founder and Chief Operating Officer',
    title: 'Operations and growth',
    body: [
      'Hasin Chowdhury is an entrepreneur whose work sits where technology, AI and business meet. He is the co-founder and Chief Operating Officer of HeyDots, and the founder of Harrow Media.',
      'He has built and operated several businesses, with hands-on experience in entrepreneurship, growth and business development.',
      'At HeyDots he leads operations and is responsible for turning plans into finished, delivered work.',
    ],
  },
];

const PEOPLE = FOUNDERS.map((f) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: f.name,
  jobTitle: f.role,
  worksFor: { '@type': 'Organization', name: 'HeyDots', url: SITE_URL },
}));

const PROMISES = [
  { title: 'Honest expectations', body: 'No company controls what an AI engine or a search engine decides. We commit to the scope, the schedule and accurate reporting, and we state clearly what cannot be promised.' },
  { title: 'Client approval', body: 'Every page, message and automation is submitted for your approval before it goes live. We begin with read-only access and request more only when it is needed.' },
  { title: 'Full ownership', body: 'You own the code, content and accounts. This applies from the first day and continues if the engagement ends.' },
  { title: 'Human accountability', body: 'AI carries out the repetitive work. A person reviews the result and remains responsible for it.' },
  { title: 'Confidentiality', body: 'Non-disclosure and data processing agreements are available on request, before any sensitive information is shared.' },
];

const OVERVIEW = [
  { title: 'What we do', body: 'Buyers increasingly ask ChatGPT, Gemini, Claude, Perplexity and Google AI for a recommendation before they visit a website. HeyDots improves how those engines understand, describe and recommend a company. This work covers AEO/GEO, SEO and content.' },
  { title: 'Why we also build AI agents', body: 'Visibility has little value if enquiries go unanswered. We design AI agents that respond, qualify, book meetings and update business systems, with clear limits and a route to a person.' },
  { title: 'Who we work with', body: 'Our clients are mainly B2B and SaaS companies, along with service businesses that depend on a steady flow of enquiries. We have worked with more than 30 clients since 2024.' },
  { title: 'Our mission', body: 'To help good companies be found, be described accurately and answer every serious enquiry, without being held back by repetitive work.' },
];

const DETAILS: [string, string][] = [
  ['Company', 'HeyDots'],
  ['Founded', '2024'],
  ['Leadership', 'Sadman Jarif, Chief Executive Officer. Hasin Chowdhury, Chief Operating Officer.'],
  ['Services', 'AEO/GEO, SEO, Google Business Profile, Content & Authority, AI Agents & Automation, Paid Ads, Product Marketing, GTM Strategy & Agents'],
  ['AI engines monitored', 'ChatGPT, Gemini, Claude, Perplexity, Google AI Overviews'],
  ['Working model', 'Remote, serving clients worldwide'],
  ['Engagements', 'Monthly plans from $5,000 with a 90-day first term. AI agent builds from $3,000, one time.'],
  ['Response time', 'Within one business day'],
];

const STEPS = [
  { title: 'Assess', body: 'We interview the people involved, record what AI engines say about your company and review how work is handled today.', items: ['Interviews', 'AI answer check', 'Workflow review'] },
  { title: 'Plan', body: 'You receive a written plan that sets out scope, price and dates before any commitment is made.', items: ['90-day plan', 'Page list', 'Tool map'] },
  { title: 'Deliver', body: 'We write, build and connect the work, test it on real examples and report progress every week.', items: ['Weekly updates', 'Real tests', 'Team training'] },
  { title: 'Review', body: 'We repeat the first assessment, compare the results and agree the next priorities with you.', items: ['New checks', 'Clear reports', 'Next steps'] },
];

const FACT_LOOK: React.CSSProperties[] = [
  { background: '#c4b5fd', color: '#1b1147' },
  { background: '#0b0f22', color: '#fff', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.2)' },
  { background: 'linear-gradient(160deg,#1d1654,#5b3df5)', color: '#fff' },
  { background: '#f4f5fd', color: '#14172b' },
];

const OVERVIEW_LOOK: React.CSSProperties[] = [
  { background: 'radial-gradient(90% 120% at 100% 0%,#3d5cff,#0523cc 50%,#03158a)', color: '#fff', borderColor: 'rgba(169,189,255,.5)' },
  { background: '#a9bdff', color: '#0a1a5c', borderColor: 'transparent' },
  { background: '#f4f5fd', color: '#14172b', borderColor: 'transparent' },
  { background: 'linear-gradient(150deg,#120f2e,#3b25b5 70%,#7c5cf6)', color: '#fff', borderColor: 'rgba(167,139,250,.5)' },
];

const PRINCIPLE_LOOK = ['#101533', '#17184a', '#251c6b', '#3a28a0', '#4c33d6'];

const WORDS =
  'Buyers no longer search the way they did. They ask a machine who to trust, and they receive a few names. Our work is to make sure yours is one of them, and that every person it sends you gets an answer.'.split(' ');

const Word: React.FC<{ progress: MotionValue<number>; at: number; children: string }> = ({ progress, at, children }) => {
  const opacity = useTransform(progress, [at, at + 0.08], [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

/** The company statement, lit word by word as it is read. */
const Statement: React.FC = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  return (
    <section className={`${CONTAINER} py-24 sm:py-40`}>
      <p ref={ref} className="aph-serif-title mx-auto max-w-[1060px] text-[38px] sm:text-[72px]" style={{ lineHeight: 1.08 }}>
        {reduced ? WORDS.join(' ') : WORDS.map((w, i) => <Word key={i} progress={scrollYProgress} at={(i / WORDS.length) * 0.9}>{w}</Word>)}
      </p>
    </section>
  );
};

/** One stage of the skyline: every stage stands a little taller than the last. */
const Tower: React.FC<{ level: number }> = ({ level }) => {
  const rows = 3 + level * 3;
  return (
    <motion.div
      aria-hidden="true"
      className="mx-5 grid origin-bottom grid-cols-7 gap-[7px] rounded-t-[10px] p-4 lg:mx-9"
      style={{ background: 'linear-gradient(180deg,#4a6bff,#0a1f9c)' }}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: level * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {Array.from({ length: rows * 7 }, (_, i) => (
        <span key={i} className="aspect-[2.4/1] rounded-[2px] lg:aspect-square" style={{ background: (i * 7 + level * 3 + ((i * i) % 5)) % 3 ? 'rgba(255,255,255,.16)' : '#fff' }} />
      ))}
    </motion.div>
  );
};

export const AboutPage: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const jsonLd = useMemo(() => [breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'About', path: '/about' }]), ...PEOPLE], []);
  usePageMeta({
    title: 'About HeyDots: Company, Leadership and Principles',
    description:
      'HeyDots gets brands recommended by AI and builds the agents that handle the demand. Meet founders Sadman Jarif and Hasin Chowdhury.',
    canonicalPath: '/about',
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        lines={['The company behind', 'your AI visibility.']}
        body="HeyDots helps B2B and service companies become the name AI recommends, and builds the systems that handle the demand that follows."
        seed={42077}
        visual={
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FACTS.map((f, i) => (
              <div key={f.label} className="flex min-h-[170px] flex-col-reverse justify-between rounded-[28px] p-6 sm:min-h-[230px] sm:rounded-[36px] sm:p-8" style={FACT_LOOK[i]}>
                <dt className="text-[16px] leading-[1.35] sm:text-[18px]">{f.label}</dt>
                <dd className="aph-serif-title text-[74px] sm:text-[112px]" style={{ lineHeight: 0.85, color: 'inherit', textShadow: 'none' }}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        }
      >
        <BookCallCta label="Book a call" />
        <RouteLink to="/services" onNavigate={onNavigate} className="aph-btn-secondary">
          See what we do
        </RouteLink>
      </PageHero>

      <Statement />

      <section className={SECTION}>
        <SectionHead title="Company overview" />
        <div className="mt-11 grid gap-4 sm:gap-5 lg:grid-cols-6">
          {OVERVIEW.map((o, i) => (
            <Reveal key={o.title} delay={(i % 2) * 0.06} className={`h-full ${i === 0 || i === 3 ? 'lg:col-span-4' : 'lg:col-span-2'}`}>
              <article className={`${PANEL} flex h-full min-h-[330px] flex-col justify-between gap-12 border p-7 sm:p-10`} style={OVERVIEW_LOOK[i]}>
                <h3 className={`tracking-[-0.04em] ${i === 0 || i === 3 ? 'max-w-[520px] text-[36px] leading-[1.03] sm:text-[56px]' : 'text-[30px] leading-[1.08] sm:text-[36px]'}`} style={{ textWrap: 'balance' }}>
                  {o.title}
                </h3>
                <div>
                  {i === 0 && (
                    <ul className="mb-6 flex gap-2.5">
                      {ENGINES.map((e) => (
                        <li key={e.id}>
                          <EngineIcon id={e.id} size={52} />
                          <span className="sr-only">{e.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="max-w-[640px] text-[17px] leading-[1.65]">{o.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="founders" className={`${SECTION} scroll-mt-4`} aria-labelledby="leadership">
        <div className="text-center">
          <h2 id="leadership" className="aph-serif-title text-[64px] sm:text-[128px]" style={{ lineHeight: 0.92 }}>
            Leadership
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[17.5px] leading-[1.6] text-[#c5ccd8]">HeyDots is led by its two founders, who remain directly involved in client work.</p>
        </div>
        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-32">
          {FOUNDERS.map((f, i) => (
            <article key={f.name} className="grid items-end gap-8 lg:grid-cols-12 lg:gap-0">
              <Reveal className={`lg:row-start-1 ${i ? 'lg:col-start-6 lg:col-end-13' : 'lg:col-start-1 lg:col-end-8'}`}>
                <img src={f.photo} alt={`${f.name}, ${f.role} of HeyDots`} className="aspect-[1/1.08] w-full rounded-[32px] object-cover object-top sm:rounded-[44px]" loading="lazy" />
              </Reveal>
              <Reveal delay={0.1} className={`relative z-10 max-lg:-mt-24 max-lg:px-4 lg:row-start-1 lg:pb-14 ${i ? 'lg:col-start-1 lg:col-end-7' : 'lg:col-start-7 lg:col-end-13'}`}>
                <div className={`rounded-[28px] border p-6 sm:rounded-[36px] sm:p-10 ${i ? 'border-[#7ea4ff]/50' : 'border-[#a78bfa]/60'}`} style={{ background: i ? 'linear-gradient(170deg,#0a1130,#0d2aa8)' : 'linear-gradient(170deg,#120f2e,#3b25b5)' }}>
                  <h3 className="aph-serif-title text-[48px] sm:text-[76px]" style={{ lineHeight: 0.94 }}>
                    {f.name}
                  </h3>
                  <p className="mt-3 text-[17px] font-medium text-[#d9d0ff]">{f.role}</p>
                  <div className="mt-7 space-y-4 text-[17px] leading-[1.65] text-[#eceffc]">
                    {f.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="my-14 sm:my-20" style={{ background: '#c4b5fd', color: '#1b1147' }}>
        <figure className={`${CONTAINER} py-20 sm:py-32`}>
          <blockquote className="aph-serif-title max-w-[1100px] text-[46px] sm:text-[104px]" style={{ lineHeight: 0.98, color: 'inherit', textShadow: 'none', textWrap: 'balance' }}>
            “I was tired of watching great companies lose deals to slow response times.”
          </blockquote>
          <figcaption className="mt-10 text-[17.5px]">
            <span className="font-semibold">Sadman Jarif</span>, Founder and Chief Executive Officer
          </figcaption>
        </figure>
      </section>

      <section className={SECTION}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <SectionHead title="Our principles" body="Five commitments that apply to every client and every project." />
          </div>
          <ul className="space-y-4">
            {PROMISES.map((p, i) => (
              <li key={p.title} className="lg:sticky" style={{ top: 48 + i * 18 }}>
                <div className="flex min-h-[250px] flex-col justify-between gap-10 rounded-[32px] border border-white/15 p-7 text-white shadow-[0_-18px_40px_-20px_rgba(0,0,0,0.8)] sm:p-10" style={{ background: PRINCIPLE_LOOK[i] }}>
                  <h3 className="text-[30px] leading-[1.05] tracking-[-0.04em] sm:text-[42px]">{p.title}</h3>
                  <p className="max-w-[560px] text-[17px] leading-[1.65]">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={SECTION}>
        <SectionHead title="How we work" body="Every engagement follows the same four stages, whether the goal is AI visibility or an AI agent." align="center" />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 sm:items-end lg:grid-cols-4 lg:gap-0">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Tower level={i} />
              <div className="min-h-[300px] rounded-b-[24px] lg:h-[370px] border border-t-0 border-white/15 bg-[#0b1030] p-6 sm:p-7 lg:rounded-none lg:border-r-0 lg:last:border-r">
                <h3 className="text-[27px] font-medium tracking-[-0.035em] text-white">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-2.5 text-[16.5px] leading-[1.6] text-[#dbe1f2]">{s.body}</p>
                <ul className="mt-6 space-y-1.5 text-[15.5px] text-white">
                  {s.items.map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <Check size={17} aria-hidden="true" className="shrink-0 text-[#a9bdff]" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={SECTION}>
        <SplitHead title="Our services" body="Eight services, planned as one system. Most clients begin with two and add others as their needs change." />
        <ul className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((s) => (
            <li key={s.slug}>
              <RouteLink
                to={`/services/${s.slug}`}
                onNavigate={onNavigate}
                className="flex h-full min-h-[88px] items-center gap-4 rounded-[24px] border border-white/10 bg-[#0f121d] p-5 transition-colors hover:border-[#a78bfa] focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
              >
                <ServiceIcon name={s.icon} accent="#c4b5fd" />
                <span>
                  <span className="block text-[18px] font-medium tracking-[-0.02em] text-white">{s.name}</span>
                  <span className="mt-0.5 block text-[14.5px] leading-[1.4] text-[#bac2d0]">{s.tagline}</span>
                </span>
              </RouteLink>
            </li>
          ))}
          <li className="sm:col-span-2 lg:col-span-1">
            <RouteLink
              to="/pricing"
              onNavigate={onNavigate}
              className="flex h-full min-h-[88px] items-center justify-between gap-4 rounded-[24px] border border-[#8b7bff]/50 px-7 py-5 text-[20px] font-medium tracking-[-0.025em] text-white focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
              style={{ background: 'linear-gradient(100deg,#1d1654,#5b3df5)' }}
            >
              See what it costs <ArrowTile />
            </RouteLink>
          </li>
        </ul>
      </section>

      <section className={SECTION}>
        <div className="rounded-[32px] bg-[#f4f5fd] p-6 text-[#14172b] sm:rounded-[44px] sm:p-14">
          <h2 className="aph-serif-title text-[52px] sm:text-[88px]" style={{ lineHeight: 0.95, color: 'inherit', textShadow: 'none' }}>
            Company details
          </h2>
          <dl className="mt-10 border-b border-[#14172b]/20 sm:mt-14">
            {DETAILS.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-t border-[#14172b]/20 py-5 sm:grid-cols-[250px_1fr] sm:gap-6">
                <dt className="text-[17px] text-[#4c5268]">{k}</dt>
                <dd className="text-[18px] font-medium leading-[1.5]">{v}</dd>
              </div>
            ))}
            <div className="grid gap-1 border-t border-[#14172b]/20 py-5 sm:grid-cols-[250px_1fr] sm:gap-6">
              <dt className="text-[17px] text-[#4c5268]">Contact</dt>
              <dd className="flex flex-wrap gap-x-6 text-[18px] font-medium">
                <a href="mailto:info@heydots.com" className="inline-flex min-h-[44px] items-center underline underline-offset-4 sm:min-h-0">
                  info@heydots.com
                </a>
                <a href="https://www.linkedin.com/company/heydots" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center underline underline-offset-4 sm:min-h-0">
                  LinkedIn
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
};
