import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { SectionKicker } from './RainbowButton';
import './AutomationMosaicSection.css';

interface DayBar {
  day: string;
  hours: number;
  heightUnits: number;
  featured?: boolean;
}

interface InsightsSnapshot {
  totalHours: number;
  subtitle: string;
  bars: DayBar[];
}

const INSIGHTS_SNAPSHOTS: InsightsSnapshot[] = [
  {
    totalHours: 48,
    subtitle: 'saved this week!',
    bars: [
      { day: 'MON', hours: 2, heightUnits: 43.2 },
      { day: 'TUE', hours: 6, heightUnits: 80.9 },
      { day: 'WED', hours: 12, heightUnits: 131.7 },
      { day: 'THU', hours: 20, heightUnits: 165.5 },
      { day: 'FRI', hours: 31, heightUnits: 203.2 },
      { day: 'SAT', hours: 40, heightUnits: 235.2 },
      { day: 'SUN', hours: 48, heightUnits: 265, featured: true },
    ],
  },
  {
    totalHours: 56,
    subtitle: 'saved this week!',
    bars: [
      { day: 'MON', hours: 4, heightUnits: 54 },
      { day: 'TUE', hours: 10, heightUnits: 96 },
      { day: 'WED', hours: 17, heightUnits: 146 },
      { day: 'THU', hours: 26, heightUnits: 178 },
      { day: 'FRI', hours: 38, heightUnits: 215 },
      { day: 'SAT', hours: 47, heightUnits: 242 },
      { day: 'SUN', hours: 56, heightUnits: 265, featured: true },
    ],
  },
  {
    totalHours: 64,
    subtitle: 'saved this week!',
    bars: [
      { day: 'MON', hours: 6, heightUnits: 62 },
      { day: 'TUE', hours: 13, heightUnits: 106 },
      { day: 'WED', hours: 21, heightUnits: 155 },
      { day: 'THU', hours: 32, heightUnits: 188 },
      { day: 'FRI', hours: 44, heightUnits: 222 },
      { day: 'SAT', hours: 54, heightUnits: 248 },
      { day: 'SUN', hours: 64, heightUnits: 265, featured: true },
    ],
  },
];

const TOAST_EVENTS = [
  {
    title: 'Automation completed!',
    sub: 'Weekly client report sent automatically',
    time: '2:34 PM',
  },
  {
    title: 'Lead qualified & booked!',
    sub: 'Enterprise prospect routed to calendar',
    time: '2:36 PM',
  },
  {
    title: 'CRM pipeline synced!',
    sub: '42 deal records enriched across HubSpot',
    time: '2:39 PM',
  },
  {
    title: 'Support ticket resolved!',
    sub: 'Tier-1 inquiry answered in 1.4 seconds',
    time: '2:41 PM',
  },
];

const WORKFLOW_STATUSES = [
  'Workflow Automated',
  'Agent Synced',
  'Pipeline Active',
];

const SEARCH_PROMPTS = [
  'Search tasks, docs, workflows...',
  'Find Q4 client onboarding workflow...',
  'Show autonomous lead routing logs...',
  'Check weekly AI hours saved report...',
];

const CHIP_SYNC_ORDER = ['teams', 'slack', 'notion', 'github', 'drive', 'figma'] as const;

type MotionPhase = 'pending' | 'run' | 'done';

export const AutomationMosaicSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedRef = useRef(false);
  const sparkleMaskId = useId();

  const [isInView, setIsInView] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [micActive, setMicActive] = useState(false);

  // Live animated card states
  const [toastIdx, setToastIdx] = useState(0);
  const [chipPulseIdx, setChipPulseIdx] = useState(0);
  const [wfStatusIdx, setWfStatusIdx] = useState(0);
  const [snapshotIdx, setSnapshotIdx] = useState(0);
  const [hoveredDayIdx, setHoveredDayIdx] = useState<number | null>(null);
  const [displayHours, setDisplayHours] = useState(48);
  const [displayIntegrations, setDisplayIntegrations] = useState(120);
  const [typedPlaceholder, setTypedPlaceholder] = useState(SEARCH_PROMPTS[0]);

  const [motionPhase, setMotionPhase] = useState<MotionPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return reduced ? 'done' : 'pending';
  });

  const prefersReduced =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  // 1. Track viewport visibility + run initial one-shot entrance choreography
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let cancelled = false;
    let failsafeTimer: number | undefined;
    let detachTimer: number | undefined;
    let fontRaceTimer: number | undefined;

    const startEntrance = () => {
      if (hasPlayedRef.current || cancelled) return;
      hasPlayedRef.current = true;

      if (prefersReduced) {
        setMotionPhase('done');
        return;
      }

      failsafeTimer = window.setTimeout(() => {
        if (!cancelled) {
          setMotionPhase('done');
        }
      }, 2400);

      const fontsReady =
        document.fonts && typeof document.fonts.ready?.then === 'function'
          ? document.fonts.ready
          : Promise.resolve();

      const deadline = new Promise<void>((resolve) => {
        fontRaceTimer = window.setTimeout(resolve, 700);
      });

      Promise.race([fontsReady, deadline]).then(() => {
        if (cancelled) return;
        if (failsafeTimer !== undefined) {
          window.clearTimeout(failsafeTimer);
        }
        setMotionPhase('run');
        detachTimer = window.setTimeout(() => {
          if (!cancelled) {
            setMotionPhase('done');
          }
        }, 1850);
      });
    };

    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      startEntrance();
      return () => {
        cancelled = true;
        if (failsafeTimer) window.clearTimeout(failsafeTimer);
        if (detachTimer) window.clearTimeout(detachTimer);
        if (fontRaceTimer) window.clearTimeout(fontRaceTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
        if (visible && !hasPlayedRef.current) {
          startEntrance();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (failsafeTimer) window.clearTimeout(failsafeTimer);
      if (detachTimer) window.clearTimeout(detachTimer);
      if (fontRaceTimer) window.clearTimeout(fontRaceTimer);
    };
  }, [prefersReduced]);

  // 2. Count-up 120+ integrations once when entering viewport
  useEffect(() => {
    if (!isInView || prefersReduced) {
      setDisplayIntegrations(120);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 1200;
    const from = 84;
    const to = 120;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayIntegrations(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [isInView, prefersReduced]);

  // 3. Coordinated live loops for notifications, integration sync, workflow badge, and insights snapshots
  useEffect(() => {
    if (!isInView || prefersReduced) return;

    const toastTimer = window.setInterval(() => {
      setToastIdx((prev) => (prev + 1) % TOAST_EVENTS.length);
    }, 3800);

    const chipTimer = window.setInterval(() => {
      setChipPulseIdx((prev) => (prev + 1) % CHIP_SYNC_ORDER.length);
    }, 1750);

    const wfTimer = window.setInterval(() => {
      setWfStatusIdx((prev) => (prev + 1) % WORKFLOW_STATUSES.length);
    }, 3500);

    const snapshotTimer = window.setInterval(() => {
      setSnapshotIdx((prev) => (prev + 1) % INSIGHTS_SNAPSHOTS.length);
    }, 4200);

    return () => {
      window.clearInterval(toastTimer);
      window.clearInterval(chipTimer);
      window.clearInterval(wfTimer);
      window.clearInterval(snapshotTimer);
    };
  }, [isInView, prefersReduced]);

  // 4. Smooth rolling numeric animation for Insights headline ("48 hours" -> "56 hours" -> "64 hours")
  const activeSnapshot = INSIGHTS_SNAPSHOTS[snapshotIdx];
  const targetHours =
    hoveredDayIdx !== null
      ? activeSnapshot.bars[hoveredDayIdx].hours
      : activeSnapshot.totalHours;

  const displayHoursRef = useRef(displayHours);
  displayHoursRef.current = displayHours;

  useEffect(() => {
    if (prefersReduced) {
      setDisplayHours(targetHours);
      return;
    }

    const from = displayHoursRef.current;
    const to = targetHours;
    if (from === to) return;

    let raf = 0;
    const start = performance.now();
    const duration = 620;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayHours(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [targetHours, prefersReduced]);

  // 5. Live auto-typing search queries when input is empty & unfocused
  useEffect(() => {
    if (prefersReduced || !isInView || isSearchFocused || searchQuery.length > 0) {
      return;
    }

    let promptIdx = 0;
    let charIdx = SEARCH_PROMPTS[0].length;
    let deleting = false;
    let timerId = 0;

    const schedule = (delay: number) => {
      timerId = window.setTimeout(run, delay);
    };

    const run = () => {
      const current = SEARCH_PROMPTS[promptIdx];
      if (!deleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          setTypedPlaceholder(current.slice(0, charIdx));
          schedule(44);
        } else {
          deleting = true;
          schedule(2200);
        }
      } else if (charIdx > 0) {
        charIdx -= 1;
        setTypedPlaceholder(current.slice(0, charIdx));
        schedule(24);
      } else {
        deleting = false;
        promptIdx = (promptIdx + 1) % SEARCH_PROMPTS.length;
        schedule(320);
      }
    };

    schedule(2400);
    return () => window.clearTimeout(timerId);
  }, [isInView, isSearchFocused, searchQuery, prefersReduced]);

  const activeToast = TOAST_EVENTS[toastIdx];
  const activeChipId = CHIP_SYNC_ORDER[chipPulseIdx];
  const activeWfStatus = WORKFLOW_STATUSES[wfStatusIdx];
  const insightsSubtitle =
    hoveredDayIdx !== null
      ? `saved on ${activeSnapshot.bars[hoveredDayIdx].day}`
      : activeSnapshot.subtitle;

  const shellClassName =
    motionPhase === 'pending'
      ? 'hm-shell hm-motion-pending'
      : motionPhase === 'run'
      ? 'hm-shell hm-entrance-run'
      : 'hm-shell';

  return (
    <section
      ref={sectionRef}
      id="automation-mosaic"
      aria-label="Product feature overview"
      className="hm-section scroll-mt-20"
    >
      {/* Editorial Intro Header above the 5-Card Mosaic */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="hm-header"
      >
        <SectionKicker text="AUTONOMOUS WORKSPACE" className="mb-3.5" />
        <h2
          className="text-clavion-gradient font-medium tracking-[-0.03em] leading-[1.12] mb-3.5"
          style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.95rem)', textWrap: 'balance' }}
        >
          One Intelligent Layer for{' '}
          <span className="bg-gradient-to-r from-[#38bdf8] via-[#a78bfa] to-[#e879f9] bg-clip-text text-transparent">
            Every Workflow You Run
          </span>
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] text-[#aeb5c0] leading-[1.65] max-w-[560px]">
          Watch custom AI agents connect your stack, execute repetitive workflows in real time, and compound hours saved across your entire operation.
        </p>
      </motion.div>

      <div className={shellClassName}>
        <div
          className="hm-stage"
          role="region"
          aria-label="Product feature overview"
        >
          {/* ==============================================================
              CARD 1 — NOTIFICATION (.hm-notif)
              ============================================================== */}
          <article className="hm-card hm-notif" aria-label="Automation notification">
            <div className="hm-toast-wrap">
              <div className="hm-toast-ledge" aria-hidden="true" />
              <div className="hm-toast">
                {/* Sparkle icon: circle r=12 with masked 4-point star hole + centered 4-point sparkle */}
                <svg
                  className="hm-toast-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <mask id={sparkleMaskId}>
                      <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
                      <path
                        d="M12 2.6C12.7 7.6 16.4 11.3 21.4 12C16.4 12.7 12.7 16.4 12 21.4C11.3 16.4 7.6 12.7 2.6 12C7.6 11.3 11.3 7.6 12 2.6Z"
                        fill="#000000"
                      />
                    </mask>
                  </defs>
                  <circle cx="12" cy="12" r="12" fill="#f3f5fa" mask={`url(#${sparkleMaskId})`} />
                  <path
                    d="M12 6.8C12.5 9.8 14.2 11.5 17.2 12C14.2 12.5 12.5 14.2 12 17.2C11.5 14.2 9.8 12.5 6.8 12C9.8 11.5 11.5 9.8 12 6.8Z"
                    fill="#e879f9"
                  />
                </svg>

                <div key={toastIdx} className="hm-toast-body">
                  <p className="hm-toast-title">{activeToast.title}</p>
                  <p className="hm-toast-sub">{activeToast.sub}</p>
                </div>

                <span className="hm-toast-time">{activeToast.time}</span>
              </div>
            </div>
          </article>

          {/* ==============================================================
              CARD 2 — CONNECT YOUR TOOLS (.hm-connect)
              ============================================================== */}
          <article className="hm-card hm-connect" aria-label="Integrations">
            <h2>
              Connect your
              <br />
              Tools Now.
            </h2>
            <p className="hm-sub">{displayIntegrations}+ integrations available</p>

            {/* Floating tilted Slack chip */}
            <div
              className="hm-chip hm-chip-slack"
              data-pulse={activeChipId === 'slack' ? 'true' : 'false'}
            >
              <span>Slack</span>
              <svg viewBox="0 0 122.8 122.8" aria-hidden="true">
                <path
                  fill="#E01E5A"
                  d="M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z"
                />
                <path
                  fill="#36C5F0"
                  d="M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z"
                />
                <path
                  fill="#2EB67D"
                  d="M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z"
                />
                <path
                  fill="#ECB22E"
                  d="M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z"
                />
              </svg>
            </div>

            <div className="hm-chips">
              {/* Row 1: Microsoft Teams */}
              <div className="hm-chip-row r1">
                <div
                  className="hm-chip"
                  data-pulse={activeChipId === 'teams' ? 'true' : 'false'}
                >
                  <span>Microsoft Teams</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="19.5" cy="7.8" r="2.1" fill="#5059C9" />
                    <path
                      d="M17.2 10.6h4.2c.88 0 1.6.72 1.6 1.6v3.6a3 3 0 0 1-3 3h-1.4a2.8 2.8 0 0 1-2.8-2.8v-4c0-.77.63-1.4 1.4-1.4Z"
                      fill="#5059C9"
                    />
                    <circle cx="14.5" cy="5.8" r="2.75" fill="#7B83EB" />
                    <path
                      d="M10.4 9.5h7.1c1 0 1.8.8 1.8 1.8v5.2a4.6 4.6 0 0 1-4.6 4.6h-.8a4.6 4.6 0 0 1-4.6-4.6v-5.9c0-.6.5-1.1 1.1-1.1Z"
                      fill="#7B83EB"
                    />
                    <rect x="1.5" y="6.2" width="12.2" height="12.2" rx="2.2" fill="#4B53BC" />
                    <path
                      d="M4.8 9.65h5.6v1.45H8.45v4.85H6.75V11.1H4.8V9.65Z"
                      fill="#FFFFFF"
                    />
                  </svg>
                </div>
              </div>

              {/* Row 2: Notion + GitHub */}
              <div className="hm-chip-row r2">
                <div
                  className="hm-chip"
                  data-pulse={activeChipId === 'notion' ? 'true' : 'false'}
                >
                  <span>Notion</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="4.2"
                      fill="#FFFFFF"
                      stroke="#CBD5E1"
                      strokeWidth="0.9"
                    />
                    <path
                      d="M7.6 17V7.4h1.9l4.9 6.65V7.4h1.95V17h-1.85l-4.95-6.7V17H7.6Z"
                      fill="#0F1320"
                    />
                  </svg>
                </div>

                <div
                  className="hm-chip"
                  data-pulse={activeChipId === 'github' ? 'true' : 'false'}
                >
                  <span>GitHub</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#F3F5FA"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.42.36.79 1.06.79 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                    />
                  </svg>
                </div>
              </div>

              {/* Row 3: Google Drive + Figma */}
              <div className="hm-chip-row r3">
                <div
                  className="hm-chip"
                  data-pulse={activeChipId === 'drive' ? 'true' : 'false'}
                >
                  <span>Google Drive</span>
                  <svg viewBox="0 0 87.3 78" aria-hidden="true">
                    <path
                      fill="#0066DA"
                      d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"
                    />
                    <path
                      fill="#00AC47"
                      d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z"
                    />
                    <path
                      fill="#EA4335"
                      d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"
                    />
                    <path
                      fill="#00832D"
                      d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"
                    />
                    <path
                      fill="#2684FC"
                      d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
                    />
                    <path
                      fill="#FFBA00"
                      d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
                    />
                  </svg>
                </div>

                <div
                  className="hm-chip"
                  data-pulse={activeChipId === 'figma' ? 'true' : 'false'}
                >
                  <span>Figma</span>
                  <svg viewBox="0 0 38 57" aria-hidden="true">
                    <path
                      fill="#0ACF83"
                      d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z"
                    />
                    <path
                      fill="#A259FF"
                      d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z"
                    />
                    <path
                      fill="#F24E1E"
                      d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z"
                    />
                    <path
                      fill="#FF7262"
                      d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0Z"
                    />
                    <path
                      fill="#1ABCFE"
                      d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </article>

          {/* ==============================================================
              CARD 3 — AUTOMATE YOUR WORK (.hm-automate) — HERO CENTER
              ============================================================== */}
          <article className="hm-card hm-automate" aria-label="Automate your work">
            <div className="hm-automate-copy">
              <h2>
                <span className="hm-g">Automate</span> your work.
                <br />
                Focus on what matters.
              </h2>
              <p className="hm-sub">
                AI-powered workflows that save teams hours every week.
              </p>
            </div>

            <div className="hm-illo" aria-hidden="true">
              {/* Back window */}
              <div className="hm-win hm-win-back">
                <div className="hm-win-bar">
                  <span className="hm-win-dot" />
                  <span className="hm-win-dot" />
                  <span className="hm-win-dot" />
                </div>
                <div className="hm-win-body">
                  <div className="hm-win-strip" />
                </div>
              </div>

              {/* Front window (opposite lean, bleeds off bottom edge) */}
              <div className="hm-win hm-win-front">
                <div className="hm-win-bar">
                  <span className="hm-win-dot" />
                  <span className="hm-win-dot" />
                  <span className="hm-win-dot" />
                </div>
                <div className="hm-win-body">
                  <div className="hm-win-strip" />
                </div>
              </div>

              {/* Floating live status pill */}
              <div className="hm-pill-wf">
                <span className="hm-tick-disc">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.6 8.3L6.6 11.2L12.5 5.1"
                      stroke="#07130F"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span key={wfStatusIdx} className="hm-pill-wf-label">
                  {activeWfStatus}
                </span>
              </div>

              {/* Floating AI sparkle card with shimmering bars */}
              <div className="hm-pill-ai">
                <div className="hm-ai-lines">
                  <span className="hm-ai-line" />
                  <span className="hm-ai-line" />
                </div>
                <svg className="hm-ai-sparkle" viewBox="0 0 28 28" fill="none">
                  {/* Small upper-right 4-point star */}
                  <path
                    d="M21.2 3.2L22.35 6.45L25.6 7.6L22.35 8.75L21.2 12L20.05 8.75L16.8 7.6L20.05 6.45L21.2 3.2Z"
                    fill="rgba(56, 189, 248, 0.24)"
                    stroke="#38BDF8"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Large lower-left 4-point star */}
                  <path
                    d="M11.6 8.6L13.85 14.75L20 17L13.85 19.25L11.6 25.4L9.35 19.25L3.2 17L9.35 14.75L11.6 8.6Z"
                    fill="rgba(167, 139, 250, 0.25)"
                    stroke="#A78BFA"
                    strokeWidth="2.25"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Gliding pointer cursor */}
              <svg className="hm-cursor" viewBox="0 0 24 28" fill="none">
                <path
                  d="M3.4 2.4L3.4 22.8L8.5 17.9L12.3 25.4L15.4 23.8L11.6 16.4L18.8 16.4L3.4 2.4Z"
                  fill="#FFFFFF"
                  stroke="#0B0E18"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </article>

          {/* ==============================================================
              CARD 4 — PRODUCTIVITY INSIGHTS (.hm-insights)
              ============================================================== */}
          <article className="hm-card hm-insights" aria-label="Productivity insights">
            <span className="hm-tag">Productivity Insights</span>
            <h2>{displayHours} hours</h2>
            <p className="hm-sub">{insightsSubtitle}</p>

            <div
              className="hm-chart"
              role="img"
              aria-label={`Hours saved per day: ${activeSnapshot.bars
                .map((b) => `${b.day} ${b.hours}`)
                .join(', ')}`}
              onMouseLeave={() => setHoveredDayIdx(null)}
            >
              {activeSnapshot.bars.map((bar, idx) => {
                const isLit = hoveredDayIdx !== null ? hoveredDayIdx === idx : Boolean(bar.featured);
                return (
                  <div
                    className="hm-col"
                    key={bar.day}
                    onMouseEnter={() => setHoveredDayIdx(idx)}
                  >
                    <div
                      className={isLit ? 'hm-bar hm-bar-sun' : 'hm-bar'}
                      style={{ height: `calc(${bar.heightUnits} * var(--u))` }}
                    >
                      <span className="hm-bar-val">{bar.hours}h</span>
                    </div>
                    <span className={isLit ? 'hm-day hm-day-sun' : 'hm-day'}>
                      {bar.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </article>

          {/* ==============================================================
              CARD 5 — SEARCH (.hm-search)
              ============================================================== */}
          <article className="hm-card hm-search" aria-label="Search">
            <h2>
              Find anything
              <br className="hm-search-br" /> instantly
            </h2>

            <form
              className="hm-bar-search"
              onSubmit={(e) => e.preventDefault()}
              role="search"
              aria-label="Search tasks, docs, workflows"
            >
              <span className="hm-mag-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="7.1"
                    stroke="#E2E8F0"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M16.1 16.1L21 21"
                    stroke="#E2E8F0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              <div className="hm-search-field-wrap">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="Search tasks, docs, workflows..."
                  aria-label="Search tasks, docs, workflows"
                  className="hm-search-input"
                />
                {searchQuery.length === 0 && (
                  <span className="hm-search-ghost" aria-hidden="true">
                    <span>
                      {micActive
                        ? 'Listening for tasks, docs, workflows...'
                        : isSearchFocused
                        ? 'Search tasks, docs, workflows...'
                        : typedPlaceholder}
                    </span>
                    {!isSearchFocused && !prefersReduced && (
                      <span className="hm-search-caret" />
                    )}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="hm-mic-btn"
                aria-label={micActive ? 'Stop voice search' : 'Voice search'}
                aria-pressed={micActive}
                onClick={() => setMicActive((prev) => !prev)}
                style={micActive ? { color: '#38bdf8' } : undefined}
              >
                <svg viewBox="0 0 16 20" fill="none" aria-hidden="true">
                  <rect x="5" y="1.5" width="6" height="10" rx="3" fill="currentColor" />
                  <path
                    d="M2.5 9.5a5.5 5.5 0 0 0 11 0"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 15v3.2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5.2 18.2h5.6"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
};
