import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useInView, useReducedMotion } from './inView';

/**
 * The few animation features this site needs, on top of CSS transitions:
 * `initial`, `animate`, `whileInView` and `transition`. It replaces a 45 KB library.
 */
type Values = Partial<Record<'x' | 'y' | 'scale' | 'scaleX' | 'scaleY' | 'rotate' | 'opacity' | 'pathLength', number>> & {
  top?: number | string;
  width?: number | string;
  height?: number | string;
};

interface MotionProps {
  initial?: Values | false;
  animate?: Values;
  whileInView?: Values;
  viewport?: { once?: boolean; amount?: number };
  transition?: { duration?: number; delay?: number; ease?: unknown; type?: string; bounce?: number; stiffness?: number; damping?: number };
  exit?: Values;
}

/** True while React is taking over pre-rendered HTML, false for anything drawn later in the browser. */
const never = () => () => {};
const useFromServer = () => useState(useSyncExternalStore(never, () => false, () => true))[0];

const px = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);

function toStyle(v: Values): React.CSSProperties {
  const t: string[] = [];
  if (v.x !== undefined || v.y !== undefined) t.push(`translate(${px(v.x ?? 0)}, ${px(v.y ?? 0)})`);
  if (v.scale !== undefined) t.push(`scale(${v.scale})`);
  if (v.scaleX !== undefined) t.push(`scaleX(${v.scaleX})`);
  if (v.scaleY !== undefined) t.push(`scaleY(${v.scaleY})`);
  if (v.rotate !== undefined) t.push(`rotate(${v.rotate}deg)`);
  return {
    ...(t.length ? { transform: t.join(' ') } : {}),
    ...(v.opacity !== undefined ? { opacity: v.opacity } : {}),
    ...(v.top !== undefined ? { top: px(v.top) } : {}),
    ...(v.width !== undefined ? { width: px(v.width) } : {}),
    ...(v.height !== undefined ? { height: px(v.height) } : {}),
    ...(v.pathLength !== undefined ? { strokeDasharray: 1, strokeDashoffset: 1 - v.pathLength } : {}),
  };
}

/** Same phones and touch screens as the .reveal rule in index.css. */
const TOUCH = '(max-width: 767px), (hover: none) and (pointer: coarse)';

function make<T extends 'span' | 'div' | 'p' | 'li' | 'path'>(tag: T) {
  const Tag = tag as React.ElementType;
  return function Motion({ initial, animate, whileInView, viewport, transition = {}, exit: _exit, style, ...rest }: MotionProps & Omit<React.ComponentProps<T>, keyof MotionProps>) {
    const ref = useRef<Element | null>(null);
    const seen = useInView(ref, { once: true, amount: viewport?.amount ?? 0.05, margin: '250px 0px 220px 0px' });
    const reduced = useReducedMotion();
    // Pre-rendered content stays visible. It is only hidden again if it is still well below the screen.
    const fromServer = useFromServer();
    const [armed, setArmed] = useState(false);
    const [mounted, setMounted] = useState(false);
    // Already on screen or above it when it first draws (a redraw, or a fast scroll back up): show it at once.
    const [instant, setInstant] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (whileInView && el && (window.matchMedia(TOUCH).matches || el.getBoundingClientRect().top < window.innerHeight + 120)) setInstant(true);
      else if (fromServer && whileInView && el && el.getBoundingClientRect().top > window.innerHeight + 260) setArmed(true);
      const id = requestAnimationFrame(() => setMounted(true));
      return () => cancelAnimationFrame(id);
    }, []);

    const target = whileInView ?? animate ?? {};
    const go =
      reduced || instant || initial === false || initial === undefined || (fromServer && !armed) || (whileInView ? seen : mounted);
    const { duration = 0.6, type } = transition;
    const delay = Math.min(transition.delay ?? 0, 0.15);
    const still = reduced || (instant && whileInView);
    return (
      <Tag
        ref={ref}
        {...(whileInView?.opacity === 1 ? { 'data-in-view': '' } : {})}
        {...(target.pathLength !== undefined ? { pathLength: 1 } : {})}
        style={{
          ...style,
          ...toStyle(go ? target : (initial as Values)),
          transition: still ? 'none' : `all ${type === 'spring' ? Math.max(duration, 0.5) : duration}s ${type === 'spring' ? 'cubic-bezier(.3,1.25,.5,1)' : 'cubic-bezier(.22,1,.36,1)'} ${delay}s`,
        }}
        {...rest}
      />
    );
  };
}

export const motion = { span: make('span'), div: make('div'), p: make('p'), li: make('li'), path: make('path') };

/** Kept so swapped content reads naturally in the sections; the new child simply animates in. */
export const AnimatePresence: React.FC<{ children: React.ReactNode; mode?: string; initial?: boolean }> = ({ children }) => <>{children}</>;
