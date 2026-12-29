import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SERVICE_INDEX } from '../data/serviceIndex';
import { scrollToTarget } from '../lib/smoothScroll';
import { INTRO_CALL_URL } from '../lib/introCall';
import { PixelRise } from './PixelRise';
import { Wordmark } from './Wordmark';
import './AboutPixelHero.css';
import './PageHero.css';
import { ENGINES, EngineIcon } from './home/engines';
import { CONTAINER, RouteLink, type Navigate } from './services/shared';

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  { title: 'Services', links: SERVICE_INDEX.map((s) => ({ label: s.name, to: `/services/${s.slug}` })) },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Case studies', to: '/case-studies' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'How we work', to: '/#process' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
      { label: 'Free tools', to: '/free-tools' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Does ChatGPT recommend you?', to: '/blog/how-to-check-if-chatgpt-recommends-your-brand' },
      { label: 'SEO, AEO and GEO', to: '/blog/seo-vs-aeo-vs-geo' },
      { label: 'AI crawlers to allow', to: '/blog/which-ai-crawlers-to-allow' },
      { label: 'First 90 days of AEO', to: '/blog/first-90-days-of-aeo' },
      { label: 'All guides', to: '/blog' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
      { label: 'Cookie policy', to: '/cookie-policy' },
      { label: 'Data protection', to: '/data-protection' },
      { label: 'Disclaimer', to: '/disclaimer' },
    ],
  },
];

const LINK =
  'inline-flex min-h-[44px] items-center text-[15.5px] leading-[1.3] sm:text-[16px] text-soft transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#c4b5fd] sm:min-h-[38px]';

/** The ground under the closing skyline: black where they meet, lit from the horizon below. */
export default function DriftbarFooter({ onNavigate, joined = false }: { onNavigate?: Navigate; joined?: boolean }) {
  const go: Navigate = onNavigate ?? ((to) => window.location.assign(to));
  return (
    <footer id="footer" className={`site-footer relative overflow-hidden ${joined ? '' : 'mt-16 rounded-t-[36px] sm:rounded-t-[56px]'}`}>
      <PixelRise />
      <div className={`${CONTAINER} relative z-10 pt-10 sm:pt-14`}>
        <div className="rounded-panel border border-white/20 bg-[#060b26]/80 backdrop-blur-xl ">
          <div className="grid grid-cols-1 gap-9 p-6 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:p-14">
            <div>
              <p className="aph-serif-title max-w-[600px] text-[39px] sm:text-[58px]" style={{ lineHeight: 1.03, textWrap: 'balance' }}>
                Get named by AI. Answer everyone who asks.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
                <ul className="flex gap-2">
                  {ENGINES.map((e) => (
                    <li key={e.id} title={e.name}>
                      <EngineIcon id={e.id} size={40} />
                      <span className="sr-only">{e.name}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[16px] text-[#c9d5ff]">The five engines we check</p>
              </div>
            </div>
            <div className="grid gap-3">
              <a
                href={INTRO_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[84px] items-center justify-between gap-4 rounded-card py-4 bg-white px-6 max-[374px]:px-4 text-[#0a1a5c] transition-colors hover:bg-[#dfe6ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>
                  <span className="block text-[20px] max-[374px]:text-[18px] font-semibold tracking-[-0.025em]">Book a call</span>
                  <span className="block text-[15.5px]">30 minutes with a founder</span>
                </span>
                <ArrowUpRight size={24} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="mailto:info@heydots.com"
                className="group flex min-h-[84px] items-center justify-between gap-4 rounded-card py-4 border border-white/25 px-6 max-[374px]:px-4 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>
                  <span className="block text-[20px] max-[374px]:text-[18px] font-semibold tracking-[-0.025em]">info@heydots.com</span>
                  <span className="block text-[15.5px] text-[#c9d5ff]">Reply within one business day</span>
                </span>
                <ArrowUpRight size={24} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 p-6 sm:p-10 md:grid-cols-[1.25fr_0.75fr_1.3fr_0.8fr] md:gap-x-8 lg:p-14">
            {COLUMNS.map((c, i) => (
              <nav key={c.title} aria-label={c.title} className={i === 0 || i === 2 ? `col-span-2 md:col-span-1 ${i === 2 ? 'max-md:order-last' : ''}` : ''}>
                <h2 className="text-[17px] font-medium text-white">{c.title}</h2>
                <ul className={`mt-3 ${i === 0 || i === 2 ? `grid gap-x-6 md:block ${i === 0 ? 'grid-cols-2' : 'min-[420px]:grid-cols-2'}` : ''}`}>
                  {c.links.map((l) => (
                    <li key={l.to}>
                      <RouteLink to={l.to} onNavigate={go} className={LINK}>
                        {l.label}
                      </RouteLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <Wordmark className="footer-wordmark pointer-events-none relative z-[1] mx-auto mt-14 block h-auto w-[72%] max-w-[900px] text-white" />

      <div className={`${CONTAINER} relative z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pb-28 max-md:pb-10 max-sm:pt-5 text-[15.5px] text-white`}>
        <p>© 2024–2026 HeyDots. All rights reserved.</p>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 font-medium hover:underline focus-visible:outline-2 focus-visible:outline-white"
        >
          Back to top <ArrowUp size={17} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
