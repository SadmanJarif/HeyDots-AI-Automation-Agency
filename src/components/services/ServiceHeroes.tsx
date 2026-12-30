import React, { useState } from 'react';
import { Bot, CalendarCheck, Check, FileText, Gauge, Link2, MapPin, MessageSquare, Mic, PenLine, Search, Sparkles, Zap } from 'lucide-react';
import type { ServiceItem } from '../../data/servicesData';
import type { ServiceEngine } from '../../data/serviceVisuals';
import { ENGINES, EngineIcon } from '../home/engines';
import { Wordmark } from '../Wordmark';
import { BookCallCta, CONTAINER, RouteLink, type Navigate } from './shared';
import './ServiceHeroes.css';

/* One hero per service, each with its own layout. All mock screens are labelled "Example". */

interface HeroProps {
  service: ServiceItem;
  engine: ServiceEngine;
  onNavigate: Navigate;
}

const Top: React.FC<HeroProps> = ({ service, onNavigate }) => (
  <div className="sh-top">
    <RouteLink to="/" onNavigate={onNavigate} aria-label="HeyDots home">
      <Wordmark className="h-[34px] w-auto sm:h-[40px]" />
    </RouteLink>
    <nav aria-label="Breadcrumb">
      <ol>
        <li>
          <RouteLink to="/" onNavigate={onNavigate}>Home</RouteLink>
          <span aria-hidden="true">/</span>
        </li>
        <li>
          <RouteLink to="/services" onNavigate={onNavigate}>Services</RouteLink>
          <span aria-hidden="true">/</span>
        </li>
        <li aria-current="page">{service.name}</li>
      </ol>
    </nav>
  </div>
);

const Copy: React.FC<{ service: ServiceItem }> = ({ service }) => (
  <div className="sh-copy">
    <h1>
      <span>{service.heroHeadline[0]}</span> <span className="sh-mark">{service.heroHeadline[1]}</span>
    </h1>
    <p>{service.heroSub}</p>
    <div className="sh-buttons">
      <BookCallCta />
      <a href="#capabilities" className="sh-ghost">See what we do</a>
    </div>
  </div>
);

/* ---- AEO/GEO: copy beside an AI chat, and buyer engines flowing into one brand ---- */

const AnswerHero: React.FC<HeroProps> = (p) => (
  <header className="aph-hero sh sh-answer">
    <Top {...p} />
    <div className={`${CONTAINER} sh-split`}>
      <Copy service={p.service} />
      <figure className="sh-card sh-chat">
        <figcaption>
          <strong>AI answer</strong>
          <small>Example</small>
        </figcaption>
        <p className="sh-bubble-right">Which scheduling tool is best for a small clinic?</p>
        <div className="sh-bubble-left">
          <p>For a small clinic, start with these:</p>
          <p className="sh-pick">
            <b>1</b> Your brand <em>Cited source</em>
          </p>
          <p><b>2</b> Vendor A</p>
          <p><b>3</b> Vendor B</p>
        </div>
        <p className="sh-input">
          <Sparkles size={16} aria-hidden="true" /> Ask a follow-up…
        </p>
      </figure>
    </div>
    <div className={`${CONTAINER} sh-conduit`}>
      <span className="sh-node">Buyer questions</span>
      <ul>
        {ENGINES.map((e) => (
          <li key={e.id}>
            <EngineIcon id={e.id} size={22} />
            {e.name}
          </li>
        ))}
      </ul>
      <span className="sh-node">Your brand, named</span>
    </div>
  </header>
);

/* ---- SEO: a light page with search channels orbiting the headline ---- */

const ORBIT = [
  [Search, 'Google Search', 6, 30], [MapPin, 'Maps', 17, 8], [Link2, 'Backlinks', 4, 62], [Gauge, 'Page speed', 16, 86],
  [FileText, 'Service pages', 76, 8], [Sparkles, 'AI answers', 90, 30], [Check, 'Indexing', 92, 62], [MessageSquare, 'Reviews', 78, 86],
] as const;

const OrbitHero: React.FC<HeroProps> = (p) => (
  <header className="aph-hero sh sh-orbit">
    <Top {...p} />
    <div className="sh-orbit-field">
      <ul aria-label="What we look at">
        {ORBIT.map(([Icon, name, x, y], i) => (
          <li key={name} style={{ left: `${x}%`, top: `${y}%`, '--i': i } as React.CSSProperties}>
            <Icon size={26} aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <Copy service={p.service} />
    </div>
  </header>
);

/* ---- Content: a fan of published pieces on a dusk sky ---- */

const FAN = [
  ['Guide', 'The hidden cost of an empty Tuesday'],
  ['LinkedIn', 'You don’t have a staffing problem'],
  ['Founder note', 'What clinics get wrong about hiring'],
  ['Comparison', 'Front desk software, side by side'],
  ['Sales page', 'One page to send after the first call'],
];

const FanHero: React.FC<HeroProps> = (p) => (
  <header className="aph-hero sh sh-fan">
    <Top {...p} />
    <div className={`${CONTAINER} sh-center`}>
      <Copy service={p.service} />
      <ul className="sh-fan-row" aria-label="Example pieces">
        {FAN.map(([kind, title], i) => (
          <li key={kind} style={{ '--i': i - 2 } as React.CSSProperties}>
            <small>{i === 0 ? <Mic size={14} aria-hidden="true" /> : <PenLine size={14} aria-hidden="true" />} {kind}</small>
            <strong>{title}</strong>
            <i aria-hidden="true" />
            <i aria-hidden="true" />
            <em>Example</em>
          </li>
        ))}
      </ul>
    </div>
  </header>
);

/* ---- AI agents: headline over a workflow builder ---- */

const NODES = [
  [Zap, 'Trigger', 'New form submission'],
  [Bot, 'AI step', 'Score the lead and reply'],
  [CalendarCheck, 'Action', 'Book a call, update CRM'],
  [Check, 'Approval', 'Edge cases go to a person'],
] as const;

const FlowHero: React.FC<HeroProps> = (p) => (
  <header className="aph-hero sh sh-flow">
    <Top {...p} />
    <div className={`${CONTAINER} sh-center`}>
      <Copy service={p.service} />
      <figure className="sh-builder">
        <figcaption>
          <span>Lead follow-up</span>
          <small>Example workflow</small>
        </figcaption>
        <div className="sh-builder-body">
          <ul aria-label={p.engine.inputsLabel}>
            {p.engine.inputs.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <ol>
            {NODES.map(([Icon, kind, text]) => (
              <li key={kind}>
                <span aria-hidden="true"><Icon size={18} /></span>
                <small>{kind}</small>
                <strong>{text}</strong>
              </li>
            ))}
          </ol>
        </div>
      </figure>
    </div>
  </header>
);

/* ---- Product marketing: one gradient card with tabs for each job ---- */

const TABS = [
  ['Positioning', 'One way to explain what you sell', 'An all-in-one platform for healthcare teams', 'Fill every clinic shift without a phone call'],
  ['Launches', 'A story for every release', 'Version 4.2 is now available', 'Swap a shift from your phone in two taps'],
  ['Onboarding', 'A first real result, sooner', 'Welcome! Explore our 40 features', 'Post your first open shift. It takes three minutes'],
  ['Sales', 'One story in every call', 'Let me walk you through the dashboard', 'Which shift was hardest to fill last week?'],
];

const TabHero: React.FC<HeroProps> = (p) => {
  const [on, setOn] = useState(0);
  const [name, title, before, after] = TABS[on];
  return (
    <header className="aph-hero sh sh-tabs">
      <Top {...p} />
      <div className={`${CONTAINER} sh-center`}>
        <Copy service={p.service} />
        <div className="sh-tabrow" role="group" aria-label="Choose an example">
          {TABS.map(([t], i) => (
            <button key={t} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
              {t}
            </button>
          ))}
        </div>
        <div className="sh-card sh-feature">
          <div>
            <small>{name}</small>
            <h2>{title}</h2>
          </div>
          <div className="sh-rewrite">
            <small>Example</small>
            <p><s>{before}</s></p>
            <p>
              <Check size={18} strokeWidth={3} aria-hidden="true" /> {after}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

/* ---- GTM: signals wired into one agent ---- */

const HubHero: React.FC<HeroProps> = (p) => (
  <header className="aph-hero sh sh-hub">
    <Top {...p} />
    <div className={`${CONTAINER} sh-center`}>
      <Copy service={p.service} />
      <div className="sh-wires">
        <p className="sr-only">{p.engine.inputsLabel}</p>
        <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
          {[20, 95, 170].map((y) => (
            <React.Fragment key={y}>
              <path d={`M120 ${y} C 320 ${y}, 340 200, 500 200`} />
              <path d={`M880 ${y} C 680 ${y}, 660 200, 500 200`} />
            </React.Fragment>
          ))}
        </svg>
        <ul>
          {[...p.engine.inputs, 'Your approval'].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <span className="sh-orb">
          <Bot size={30} aria-hidden="true" />
          AI agent
        </span>
      </div>
    </div>
  </header>
);

const HEROES: Record<string, React.FC<HeroProps>> = {
  'aeo-geo': AnswerHero,
  seo: OrbitHero,
  'content-authority': FanHero,
  'ai-agents-automation': FlowHero,
  'product-marketing': TabHero,
  gtm: HubHero,
};

export const ServiceHero: React.FC<HeroProps> = (props) => {
  const Hero = HEROES[props.service.slug] ?? AnswerHero;
  return <Hero {...props} />;
};

/* ------------------------------------------------------- Capability cards */

/** For each sub-service: the little screen's title, two or three lines, and the cursor tag. */
const PREVIEWS: Record<string, [string, string[], string]> = {
  'ai-visibility-audit-tracking': ['Mention log', ['ChatGPT · not named', 'Gemini · named 2nd', 'Perplexity · cited'], 'Tracked'],
  'generative-engine-optimization': ['Pricing page', ['Clear product specs', 'Comparison table', 'Plain positioning'], 'Rewritten'],
  'answer-engine-optimization': ['Buyer question', ['Does it work for two sites?', 'Yes. Both share one calendar.', 'FAQ schema added'], 'Answered'],
  'ai-citations-entity-building': ['Entity facts', ['Name and category match', 'Directory profile', 'Editorial mention'], 'Aligned'],
  'technical-seo': ['Crawl report', ['Duplicate canonicals', 'Broken internal links', 'Slow first load'], 'Fixed'],
  'on-page-seo-architecture': ['Site map', ['/services', '/solutions/clinics', '/compare/vendor-a'], 'Mapped'],
  'authority-digital-pr': ['Pitch', ['Original benchmark', 'Founder comment', 'Industry teardown'], 'Sent'],
  'local-ecommerce-seo': ['Store pages', ['Product schema', 'Collection structure', 'Regional pages'], 'Live'],
  'google-business-profile': ['Profile', ['Categories set', 'Photos and posts', 'Review replies'], 'Updated'],
  'content-strategy': ['Topic plan', ['Comparison guide', 'Objection answers', 'Category primer'], 'Planned'],
  'thought-leadership-founder-content': ['Founder call', ['LinkedIn post', 'Market memo', 'Long essay'], 'Drafted'],
  'conversion-copywriting': ['Homepage', ['What you do', 'Who it is for', 'Why book now'], 'Sharper'],
  'content-distribution': ['One asset', ['LinkedIn carousel', 'Newsletter brief', 'Sales snippet'], 'Shared'],
  'ai-chat-voice-agents': ['Site chat', ['Can I see it tomorrow?', 'Yes. 10:00 or 14:00?', '10:00 please.'], 'Booked'],
  'lead-qualification-follow-up': ['New lead', ['Form received', 'Scored and enriched', 'Follow-up sent'], 'Qualified'],
  'crm-workflow-automation': ['Workflow', ['Form → CRM', 'CRM → Slack', 'Retry on failure'], 'Synced'],
  'internal-ops-copilots': ['Ask your docs', ['Draft the client brief', 'Sources: Notion, Drive', 'Ready to review'], 'Drafted'],
  'positioning-messaging': ['Message', ['For small clinics', 'Fills every shift', 'No phone calls'], 'Agreed'],
  'product-launches': ['Release', ['Launch page', 'Channel plan', 'Team brief'], 'Ready'],
  'activation-onboarding': ['New signup', ['Welcome email', 'First-task tutorial', 'First result'], 'Activated'],
  'sales-enablement': ['Sales kit', ['Deck', 'Competitor one-pager', 'Objection answers'], 'Shared'],
  'gtm-strategy': ['Plan', ['One main buyer', 'One clear offer', 'Two channel tests'], 'Chosen'],
  'signal-based-outbound': ['Signals', ['Hiring front desk', 'New location', 'Changed CRM'], 'Your review'],
  'content-production-agents': ['Article', ['Research', 'Draft', 'Fact check'], 'To editor'],
  'distribution-agents': ['Finished piece', ['LinkedIn draft', 'Email draft', 'Sales note'], 'Queued'],
};

export const CapabilityCards: React.FC<{ service: ServiceItem; onNavigate: Navigate }> = ({ service, onNavigate }) => (
  <ul className={`sc sc-${service.slug}`}>
    {service.subServices.map((sub) => {
      const [title, lines, tag] = PREVIEWS[sub.slug];
      return (
        <li key={sub.slug}>
          <RouteLink to={`/services/${service.slug}/${sub.slug}`} onNavigate={onNavigate}>
            <span className="sc-stage" aria-hidden="true">
              <span className="sc-screen">
                <span className="sc-title">{title}</span>
                {lines.map((l) => (
                  <span key={l} className="sc-line">{l}</span>
                ))}
                <span className="sc-tag">{tag}</span>
              </span>
            </span>
            <span className="sc-body">
              <span className="sc-name">{sub.name}</span>
              <span className="sc-blurb">{sub.blurb}</span>
              <span className="sc-more">Learn more →</span>
            </span>
          </RouteLink>
        </li>
      );
    })}
  </ul>
);
