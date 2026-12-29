import React, { useEffect, useRef, useState } from 'react';
import sadman from '../assets/sadman-avatar.webp';
import hasin from '../assets/hasin-avatar.webp';
import { BRAND_LOGOS } from '../data/clavionData';
import { PLANS } from '../data/plans';
import { HeroAnswers } from './HeroAnswers';
import { PixelCityBackdrop } from './PixelCityBackdrop';
import { BookCallCta, Marquee, RouteLink, type Navigate } from './services/shared';
import { Wordmark } from './Wordmark';
import './AboutPixelHero.css';

const FACES = [
  { src: sadman, alt: 'Sadman, founder of HeyDots', pos: 'object-top' },
  { src: hasin, alt: 'Hasin, founder of HeyDots', pos: '' },
];
const WORDS = ['AI.', 'ChatGPT.', 'Google.', 'Gemini.', 'Perplexity.'];

/**
 * Cycles the engine name in the headline. The page source and screen readers get "AI." once:
 * the first word is plain text, and the rotating copies are aria-hidden behind one sr-only "AI.".
 */
const RotatingWord: React.FC = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => window.clearInterval(t);
  }, []);
  if (i === 0) return <span className="aph-rotator"><span className="aph-rotator-word aph-rotator-still">{WORDS[0]}</span></span>;
  return (
    <>
      <span className="sr-only">{WORDS[0]}</span>
      <span aria-hidden="true" className="aph-rotator">
        <span key={i} className="aph-rotator-word">{WORDS[i]}</span>
      </span>
    </>
  );
};

/** The headline and intro are never hidden, so they show up with the first paint. */
export const HeroSection: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  return (
    <section id="home" ref={heroRef} aria-label="Introduction" className="aph-hero aph-hero-home">
      <PixelCityBackdrop containerRef={heroRef} seed={71309} />

      <div className="aph-topbar">
        <Wordmark title="HeyDots" className="h-[44px] w-auto text-white drop-shadow-[0_2px_16px_rgba(255,255,255,0.28)]" />
      </div>

      <HeroAnswers />

      <div className="aph-hero-home-content relative z-10 flex flex-1 flex-col items-center justify-center px-4 text-center sm:px-6">
        <p
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12px] uppercase tracking-[0.13em] text-[#e6f0ff]"
          style={{ marginBottom: 'clamp(0.75rem, 1.9vh, 1.25rem)' }}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#7dd3fc] shadow-[0_0_10px_#7dd3fc]" />
          AI search, SEO, agents &amp; GTM
        </p>

        <h1 className="aph-serif-title aph-home-title max-w-[900px]" style={{ fontSize: 'clamp(2.5rem, min(6.5vw, 9vh), 5.2rem)', marginBottom: 'clamp(0.7rem, 1.9vh, 1.2rem)' }}>
          <span className="block">Get recommended by <RotatingWord /></span> <span className="block">Grow with one system.</span>
        </h1>

        <p className="aph-home-lede max-w-[540px] leading-[1.58] text-[#e6eeff]" style={{ fontSize: 'clamp(1rem, 2.1vh, 1.13rem)', marginBottom: 'clamp(1rem, 2.5vh, 1.55rem)' }}>
          We get your brand into AI answers and search results. Then our AI agents turn that attention into booked calls.
        </p>

        <div className="aph-home-ctas flex flex-wrap items-center justify-center gap-3" style={{ marginBottom: 'clamp(1.05rem, 2.6vh, 1.7rem)' }}>
          <BookCallCta />
          <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
            See pricing
          </RouteLink>
        </div>

        <div className="flex flex-col items-center gap-1.5" style={{ marginBottom: 'clamp(1.1rem, 2.9vh, 2rem)' }}>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="flex">
              {FACES.map((f, i) => (
                <img key={f.alt} src={f.src} alt={f.alt} width={40} height={40} className={`h-10 w-10 rounded-full border-2 border-white object-cover shadow-[0_6px_16px_rgba(2,12,74,0.55)] ${f.pos} ${i ? '-ml-2.5' : ''}`} />
              ))}
            </span>
            <p className="text-[14.5px] font-medium text-white">Founder-led by Sadman and Hasin</p>
          </div>
          <p className="text-[14.5px] text-[#d6e3ff]">Plans from {PLANS[0].price} a month. Month to month after the first 90 days.</p>
        </div>

        <div className="flex w-full max-w-[820px] flex-col items-center" >
          <p className="mb-2.5 inline-flex items-center gap-1.5 text-[14px] text-[#d6e3ff]">
            Trusted by 30+ clients
            <svg className="h-4 w-4 text-[#7dd3fc]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm4.1 7.3-4.7 5.6a1 1 0 0 1-1.5.1L7.8 12.7a1 1 0 1 1 1.4-1.4l1.4 1.4 4-4.7a1 1 0 0 1 1.5 1.3Z"
              />
            </svg>
          </p>
          <div className="w-full rounded-full border border-white/[0.16] bg-[#020d54]/55 px-5 py-3 shadow-[0_12px_32px_rgba(2,10,58,0.48)] backdrop-blur-md">
            <Marquee seconds={38} gap={40}>
              {BRAND_LOGOS.map((l) => (
                <img key={l.id} src={l.src} alt={l.name} width={l.width} height={l.height} decoding="async" className="h-[26px] w-auto shrink-0 sm:h-7" />
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
};
