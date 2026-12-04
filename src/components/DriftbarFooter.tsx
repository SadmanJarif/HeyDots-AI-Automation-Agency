import React from 'react';
import { INTRO_CALL_URL } from '../lib/introCall';

const EXPLORE_LINKS = [
  { label: 'Services', href: '/#service' },
  { label: 'Growth Analytics', href: '/#growth' },
  { label: 'Process', href: '/#process' },
  { label: 'Blog', href: '/blog' },
  { label: 'About Us', href: '/about' },
];

const CONNECT_LINKS = [
  { label: 'Contact Page', href: '/contact' },
  { label: 'Book a Strategy Call', href: INTRO_CALL_URL, external: true },
  { label: 'Email Us', href: 'mailto:info@heydots.com' },
];

const LEGAL_LINKS = [
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Data Protection', href: '/data-protection' },
  { label: 'Disclaimer', href: '/disclaimer' },
];

const footerLinkClass =
  'group inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-[32px] text-[13.5px] text-[#a9b7d0] hover:text-white transition-colors duration-200';

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

function FooterLinkColumn({
  title,
  label,
  links,
  onNavigate,
  bordered = false,
}: {
  title: string;
  label: string;
  links: FooterLinkItem[];
  onNavigate?: (to: string) => void;
  bordered?: boolean;
}) {
  return (
    <nav
      aria-label={label}
      className={bordered ? 'sm:border-l sm:border-white/[0.07] sm:pl-6' : ''}
    >
      <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#94a3b8] mb-4">
        {title}
      </h3>
      <ul className="flex flex-col gap-1">
        {links.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (
                  onNavigate &&
                  !item.external &&
                  !item.href.startsWith('mailto:')
                ) {
                  e.preventDefault();
                  onNavigate(item.href);
                }
              }}
              className={footerLinkClass}
            >
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                {item.label}
              </span>
              {item.external && (
                <span
                  aria-hidden="true"
                  className="text-[11px] text-[#60a5fa] opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                >
                  ↗
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface DriftbarFooterProps {
  onNavigate?: (to: string) => void;
}

export default function DriftbarFooter({ onNavigate }: DriftbarFooterProps) {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-5 pt-4 pb-24 md:pb-28">
      <footer
        id="footer"
        className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-white/[0.18] bg-[#0b0d14] shadow-[0_30px_90px_-18px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.16)] flex flex-col justify-between"
      >
        {/* Top Crisp Silver-Ice Hairline Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-10 h-[1px] z-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 35%, rgba(186,230,253,0.65) 50%, rgba(255,255,255,0.55) 65%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* High-Contrast Dark Graphite-Obsidian Surface (separates crisply from the cobalt page glow behind it) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background: [
              'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(255, 255, 255, 0.065), transparent 65%)',
              'radial-gradient(ellipse 50% 42% at 88% 100%, rgba(167, 139, 250, 0.09), transparent 62%)',
              'radial-gradient(ellipse 50% 42% at 12% 100%, rgba(56, 189, 248, 0.08), transparent 62%)',
              'linear-gradient(180deg, #131622 0%, #0c0e16 52%, #08090e 100%)',
            ].join(', '),
          }}
        />

        {/* Subtle Precision Dot Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-52 z-[1] opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.45) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
          }}
        />

        {/* Top Main Content Grid */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-start">
          {/* Left Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/');
                  }
                }}
                className="inline-flex items-center font-pacifico text-[30px] sm:text-[34px] text-white hover:opacity-90 transition-opacity"
                aria-label="HeyDots home"
              >
                HeyDots
              </a>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] font-medium text-[#e2e8f0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399]" />
                <span>Global Remote-First</span>
              </span>
            </div>

            <p className="mt-3.5 text-[13.5px] sm:text-[14.5px] text-[#a1aab8] leading-[1.65] max-w-[380px]">
              Intelligent AI ecosystems &amp; autonomous workflows engineered to streamline operations and scale revenue 24/7.
            </p>

            {/* Primary Email & Direct Call Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="mailto:info@heydots.com"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-white hover:bg-[#edf1f7] text-[#090b10] text-[13px] font-semibold shadow-[0_8px_24px_-8px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 transition-all"
              >
                <svg
                  className="w-3.5 h-3.5 shrink-0 text-[#090b10]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                </svg>
                <span>info@heydots.com</span>
              </a>

              <a
                href={INTRO_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.14] hover:border-white/[0.28] text-white text-[13px] font-medium hover:-translate-y-0.5 transition-all"
              >
                <span>Book a Call</span>
                <span aria-hidden="true" className="text-[#cbd5e1]">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* Right Link Columns: Explore, Connect, Legal */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-6">
            <FooterLinkColumn
              title="Explore"
              label="Footer explore navigation"
              links={EXPLORE_LINKS}
              onNavigate={onNavigate}
            />
            <FooterLinkColumn
              title="Connect"
              label="Footer connect navigation"
              links={CONNECT_LINKS}
              onNavigate={onNavigate}
              bordered
            />
            <FooterLinkColumn
              title="Legal"
              label="Footer legal navigation"
              links={LEGAL_LINKS}
              onNavigate={onNavigate}
              bordered
            />
          </div>
        </div>

        {/* Sculpted Oversized Platinum-Glass Wordmark */}
        <div
          aria-hidden="true"
          className="relative z-[2] select-none pointer-events-none flex justify-center overflow-hidden px-4 pt-2 pb-1 sm:pt-4"
        >
          <p
            className="font-pacifico whitespace-nowrap leading-[1.08] tracking-[0.01em]"
            style={{
              fontSize: 'clamp(3.2rem, 13.5vw, 8.25rem)',
              backgroundImage:
                'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(226,232,240,0.11) 56%, rgba(255,255,255,0.02) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            HeyDots
          </p>
        </div>

        {/* Bottom Copyright & Domain Strip */}
        <div className="relative z-10 mx-6 sm:mx-10 lg:mx-12 py-4 sm:py-5 border-t border-white/[0.09] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]">
          <p className="text-[#cbd5e1] font-medium">
            © 2024–2026 HeyDots · All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.08em] text-[#94a3b8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
              HEYDOTS.COM
            </span>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/[0.14] bg-white/[0.05] hover:bg-white/[0.12] hover:border-white/[0.28] text-[11.5px] font-medium text-[#e2e8f0] hover:text-white transition-all cursor-pointer"
            >
              <span>Top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
