import React, { useRef } from 'react';
import { PixelCityBackdrop } from './PixelCityBackdrop';
import { CONTAINER, RouteLink, type Navigate } from './services/shared';
import { Wordmark } from './Wordmark';
import './PageHero.css';

/** Cobalt pixel-city top shared by every inner page. `children` holds the buttons, `visual` overlaps the skyline. */
export const PageHero: React.FC<{
  onNavigate: Navigate;
  trail: { label: string; to?: string }[];
  lines: [string, string];
  body: string;
  seed?: number;
  children?: React.ReactNode;
  visual?: React.ReactNode;
  compact?: boolean;
}> = ({ onNavigate, trail, lines, body, seed = 5120, children, visual, compact }) => {
  const ref = useRef<HTMLElement | null>(null);
  return (
    <>
      <header ref={ref} className={`aph-hero page-hero ${visual ? 'page-hero--visual' : ''} ${compact ? 'page-hero--compact' : ''}`}>
        <PixelCityBackdrop containerRef={ref} seed={seed} />
        <div className="relative z-10 flex flex-col items-center gap-2 pt-7 max-md:pt-[92px] sm:pt-8">
          <RouteLink
            to="/"
            onNavigate={onNavigate}
            aria-label="HeyDots home"
            className="mb-2 text-white max-md:hidden"
          >
            <Wordmark className="h-[40px] w-auto" />
          </RouteLink>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 px-4 text-[15px] text-[#cfdcff]">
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
            <span className="block">
              {lines[0]}
            </span>{' '}
            <span className="page-hero-mark">
              {lines[1]}
            </span>
          </h1>
          <div>
            <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-[1.6] text-[#e3ebff] sm:text-[18.5px]" style={{ textWrap: 'balance' }}>{body}</p>
            {children && <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
          </div>
        </div>
      </header>
      {visual && (
        <div className={`${CONTAINER} page-hero-visual relative z-20`}>
          <div className="enter" style={{ '--d': '0.08s' } as React.CSSProperties}>
            {visual}
          </div>
        </div>
      )}
    </>
  );
};
