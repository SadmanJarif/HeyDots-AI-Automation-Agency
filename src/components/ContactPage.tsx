import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import sadman from '../assets/sadman.webp';
import hasin from '../assets/hasin.webp';
import { TOOLS, toolPath } from '../data/tools';
import { INTRO_CALL_URL } from '../lib/introCall';
import { SITE_URL, usePageMeta } from '../lib/usePageMeta';
import { ContactForm } from './ContactForm';
import { PageHero } from './PageHero';
import { PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { BookCallCta, CONTAINER, FaqList, GLOW, Reveal, RouteLink, SectionHead, breadcrumbSchema, faqSchema, type Navigate } from './services/shared';

/** Each topic changes the hint, so people know what is useful to write. */
const TOPICS: { name: string; icon: PixelIconName; accent: Accent; hint: string; tool: string }[] = [
  { name: 'AI visibility', icon: 'spark', accent: 'violet', hint: 'What do you sell, and which competitors does AI name instead of you?', tool: 'ai-readiness-check' },
  { name: 'SEO and content', icon: 'search', accent: 'cobalt', hint: 'Your website, and the searches you would like to win.', tool: 'search-snippet-preview' },
  { name: 'Google profile', icon: 'pin', accent: 'mint', hint: 'Your business name, your town and how many locations you have.', tool: 'google-profile-scorecard' },
  { name: 'AI agents', icon: 'bot', accent: 'sky', hint: 'The task you repeat most, and the tools it touches.', tool: 'slow-reply-calculator' },
  { name: 'Paid ads', icon: 'horn', accent: 'sun', hint: 'What you sell, your monthly budget and what a customer is worth.', tool: 'ad-budget-calculator' },
  { name: 'Something else', icon: 'chat', accent: 'pink', hint: 'Tell us what is on your mind.', tool: 'positioning-builder' },
];

const PEOPLE = [
  { photo: sadman, name: 'Sadman Jarif', role: 'Founder and CEO', talk: 'Talk to Sadman about AI visibility, strategy and how a system should work.' },
  { photo: hasin, name: 'Hasin Chowdhury', role: 'Co-founder and COO', talk: 'Talk to Hasin about delivery, timing and how your team would work with ours.' },
];

const AFTER = [
  ['We read it', 'A founder reads every message, not a bot.'],
  ['We look first', 'We open your site and ask AI about your market before we reply.'],
  ['You hear back', 'Within one business day, with an answer or the few questions we still have.'],
  ['We talk, if it makes sense', 'If we are not the right fit, we say so and point you somewhere better.'],
];

const LEAVE_WITH = ['Who AI names today when your buyers ask', 'The two or three gaps we would close first', 'A price, or an honest “you do not need us yet”'];

const FAQS = [
  { question: 'Do I need to prepare anything for the call?', answer: 'No. It helps to know who your best customers are and which competitors come up most, but we can work that out together.' },
  { question: 'Is the call a sales pitch?', answer: 'It is a working conversation. We look at your case with you, and you keep the notes. If one of our plans fits, we tell you which one and what it costs.' },
  { question: 'Will you sign an NDA?', answer: 'Yes. Tell us in your message and we will send one, or sign yours, before you share details.' },
  { question: 'Do you work with companies in other countries?', answer: 'Yes. We work remotely and agree call times that suit your time zone.' },
  { question: 'How soon could we start?', answer: 'It depends on the work and on what is already booked. We give you a start date with the proposal.' },
];

export const ContactPage: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const [i, setI] = useState(0);
  const topic = TOPICS[i];
  const tool = TOOLS.find((t) => t.slug === topic.tool)!;
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Contact', path: '/contact' }]),
      { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact HeyDots', url: `${SITE_URL}/contact`, mainEntity: { '@id': `${SITE_URL}/#organization` } },
      faqSchema(FAQS),
    ],
    []
  );
  usePageMeta({
    title: 'Contact HeyDots: Talk to the Founders',
    description: 'Ask about AI visibility, SEO, content, ads or AI agents. Write to HeyDots or book a 30-minute call. We reply within one business day.',
    canonicalPath: '/contact',
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        lines={['Tell us what', 'you are stuck on.']}
        body="Pick a topic and write two lines, or choose a time to talk. Either way, a founder answers."
        seed={60221}
        visual={
          <div className="grid overflow-hidden rounded-panel text-left shadow-[0_50px_110px_-40px_rgba(0,2,40,0.95)] lg:grid-cols-[1.5fr_1fr]">
            <div className="bg-[#f7f7fd] p-5 text-navy sm:p-11">
              <fieldset>
                <legend className="display text-[34px] !text-navy sm:text-[42px]">What is it about?</legend>
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {TOPICS.map((t, k) => (
                    <label key={t.name} className="flex min-h-[66px] cursor-pointer items-center gap-3 rounded-inner border-2 border-transparent bg-[#e6e8f7] px-3 text-[15.5px] font-medium leading-[1.2] transition-colors hover:bg-[#dcdff5] has-[:checked]:border-[#6d4aff] has-[:checked]:bg-[#e4deff] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#6d4aff]">
                      <input type="radio" name="topic" checked={k === i} onChange={() => setI(k)} className="sr-only" />
                      <PixelTile name={t.icon} accent={t.accent} size={40} />
                      {t.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-8"><ContactForm topic={topic.name} source="Contact page" messageHint={topic.hint} /></div>
            </div>
            <div className="flex flex-col p-7 text-white sm:p-11" style={{ background: GLOW.violet }}>
              <h2 className="display text-[40px] sm:text-[50px]">Or talk for 30 minutes</h2>
              <p className="mt-3 text-[17px] leading-[1.6] text-[#e4deff]">Pick a time that suits you. You leave with:</p>
              <ul className="mt-6 space-y-3.5">
                {LEAVE_WITH.map((x) => <li key={x} className="flex gap-3.5 text-[17px] font-medium leading-[1.45]"><Check size={21} strokeWidth={2.8} aria-hidden="true" className="mt-0.5 shrink-0 text-mint" />{x}</li>)}
              </ul>
              <div className="mt-auto pt-12">
                <BookCallCta label="See open times" />
                <ul className="mt-8 border-t border-white/35 text-[17px] font-medium">
                  <li><a href="mailto:info@heydots.com" className="flex min-h-[60px] items-center justify-between border-b border-white/35 hover:underline">info@heydots.com <ArrowUpRight size={20} aria-hidden="true" /></a></li>
                  <li><a href="https://www.linkedin.com/company/heydots" target="_blank" rel="noopener noreferrer" className="flex min-h-[60px] items-center justify-between hover:underline">HeyDots on LinkedIn <ExternalLink size={18} aria-hidden="true" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        }
      />

      <section className={`${CONTAINER} py-16 sm:py-24`}>
        <SectionHead title="Two people. No ticket queue." body="You write to the founders, and the founders write back." />
        <ul className="mt-11 grid gap-5 md:grid-cols-2">
          {PEOPLE.map((p, k) => (
            <li key={p.name}>
              <Reveal delay={k * 0.07}>
                <figure className="group relative overflow-hidden rounded-panel">
                  <img src={p.photo} alt={`${p.name}, ${p.role} of HeyDots`} width={760} height={832} loading="lazy" decoding="async" className="aspect-[1/1.02] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04093a] via-[#04093a]/85 to-transparent p-7 pt-28 sm:p-10 sm:pt-32">
                    <span className="display block text-[40px] sm:text-[50px]">{p.name}</span>
                    <span className="mt-1 block text-[16px] text-lilac">{p.role}</span>
                    <span className="mt-3 block max-w-[420px] text-[17px] leading-[1.55] text-white">{p.talk}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${CONTAINER} pb-16 sm:pb-24`}>
        <SectionHead title="What happens after you write" />
        <ol className="mt-11 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {AFTER.map(([t, b], k) => (
            <li key={t}><Reveal delay={k * 0.07} className="border-t-[3px] border-lilac pt-5"><span aria-hidden="true" className="display text-[52px]">{k + 1}</span><h3 className="mt-2 text-[21px] font-medium leading-[1.25] tracking-[-0.025em] text-white">{t}</h3><p className="mt-2 text-[16.5px] leading-[1.6] text-soft">{b}</p></Reveal></li>
          ))}
        </ol>
      </section>

      <section className={`${CONTAINER} pb-16 sm:pb-24`}>
        <RouteLink to={toolPath(tool.slug)} onNavigate={onNavigate} className="group flex flex-wrap items-center gap-6 rounded-panel bg-ice p-7 text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd] sm:p-11">
          <PixelTile name={tool.icon} accent={tool.accent} size={72} />
          <span className="min-w-[240px] flex-1"><span className="block text-[16px] text-[#414a70]">Not ready to talk? Start with this.</span><span className="display mt-1 block text-[clamp(2rem,4vw,3rem)] !text-navy">{tool.hook}</span></span>
          <span className="aph-btn-secondary !bg-[#1b1147]">Free, {tool.time}</span>
        </RouteLink>
      </section>

      <section className={`${CONTAINER} grid items-start gap-10 pb-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
        <SectionHead title="Before you ask" />
        <FaqList items={FAQS} />
      </section>
    </>
  );
};

/** Kept next to the page so the booking address has one obvious owner. */
export const CONTACT_CALL_URL = INTRO_CALL_URL;
