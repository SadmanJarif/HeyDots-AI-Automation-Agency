import React from 'react';
import { motion } from 'motion/react';
import './AboutDeliveryShowcase.css';

interface AboutDeliveryShowcaseProps {
  onOpenContact: (defaultPlan?: string) => void;
}

const SHOWCASE_EASE = [0.22, 1, 0.36, 1] as const;

interface LifecycleCardItem {
  id: string;
  stage: string;
  stageIcon: 1 | 2 | 3 | 4;
  headline: string;
  bullets: [string, string];
  planName: string;
}

const DELIVERY_CARDS: LifecycleCardItem[] = [
  {
    id: 'discovery',
    stage: 'Discovery',
    stageIcon: 1,
    headline: 'Turn operational bottlenecks into clear AI plans.',
    bullets: ['Deep workflow audits', 'ROI-ranked roadmaps'],
    planName: 'AI Discovery & Workflow Audit',
  },
  {
    id: 'architecture',
    stage: 'Architecture',
    stageIcon: 2,
    headline: 'Engineer agents with deterministic guardrails.',
    bullets: ['Clean API boundaries', 'Strict permission scopes'],
    planName: 'AI Agent Architecture',
  },
  {
    id: 'integration',
    stage: 'Integration',
    stageIcon: 3,
    headline: 'Connect your stack with zero brittle hacks.',
    bullets: ['CRM & webhook sync', 'Fault-tolerant retries'],
    planName: 'Stack & Pipeline Integration',
  },
  {
    id: 'autonomy',
    stage: 'Autonomy',
    stageIcon: 4,
    headline: 'Activate 24/7 systems with full context, not guesswork.',
    bullets: ['Human-in-the-loop safety', 'Verified clean handoffs'],
    planName: 'Autonomous AI Operations',
  },
];

const StageGlyph: React.FC<{ level: 1 | 2 | 3 | 4 }> = ({ level }) => {
  return (
    <svg
      className="w-3.5 h-3.5 shrink-0"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="8"
        cy="8"
        r="5.5"
        stroke={level >= 3 ? '#c084fc' : '#a855f7'}
        strokeWidth={level === 1 ? '1.35' : '1.45'}
        strokeOpacity={level === 1 ? '0.85' : '1'}
      />
      {level === 2 && <circle cx="8" cy="8" r="1.75" fill="#c084fc" />}
      {level === 3 && (
        <>
          <circle cx="8" cy="8" r="3" fill="#a855f7" fillOpacity="0.32" />
          <circle cx="8" cy="8" r="1.8" fill="#e9d5ff" />
        </>
      )}
      {level === 4 && (
        <>
          <circle cx="8" cy="8" r="4.2" fill="#a855f7" fillOpacity="0.45" />
          <circle cx="8" cy="8" r="2.2" fill="#ffffff" />
        </>
      )}
    </svg>
  );
};

const VioletCheckIcon: React.FC = () => (
  <span className="ads-check-badge" aria-hidden="true">
    <svg className="w-2.5 h-2.5" viewBox="0 0 14 14" fill="none">
      <path
        d="M3 7.2 5.7 9.9 11.2 4.3"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

export const AboutDeliveryShowcase: React.FC<AboutDeliveryShowcaseProps> = ({
  onOpenContact,
}) => {
  return (
    <section
      className="ads-section"
      aria-labelledby="about-delivery-showcase-heading"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-5">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: SHOWCASE_EASE }}
          className="text-center max-w-[780px] mx-auto mb-12 sm:mb-14"
        >
          <h2
            id="about-delivery-showcase-heading"
            className="font-semibold tracking-[-0.03em] leading-[1.1] mb-4"
            style={{ fontSize: 'clamp(2rem, 4.4vw, 3.35rem)' }}
          >
            <span className="block text-white">Relied on by ambitious teams</span>
            <span className="block ads-gradient-line">
              from first audit to full autonomy.
            </span>
          </h2>

          <p className="text-[13.5px] sm:text-[15px] text-[#c2c7db]/90 leading-[1.6] max-w-[600px] mx-auto">
            Engineered for operational clarity through constant scale. Proven across 120+ production AI deployments.
          </p>
        </motion.div>

        {/* 4 Frosted Lifecycle Cards — Full Card Always Visible */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {DELIVERY_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.55,
                ease: SHOWCASE_EASE,
                delay: idx * 0.06,
              }}
              className="ads-card"
            >
              {/* Top-ceiling aurora bloom */}
              <div className="ads-card-aurora" aria-hidden="true" />

              {/* Stage pill badge */}
              <span className="ads-pill">
                <StageGlyph level={card.stageIcon} />
                <span>{card.stage}</span>
              </span>

              {/* Bottom copy + always-visible Learn more gradient button */}
              <div className="ads-card-body">
                <div className="ads-card-copy">
                  <h3 className="text-[18.5px] sm:text-[19.5px] font-medium leading-[1.28] tracking-[-0.02em] text-white mb-4">
                    {card.headline}
                  </h3>

                  <ul className="flex flex-col gap-2.5 m-0 p-0 list-none">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-[13px] text-[#cfd5e6]"
                      >
                        <VioletCheckIcon />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ads-card-cta-wrap">
                  <button
                    type="button"
                    onClick={() => onOpenContact(card.planName)}
                    className="ads-learn-btn"
                  >
                    Learn more
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
