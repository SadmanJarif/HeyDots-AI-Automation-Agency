import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { PixelCityBackdrop } from './PixelCityBackdrop';
import { CONTAINER, Reveal, RouteLink, type Navigate } from './services/shared';
import './PageHero.css';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Cobalt pixel-city top shared by every inner page. `children` holds the buttons, `visual` overlaps the skyline. */
export const PageHero: React.FC<{
  onNavigate: Navigate;
  trail: { label: string; to?: string }[];
  lines: [string, string];
  body: string;
  seed?: number;
  children?: React.ReactNode;
  visual?: React.ReactNode;
}> = ({ onNavigate, trail, lines, body, seed = 5120, children, visual }) => {
  const ref = useRef<HTMLElement | null>(null);
  return (
    <>
      <header ref={ref} className={`aph-hero page-hero ${visual ? 'page-hero--visual' : ''}`}>
        <PixelCityBackdrop containerRef={ref} seed={seed} />
        <div className="relative z-10 flex flex-col items-center gap-2 pt-7 sm:pt-8">
          <RouteLink
            to="/"
            onNavigate={onNavigate}
            aria-label="HeyDots home"
            className="font-pacifico text-[30px] leading-[1.4] text-white sm:text-[34px]"
          >
            HeyDots
          </RouteLink>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 px-4 text-[14px] text-[#cfdcff]">
              {trail.map((item, i) => (
                <li key={item.label} className="flex items-center gap-2">
                  {item.to ? (
                    <RouteLink to={item.to} onNavigate={onNavigate} className="inline-flex min-h-[32px] items-center hover:text-white hover:underline">
                      {item.label}
                    </RouteLink>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {item.label}
                    </span>
                  )}
                  {i < trail.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div className={`${CONTAINER} page-hero-copy relative z-10 w-full text-center`}>
          <h1 className="aph-serif-title page-hero-title mx-auto max-w-[980px]">
            <motion.span className="block" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
              {lines[0]}
            </motion.span>{' '}
            <motion.span
              className="page-hero-mark"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
            >
              {lines[1]}
            </motion.span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}>
            <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-[1.6] text-[#e3ebff] sm:text-[18.5px]" style={{ textWrap: 'balance' }}>{body}</p>
            {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
          </motion.div>
        </div>
      </header>
      {visual && (
        <div className={`${CONTAINER} page-hero-visual relative z-20`}>
          <Reveal>{visual}</Reveal>
        </div>
      )}
    </>
  );
};
