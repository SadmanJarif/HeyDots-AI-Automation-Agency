import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { INTRO_CALL_URL } from '../lib/introCall';
import { ArrowTile, RouteLink, type Navigate } from './services/shared';
import { SubServiceIcon, subNote } from './services/subServices';
import './AboutPixelHero.css';

const EASE = [0.22, 1, 0.36, 1] as const;
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-[#c4b5fd]';

interface MenuProps {
  currentPath: string;
  onNavigate: Navigate;
}

/** Desktop and tablet panel that opens above the floating navbar. */
export const ServicesMegaMenu: React.FC<
  MenuProps & { onClose: () => void; triggerRef: React.RefObject<HTMLButtonElement | null> }
> = ({ currentPath, onNavigate, onClose, triggerRef }) => {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(
    () => SERVICES_DATA.find((x) => currentPath.startsWith(`/services/${x.slug}`))?.slug ?? SERVICES_DATA[0].slug
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      onClose();
      triggerRef.current?.focus();
    };
    const outside = (e: Event) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !triggerRef.current?.contains(t)) onClose();
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [onClose, triggerRef]);

  const service = SERVICES_DATA.find((x) => x.slug === active)!;
  const path = `/services/${service.slug}`;

  return (
    <motion.div
      ref={panelRef}
      id="services-menu"
      data-lenis-prevent
      role="group"
      aria-label="Services menu"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
      transition={{ duration: 0.24, ease: EASE }}
      className="pointer-events-auto mb-3 hidden max-h-[calc(100dvh-104px)] w-full max-w-[1120px] overflow-y-auto overscroll-contain rounded-[32px] border border-white/15 bg-[#090c17] p-2.5 shadow-[0_50px_110px_-24px_rgba(0,0,0,0.95)] md:grid md:grid-cols-[270px_1fr] lg:grid-cols-[310px_1fr]"
    >
      <div className="flex flex-col p-2">
        <ul className="space-y-0.5">
          {SERVICES_DATA.map((x) => {
            const on = x.slug === active;
            return (
              <li key={x.slug}>
                <RouteLink
                  to={`/services/${x.slug}`}
                  onNavigate={onNavigate}
                  onPointerEnter={() => setActive(x.slug)}
                  onFocus={() => setActive(x.slug)}
                  aria-current={currentPath === `/services/${x.slug}` ? 'page' : undefined}
                  className={`flex min-h-[54px] items-center justify-between gap-3 rounded-[17px] px-4 text-[16.5px] font-medium tracking-[-0.02em] transition-colors ${FOCUS} ${
                    on ? 'bg-white text-[#14172b]' : 'text-[#c5ccd8] hover:text-white'
                  }`}
                >
                  {x.name}
                  <ArrowRight size={17} aria-hidden="true" className={on ? '' : 'opacity-0'} />
                </RouteLink>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex gap-5 px-4 pb-2 pt-5 text-[15px] font-medium text-white">
          <RouteLink to="/services" onNavigate={onNavigate} className={`inline-flex min-h-[44px] items-center hover:underline ${FOCUS}`}>
            All services
          </RouteLink>
          <RouteLink to="/pricing" onNavigate={onNavigate} className={`inline-flex min-h-[44px] items-center hover:underline ${FOCUS}`}>
            Pricing
          </RouteLink>
        </div>
      </div>

      <div
        className="flex min-h-[470px] flex-col rounded-[24px] border border-[#8b7bff]/40 p-6 lg:p-8"
        style={{ background: 'radial-gradient(90% 90% at 100% 100%, #0c38ff, transparent 70%), linear-gradient(180deg,#141236,#1d1654 60%,#3a24b8)' }}
      >
        <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: EASE }} className="flex flex-1 flex-col">
          <p className="aph-serif-title text-[38px] lg:text-[46px]" style={{ lineHeight: 1 }}>
            {service.name}
          </p>
          <p className="mt-2.5 max-w-[520px] text-[16px] leading-[1.5] text-[#dcd9f7]">{service.tagline}.</p>
          <ul className="mt-7 grid gap-2.5 lg:grid-cols-2">
            {service.subServices.map((sub) => {
              const to = `${path}/${sub.slug}`;
              return (
                <li key={sub.slug}>
                  <RouteLink
                    to={to}
                    onNavigate={onNavigate}
                    aria-current={currentPath === to ? 'page' : undefined}
                    className={`flex h-full min-h-[84px] items-center gap-4 rounded-[20px] border border-white/15 bg-[#070918]/60 p-3.5 transition-colors hover:border-white/50 hover:bg-[#070918]/90 ${FOCUS}`}
                  >
                    <SubServiceIcon slug={sub.slug} size={22} />
                    <span>
                      <span className="block text-[16px] font-medium leading-[1.25] tracking-[-0.015em] text-white">{sub.name}</span>
                      <span className="mt-1 block text-[14.5px] leading-[1.35] text-[#c9c6ea]">{subNote(sub.slug)}</span>
                    </span>
                  </RouteLink>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto flex items-center justify-between gap-4 pt-7">
            <p className="text-[15.5px] text-white">Not sure which one you need?</p>
            <a
              href={INTRO_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="aph-btn-primary gap-2"
            >
              Book a call <ArrowTile />
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
