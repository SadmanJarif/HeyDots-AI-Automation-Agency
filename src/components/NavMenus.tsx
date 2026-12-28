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
  const service = SERVICE_INDEX.find((s) => s.slug === active)!;
  const tool = toolForService(active);
  const tint = ACCENTS[serviceAccent(service.icon)];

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
      className="enter pointer-events-auto mb-3 hidden max-h-[calc(100dvh-104px)] w-full max-w-[1080px] md:grid md:grid-cols-[262px_1fr] lg:grid-cols-[318px_1fr] overflow-y-auto overscroll-contain rounded-card border border-white/20 bg-[#070a1e] p-2.5 shadow-[0_50px_110px_-24px_rgba(0,0,0,0.95)]"
    >
      <ul className="space-y-0.5 pr-2.5">
        {SERVICE_INDEX.map((s) => {
          const on = s.slug === active;
          return (
            <li key={s.slug}>
              <RouteLink
                to={`/services/${s.slug}`}
                onNavigate={onNavigate}
                onPointerEnter={() => setActive(s.slug)}
                onFocus={() => setActive(s.slug)}
                aria-current={currentPath === `/services/${s.slug}` ? 'page' : undefined}
                className={`flex h-[60px] items-center gap-3.5 rounded-inner px-2.5 text-[16px] font-medium tracking-[-0.015em] transition-colors ${FOCUS} ${on ? 'bg-white/[0.12] text-white' : 'text-soft'}`}
              >
                <ServiceIcon name={s.icon} size={42} />
                <span className="flex-1">{s.name}</span>
                <ArrowRight size={17} aria-hidden="true" className={on ? '' : 'opacity-0'} />
              </RouteLink>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col rounded-inner p-7" style={{ background: `radial-gradient(110% 90% at 100% 0%, color-mix(in srgb, ${tint} 24%, transparent), transparent 66%), #0d1230` }}>
        <p className="display text-[42px]">{service.name}</p>
        <p className="mt-2 text-[16px] leading-[1.5] text-soft">{service.tagline}.</p>
        <ul className="mb-3 mt-6 grid gap-2.5 xl:grid-cols-2">
          {service.subServices.map((x) => {
            const to = `/services/${service.slug}/${x.slug}`;
            return (
              <li key={x.slug}>
                <RouteLink to={to} onNavigate={onNavigate} className={`flex h-full min-h-[76px] items-center gap-3.5 rounded-inner bg-[#060919]/70 p-3 transition-colors hover:bg-white/[0.12] ${FOCUS}`}>
                  <SubServiceIcon slug={x.slug} size={20} />
                  <span>
                    <span className="block text-[15.5px] font-medium leading-[1.25] text-white">{x.name}</span>
                    <span className="mt-0.5 block text-[14px] leading-[1.35] text-dim">{subNote(x.slug)}</span>
                  </span>
                </RouteLink>
              </li>
            );
          })}
        </ul>
        <RouteLink
          to={toolPath(tool.slug)}
          onNavigate={onNavigate}
          className={`group mt-auto flex items-center gap-4 rounded-inner bg-ice p-3 pr-5 text-navy transition-colors hover:bg-white ${FOCUS}`}
        >
          <PixelTile name={tool.icon} accent={tool.accent} size={48} />
          <span className="flex-1">
            <span className="block text-[16.5px] font-semibold tracking-[-0.02em]">{tool.hook}</span>
            <span className="block text-[14.5px] text-[#414a70]">Free {tool.name[0].toLowerCase() === 'a' ? tool.name : tool.name.toLowerCase()}, {tool.time}</span>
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
      className="msheet !mb-0 max-h-[92dvh] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-b-0 border-white/15 px-4 pb-[max(16px,env(safe-area-inset-bottom))] text-white"
    >
      <div aria-hidden="true" className="msheet-handle" />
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
    </dialog>
  );
};
