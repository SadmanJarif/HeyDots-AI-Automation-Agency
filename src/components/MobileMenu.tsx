import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Info, Mail, Newspaper, Tag } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { getServiceAccent } from '../data/serviceVisuals';
import { INTRO_CALL_URL } from '../lib/introCall';
import { GLOW, RouteLink, ServiceIcon, type Navigate } from './services/shared';

const FOCUS = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c4b5fd]';

const PAGES = [
  { label: 'Pricing', to: '/pricing', icon: Tag },
  { label: 'Blog', to: '/blog', icon: Newspaper },
  { label: 'About', to: '/about', icon: Info },
  { label: 'Contact', to: '/contact', icon: Mail },
];

/** Phone menu: a short first screen, and a second screen for the services. */
export const MobileMenu: React.FC<{ currentPath: string; onNavigate: Navigate; onClose: () => void }> = ({
  currentPath,
  onNavigate,
  onClose,
}) => {
  const reduced = useReducedMotion();
  const [view, setView] = useState<'main' | 'services'>('main');
  const [open, setOpen] = useState<string | null>(
    () => SERVICES_DATA.find((s) => currentPath.startsWith(`/services/${s.slug}`))?.slug ?? null
  );
  const servicesBtn = useRef<HTMLButtonElement>(null);
  const backBtn = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    (view === 'services' ? backBtn : servicesBtn).current?.focus({ preventScroll: true });
  }, [view]);

  const show = (next: 'main' | 'services') => {
    moved.current = true;
    setView(next);
  };

  const enter = reduced ? false : { opacity: 0, x: view === 'services' ? 26 : moved.current ? -26 : 0 };

  if (view === 'services') {
    return (
      <motion.div key="services" initial={enter} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-[#0c1018] p-2">
          <button
            ref={backBtn}
            type="button"
            onClick={() => show('main')}
            className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-[14px] px-3 text-[17px] font-medium text-white ${FOCUS}`}
          >
            <ArrowLeft size={19} aria-hidden="true" /> Services
          </button>
          <RouteLink
            to="/services"
            onNavigate={onNavigate}
            className={`flex min-h-[48px] items-center rounded-[14px] px-3 text-[15px] font-medium text-[#c4b5fd] ${FOCUS}`}
          >
            See all
          </RouteLink>
        </div>
        <ul className="p-2">
          {SERVICES_DATA.map((s) => {
            const on = open === s.slug;
            const path = `/services/${s.slug}`;
            return (
              <li key={s.slug} className={`rounded-[18px] transition-colors ${on ? 'bg-white/[0.07]' : ''}`}>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`m-${s.slug}`}
                  onClick={() => setOpen(on ? null : s.slug)}
                  className={`flex min-h-[62px] w-full cursor-pointer items-center gap-3.5 rounded-[18px] px-2.5 text-left ${FOCUS}`}
                >
                  <ServiceIcon name={s.icon} accent={getServiceAccent(s.slug)} size={19} />
                  <span className="flex-1 text-[16.5px] font-medium leading-[1.25] tracking-[-0.015em] text-white">{s.name}</span>
                  <ChevronDown size={18} aria-hidden="true" className={`mr-1.5 shrink-0 text-[#aeb5c0] transition-transform ${on ? 'rotate-180' : ''}`} />
                </button>
                <div id={`m-${s.slug}`} hidden={!on} className="px-2.5 pb-3">
                  <ul className="border-l border-white/15 pl-3 ml-[21px]">
                    {s.subServices.map((x) => {
                      const to = `${path}/${x.slug}`;
                      return (
                        <li key={x.slug}>
                          <RouteLink
                            to={to}
                            onNavigate={onNavigate}
                            aria-current={currentPath === to ? 'page' : undefined}
                            className={`flex min-h-[46px] items-center rounded-[10px] px-2.5 py-2 text-[15.5px] leading-[1.3] ${FOCUS} ${currentPath === to ? 'font-medium text-white' : 'text-[#c5ccd8]'}`}
                          >
                            {x.name}
                          </RouteLink>
                        </li>
                      );
                    })}
                  </ul>
                  <RouteLink
                    to={path}
                    onNavigate={onNavigate}
                    className={`mt-2 flex min-h-[46px] items-center justify-between rounded-[13px] bg-white/[0.1] px-4 text-[15.5px] font-medium leading-[1.25] text-white ${FOCUS}`}
                  >
                    <span>Open {s.name}</span>
                    <ArrowRight size={17} aria-hidden="true" className="shrink-0" />
                  </RouteLink>
                </div>
              </li>
            );
          })}
        </ul>
      </motion.div>
    );
  }

  return (
    <motion.div key="main" initial={enter} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }} className="space-y-2 p-2">
      <button
        ref={servicesBtn}
        type="button"
        onClick={() => show('services')}
        className={`block w-full cursor-pointer rounded-[20px] border border-[#8b7bff]/50 p-4 text-left ${FOCUS}`}
        style={{ background: GLOW.violet }}
      >
        <span className="flex items-center justify-between text-[21px] font-medium tracking-[-0.025em] text-white">
          Services <ArrowRight size={20} aria-hidden="true" />
        </span>
        <span className="mt-1 block text-[15px] leading-[1.45] text-[#dcd9f7]">AI search, SEO, content, ads and AI agents</span>
        <span aria-hidden="true" className="mt-4 flex justify-between gap-1">
          {SERVICES_DATA.map((s) => (
            <span key={s.slug} className="[&>span]:!h-9 [&>span]:!w-9 [&>span]:!rounded-[11px] [&>span]:!border-transparent [&>span]:!bg-[#f7f7fd] [&>span]:!text-[#2b1d8a]">
              <ServiceIcon name={s.icon} accent="#2b1d8a" size={17} />
            </span>
          ))}
        </span>
      </button>
      <ul className="grid grid-cols-2 gap-2">
        {PAGES.map((p) => {
          const here = currentPath === p.to;
          return (
            <li key={p.to}>
              <RouteLink
                to={p.to}
                onNavigate={onNavigate}
                aria-current={here ? 'page' : undefined}
                className={`flex min-h-[60px] items-center gap-3 rounded-[18px] px-4 text-[16.5px] font-medium tracking-[-0.015em] text-white transition-colors active:bg-white/[0.14] ${FOCUS} ${
                  here ? 'bg-white/[0.14] ring-1 ring-inset ring-[#a78bfa]' : 'bg-white/[0.06]'
                }`}
              >
                <p.icon size={19} aria-hidden="true" className="text-[#c4b5fd]" />
                {p.label}
              </RouteLink>
            </li>
          );
        })}
      </ul>
      <RouteLink
        to="/#visibility-check"
        onNavigate={onNavigate}
        className={`flex min-h-[54px] items-center justify-center rounded-[18px] bg-white text-[16px] font-semibold text-[#120b3d] ${FOCUS}`}
      >
        Free AI visibility check
      </RouteLink>
      <a
        href={INTRO_CALL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className={`flex min-h-[50px] items-center justify-center gap-1.5 rounded-[18px] text-[15.5px] font-medium text-white ${FOCUS}`}
      >
        Book a 30-minute call <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </motion.div>
  );
};
