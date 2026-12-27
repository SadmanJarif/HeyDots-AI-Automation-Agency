import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MARQUEE_TAGLINES,
  PLATFORM_ROWS,
  PROCESS_STEPS,
  WHY_CHOOSE_US_PILLARS,
} from '../data/clavionData';
import { toggleAccordionItem } from '../utils/clavionLogic';
import { Blocks, Compass, Route, UsersRound } from 'lucide-react';
import { RainbowButton, SectionKicker } from './RainbowButton';
import './ProcessStepCard.css';

const STEP_COLOR_THEMES = [
  'process-uiverse-card--cyan',
  'process-uiverse-card--violet',
  'process-uiverse-card--emerald',
  'process-uiverse-card--magenta',
] as const;

const PILLAR_ICONS: Record<string, React.ElementType> = {
  'custom-strategies': Compass,
  'seamless-integration': Blocks,
  'human-ai-approach': UsersRound,
  'end-to-end-delivery': Route,
};

const PillarIcon: React.FC<{ id: string }> = ({ id }) => {
  const Icon = PILLAR_ICONS[id];
  return <Icon aria-hidden="true" size={22} strokeWidth={1.8} />;
};

const ProcessCheckIcon: React.FC = () => (
  <span className="process-uiverse-check" aria-hidden="true">
    <svg
      className="process-uiverse-check-svg"
      fill="currentColor"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        clipRule="evenodd"
        d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
        fillRule="evenodd"
      />
    </svg>
  </span>
);

interface WhyChooseUsAndProcessProps {
  onOpenContact: (defaultPlan?: string) => void;
}

export const WhyChooseUsAndProcess: React.FC<WhyChooseUsAndProcessProps> = ({
  onOpenContact,
}) => {
  const [openSteps, setOpenSteps] = useState<string[]>(['step-01']);

  const handleStepToggle = (stepId: string) => {
    setOpenSteps((prev) => toggleAccordionItem(prev, stepId, true));
  };

  return (
    <>
      {/* WHY CHOOSE US SECTION */}
      <section id="about" className="max-w-[1200px] mx-auto px-5 py-16 scroll-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', bounce: 0.2, duration: 0.7 }}
          className="flex flex-col items-center text-center mb-12"
        >
          <SectionKicker text="WHY CHOOSE US" className="mb-3" />
          <h2
            className="text-clavion-gradient font-normal tracking-[-0.035em] leading-[1.1] pb-1 max-w-[540px] mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', textWrap: 'balance' }}
          >
            Built for AI search. Run by people.
          </h2>
          <p className="text-[15.5px] text-[#bac2d0] max-w-[540px] leading-[1.6]">
            Strategists, writers and engineers in one team. We get you recommended, then build the agents that handle the demand.
          </p>
        </motion.div>

        {/* 4 Value Pillars Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {WHY_CHOOSE_US_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.65, delay: idx * 0.06 }}
              className="premium-interactive-card group flex flex-col items-center text-center p-7 rounded-[24px] border border-[#858b94]/15 hover:border-[#8b5cf6]/50 bg-clavion-card transition-all duration-300"
            >
              <div
                className="mb-5 grid h-14 w-14 place-items-center rounded-[17px] border border-white/15 text-white transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(180deg, #0a0c1c 0%, #1d1654 38%, #5b3df5 78%, #a78bfa 100%)' }}
              >
                <PillarIcon id={pillar.id} />
              </div>
              <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#edf0f5] mb-2">{pillar.title}</h3>
              <p className="text-[15px] text-[#bac2d0] leading-[1.6] max-w-[240px]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MARQUEE TAGLINE BAR */}
      <div className="max-w-[1200px] mx-auto px-5 my-6">
        <div className="relative rounded-[14px] border border-[#858b94]/20 bg-[#0c0f17] py-5 overflow-hidden">
          <img
            src="/assets/clavion/r5potKirfvn8BYMPvQoN9Zv2Ng.svg"
            alt="Marquee tagline bar dot-grid pattern"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="animate-marquee-left items-center gap-10 relative z-10">
            {[...MARQUEE_TAGLINES, ...MARQUEE_TAGLINES, ...MARQUEE_TAGLINES, ...MARQUEE_TAGLINES].map((tag, i) => (
              <div key={`${tag}-${i}`} className="flex items-center gap-10 shrink-0">
                <span className="font-mono-tech text-[13px] text-[#aeb5c0] tracking-wide">
                  {tag}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PROCESS SECTION: From Strategy to Scalable AI */}
      <section id="process" className="max-w-[1200px] mx-auto px-5 py-16 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Column (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2
              className="text-clavion-gradient font-normal tracking-[-0.035em] leading-[1.1] pb-1 mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', textWrap: 'balance' }}
            >
              From first check to steady growth
            </h2>
            <p className="text-[16px] text-[#bac2d0] leading-[1.65] max-w-[380px] mb-7">
              The same four steps every time, whether we are fixing AI answers or building an agent.
            </p>
            <RainbowButton
              label="START A NEW PROJECT"
              variant="dark"
              onClick={() => onOpenContact('Full Strategy & Scalable AI')}
            />
          </div>

          {/* Right Column (7 cols): 4 Interactive Expandable Step Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {PROCESS_STEPS.map((step, idx) => {
              const isOpen = openSteps.includes(step.id);
              const colorThemeClass = STEP_COLOR_THEMES[idx % STEP_COLOR_THEMES.length];
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }}
                  onClick={() => handleStepToggle(step.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleStepToggle(step.id);
                    }
                  }}
                  className={`process-uiverse-card ${colorThemeClass}`}
                >
                  <div className="process-uiverse-border" aria-hidden="true" />

                  <div className="process-uiverse-surface">
                    <div>
                      <p className="process-uiverse-tag">{step.stepTag}</p>
                      <h3 className="process-uiverse-title">{step.title}</h3>
                      <p className="process-uiverse-paragraph">{step.description}</p>
                    </div>

                    <hr className="process-uiverse-line" />

                    {/* Highlight Check Item & Accordion Toggle */}
                    <div className="flex flex-col">
                      <div className="process-uiverse-toggle-row">
                        <div className="process-uiverse-list-item min-w-0">
                          <ProcessCheckIcon />
                          <span className="process-uiverse-list-text">{step.toggleLabel}</span>
                        </div>
                        <span
                          className="process-uiverse-expand-icon"
                          data-open={isOpen ? 'true' : 'false'}
                          aria-label={isOpen ? 'Collapse step details' : 'Expand step details'}
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            aria-hidden="true"
                          >
                            <path d="M8 3.25v9.5M3.25 8h9.5" />
                          </svg>
                        </span>
                      </div>

                      {/* Expanded Step Content with smooth transition */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="process-uiverse-expanded">
                              {step.expandedType === 'pipeline' && step.expandedItems && (
                                <div className="flex flex-wrap items-center gap-2">
                                  {step.expandedItems.map((node, i) => (
                                    <React.Fragment key={node}>
                                      <span className="process-uiverse-chip">{node}</span>
                                      {i < step.expandedItems!.length - 1 && (
                                        <span className="process-uiverse-arrow" aria-hidden="true">
                                          →
                                        </span>
                                      )}
                                    </React.Fragment>
                                  ))}
                                </div>
                              )}

                              {step.expandedType === 'checklist' && step.expandedItems && (
                                <ul className="process-uiverse-list">
                                  {step.expandedItems.map((item) => (
                                    <li key={item} className="process-uiverse-list-item">
                                      <ProcessCheckIcon />
                                      <span className="process-uiverse-list-text">{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}

                              {step.expandedType === 'paragraph' && step.expandedParagraph && (
                                <p className="text-[13.5px] text-[#e2e7f0] leading-[1.65]">
                                  {step.expandedParagraph}
                                </p>
                              )}

                              {step.expandedType === 'metrics' && step.expandedItems && (
                                <ul className="process-uiverse-list">
                                  {step.expandedItems.map((metric) => (
                                    <li key={metric} className="process-uiverse-list-item">
                                      <ProcessCheckIcon />
                                      <span className="process-uiverse-list-text">{metric}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLATFORMS WE USE: The engine behind it */}
      <section id="featured-video" className="max-w-[1200px] mx-auto px-5 py-16 scroll-mt-20">
        <div className="flex flex-col items-center text-center mb-10">
          <SectionKicker text="PLATFORMS WE USE" className="mb-3" />
          <h2
            className="text-clavion-gradient font-normal tracking-[-0.035em] leading-[1.1] pb-1"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)' }}
          >
            The Engine Behind AI
          </h2>
        </div>

        {/* 3-Row Infinite Marquee with Centered CTA Button */}
        <div className="relative py-4 overflow-hidden">
          <div
            className="flex flex-col gap-4"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            {PLATFORM_ROWS.map((row, rowIndex) => {
              const tripled = [...row, ...row, ...row, ...row];
              const animClass =
                rowIndex === 1 ? 'animate-marquee-right' : 'animate-marquee-left-fast';
              return (
                <div key={rowIndex} className="overflow-hidden">
                  <div className={`${animClass} items-center gap-4`}>
                    {tripled.map((item, idx) => (
                      <div
                        key={`${item.name}-${idx}`}
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[11px] bg-clavion-pill border border-[#858b94]/20 shrink-0"
                      >
                        <img
                          src={item.icon}
                          alt={item.name}
                          className="h-4 w-auto object-contain"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[13px] font-medium text-[#aeb5c0] whitespace-nowrap">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Floating Rainbow CTA */}
          <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
            <div className="stack-cta-halo pointer-events-auto shadow-[0_0_50px_20px_rgba(10,13,20,0.88)] rounded-[10px]">
              <RainbowButton
                label="TURN THIS STACK INTO RESULTS"
                variant="rainbow"
                onClick={() => onOpenContact('Stack Integration Project')}
              />
            </div>
          </div>
        </div>

        <p className="text-center text-[14.5px] text-[#98a1b2] mt-6">
          The tools we connect and build with. If yours is missing, ask us.
        </p>
      </section>
    </>
  );
};
