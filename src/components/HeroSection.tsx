import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { BRAND_LOGOS } from '../data/clavionData';
import { openIntroCallWindow } from '../lib/introCall';
import { PixelCityBackdrop } from './PixelCityBackdrop';
import './AboutPixelHero.css';

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const TRUSTED_FACES = [
  { src: '/assets/clavion/C1EN7t1PkviRju6c2OgDIdKVBo.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/r4hCpcC2BSjUh7yG1NodeQGem9k.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/mTPhSAaQlUSkjdTXB0TZUqi3E.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/VF9V184MwL6lVi1H5HxAgomY5M.jpg', alt: 'HeyDots client' },
];

interface HeroSectionProps {
  onOpenContact: (defaultPlan?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const repeatedLogos = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="HeyDots Home Hero"
      className="aph-hero scroll-mt-20"
    >
      <PixelCityBackdrop containerRef={heroRef} seed={71309} />

      {/* Centered Top HeyDots Brand Mark */}
      <header className="aph-topbar">
        <motion.a
          href="#home"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: HERO_EASE }}
          className="inline-flex items-center justify-center min-h-[44px] px-3 focus:outline-none group"
          aria-label="HeyDots Home"
        >
          <span className="font-pacifico text-[32px] sm:text-[36px] text-white tracking-[0.01em] drop-shadow-[0_2px_16px_rgba(255,255,255,0.28)] group-hover:scale-[1.03] transition-transform">
            HeyDots
          </span>
        </motion.a>
      </header>

      {/* Center Editorial Content Stack */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-8 pb-12 sm:pt-10 sm:pb-16">
        {/* Subtle Kicker Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: HERO_EASE, delay: 0.04 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.1] border border-white/[0.2] backdrop-blur-md mb-5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7dd3fc] shadow-[0_0_10px_#7dd3fc]" />
          <span className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#e6f0ff]">
            AI EXPERTS FOR MODERN BUSINESSES
          </span>
        </motion.div>

        {/* Main H1 Display Heading in Instrument Serif */}
        <h1
          className="aph-serif-title max-w-[840px] mb-5"
          style={{ fontSize: 'clamp(2.05rem, 8.4vw, 5.35rem)' }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.08 }}
          >
            Shaping the future of
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.16 }}
          >
            work with autonomous AI
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.24 }}
          className="text-[14.5px] sm:text-[16px] leading-[1.6] text-[#dce8ff]/90 max-w-[500px] mb-7"
        >
          We create intelligent AI ecosystems that streamline daily work and scale long-term performance.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.32 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-9"
        >
          <button
            type="button"
            onClick={() => onOpenContact('Custom Project')}
            className="aph-btn-primary gap-2"
          >
            <span>Start a Project</span>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => openIntroCallWindow()}
            className="aph-btn-secondary gap-2"
          >
            <span>Book a Call</span>
          </button>
        </motion.div>

        {/* Overlapping Client Avatars + Verified Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.4 }}
          className="flex flex-col items-center gap-2 mb-10 sm:mb-12"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center">
              {TRUSTED_FACES.map((face, index) => (
                <motion.img
                  key={face.src}
                  src={face.src}
                  alt={face.alt}
                  whileHover={{ y: -4, scale: 1.12, zIndex: 20 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className={`relative h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-white object-cover shadow-[0_6px_18px_rgba(2,12,74,0.55)] ${
                    index === 0 ? '' : '-ml-2.5'
                  }`}
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white">
              Trusted by 30+ clients
              <svg
                className="h-4 w-4 text-[#7dd3fc]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2.2a9.8 9.8 0 1 0 0 19.6 9.8 9.8 0 0 0 0-19.6Zm4.1 7.3-4.7 5.6a1 1 0 0 1-1.5.1L7.8 12.7a1 1 0 1 1 1.4-1.4l1.4 1.4 4-4.7a1 1 0 0 1 1.5 1.3Z"
                  clipRule="evenodd"
                />
              </svg>
            </p>
          </div>
          <p className="text-[12.5px] text-[#c7dcff]/85">
            From idea to execution — your AI journey, simplified.
          </p>
        </motion.div>

        {/* All Partner Logos Marquee over Sleek Translucent Horizon Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.48 }}
          className="w-full max-w-[860px] flex flex-col items-center"
        >
          <p className="font-mono-tech text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#c9dfff]/80 mb-3.5">
            Trusted by forward-thinking brands
          </p>
          <div className="relative w-full rounded-full bg-[#020d54]/55 border border-white/[0.16] backdrop-blur-md py-3.5 px-5 shadow-[0_14px_36px_rgba(2,10,58,0.48)]">
            <div
              className="relative w-full overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              }}
            >
              <div className="animate-marquee-left items-center gap-8 sm:gap-10">
                {repeatedLogos.map((logo, idx) => (
                  <div
                    key={`${logo.id}-${idx}`}
                    className="flex h-7 shrink-0 items-center justify-center sm:h-8"
                  >
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className={`max-h-full max-w-full object-contain opacity-95 transition-opacity hover:opacity-100 drop-shadow-[0_2px_10px_rgba(2,10,60,0.6)] ${
                        logo.invert ? 'brightness-0 invert' : ''
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
