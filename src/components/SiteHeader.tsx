import React, { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { INTRO_CALL_URL } from '../lib/introCall';
import { RouteLink, type Navigate } from './services/shared';
import { Wordmark } from './Wordmark';

const loadMenus = () => import('./NavMenus');
const ServicesPanel = lazy(() => loadMenus().then((m) => ({ default: m.ServicesPanel })));
const MobileSheet = lazy(() => loadMenus().then((m) => ({ default: m.MobileSheet })));

const LINKS = [
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-[#c4b5fd]';
const LINK = `inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[14px] transition-colors lg:px-3.5 ${FOCUS}`;
const tone = (on: boolean) => (on ? 'bg-white/[0.08] text-white' : 'text-[#aeb6c4] hover:text-white');

/**
 * Floating pill pinned to the bottom on all devices (mobile, tablet, and desktop),
 * with the services panel (desktop) or submenu sheet (mobile) opening smoothly above it.
 */
export const SiteHeader: React.FC<{ currentPath: string; onNavigate: Navigate }> = ({ currentPath, onNavigate }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeServices = useCallback(() => setServicesOpen(false), []);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  const go: Navigate = (to) => {
    setServicesOpen(false);
    setSheetOpen(false);
    onNavigate(to);
  };
  const isHere = (to: string) => currentPath === to || currentPath.startsWith(`${to}/`);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex flex-col items-center px-3 md:bottom-[max(20px,env(safe-area-inset-bottom))] md:px-4">
        {servicesOpen && (
          <Suspense fallback={null}>
            <ServicesPanel currentPath={currentPath} onNavigate={go} onClose={closeServices} triggerRef={trigger} />
          </Suspense>
        )}
        <nav
          aria-label="Main"
          className="pointer-events-auto relative flex w-full max-w-[440px] items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0c1018]/[0.94] py-1.5 pl-4 pr-1.5 shadow-[0_18px_50px_-14px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl md:w-auto md:max-w-none md:gap-1 md:pl-2"
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#a78bfa]/80 to-transparent" />
          <RouteLink to="/" onNavigate={go} aria-label="HeyDots home" className={`inline-flex h-10 shrink-0 items-center rounded-full px-1.5 text-[#f4f6fb] transition-opacity hover:opacity-80 md:px-3 ${FOCUS}`}>
            <Wordmark className="h-[27px] w-auto" />
          </RouteLink>

          <div className="mx-1 hidden items-center md:flex">
            <button
              ref={trigger}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onPointerEnter={() => void loadMenus()}
              onFocus={() => void loadMenus()}
              onClick={() => setServicesOpen((v) => !v)}
              className={`${LINK} ${servicesOpen ? 'bg-white/[0.12] text-white ring-1 ring-white/60' : tone(isHere('/services'))}`}
            >
              Services
              <ChevronUp size={14} aria-hidden="true" className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {LINKS.map((l) => (
              <RouteLink key={l.to} to={l.to} onNavigate={go} aria-current={isHere(l.to) ? 'page' : undefined} className={`${LINK} ${tone(isHere(l.to))}`}>
                {l.label}
              </RouteLink>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <a
              href={INTRO_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-10 items-center whitespace-nowrap rounded-full bg-[#7c3aed] px-4 text-[14px] font-medium text-white shadow-[0_8px_22px_-10px_rgba(139,92,246,0.9)] transition-colors hover:bg-[#6d28d9] ${FOCUS}`}
            >
              Book a call
            </a>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
              aria-label={sheetOpen ? 'Close menu' : 'Open menu'}
              onPointerDown={() => void loadMenus()}
              onClick={() => setSheetOpen((v) => !v)}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors md:hidden ${
                sheetOpen
                  ? 'border-[#c4b5fd]/60 bg-white/[0.14] text-white'
                  : 'border-white/10 bg-white/[0.06] text-[#edf0f5] hover:bg-white/[0.12]'
              } ${FOCUS}`}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3.5 5.75H14.5M3.5 12.25H14.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </header>
      {sheetOpen && (
        <Suspense fallback={null}>
          <MobileSheet currentPath={currentPath} onNavigate={go} onClose={closeSheet} />
        </Suspense>
      )}
    </>
  );
};
