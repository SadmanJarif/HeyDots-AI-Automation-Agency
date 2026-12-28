import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SERVICE_INDEX } from '../data/serviceIndex';
import { toolForService, toolPath } from '../data/tools';
import { INTRO_CALL_URL } from '../lib/introCall';
import { ACCENTS, PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { ArrowTile, RouteLink, ServiceIcon, serviceAccent, type Navigate } from './services/shared';
import { SubServiceIcon, subNote } from './services/subServices';
import { Wordmark } from './Wordmark';
import './MobileSheet.css';

const FOCUS = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c4b5fd]';

const PANEL_GLOW: Record<string, string> = Object.fromEntries(
  SERVICE_INDEX.map((s) => {
    const hex = ACCENTS[serviceAccent(s.icon)];
    return [s.slug, `radial-gradient(100% 85% at 100% 0%, ${hex}36, transparent 64%), #0d1230`];
  })
);

interface MenuProps {
  currentPath: string;
  onNavigate: Navigate;
  onClose: () => void;
}

/** Panel above the bottom bar: services on the left, what each one covers on the right. */
export const ServicesPanel: React.FC<MenuProps & { triggerRef: React.RefObject<HTMLButtonElement | null> }> = ({
  currentPath,
  onNavigate,
  onClose,
  triggerRef,
}) => {
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(() => SERVICE_INDEX.find((s) => currentPath.startsWith(`/services/${s.slug}`))?.slug ?? SERVICE_INDEX[0].slug);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const intentTimer = useRef<number | null>(null);
  const service = SERVICE_INDEX.find((s) => s.slug === active)!;
  const tool = toolForService(active);

  const clearIntent = () => {
    if (intentTimer.current !== null) {
      window.clearTimeout(intentTimer.current);
      intentTimer.current = null;
    }
  };

  useEffect(() => clearIntent, []);

  const handleNavMove = (e: React.PointerEvent<HTMLUListElement>) => {
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleNavEnter = (slug: string, e: React.PointerEvent<HTMLAnchorElement>) => {
    if (slug === active) {
      clearIntent();
      return;
    }
    const prev = lastPos.current;
    lastPos.current = { x: e.clientX, y: e.clientY };
    const dx = prev ? e.clientX - prev.x : 0;
    const dy = prev ? Math.abs(e.clientY - prev.y) : 0;
    // Pointer heading diagonally toward the right sub-services pane: wait briefly so crossing a neighbor does not hijack it.
    if (dx > 2 && dx >= dy * 0.45) {
      clearIntent();
      intentTimer.current = window.setTimeout(() => {
        intentTimer.current = null;
        setActive(slug);
      }, 150);
      return;
    }
    clearIntent();
    setActive(slug);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      onClose();
      triggerRef.current?.focus();
    };
    const outside = (e: Event) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !triggerRef.current?.contains(t)) onClose();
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
    <div
      ref={panel}
      id="services-menu"
      role="group"
      aria-label="Services"
      data-lenis-prevent
      className="enter pointer-events-auto mb-3 hidden max-h-[calc(100dvh-104px)] w-full max-w-[1080px] overflow-hidden rounded-card border border-white/20 bg-[#070a1e] p-2.5 shadow-[0_36px_80px_-20px_rgba(0,0,0,0.92)] md:grid md:h-[524px] md:grid-cols-[252px_1fr] lg:h-[488px] lg:grid-cols-[308px_1fr]"
    >
      <ul
        className="flex flex-col gap-1 self-start pr-2.5"
        onPointerMove={handleNavMove}
        onPointerLeave={() => {
          lastPos.current = null;
        }}
      >
        {SERVICE_INDEX.map((s) => {
          const on = s.slug === active;
          return (
            <li key={s.slug}>
              <RouteLink
                to={`/services/${s.slug}`}
                onNavigate={onNavigate}
                onPointerEnter={(e) => handleNavEnter(s.slug, e)}
                onFocus={() => {
                  clearIntent();
                  setActive(s.slug);
                }}
                aria-current={currentPath === `/services/${s.slug}` ? 'page' : undefined}
                className={`flex h-[60px] items-center gap-3.5 rounded-inner px-2.5 text-[16px] font-medium tracking-[-0.015em] transition-colors duration-150 ${FOCUS} ${on ? 'bg-white/[0.12] text-white' : 'text-soft hover:text-white'}`}
              >
                <ServiceIcon name={s.icon} size={42} />
                <span className="flex-1">{s.name}</span>
                <ArrowRight size={17} aria-hidden="true" className={on ? '' : 'opacity-0'} />
              </RouteLink>
            </li>
          );
        })}
      </ul>
      <div
        onPointerEnter={clearIntent}
        className="flex min-h-0 flex-col overflow-y-auto overscroll-contain rounded-inner p-6 lg:p-7"
        style={{ background: PANEL_GLOW[service.slug], contain: 'layout style' }}
      >
        <p className="display text-[38px] lg:text-[40px]">{service.name}</p>
        <p className="mt-1.5 text-[15.5px] leading-[1.45] text-soft">{service.tagline}.</p>
        <ul className="mb-3 mt-5 grid content-start gap-2.5 lg:grid-cols-2">
          {service.subServices.map((x) => {
            const to = `/services/${service.slug}/${x.slug}`;
            return (
              <li key={x.slug}>
                <RouteLink to={to} onNavigate={onNavigate} className={`flex h-full min-h-[72px] items-center gap-3.5 rounded-inner bg-[#060919]/75 p-3 transition-colors duration-150 hover:bg-white/[0.12] ${FOCUS}`}>
                  <SubServiceIcon slug={x.slug} size={20} />
                  <span>
                    <span className="block text-[15px] font-medium leading-[1.25] text-white">{x.name}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-[1.35] text-dim">{subNote(x.slug)}</span>
                  </span>
                </RouteLink>
              </li>
            );
          })}
        </ul>
        <RouteLink
          to={toolPath(tool.slug)}
          onNavigate={onNavigate}
          className={`group mt-auto flex items-center gap-4 rounded-inner bg-ice p-3 pr-5 text-navy transition-colors duration-150 hover:bg-white ${FOCUS}`}
        >
          <PixelTile name={tool.icon} accent={tool.accent} size={46} />
          <span className="flex-1">
            <span className="block text-[16px] font-semibold tracking-[-0.02em]">{tool.hook}</span>
            <span className="block text-[14px] text-[#414a70]">Free {tool.name[0].toLowerCase() === 'a' ? tool.name : tool.name.toLowerCase()}, {tool.time}</span>
          </span>
          <ArrowRight size={19} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </RouteLink>
      </div>
    </div>
  );
};

const PAGES: { label: string; to: string; icon: PixelIconName; accent: Accent }[] = [
  { label: 'Pricing', to: '/pricing', icon: 'tag', accent: 'mint' },
  { label: 'Blog', to: '/blog', icon: 'book', accent: 'pink' },
  { label: 'About', to: '/about', icon: 'people', accent: 'cobalt' },
];

const SHORT: Record<string, string> = { 'content-authority': 'Content', 'ai-agents-automation': 'AI Agents', 'product-marketing': 'Product', gtm: 'GTM' };

/** Phone menu. A native dialog, so focus, Escape and the page behind are handled by the browser. */
export const MobileSheet: React.FC<MenuProps> = ({ currentPath, onNavigate, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="msheet !mt-0 max-h-[calc(100svh-20px)] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-b-[28px] border border-t-0 border-white/15 px-4 pb-3 pt-[env(safe-area-inset-top)] text-white"
    >
      <div className="flex items-center justify-between py-3 pl-2">
        <Wordmark className="h-[26px] w-auto" />
        <button type="button" onClick={onClose} aria-label="Close menu" className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.08] transition-transform active:scale-90 ${FOCUS}`}>
          <X size={19} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between px-1">
        <h2 className="msheet-label">Services</h2>
        <RouteLink to="/services" onNavigate={onNavigate} className="flex min-h-[40px] items-center gap-1 text-[14px] font-medium text-lilac">
          See all <ArrowRight size={15} aria-hidden="true" />
        </RouteLink>
      </div>
      <ul className="mt-1 grid grid-cols-2 gap-2">
        {SERVICE_INDEX.map((s, i) => {
          const to = `/services/${s.slug}`;
          return (
            <li key={s.slug} className="msheet-item" style={{ '--i': i } as React.CSSProperties}>
              <RouteLink
                to={to}
                onNavigate={onNavigate}
                aria-current={currentPath.startsWith(to) ? 'page' : undefined}
                className={`msheet-row flex h-[56px] items-center gap-2.5 rounded-[16px] px-2.5 text-[14.5px] font-medium leading-[1.2] ${FOCUS}`}
              >
                <ServiceIcon name={s.icon} size={34} />
                {SHORT[s.slug] ?? s.name}
              </RouteLink>
            </li>
          );
        })}
      </ul>

      <h2 className="msheet-label mt-5 px-1">Company</h2>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {PAGES.map((p, i) => (
          <li key={p.to} className="msheet-item" style={{ '--i': i + SERVICE_INDEX.length } as React.CSSProperties}>
            <RouteLink
              to={p.to}
              onNavigate={onNavigate}
              aria-current={currentPath === p.to ? 'page' : undefined}
              className={`msheet-row flex h-[78px] flex-col items-center justify-center gap-1.5 rounded-[16px] text-[13.5px] font-medium ${FOCUS}`}
            >
              <PixelTile name={p.icon} accent={p.accent} size={34} />
              {p.label}
            </RouteLink>
          </li>
        ))}
      </ul>

      <div className="msheet-item mt-4 grid grid-cols-[1fr_1.5fr] gap-2" style={{ '--i': SERVICE_INDEX.length + PAGES.length } as React.CSSProperties}>
        <RouteLink to="/contact" onNavigate={onNavigate} className="aph-btn-secondary !min-h-[50px]">
          Contact
        </RouteLink>
        <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" className="aph-btn-primary !min-h-[50px]">
          Book a call <ArrowTile />
        </a>
      </div>
      <p className="msheet-item mt-3 text-center text-[12.5px] text-[#8f9bd6]" style={{ '--i': SERVICE_INDEX.length + PAGES.length + 1 } as React.CSSProperties}>
        30 minutes with a founder. No pitch deck.
      </p>
      <div aria-hidden="true" className="msheet-handle" />
    </dialog>
  );
};
