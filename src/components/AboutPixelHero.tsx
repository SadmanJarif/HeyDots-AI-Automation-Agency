import React, { useRef } from 'react';
import { motion } from 'motion/react';
import founderPhoto from '../../founder.png';
import hasinPhoto from '../../hasin-cofounder.jpg';
import { PixelCityBackdrop } from './PixelCityBackdrop';
import './AboutPixelHero.css';

interface AboutPixelHeroProps {
  onNavigate: (to: string) => void;
  onOpenContact: (defaultPlan?: string) => void;
  onBookCall: () => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const AVATAR_STACK = [
  { src: founderPhoto, alt: 'Sadman Jarif, Founder & CEO' },
  { src: hasinPhoto, alt: 'Hasin, Co-Founder & COO' },
  { src: '/assets/clavion/C1EN7t1PkviRju6c2OgDIdKVBo.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/r4hCpcC2BSjUh7yG1NodeQGem9k.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/mTPhSAaQlUSkjdTXB0TZUqi3E.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/VF9V184MwL6lVi1H5HxAgomY5M.jpg', alt: 'HeyDots client' },
];

export const AboutPixelHero: React.FC<AboutPixelHeroProps> = ({
  onNavigate,
  onOpenContact,
  onBookCall,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={heroRef}
      aria-label="About HeyDots Hero"
      className="aph-hero"
    >
      <PixelCityBackdrop containerRef={heroRef} seed={42077} />

      {/* Centered Top HeyDots Brand Mark matching Home Hero */}
      <header className="aph-topbar">
        <motion.a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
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
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-12 pb-20 sm:pt-14 sm:pb-24">
        <h1
          className="aph-serif-title max-w-[820px] mb-6"
          style={{ fontSize: 'clamp(2.15rem, 8vw, 5.15rem)' }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.06 }}
          >
            Agentic AI systems are
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.14 }}
          >
            now your fastest client
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.22 }}
          >
            acquisition engine
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.3 }}
          className="text-[14.5px] sm:text-[16px] leading-[1.6] text-[#dce8ff]/90 max-w-[495px] mb-8"
        >
          Start with your pipeline. Deploy autonomous AI agents that qualify leads, run personalized outreach, and book sales calls around the clock—while your team closes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.38 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12 sm:mb-14"
        >
          <button
            type="button"
            onClick={() => onOpenContact('Agentic Client Acquisition System')}
            className="aph-btn-primary"
          >
            Get started
          </button>

          <button
            type="button"
            onClick={onBookCall}
            className="aph-btn-secondary"
          >
            Book a strategy call
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.46 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex items-center justify-center group/avatars">
            {AVATAR_STACK.map((avatar, index) => (
              <motion.img
                key={avatar.alt + index}
                src={avatar.src}
                alt={avatar.alt}
                whileHover={{ y: -5, scale: 1.12, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white shadow-[0_6px_18px_rgba(2,12,74,0.55)] cursor-default ${
                  index === 0 ? '' : '-ml-2.5'
                }`}
                referrerPolicy="no-referrer"
              />
            ))}
          </div>

          <p className="text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#cddfff]/90 max-w-[330px]">
            Sadman, Hasin &amp; 120+ production AI systems
            <br />
            running autonomously for 30+ clients
          </p>
        </motion.div>
      </div>
    </section>
  );
};
