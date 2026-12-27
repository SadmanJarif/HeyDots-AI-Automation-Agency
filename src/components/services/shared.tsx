import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Bot, Megaphone, Package, PenTool, Plus, Rocket, Search, Sparkles } from 'lucide-react';
import type { ServiceIconName } from '../../data/servicesData';
import { INTRO_CALL_URL } from '../../lib/introCall';
import '../AboutPixelHero.css';

export type Navigate = (to: string) => void;

const EASE = [0.22, 1, 0.36, 1] as const;

export const CONTAINER = 'max-w-[1200px] mx-auto px-4 sm:px-5';
/** Large flat colour blocks: the main layout device on landing and service pages. */
export const PANEL = 'rounded-[28px] sm:rounded-[36px]';
export const TINT = {
  violet: '#1a1440',
  cobalt: '#0b1a4d',
  sky: '#0c2440',
  plum: '#25123f',
  slate: '#0f121d',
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

export const CARD = 'rounded-[22px] border border-[#858b94]/20 bg-clavion-card';

const ICONS = {
  sparkles: Sparkles,
  search: Search,
  'pen-tool': PenTool,
  bot: Bot,
  megaphone: Megaphone,
  package: Package,
  rocket: Rocket,
} satisfies Record<ServiceIconName, React.ElementType>;

export const ServiceIcon: React.FC<{ name: ServiceIconName; accent: string; size?: number }> = ({
  name,
  accent,
  size = 20,
}) => {
  const Icon = ICONS[name];
  return (
    <span
      aria-hidden="true"
      className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] border"
      style={{ color: accent, borderColor: `${accent}55`, background: `${accent}1f` }}
    >
      <Icon size={size} strokeWidth={1.8} />
    </span>
  );
};

export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className, delay = 0 }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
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
    className="-mr-3 ml-1 grid h-7 w-7 shrink-0 place-items-center rounded-[8px] text-[#120b3d]"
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
      <p className="max-w-[520px] text-[16px] leading-[1.65] text-[#c5ccd8] sm:text-[17px]">{body}</p>
    </Reveal>
  </div>
);

export const SectionHead: React.FC<{
  label?: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
  className?: string;
}> = ({ label, title, body, align = 'left', className = '' }) => (
  <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-[680px] ${className}`}>
    {label && <p className="mb-3 text-[15px] text-[#c5ccd8]">{label}</p>}
    <h2
      className="text-clavion-gradient pb-1 font-normal leading-[1.1] tracking-[-0.035em]"
      style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', textWrap: 'balance' }}
    >
      {title}
    </h2>
    {body && <p className="mt-3 text-[15px] leading-[1.65] text-[#aeb5c0] sm:text-[16px]">{body}</p>}
  </Reveal>
);

export const BookCallCta: React.FC<{ label?: string; secondary?: boolean }> = ({ label = 'Book a call', secondary }) => (
  <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" className={secondary ? 'aph-btn-secondary' : 'aph-btn-primary gap-2'}>
    <span>{label}</span>
    {!secondary && <ArrowTile />}
  </a>
);

/** Compact brand mark + breadcrumb used at the top of every inner page. */
export const PageTop: React.FC<{
  onNavigate: Navigate;
  trail: { label: string; to?: string }[];
}> = ({ onNavigate, trail }) => (
  <div className={`${CONTAINER} flex flex-col items-center gap-3 pt-7 sm:pt-9`}>
    <RouteLink
      to="/"
      onNavigate={onNavigate}
      aria-label="HeyDots home"
      className="font-pacifico text-[30px] leading-[1.4] text-white sm:text-[34px]"
    >
      HeyDots
    </RouteLink>
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center justify-center gap-x-2 text-[13px] text-[#aeb5c0]">
        {trail.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.to ? (
              <RouteLink
                to={item.to}
                onNavigate={onNavigate}
                className="inline-flex min-h-[32px] items-center transition-colors hover:text-white"
              >
                {item.label}
              </RouteLink>
            ) : (
              <span aria-current="page" className="text-white">
                {item.label}
              </span>
            )}
            {i < trail.length - 1 && (
              <span aria-hidden="true" className="text-[#858b94]">
                /
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  </div>
);

/** Serif page headline with the second line sitting on a tinted highlight. */
export const HighlightHeadline: React.FC<{
  lines: [string, string];
  accent: string;
  className?: string;
}> = ({ lines, accent, className = '' }) => (
  <h1
    className={`aph-serif-title ${className}`}
    style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.2rem)', lineHeight: 1.2, textWrap: 'balance' }}
  >
    {lines[0]}{' '}
    <span
      className="inline-block rounded-[0.18em] px-[0.2em] pb-[0.06em]"
      style={{
        background: `${accent}38`,
        boxShadow: `inset 0 0 0 1px ${accent}59`,
      }}
    >
      {lines[1]}
    </span>
  </h1>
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
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-white/[0.1]">
                  <Plus size={17} className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                </span>
              </button>
            </h3>
            {/* Kept in the DOM while closed so crawlers can read every answer. */}
            <div
              id={`${baseId}-${i}`}
              hidden={!isOpen}
              className="max-w-[680px] pb-7 text-[15.5px] leading-[1.7] text-[#c5ccd8]"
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
    item: `https://heydots.com${t.path}`,
  })),
});
