import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import founderPhoto from '../../founder.png';
import hasinPhoto from '../../hasin-cofounder.jpg';
import './AboutPixelHero.css';

interface AboutPixelHeroProps {
  onNavigate: (to: string) => void;
  onOpenContact: (defaultPlan?: string) => void;
  onBookCall: () => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const AVATAR_STACK = [
  { src: founderPhoto, alt: 'Sadman Jarif, Founder & CEO' },
  { src: hasinPhoto, alt: 'Hasin, Co-Founder & COO' },
  { src: '/assets/clavion/C1EN7t1PkviRju6c2OgDIdKVBo.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/r4hCpcC2BSjUh7yG1NodeQGem9k.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/mTPhSAaQlUSkjdTXB0TZUqi3E.jpg', alt: 'HeyDots client' },
  { src: '/assets/clavion/VF9V184MwL6lVi1H5HxAgomY5M.jpg', alt: 'HeyDots client' },
];

type PixelIconKind = 'bubble' | 'heart' | 'sparkle' | 'bolt';

interface FloaterSpec {
  id: string;
  kind: PixelIconKind;
  leftPct: number;
  bottomPct: number;
  size: number;
  opacity: number;
  durationSec: number;
  delaySec: number;
  driftX: number;
  color: string;
  hideOnMobile?: boolean;
}

const FLOATING_PIXEL_ICONS: FloaterSpec[] = [
  // Left skyline flank
  { id: 'l-heart-1', kind: 'heart', leftPct: 1.5, bottomPct: 48, size: 34, opacity: 0.48, durationSec: 10.5, delaySec: -2.1, driftX: 10, color: '#9ab6ff', hideOnMobile: true },
  { id: 'l-heart-2', kind: 'heart', leftPct: 5.5, bottomPct: 41, size: 32, opacity: 0.62, durationSec: 9.2, delaySec: -6.4, driftX: -8, color: '#b4c9ff' },
  { id: 'l-bubble-1', kind: 'bubble', leftPct: 1.8, bottomPct: 24, size: 36, opacity: 0.65, durationSec: 11.4, delaySec: -4.2, driftX: 12, color: '#b7cdff', hideOnMobile: true },
  { id: 'l-heart-3', kind: 'heart', leftPct: 6.2, bottomPct: 18, size: 34, opacity: 0.78, durationSec: 8.8, delaySec: -1.3, driftX: 9, color: '#c9dbff' },
  { id: 'l-sparkle-1', kind: 'sparkle', leftPct: 14.5, bottomPct: 27, size: 28, opacity: 0.58, durationSec: 9.8, delaySec: -7.5, driftX: -9, color: '#a5c4ff', hideOnMobile: true },
  { id: 'l-bubble-2', kind: 'bubble', leftPct: 24.5, bottomPct: 14, size: 38, opacity: 0.74, durationSec: 10.2, delaySec: -3.6, driftX: 11, color: '#c4d8ff', hideOnMobile: true },
  { id: 'l-bubble-3', kind: 'bubble', leftPct: 28.5, bottomPct: 6, size: 36, opacity: 0.8, durationSec: 9.0, delaySec: -8.1, driftX: -7, color: '#d5e4ff', hideOnMobile: true },
  { id: 'l-heart-4', kind: 'heart', leftPct: 33.2, bottomPct: 9, size: 34, opacity: 0.68, durationSec: 11.2, delaySec: -5.0, driftX: 8, color: '#b6ccff', hideOnMobile: true },

  // Right skyline flank
  { id: 'r-heart-1', kind: 'heart', leftPct: 65.5, bottomPct: 8, size: 34, opacity: 0.74, durationSec: 9.4, delaySec: -2.8, driftX: -9, color: '#c6daff', hideOnMobile: true },
  { id: 'r-bubble-1', kind: 'bubble', leftPct: 69.2, bottomPct: 4, size: 36, opacity: 0.8, durationSec: 10.8, delaySec: -6.9, driftX: 8, color: '#d3e2ff', hideOnMobile: true },
  { id: 'r-heart-2', kind: 'heart', leftPct: 68.4, bottomPct: 24, size: 34, opacity: 0.64, durationSec: 9.6, delaySec: -1.1, driftX: -10, color: '#b4c9ff', hideOnMobile: true },
  { id: 'r-bolt-1', kind: 'bolt', leftPct: 84.5, bottomPct: 29, size: 30, opacity: 0.62, durationSec: 8.6, delaySec: -4.8, driftX: 9, color: '#c2d8ff', hideOnMobile: true },
  { id: 'r-bubble-2', kind: 'bubble', leftPct: 93.2, bottomPct: 16, size: 38, opacity: 0.76, durationSec: 10.4, delaySec: -7.2, driftX: -11, color: '#cddfff' },
  { id: 'r-heart-3', kind: 'heart', leftPct: 95.8, bottomPct: 25, size: 34, opacity: 0.72, durationSec: 9.1, delaySec: -3.2, driftX: -8, color: '#d7e6ff' },
  { id: 'r-bubble-3', kind: 'bubble', leftPct: 92.2, bottomPct: 36, size: 34, opacity: 0.56, durationSec: 11.6, delaySec: -5.9, driftX: 7, color: '#9ebbff', hideOnMobile: true },
  { id: 'r-sparkle-2', kind: 'sparkle', leftPct: 96.4, bottomPct: 46, size: 28, opacity: 0.5, durationSec: 10.0, delaySec: -8.8, driftX: -6, color: '#a9c5ff', hideOnMobile: true },
];

/** Chunky 8-bit pixel SVG icons matching the reference pixel aesthetic */
const PixelArtIcon: React.FC<{ kind: PixelIconKind; size: number; color: string }> = ({
  kind,
  size,
  color,
}) => {
  if (kind === 'heart') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 11 10"
        fill="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path
          d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0Z"
          fill={color}
        />
        <rect x="2" y="2" width="1" height="1" fill="#ffffff" fillOpacity="0.45" />
      </svg>
    );
  }

  if (kind === 'bubble') {
    return (
      <svg
        width={size}
        height={Math.round(size * 0.92)}
        viewBox="0 0 13 12"
        fill="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path
          d="M1 0h11v1h1v7h-1v1H6v1H5v1H4v1H3V9H1V8H0V1h1V0Z"
          fill={color}
        />
        <rect x="3" y="4" width="1.5" height="1.5" fill="#0623c8" />
        <rect x="5.75" y="4" width="1.5" height="1.5" fill="#0623c8" />
        <rect x="8.5" y="4" width="1.5" height="1.5" fill="#0623c8" />
      </svg>
    );
  }

  if (kind === 'bolt') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 10 12"
        fill="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path
          d="M5 0h3v2H7v2h3v2H8v2H6v2H4v2H2V9h1V7H0V5h2V3h2V1h1V0Z"
          fill={color}
        />
      </svg>
    );
  }

  // Pixel 4-point AI sparkle
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 11 11"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="5" y="0" width="1" height="11" fill={color} />
      <rect x="0" y="5" width="11" height="1" fill={color} />
      <rect x="4" y="2" width="3" height="7" fill={color} />
      <rect x="2" y="4" width="7" height="3" fill={color} />
      <rect x="5" y="5" width="1" height="1" fill="#ffffff" />
    </svg>
  );
};

/** Seeded PRNG so skyline geometry is consistent and crisp across resizes */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface BuildingWindow {
  x: number;
  y: number;
  w: number;
  h: number;
  lit: boolean;
  brightness: number;
  tone: number; // 0: pure white, 1: sky tint, 2: soft periwinkle
  nextToggle: number;
}

interface Building {
  x: number;
  w: number;
  h: number;
  stepW: number;
  stepH: number;
  antennaH: number;
  layer: 0 | 1; // 0 = back, 1 = front
  windows: BuildingWindow[];
}

interface TopPixel {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  drift: number;
  band: 'fringe' | 'sky';
}

export const AboutPixelHero: React.FC<AboutPixelHeroProps> = ({
  onNavigate,
  onOpenContact,
  onBookCall,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const topCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const skylineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const floatLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const topCanvas = topCanvasRef.current;
    const skylineCanvas = skylineCanvasRef.current;
    if (!hero || !topCanvas || !skylineCanvas) return;

    const topCtx = topCanvas.getContext('2d');
    const skyCtx = skylineCanvas.getContext('2d');
    if (!topCtx || !skyCtx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let topPixels: TopPixel[] = [];
    let buildings: Building[] = [];
    let isVisible = true;
    let rafId = 0;

    // Smooth pointer parallax state (no React re-renders)
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    const buildScene = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(560, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      topCanvas.width = Math.round(width * dpr);
      topCanvas.height = Math.round(height * dpr);
      skylineCanvas.width = Math.round(width * dpr);
      skylineCanvas.height = Math.round(height * dpr);

      const rand = mulberry32(42077);

      // 1. Build top twinkling pixel dot-matrix fringe + sparse upper sky stars
      topPixels = [];
      const cell = width < 640 ? 4 : 5;
      const cols = Math.ceil(width / cell);
      const fringeRows = width < 640 ? 9 : 11;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < fringeRows; r++) {
          const density = Math.pow(1 - r / fringeRows, 1.75) * 0.44;
          if (rand() < density) {
            topPixels.push({
              x: c * cell,
              y: r * cell + 2,
              size: cell - 1,
              baseAlpha: 0.35 + rand() * 0.65,
              phase: rand() * Math.PI * 2,
              speed: 0.9 + rand() * 2.4,
              drift: rand() < 0.25 ? 6 + rand() * 14 : 0,
              band: 'fringe',
            });
          }
        }
      }

      // Scattered gentle sky pixels across upper half
      const skyDotCount = Math.min(95, Math.round(width / 14));
      for (let i = 0; i < skyDotCount; i++) {
        topPixels.push({
          x: Math.floor((rand() * width) / cell) * cell,
          y: Math.floor((60 + rand() * (height * 0.48)) / cell) * cell,
          size: width < 640 ? 2 : 3,
          baseAlpha: 0.14 + rand() * 0.32,
          phase: rand() * Math.PI * 2,
          speed: 0.6 + rand() * 1.6,
          drift: 0,
          band: 'sky',
        });
      }

      // 2. Build two-layer U-shaped pixel city skyline
      buildings = [];
      const isCompact = width < 640;
      const px = isCompact ? 3 : 4; // Crisp pixel unit

      const createLayer = (layer: 0 | 1) => {
        let cursorX = -px * 3;
        while (cursorX < width + px * 4) {
          const wUnits =
            layer === 0
              ? Math.floor(8 + rand() * 11)
              : Math.floor(7 + rand() * 10);
          const bWidth = wUnits * px;
          const centerNorm = (cursorX + bWidth * 0.5) / width; // 0..1

          // U-shaped silhouette valley: tall towers on left/right flanks, low skyline in center
          const distFromCenter = Math.abs(centerNorm - 0.5) * 2; // 0 at center, 1 at edges
          const flankCurve = Math.pow(distFromCenter, isCompact ? 1.55 : 1.75);

          const minH = layer === 0 ? height * 0.08 : height * 0.055;
          const maxFlankH =
            layer === 0
              ? height * (isCompact ? 0.26 : 0.36)
              : height * (isCompact ? 0.22 : 0.31);

          const rawH =
            minH + flankCurve * (maxFlankH - minH) * (0.58 + rand() * 0.62);
          const bHeight = Math.max(px * 8, Math.round(rawH / px) * px);

          const hasStep = rand() > 0.42 && wUnits >= 9;
          const stepW = hasStep ? Math.max(px * 4, Math.floor(wUnits * (0.45 + rand() * 0.25)) * px) : 0;
          const stepH = hasStep ? Math.floor(2 + rand() * 5) * px : 0;
          const antennaH =
            distFromCenter > 0.45 && rand() > 0.62
              ? Math.floor(4 + rand() * 7) * px
              : 0;

          const windows: BuildingWindow[] = [];
          const winW = px;
          const winH = px;
          const gapX = px * 2;
          const gapY = px * 2;
          const marginX = px * 1.5;
          const topMargin = px * 2.5;
          const usableW = bWidth - marginX * 2;
          const colsCount = Math.max(1, Math.floor((usableW + px) / gapX));
          const rowsCount = Math.max(1, Math.floor((bHeight - topMargin - px * 4) / gapY));

          // Architectural window density — denser on front towers, sparser on back silhouettes
          const litChance = layer === 1 ? (0.34 + rand() * 0.28) : (0.12 + rand() * 0.14);
          const windowStyle = rand(); // vertical stripe, full grid, or scattered

          for (let r = 0; r < rowsCount; r++) {
            // Skip occasional mechanical floor
            if (rowsCount > 8 && r % 6 === 4 && rand() > 0.45) continue;
            for (let c = 0; c < colsCount; c++) {
              if (windowStyle < 0.25 && c % 2 === 1) continue;
              const wx = cursorX + Math.round(marginX) + c * gapX;
              const wy = height - bHeight + Math.round(topMargin) + r * gapY;
              if (wx + winW >= cursorX + bWidth - px) continue;

              const isLit = rand() < litChance;
              const toneRoll = rand();
              windows.push({
                x: wx,
                y: wy,
                w: winW,
                h: winH,
                lit: isLit,
                brightness: isLit ? 0.55 + rand() * 0.45 : 0,
                tone: toneRoll < 0.55 ? 0 : toneRoll < 0.85 ? 1 : 2,
                nextToggle: 800 + rand() * 9500,
              });
            }
          }

          buildings.push({
            x: cursorX,
            w: bWidth,
            h: bHeight,
            stepW,
            stepH,
            antennaH,
            layer,
            windows,
          });

          const stepAdvance =
            layer === 0
              ? bWidth - Math.floor(rand() * 2) * px
              : bWidth + Math.floor(rand() * 3 - 1) * px;
          cursorX += Math.max(px * 5, stepAdvance);
        }
      };

      createLayer(0);
      createLayer(1);
    };

    const drawFrame = (now: number) => {
      // Smoothly damp pointer parallax
      currentPx += (targetPx - currentPx) * 0.08;
      currentPy += (targetPy - currentPy) * 0.08;

      if (floatLayerRef.current && !prefersReduced) {
        floatLayerRef.current.style.transform = `translate3d(${(currentPx * -14).toFixed(2)}px, ${(currentPy * -8).toFixed(2)}px, 0)`;
      }

      // ---- Render Top Pixel Matrix ----
      topCtx.save();
      topCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      topCtx.clearRect(0, 0, width, height);

      const tSec = now * 0.001;
      for (let i = 0; i < topPixels.length; i++) {
        const p = topPixels[i];
        const wave = prefersReduced
          ? 0.78
          : 0.45 + 0.55 * Math.sin(tSec * p.speed + p.phase);
        const alpha = p.baseAlpha * wave;
        if (alpha < 0.04) continue;

        let py = p.y;
        if (!prefersReduced && p.drift > 0) {
          py = p.y + ((tSec * p.drift + p.phase * 8) % 36);
        }

        topCtx.fillStyle =
          p.band === 'fringe'
            ? `rgba(235, 244, 255, ${alpha.toFixed(3)})`
            : `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
        topCtx.fillRect(
          Math.round(p.x + currentPx * -4),
          Math.round(py),
          p.size,
          p.size
        );
      }
      topCtx.restore();

      // ---- Render Dual-Layer Pixel City Skyline ----
      skyCtx.save();
      skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      skyCtx.clearRect(0, 0, width, height);

      for (let layer = 0; layer <= 1; layer++) {
        const shiftX = Math.round(currentPx * (layer === 0 ? -5 : -10));
        const shiftY = Math.round(currentPy * (layer === 0 ? -2 : -4));

        for (let i = 0; i < buildings.length; i++) {
          const b = buildings[i];
          if (b.layer !== layer) continue;

          const bx = b.x + shiftX;
          const by = height - b.h + shiftY;

          // Building silhouette
          skyCtx.fillStyle = layer === 0 ? '#031691' : '#02106e';
          skyCtx.fillRect(bx, by, b.w, b.h + 16);

          // Stepped penthouse crown
          if (b.stepW > 0) {
            const sx = bx + Math.round((b.w - b.stepW) / 2);
            skyCtx.fillRect(sx, by - b.stepH, b.stepW, b.stepH + 2);
            if (b.antennaH > 0) {
              const ax = sx + Math.round(b.stepW / 2);
              skyCtx.fillRect(ax, by - b.stepH - b.antennaH, 2, b.antennaH);
              // Subtle blinking rooftop beacon on select tall towers
              const beaconAlpha = prefersReduced
                ? 0.7
                : 0.35 + 0.65 * Math.abs(Math.sin(tSec * 1.4 + i));
              skyCtx.fillStyle = `rgba(191, 219, 254, ${beaconAlpha.toFixed(2)})`;
              skyCtx.fillRect(ax - 1, by - b.stepH - b.antennaH - 2, 4, 3);
            }
          } else if (b.antennaH > 0) {
            const ax = bx + Math.round(b.w / 2);
            skyCtx.fillRect(ax, by - b.antennaH, 2, b.antennaH);
          }

          // Subtle top rim edge on front towers
          if (layer === 1) {
            skyCtx.fillStyle = 'rgba(96, 165, 250, 0.16)';
            skyCtx.fillRect(bx, by, b.w, 1);
          }

          // Pixel windows with live twinkle
          for (let w = 0; w < b.windows.length; w++) {
            const win = b.windows[w];
            if (!prefersReduced && now >= win.nextToggle) {
              win.lit = !win.lit;
              win.brightness = win.lit ? 0.55 + ((w * 37) % 45) / 100 : 0;
              win.nextToggle = now + 1800 + ((i * 521 + w * 977) % 9000);
            }
            if (!win.lit) continue;

            const pulse = prefersReduced
              ? 1
              : 0.85 + 0.15 * Math.sin(tSec * 1.8 + w * 0.7 + i);
            const alpha = Math.min(1, win.brightness * pulse * (layer === 0 ? 0.42 : 0.96));

            if (win.tone === 0) {
              skyCtx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
            } else if (win.tone === 1) {
              skyCtx.fillStyle = `rgba(186, 230, 253, ${alpha.toFixed(2)})`;
            } else {
              skyCtx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(2)})`;
            }
            skyCtx.fillRect(win.x + shiftX, win.y + shiftY, win.w, win.h);
          }
        }
      }

      skyCtx.restore();
    };

    buildScene();
    drawFrame(performance.now());

    const handleResize = () => {
      buildScene();
      drawFrame(performance.now());
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = hero.getBoundingClientRect();
      targetPx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(hero);

    window.addEventListener('resize', handleResize);
    hero.addEventListener('pointermove', handlePointerMove, { passive: true });
    hero.addEventListener('pointerleave', handlePointerLeave);

    if (!prefersReduced) {
      const tick = (now: number) => {
        if (isVisible) {
          drawFrame(now);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="About HeyDots Hero"
      className="aph-hero"
    >
      {/* Top twinkling pixel fringe & starfield canvas */}
      <canvas ref={topCanvasRef} className="aph-canvas aph-canvas-top" aria-hidden="true" />

      {/* Two-layer twinkling pixel city skyline canvas */}
      <canvas ref={skylineCanvasRef} className="aph-canvas aph-canvas-skyline" aria-hidden="true" />

      {/* Floating 8-bit pixel bubbles, hearts, sparkles & bolts rising from skyline */}
      <div ref={floatLayerRef} className="aph-float-layer" aria-hidden="true">
        {FLOATING_PIXEL_ICONS.map((item) => (
          <div
            key={item.id}
            className={`aph-floater ${item.hideOnMobile ? 'hidden sm:block' : ''}`}
            style={
              {
                left: `${item.leftPct}%`,
                bottom: `${item.bottomPct}%`,
                '--aph-peak-opacity': item.opacity,
                '--aph-dur': `${item.durationSec}s`,
                '--aph-delay': `${item.delaySec}s`,
                '--aph-drift-x': `${item.driftX}px`,
              } as React.CSSProperties
            }
          >
            <PixelArtIcon kind={item.kind} size={item.size} color={item.color} />
          </div>
        ))}
      </div>

      {/* Bottom smooth gradient blend into page background */}
      <div className="aph-bottom-fade" aria-hidden="true" />

      {/* Centered Top HeyDots Brand Mark matching Home Hero */}
      <header className="aph-topbar">
        <motion.a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: HERO_EASE }}
          className="inline-flex items-center justify-center min-h-[44px] px-3 focus:outline-none group"
          aria-label="HeyDots Home"
        >
          <span className="font-pacifico text-[32px] sm:text-[36px] text-white tracking-[0.01em] drop-shadow-[0_2px_16px_rgba(255,255,255,0.28)] group-hover:scale-[1.03] transition-transform">
            HeyDots
          </span>
        </motion.a>
      </header>

      {/* Center Editorial Content Stack */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-12 pb-20 sm:pt-14 sm:pb-24">
        {/* 3-line Instrument Serif Headline */}
        <h1
          className="aph-serif-title max-w-[820px] mb-6"
          style={{ fontSize: 'clamp(2.85rem, 6.2vw, 5.15rem)' }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.06 }}
          >
            Agentic AI systems are
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.14 }}
          >
            now your fastest client
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.22 }}
          >
            acquisition engine
          </motion.span>
        </h1>

        {/* Concise Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.3 }}
          className="text-[14.5px] sm:text-[16px] leading-[1.6] text-[#dce8ff]/90 max-w-[495px] mb-8"
        >
          Start with your pipeline. Deploy autonomous AI agents that qualify leads, run personalized outreach, and book sales calls around the clock—while your team closes.
        </motion.p>

        {/* Dual Action Buttons (Crisp White + Dark Obsidian) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.38 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12 sm:mb-14"
        >
          <button
            type="button"
            onClick={() => onOpenContact('Agentic Client Acquisition System')}
            className="aph-btn-primary"
          >
            Get started
          </button>

          <button
            type="button"
            onClick={onBookCall}
            className="aph-btn-secondary"
          >
            Book a strategy call
          </button>
        </motion.div>

        {/* Overlapping Circular Avatars + Social Proof Caption */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.46 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex items-center justify-center group/avatars">
            {AVATAR_STACK.map((avatar, index) => (
              <motion.img
                key={avatar.alt + index}
                src={avatar.src}
                alt={avatar.alt}
                whileHover={{ y: -5, scale: 1.12, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white shadow-[0_6px_18px_rgba(2,12,74,0.55)] cursor-default ${
                  index === 0 ? '' : '-ml-2.5'
                }`}
                referrerPolicy="no-referrer"
              />
            ))}
          </div>

          <p className="text-[12.5px] sm:text-[13.5px] leading-[1.5] text-[#cddfff]/90 max-w-[330px]">
            Sadman, Hasin &amp; 120+ production AI systems
            <br />
            running autonomously for 30+ clients
          </p>
        </motion.div>
      </div>
    </section>
  );
};
