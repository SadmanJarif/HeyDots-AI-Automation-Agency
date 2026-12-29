import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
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
    // Accent light from the top corner, cobalt from below, over a faint pixel grid like the hero sky.
    return [
      s.slug,
      `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.09) 1px, transparent 1.6px) 0 0 / 18px 18px, radial-gradient(90% 75% at 100% 0%, ${hex}4d, transparent 68%), radial-gradient(80% 70% at 0% 100%, rgba(5,35,204,0.5), transparent 72%), #0b102e`,
    ];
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
      className="enter pointer-events-auto mb-3 hidden max-h-[calc(100dvh-104px)] w-full max-w-[1080px] overflow-hidden rounded-card border border-[#7ea4ff]/35 bg-[linear-gradient(160deg,#0e1a5e_0%,#0a0f34_45%,#070a1e_100%)] p-2.5 shadow-[0_36px_80px_-20px_rgba(0,0,0,0.92),0_0_60px_-24px_rgba(61,92,255,0.75),inset_0_1px_0_rgba(255,255,255,0.12)] md:grid md:h-[524px] md:grid-cols-[252px_1fr] lg:h-[488px] lg:grid-cols-[308px_1fr]"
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
                className={`flex h-[60px] items-center gap-3.5 rounded-inner px-2.5 text-[16px] font-medium tracking-[-0.015em] transition-colors duration-150 ${FOCUS} ${on ? 'bg-white/[0.11] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]' : 'text-soft hover:bg-white/[0.05] hover:text-white'}`}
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
        className="flex min-h-0 flex-col overflow-y-auto overscroll-contain rounded-inner border border-white/10 p-6 lg:p-7"
        style={{ background: PANEL_GLOW[service.slug], contain: 'layout style', '--accent': ACCENTS[serviceAccent(service.icon)] } as React.CSSProperties}
      >
        <p className="display text-[38px] lg:text-[40px]">{service.name}</p>
        <p className="mt-1.5 text-[15.5px] leading-[1.45] text-soft">{service.tagline}.</p>
        <ul className="mb-3 mt-5 grid content-start gap-2.5 lg:grid-cols-2">
          {service.subServices.map((x) => {
            const to = `/services/${service.slug}/${x.slug}`;
            return (
              <li key={x.slug}>
                <RouteLink to={to} onNavigate={onNavigate} className={`group/sub flex h-full min-h-[84px] items-center gap-3.5 rounded-inner border border-white/10 bg-[#070b22]/80 p-3.5 transition duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[#141a45] motion-reduce:hover:translate-y-0 ${FOCUS}`}>
                  <SubServiceIcon slug={x.slug} size={20} />
                  <span className="flex-1">
                    <span className="block text-[15px] font-medium leading-[1.25] text-white">{x.name}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-[1.35] text-dim">{subNote(x.slug)}</span>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" className="hidden shrink-0 -translate-x-1 text-white opacity-0 xl:block transition group-hover/sub:translate-x-0 group-hover/sub:opacity-100" />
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
  { label: 'Tools', to: '/free-tools', icon: 'spark', accent: 'violet' },
  { label: 'Blog', to: '/blog', icon: 'book', accent: 'pink' },
  { label: 'About', to: '/about', icon: 'people', accent: 'cobalt' },
];

const DRAG_DISMISS_DISTANCE = 110;
const DRAG_DISMISS_RATIO = 0.24;
const DRAG_DISMISS_VELOCITY = 0.45; // px/ms

/**
 * Bottom-up mobile menu sheet matching the bottom floating navbar.
 * Features a working pull-down grab handle (plus header and top-of-scroll pull-to-dismiss),
 * and expandable service submenus with sub-services and matching free tool shortcuts.
 */
export const MobileSheet: React.FC<MenuProps> = ({ currentPath, onNavigate, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef({
    active: false,
    pointerId: null as number | null,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    dy: 0,
    vy: 0,
    moved: false,
    anyMove: false,
  });

  const [expanded, setExpanded] = useState<string | null>(
    () => SERVICE_INDEX.find((s) => currentPath.startsWith(`/services/${s.slug}`))?.slug ?? null
  );

  const applyOffset = (dy: number) => {
    const d = ref.current;
    if (!d) return;
    const clamped = Math.max(0, dy);
    const h = Math.max(d.offsetHeight, 320);
    const backdrop = Math.max(0, 1 - clamped / (h * 0.92));
    d.style.transform = `translate3d(0, ${clamped}px, 0)`;
    d.style.setProperty('--msheet-backdrop', backdrop.toFixed(3));
  };

  const dismiss = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const d = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!d || reduced) {
      onClose();
      return;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    d.removeAttribute('data-dragging');
    d.removeAttribute('data-settling');
    d.setAttribute('data-closing', 'true');
    // Force layout so transitioning from the current drag offset to 100% animates smoothly.
    void d.offsetHeight;
    d.style.transform = 'translate3d(0, 100%, 0)';
    d.style.setProperty('--msheet-backdrop', '0');

    const finish = () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      d.removeEventListener('transitionend', onEnd);
      onClose();
    };
    const onEnd = (e: TransitionEvent) => {
      if (e.target === d && e.propertyName === 'transform') finish();
    };
    d.addEventListener('transitionend', onEnd);
    closeTimerRef.current = window.setTimeout(finish, 260);
  }, [onClose]);

  const snapBack = useCallback(() => {
    const d = ref.current;
    if (!d) return;
    d.removeAttribute('data-dragging');
    d.setAttribute('data-settling', 'true');
    void d.offsetHeight;
    d.style.transform = 'translate3d(0, 0, 0)';
    d.style.setProperty('--msheet-backdrop', '1');

    const done = () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      d.removeEventListener('transitionend', onEnd);
      if (!closingRef.current && !dragRef.current.active) {
        d.removeAttribute('data-settling');
        d.style.transform = '';
        d.style.removeProperty('--msheet-backdrop');
      }
    };
    const onEnd = (e: TransitionEvent) => {
      if (e.target === d && e.propertyName === 'transform') done();
    };
    d.addEventListener('transitionend', onEnd);
    settleTimerRef.current = window.setTimeout(done, 300);
  }, []);

  const beginDrag = (clientY: number, pointerId: number | null) => {
    if (closingRef.current || !ref.current) return;
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    ref.current.removeAttribute('data-settling');
    dragRef.current = {
      active: true,
      pointerId,
      startY: clientY,
      lastY: clientY,
      lastTime: performance.now(),
      dy: 0,
      vy: 0,
      moved: false,
      anyMove: false,
    };
  };

  const updateDrag = (clientY: number) => {
    const drag = dragRef.current;
    if (!drag.active || closingRef.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    const rawDy = clientY - drag.startY;
    const dy = Math.max(0, rawDy);
    const instantVy = (clientY - drag.lastY) / dt;
    drag.vy = drag.vy * 0.4 + instantVy * 0.6;
    drag.lastY = clientY;
    drag.lastTime = now;
    drag.dy = dy;

    if (Math.abs(rawDy) >= 6) drag.anyMove = true;
    if (!drag.moved && dy >= 4) {
      drag.moved = true;
      ref.current?.setAttribute('data-dragging', 'true');
      // The opening slide must not play again once a short pull springs back.
      ref.current?.setAttribute('data-opened', 'true');
    }
    if (drag.moved) applyOffset(dy);
  };

  const endDrag = (cancelled = false) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    drag.pointerId = null;

    if (drag.anyMove) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 100);
    }

    if (!drag.moved) {
      ref.current?.removeAttribute('data-dragging');
      return;
    }

    const h = ref.current?.offsetHeight ?? 480;
    const threshold = Math.min(DRAG_DISMISS_DISTANCE, h * DRAG_DISMISS_RATIO);
    const shouldClose = !cancelled && (drag.dy >= threshold || (drag.dy >= 28 && drag.vy >= DRAG_DISMISS_VELOCITY));
    if (shouldClose) dismiss();
    else snapBack();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>, allowInteractiveChildren = false) => {
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (!allowInteractiveChildren && (e.target as Element).closest('a, button')) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic or unsupported pointer capture can still track via move/up listeners.
    }
    beginDrag(e.clientY, e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (dragRef.current.pointerId !== e.pointerId) return;
    updateDrag(e.clientY);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLElement>, cancelled = false) => {
    if (dragRef.current.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    endDrag(cancelled);
  };

  // Allow pulling down smoothly from the top of the scrollable list on touch devices too.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let touchState: { startX: number; startY: number; locked: 'drag' | 'scroll' | null } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || el.scrollTop > 0 || closingRef.current) {
        touchState = null;
        return;
      }
      const t = e.touches[0];
      touchState = { startX: t.clientX, startY: t.clientY, locked: null };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchState || e.touches.length !== 1 || touchState.locked === 'scroll') return;
      const t = e.touches[0];
      const dx = t.clientX - touchState.startX;
      const dy = t.clientY - touchState.startY;

      if (touchState.locked === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (dy > 0 && dy > Math.abs(dx) * 1.15 && el.scrollTop <= 0) {
          touchState.locked = 'drag';
          beginDrag(touchState.startY, null);
        } else {
          touchState.locked = 'scroll';
          return;
        }
      }

      if (touchState.locked === 'drag') {
        e.preventDefault();
        updateDrag(t.clientY);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchState?.locked === 'drag') endDrag(e.type === 'touchcancel');
      touchState = null;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [dismiss, snapBack]);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
      d?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClose={() => {
        if (!closingRef.current) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !suppressClickRef.current) dismiss();
      }}
      className="msheet max-h-[86dvh] w-full max-w-[560px] overflow-hidden rounded-t-[28px] border border-b-0 border-white/15 text-white"
    >
      <button
        type="button"
        aria-label="Pull down or tap to close menu"
        onPointerDown={(e) => handlePointerDown(e, true)}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => handlePointerEnd(e, false)}
        onPointerCancel={(e) => handlePointerEnd(e, true)}
        onClick={() => {
          if (suppressClickRef.current) {
            suppressClickRef.current = false;
            return;
          }
          dismiss();
        }}
        className={`msheet-grip shrink-0 ${FOCUS}`}
      >
        <span aria-hidden="true" className="msheet-handle" />
      </button>

      <div
        onPointerDown={(e) => handlePointerDown(e, false)}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => handlePointerEnd(e, false)}
        onPointerCancel={(e) => handlePointerEnd(e, true)}
        className="flex shrink-0 touch-none select-none items-center justify-between border-b border-white/10 px-5 pb-3 pt-1"
      >
        <RouteLink to="/" onNavigate={onNavigate} aria-label="HeyDots home" className={`inline-flex items-center text-white ${FOCUS}`}>
          <Wordmark className="h-[26px] w-auto" />
        </RouteLink>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close menu"
          className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.08] transition-transform active:scale-90 ${FOCUS}`}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="msheet-label">Services</h2>
          <RouteLink to="/services" onNavigate={onNavigate} className="inline-flex min-h-[36px] items-center gap-1 text-[13.5px] font-medium text-lilac">
            See all <ArrowRight size={14} aria-hidden="true" />
          </RouteLink>
        </div>

        <ul className="mt-2 space-y-2">
          {SERVICE_INDEX.map((s, i) => {
            const to = `/services/${s.slug}`;
            const isOpen = expanded === s.slug;
            const isActive = currentPath.startsWith(to);
            const tool = toolForService(s.slug);
            return (
              <li key={s.slug} className="msheet-item" style={{ '--i': i } as React.CSSProperties}>
                <div
                  data-open={isOpen || undefined}
                  className={`msheet-row overflow-hidden rounded-[18px] ${isActive && !isOpen ? 'border-[#c4b5fd]/55' : ''}`}
                >
                  <div className="flex items-center gap-1 pr-1.5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`msheet-sub-${s.slug}`}
                      onClick={() => setExpanded(isOpen ? null : s.slug)}
                      className={`flex min-h-[58px] min-w-0 flex-1 cursor-pointer items-center gap-3 px-3 py-2 text-left ${FOCUS}`}
                    >
                      <ServiceIcon name={s.icon} size={36} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15.5px] font-medium leading-[1.2] text-white">{s.name}</span>
                        <span className="mt-0.5 block truncate text-[12.5px] text-[#9aa6d1]">{s.subServices.length} capabilities</span>
                      </span>
                      <ChevronDown
                        size={17}
                        aria-hidden="true"
                        className={`shrink-0 text-[#aeb8df] transition-transform duration-200 ${isOpen ? 'rotate-180 text-white' : ''}`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div id={`msheet-sub-${s.slug}`} className="border-t border-white/10 px-2.5 pb-2.5 pt-2">
                      <ul className="space-y-1.5">
                        {s.subServices.map((x) => {
                          const subTo = `/services/${s.slug}/${x.slug}`;
                          return (
                            <li key={x.slug}>
                              <RouteLink
                                to={subTo}
                                onNavigate={onNavigate}
                                aria-current={currentPath === subTo ? 'page' : undefined}
                                className={`msheet-sub flex items-center gap-3 rounded-[13px] px-3 py-2.5 ${FOCUS}`}
                              >
                                <SubServiceIcon slug={x.slug} size={18} />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-[14px] font-medium leading-[1.25] text-white">{x.name}</span>
                                  <span className="mt-0.5 block text-[12.5px] leading-[1.35] text-dim">{subNote(x.slug)}</span>
                                </span>
                                <ArrowRight size={14} aria-hidden="true" className="shrink-0 text-dim" />
                              </RouteLink>
                            </li>
                          );
                        })}
                      </ul>

                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        <RouteLink
                          to={to}
                          onNavigate={onNavigate}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[12px] bg-white/[0.1] px-3 text-[13.5px] font-medium text-white transition-colors hover:bg-white/[0.16] ${FOCUS}`}
                        >
                          Overview <ArrowRight size={14} aria-hidden="true" />
                        </RouteLink>
                        <RouteLink
                          to={toolPath(tool.slug)}
                          onNavigate={onNavigate}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[12px] bg-ice px-3 text-[13.5px] font-semibold text-navy transition-colors hover:bg-white ${FOCUS}`}
                        >
                          Free tool <ArrowRight size={14} aria-hidden="true" />
                        </RouteLink>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <h2 className="msheet-label mt-5 px-1">Company</h2>
        <ul className="mt-2 grid grid-cols-4 gap-2">
          {PAGES.map((p, i) => (
            <li key={p.to} className="msheet-item" style={{ '--i': i + 4 } as React.CSSProperties}>
              <RouteLink
                to={p.to}
                onNavigate={onNavigate}
                aria-current={currentPath === p.to ? 'page' : undefined}
                className={`msheet-row flex h-[74px] flex-col items-center justify-center gap-1.5 rounded-[16px] text-[13px] font-medium ${FOCUS}`}
              >
                <PixelTile name={p.icon} accent={p.accent} size={32} />
                {p.label}
              </RouteLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="shrink-0 border-t border-white/10 bg-[#070a1e]/95 px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3">
        <div className="grid grid-cols-[1fr_1.5fr] gap-2">
          <RouteLink to="/contact" onNavigate={onNavigate} className="aph-btn-secondary !min-h-[48px] !text-[15px]">
            Contact
          </RouteLink>
          <a href={INTRO_CALL_URL} target="_blank" rel="noopener noreferrer" className="aph-btn-primary !min-h-[48px] !text-[15px]">
            Book a call <ArrowTile />
          </a>
        </div>
        <p className="mt-2 text-center text-[12px] text-[#8f9bd6]">
          30 minutes with a founder. No pitch deck.
        </p>
      </div>
    </dialog>
  );
};
