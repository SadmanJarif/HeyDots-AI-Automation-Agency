import React, { useState } from 'react';
import { motion } from 'motion/react';

const HEYDOTS_ADVANTAGES = [
  'Checks what five AI engines say about you',
  'Search, content, ads and AI agents in one system',
  'Prices on the website, before the first call',
  'We make the changes, you approve them',
  'A person reviews every report and every page',
  'You own the code, content and accounts',
];

const COMPETITOR_DRAWBACKS = [
  'Reports keyword positions and clicks',
  'One vendor for search, another for ads, another for AI',
  'A price after several sales calls',
  'A list of tasks for you to do',
  'Automatic exports nobody explains',
  'Work locked inside their tools',
];

/** HeyDots next to a typical agency. Used on the landing page and the pricing page. */
export const ComparisonSection: React.FC = () => {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [autoRowIdx, setAutoRowIdx] = useState(0);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setAutoRowIdx((prev) => (prev + 1) % HEYDOTS_ADVANTAGES.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const activeRow = hoveredRow !== null ? hoveredRow : autoRowIdx;

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-5 py-16 sm:py-20 overflow-hidden">
      {/* ====================================================================
          PART 1: WHY CHOOSE US — HeyDots vs Competitor Comparison
          ==================================================================== */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0f1d3d] border border-[#3b82f6]/40 text-[11.5px] font-medium text-[#93c5fd] shadow-[0_0_20px_rgba(59,130,246,0.25)] mb-4">
            Why Choose Us
          </span>

          <h2
            className="text-[#f3f5fa] font-semibold tracking-[-0.03em] leading-[1.12] max-w-[650px] mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', textWrap: 'balance' }}
          >
            <span className="font-pacifico font-normal text-white mr-1">HeyDots</span> is the
            clear choice for AI search and automation
          </h2>

          <p className="text-[15.5px] text-[#bac2d0] leading-[1.6] max-w-[540px]">
            Most agencies stop at rankings, or at a chatbot. We cover the whole path, from the AI
            answer to the booked call.
          </p>
        </motion.div>

        {/* 2-Column Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* LEFT CARD: HeyDots (Blue Glowing Card) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[24px] border border-[#8b7bff]/60 bg-[linear-gradient(180deg,#0a0c1c_0%,#1d1654_50%,#4530d6_100%)] overflow-hidden shadow-[0_20px_60px_rgba(37,99,235,0.18)] hover:-translate-y-1 transition-transform duration-300 flex flex-col"
          >
            {/* Subtle top-left blue radial spotlight */}
            <div
              className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(59,130,246,0.35) 0%, rgba(59,130,246,0) 70%)',
              }}
            />

            {/* Card Header */}
            <div className="relative z-10 p-5 sm:p-7 border-b border-white/[0.16]">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-7 h-7 rounded-[8px] bg-[#1d4ed8]/30 border border-[#3b82f6]/50 flex items-center justify-center text-[#60a5fa] shadow-[0_0_14px_rgba(59,130,246,0.4)]">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="font-pacifico text-[21px] text-white tracking-[0.01em]">
                  HeyDots
                </h3>
              </div>
              <p className="text-[15px] text-[#d0d5ea] leading-[1.55]">
                Gets you recommended by AI, then books the calls that follow.
              </p>
            </div>

            {/* 6 Advantage Rows */}
            <div className="relative z-10 divide-y divide-white/[0.14] flex-1 flex flex-col justify-between">
              {HEYDOTS_ADVANTAGES.map((item, idx) => {
                const isActive = activeRow === idx;
                return (
                  <div
                    key={item}
                    onMouseEnter={() => setHoveredRow(idx)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`flex items-center gap-3.5 px-5 sm:px-7 py-4 text-[15px] transition-colors duration-300 ${
                      isActive
                        ? 'comparison-advantage-active bg-white/[0.14] text-white'
                        : 'text-white'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#c4b5fd] flex items-center justify-center text-[#1b1147] shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.35)]">
                      <svg
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="font-medium">{item}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT CARD: Competitor (Red/Crimson Glowing Card) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="relative rounded-[24px] border border-white/[0.1] bg-gradient-to-b from-[#121626] to-[#0a0d18] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-transform duration-300 flex flex-col"
          >
            {/* Subtle top-right crimson spotlight */}
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-40"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 70%)',
              }}
            />

            {/* Card Header */}
            <div className="relative z-10 p-5 sm:p-7 border-b border-white/[0.09]">
              <div className="flex items-center gap-2.5 mb-3">
                <h3 className="text-[20px] font-semibold text-[#f3f5fa] tracking-[-0.02em]">
                  Typical agency
                </h3>
              </div>
              <p className="text-[15px] text-[#d0d5ea] leading-[1.55]">
                Works on one channel at a time and leaves the joining up to you.
              </p>
            </div>

            {/* 6 Drawback Rows */}
            <div className="relative z-10 divide-y divide-white/[0.07] flex-1 flex flex-col justify-between">
              {COMPETITOR_DRAWBACKS.map((item, idx) => {
                const isActive = activeRow === idx;
                return (
                  <div
                    key={item}
                    onMouseEnter={() => setHoveredRow(idx)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`flex items-center gap-3.5 px-5 sm:px-7 py-4 text-[15px] transition-colors duration-300 ${
                      isActive
                        ? 'comparison-drawback-active bg-white/[0.05] text-[#f3f5fa]'
                        : 'text-[#bac2d0]'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white/[0.07] border border-white/15 flex items-center justify-center text-[#fda4af] shrink-0">
                      <svg
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          d="M6 6l12 12M18 6L6 18"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};
