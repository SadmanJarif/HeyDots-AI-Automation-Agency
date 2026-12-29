import React, { useId, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import type { ServiceIconName } from '../../data/servicesData';
import { INTRO_CALL_URL } from '../../lib/introCall';
import { PixelTile, type Accent, type PixelIconName } from '../PixelIcon';
import '../AboutPixelHero.css';

export type Navigate = (to: string) => void;

export const CONTAINER = 'max-w-[1200px] mx-auto px-4 sm:px-5';
/** Large flat colour blocks: the main layout device on landing and service pages. */
export const PANEL = 'rounded-panel';
export const TINT = {
  violet: '#1a1440',
  cobalt: '#0b1a4d',
  sky: '#0c2440',
  plum: '#25123f',
  slate: '#0d1129',
} as const;
export const FILL = {
  violet: { background: '#c4b5fd', color: '#1b1147' },
  cobalt: { background: '#a9bdff', color: '#0a1a5c' },
  sky: { background: '#a5dcf7', color: '#07283d' },
  plum: { background: '#e2c2fb', color: '#361050' },
} as const;

/** The two signature surfaces: obsidian rising into violet, and into the hero cobalt. */
export const GLOW = {
  violet: 'linear-gradient(180deg, #090a16 0%, #1d1654 44%, #5b3df5 86%, #a78bfa 100%)',
  cobalt: 'linear-gradient(180deg, #080b18 0%, #0a1c66 44%, #0c38ff 88%, #7ea4ff 100%)',
} as const;

export const CARD = 'rounded-card border border-[#858b94]/20 bg-clavion-card';

const SERVICE_LOOK: Record<ServiceIconName, [PixelIconName, Accent]> = {
  sparkles: ['spark', 'violet'],
  search: ['search', 'cobalt'],
  'map-pin': ['pin', 'mint'],
  'pen-tool': ['pen', 'pink'],
  bot: ['bot', 'sky'],
  megaphone: ['horn', 'sun'],
  package: ['box', 'peach'],
  rocket: ['rocket', 'rose'],
};
export const serviceAccent = (name: ServiceIconName): Accent => SERVICE_LOOK[name][1];

/** The pixel icon of a service, always in that service's own colour. */
export const ServiceIcon: React.FC<{ name: ServiceIconName; size?: number }> = ({ name, size = 48 }) => (
  <PixelTile name={SERVICE_LOOK[name][0]} accent={SERVICE_LOOK[name][1]} size={size} />
);

/** Fades in the first time it scrolls into view. See lib/pageEffects.ts. */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const capped = Math.min(Math.max(delay, 0), 0.15);
  return (
    <div className={`reveal ${className}`} style={capped ? ({ '--d': `${capped}s` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
};

/** Endless strip. Two equal sets, so the loop has no visible jump. */
export const Marquee: React.FC<{ children: React.ReactNode; seconds?: number; gap?: number; reverse?: boolean; className?: string }> = ({
  children,
  seconds = 40,
  gap = 16,
  reverse,
  className = '',
}) => (
  <div className={`marquee ${className}`} data-reverse={reverse || undefined} style={{ '--gap': `${gap}px`, '--t': `${seconds}s` } as React.CSSProperties}>
    <div className="marquee-set">{children}</div>
    <div className="marquee-set" aria-hidden="true">{children}</div>
  </div>
);

/** Initials instead of a photo, for people in example screens. */
export const Initials: React.FC<{ name: string; size?: number }> = ({ name, size = 32 }) => {
  const tones = [FILL.violet, FILL.cobalt, FILL.sky, FILL.plum];
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full font-semibold"
      style={{ ...tones[name.length % 4], width: size, height: size, fontSize: Math.max(12, size * 0.38) }}
    >
      {name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
    </span>
  );
};

/** Plain anchor that routes inside the app but still supports open-in-new-tab. */
export const RouteLink: React.FC<
  { to: string; onNavigate: Navigate } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
> = ({ to, onNavigate, onClick, children, ...rest }) => (
  <a
    href={to}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      onNavigate(to);
    }}
    {...rest}
  >
    {children}
  </a>
);

/** Small square arrow tile that sits at the end of a primary button. */
export const ArrowTile: React.FC<{ color?: string }> = ({ color = '#c4b5fd' }) => (
  <span
    aria-hidden="true"
    className="-mr-2.5 ml-1 grid h-8 w-8 shrink-0 place-items-center rounded-chip text-[#120b3d]"
    style={{ background: color }}
  >
    <ArrowRight size={15} />
  </span>
);

/** Heading on the left, supporting copy on the right, both sitting on the same baseline. */
export const SplitHead: React.FC<{ label?: string; title: string; body: string }> = ({ label, title, body }) => (
  <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
    <SectionHead label={label} title={title} />
    <Reveal delay={0.06}>
      <p className="max-w-[520px] text-[16.5px] leading-[1.65] text-soft sm:text-[17.5px]">{body}</p>
    </Reveal>
  </div>
);

export const SectionHead: React.FC<{
  label?: string;
  title: React.ReactNode;
  body?: string;
  align?: 'left' | 'center';
  className?: string;
}> = ({ label, title, body, align = 'left', className = '' }) => (
  <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-[760px] ${className}`}>
    {label && <p className="eyebrow mb-4">{label}</p>}
    <h2 className="display h-section">{title}</h2>
    {body && (
      <p className={`mt-4 max-w-[620px] text-[16.5px] leading-[1.65] text-soft sm:text-[17.5px] ${align === 'center' ? 'mx-auto' : ''}`} style={{ textWrap: 'pretty' }}>
        {body}
      </p>
    )}
  </Reveal>
);

export const BookCallCta: React.FC<{ label?: string; secondary?: boolean }> = ({ label = 'Book a call', secondary }) => (
  <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" className={secondary ? 'aph-btn-secondary' : 'aph-btn-primary gap-2'}>
    <span>{label}</span>
    {!secondary && <ArrowTile />}
  </a>
);

export const FaqList: React.FC<{ items: { question: string; answer: string }[] }> = ({ items }) => {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return (
    <div className="border-t border-white/[0.14]">
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.question} className="border-b border-white/[0.14]">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${baseId}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-[17px] font-medium leading-[1.35] tracking-[-0.015em] text-[#f3f5fa] focus-visible:outline-2 focus-visible:outline-[#c4b5fd] sm:text-[18.5px]"
              >
                {faq.question}
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-control bg-white/[0.1]">
                  <Plus size={17} className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                </span>
              </button>
            </h3>
            {/* Rendered in server HTML and toggled with CSS so search and AI crawlers read every answer. */}
            <div
              id={`${baseId}-${i}`}
              className={`${isOpen ? 'block' : 'hidden'} max-w-[680px] pb-7 text-[15.5px] leading-[1.7] text-soft`}
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const faqSchema = (items: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const breadcrumbSchema = (trail: { label: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.label,
    item: `https://www.heydots.com${t.path}`,
  })),
});
