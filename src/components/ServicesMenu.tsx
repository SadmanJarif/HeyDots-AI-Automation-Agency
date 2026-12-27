import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { getServiceAccent } from '../data/serviceVisuals';
import { INTRO_CALL_URL } from '../lib/introCall';
import { RouteLink, ServiceIcon, type Navigate } from './services/shared';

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

  return (
    <motion.div
      ref={panelRef}
      id="services-menu"
      role="group"
      aria-label="Services menu"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
      transition={{ duration: 0.24, ease: EASE }}
      className="pointer-events-auto mb-3 hidden max-h-[calc(100dvh-104px)] w-full max-w-[1200px] overflow-y-auto overscroll-contain rounded-[28px] border border-white/10 bg-[#080b14] p-4 shadow-[0_40px_90px_-24px_rgba(0,0,0,0.95)] md:block lg:p-5"
    >
      <div className="flex items-center justify-between gap-4 pb-3 pl-2">
        <p className="text-[17px] font-medium tracking-[-0.02em] text-white">What we do</p>
        <RouteLink
          to="/services"
          onNavigate={onNavigate}
          className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.14] ${FOCUS}`}
        >
          All services <ArrowRight size={15} aria-hidden="true" />
        </RouteLink>
      </div>
      <ul className="grid grid-cols-2 gap-2.5 min-[900px]:grid-cols-3 lg:grid-cols-4">
        {SERVICES_DATA.map((s) => {
          const accent = getServiceAccent(s.slug);
          const path = `/services/${s.slug}`;
          return (
            <li
              key={s.slug}
              className="rounded-[20px] border p-3"
              style={{
                borderColor: `${accent}40`,
                background: `linear-gradient(180deg, color-mix(in srgb, ${accent} 20%, #0a0d17), #0a0d17 85%)`,
              }}
            >
              <RouteLink
                to={path}
                onNavigate={onNavigate}
                aria-current={currentPath === path ? 'page' : undefined}
                className={`group flex items-center gap-3 rounded-[13px] text-[15px] font-semibold leading-[1.2] tracking-[-0.015em] text-white ${FOCUS}`}
              >
                <ServiceIcon name={s.icon} accent={accent} size={18} />
                <span className="group-hover:underline group-hover:underline-offset-4">{s.name}</span>
              </RouteLink>
              <ul className="mt-2 border-t border-white/10 pt-1.5">
                {s.subServices.map((sub) => {
                  const subPath = `${path}/${sub.slug}`;
                  const here = currentPath === subPath;
                  return (
                    <li key={sub.slug}>
                      <RouteLink
                        to={subPath}
                        onNavigate={onNavigate}
                        aria-current={here ? 'page' : undefined}
                        className={`flex min-h-[30px] items-start gap-2.5 rounded-[9px] px-2 py-1.5 text-[13.5px] leading-[1.35] transition-colors hover:bg-white/[0.08] hover:text-white ${FOCUS} ${
                          here ? 'bg-white/[0.08] text-white' : 'text-[#c5ccd8]'
                        }`}
                      >
                        <span aria-hidden="true" className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                        {sub.name}
                      </RouteLink>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
        <li
          className="flex flex-col rounded-[20px] p-4 min-[900px]:max-lg:col-span-2"
          style={{ background: 'linear-gradient(155deg, #5b3fd6, #2b1d66 80%)' }}
        >
          <p className="aph-serif-title text-[27px]" style={{ lineHeight: 1.08 }}>
            Not sure where to start?
          </p>
          <p className="mt-2 text-[13.5px] leading-[1.5] text-[#e4deff]">
            See if AI recommends you, or talk it through with us for 30 minutes.
          </p>
          <div className="mt-auto space-y-2 pt-4">
            <a
              href={INTRO_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className={`flex min-h-[40px] items-center justify-center rounded-[12px] bg-white text-[14px] font-semibold text-[#1b1147] transition-colors hover:bg-[#ede9fe] ${FOCUS}`}
            >
              Book a call
            </a>
            <RouteLink
              to="/#visibility-check"
              onNavigate={onNavigate}
              className={`flex min-h-[40px] items-center justify-center rounded-[12px] border border-white/35 text-[14px] font-medium text-white transition-colors hover:bg-white/10 ${FOCUS}`}
            >
              Free AI visibility check
            </RouteLink>
          </div>
        </li>
      </ul>
    </motion.div>
  );
};
