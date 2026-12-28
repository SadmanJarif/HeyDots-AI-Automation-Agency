/**
 * Names, links and short descriptions of every service. Menus and routing use this file.
 * The long page copy lives in servicesData.ts, which only the service pages load.
 */
export type ServiceIconName =
  | 'sparkles'
  | 'search'
  | 'map-pin'
  | 'pen-tool'
  | 'bot'
  | 'megaphone'
  | 'package'
  | 'rocket';

export interface BaseSubService {
  slug: string;
  name: string;
  blurb: string;
}

export interface BaseServiceItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  metaTitle?: string;
  tagline: string;
  bestFor: string;
  outcome: string;
  description: string;
  icon: ServiceIconName;
  subServices: BaseSubService[];
}

export const AI_ENGINES = [
  'ChatGPT',
  'Gemini',
  'Claude',
  'Perplexity',
  'Google AI Overviews',
] as const;

export const SERVICE_INDEX: BaseServiceItem[] = [
  {
    id: 'aeo-geo',
    number: '01',
    slug: 'aeo-geo',
    name: 'AEO/GEO',
    tagline: 'Position your brand inside AI-generated answers',
    bestFor: 'Category leaders & B2B brands buyers already ask ChatGPT and Perplexity to compare',
    outcome: 'Clearer entity attribution, citation-ready pages, and recurring visibility tracking across 5 AI engines',
    description:
      'We rebuild how answer engines read, corroborate, and reference your brand across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews — fixing entity ambiguity and source gaps without empty ranking promises.',
    icon: 'sparkles',
    subServices: [
      {
        slug: 'ai-visibility-audit-tracking',
        name: 'AI Visibility Audit & Tracking',
        blurb:
          'Custom buyer-prompt testing and monthly mention logs showing exactly when ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews cite you or recommend rivals.',
      },
      {
        slug: 'generative-engine-optimization',
        name: 'Generative Engine Optimization',
        blurb:
          'Rewrites commercial pages with verifiable product specs, clean tables, and unambiguous positioning so generative models summarize your offer accurately.',
      },
      {
        slug: 'answer-engine-optimization',
        name: 'Answer Engine Optimization',
        blurb:
          'Builds direct-answer FAQ blocks, comparison matrices, and valid JSON-LD schema around the exact evaluation questions prospects type into AI assistants.',
      },
      {
        slug: 'ai-citations-entity-building',
        name: 'AI Citations & Entity Building',
        blurb:
          'Aligns Wikidata-style entity facts, partner directories, and editorial mentions across third-party domains that retrieval-augmented models pull from.',
      },
    ],
  },
  {
    id: 'seo',
    number: '02',
    slug: 'seo',
    name: 'SEO',
    tagline: 'Clean technical foundations that compound search demand',
    bestFor: 'Companies with stalled organic pipelines, messy site migrations, or unindexed commercial pages',
    outcome: 'Crawl-clean architecture and commercial search pages that feed both Google and AI retrieval',
    description:
      'Search crawlers and AI grounding pipelines rely on the same technical clarity. We fix index bloat, rebuild commercial page hierarchies, and earn editorial authority so high-intent buyers find the right page first.',
    icon: 'search',
    subServices: [
      {
        slug: 'technical-seo',
        name: 'Technical SEO',
        blurb:
          'Eliminates crawl traps, duplicate canonicals, slow Core Web Vitals, and broken internal links that silently suppress your highest-value pages.',
      },
      {
        slug: 'on-page-seo-architecture',
        name: 'On-Page SEO & Site Architecture',
        blurb:
          'Maps bottom-of-funnel service, solution, and comparison URLs into clean topic silos so search engines understand what you sell and where to send buyers.',
      },
      {
        slug: 'authority-digital-pr',
        name: 'Authority & Digital PR',
        blurb:
          'Pitches original benchmarks, founder commentary, and industry teardowns to relevant publications to earn editorial mentions that move domain trust.',
      },
      {
        slug: 'local-ecommerce-seo',
        name: 'Local & E-commerce SEO',
        blurb:
          'Tightens collection taxonomies, product schema, faceted navigation, and regional landing pages for multi-location and catalog-driven stores.',
      },
    ],
  },
  {
    id: 'google-business-profile',
    number: '03',
    slug: 'google-business-profile',
    name: 'Google Business Profile',
    metaTitle: 'Google Business Profile (GMB) Management | HeyDots',
    tagline: 'Optimization and management for Search and Maps',
    bestFor: 'Local, multi-location and service-area businesses that meet customers in person',
    outcome: 'A complete, active profile that brings more calls, direction requests and bookings',
    description:
      'We optimize and manage your Google Business Profile (formerly Google My Business, or GMB): setup, categories, posts, photos, reviews and monthly reporting, so nearby customers find you and choose you.',
    icon: 'map-pin',
    subServices: [
      {
        slug: 'profile-setup-optimization',
        name: 'Profile Setup & Optimization',
        blurb: 'Verification, categories, services, hours and links, completed correctly so Google understands what you do and where.',
      },
      {
        slug: 'reviews-reputation',
        name: 'Reviews & Reputation',
        blurb: 'An easy way to ask every customer for an honest Google review, and a considered reply to each one that arrives.',
      },
      {
        slug: 'posts-photos-updates',
        name: 'Posts, Photos & Updates',
        blurb: 'Regular posts, real photos and correct hours, so your Google profile always looks open, current and cared for.',
      },
      {
        slug: 'maps-visibility-reporting',
        name: 'Maps Visibility & Reporting',
        blurb: 'See where you appear on Google Maps across your area, and how many calls, directions and bookings it brings.',
      },
    ],
  },
  {
    id: 'content-authority',
    number: '04',
    slug: 'content-authority',
    name: 'Content & Authority',
    tagline: 'Original editorial assets that build trust with buyers and models',
    bestFor: 'Founder-led B2B teams whose real expertise is trapped in sales calls instead of published pages',
    outcome: 'Distinctive commercial content and executive POV that shorten sales cycles and earn citations',
    description:
      'Generic AI blog filler destroys credibility with senior buyers. We interview your subject-matter experts to produce sharp positioning, founder essays, and conversion copy that win human trust and model citations alike.',
    icon: 'pen-tool',
    subServices: [
      {
        slug: 'content-strategy',
        name: 'Content Strategy',
        blurb:
          'Prioritizes the exact commercial comparisons, objection-handling guides, and category primers tied to real sales conversations rather than vanity traffic.',
      },
      {
        slug: 'thought-leadership-founder-content',
        name: 'Thought Leadership & Founder Content',
        blurb:
          'Turns 30-minute founder interviews into sharp LinkedIn posts, market memos, and long-form essays that sound like your leadership — never ghostwritten fluff.',
      },
      {
        slug: 'conversion-copywriting',
        name: 'Conversion Copywriting',
        blurb:
          'Rewrites homepage, pricing, and service-page messaging so skeptical executives grasp what you do, who it is for, and why to book in under ten seconds.',
      },
      {
        slug: 'content-distribution',
        name: 'Content Distribution',
        blurb:
          'Packages every flagship asset into LinkedIn carousels, newsletter briefs, partner shares, and sales enablement snippets so nothing sits unread on your blog.',
      },
    ],
  },
  {
    id: 'ai-agents-automation',
    number: '05',
    slug: 'ai-agents-automation',
    name: 'AI Agents & Automation',
    tagline: 'Production AI systems engineered for speed and human oversight',
    bestFor: 'Revenue and ops teams drowning in slow lead follow-up, manual CRM entry, and repetitive inbox triage',
    outcome: 'Sub-minute lead response, cleaner CRM pipelines, and observable agents with human approval gates',
    description:
      'Backed by our work across 30+ AI automation clients, we ship deterministic workflows and grounded AI agents that capture inbound intent fast, keep CRM records clean, and escalate edge cases cleanly to your team.',
    icon: 'bot',
    subServices: [
      {
        slug: 'ai-chat-voice-agents',
        name: 'AI Chat & Voice Agents',
        blurb:
          'Deploy site chat and inbound phone agents grounded in your actual pricing and docs to answer buyer questions, qualify fit, and book calendar slots 24/7.',
      },
      {
        slug: 'lead-qualification-follow-up',
        name: 'Lead Qualification & Follow-Up Automation',
        blurb:
          'Enriches every new form fill or ad lead instantly, scores buying signals, and launches contextual email/SMS follow-ups before prospects go cold.',
      },
      {
        slug: 'crm-workflow-automation',
        name: 'CRM & Workflow Automation',
        blurb:
          'Connects HubSpot, Salesforce, Slack, forms, and billing via fault-tolerant pipelines with retry logging — ending spreadsheet copy-paste across teams.',
      },
      {
        slug: 'internal-ops-copilots',
        name: 'Internal Ops Copilots',
        blurb:
          'Gives account managers and ops leads private assistants over Notion, Drive, and ticket history to draft briefs, reconcile reports, and answer team questions.',
      },
    ],
  },
  {
    id: 'paid-ads',
    number: '06',
    slug: 'paid-ads',
    name: 'Paid Ads',
    tagline: 'Targeted demand capture across emerging AI and high-intent B2B channels',
    bestFor: 'Teams needing qualified pipeline now while organic SEO and AEO/GEO compound over 90 days',
    outcome: 'Message-matched paid campaigns tied directly to clean landing pages, attribution, and instant lead follow-up',
    description:
      'Paid media works when creative, landing pages, conversion tracking, and CRM follow-up are built together. We run high-intent campaigns across ChatGPT Ads and Reddit Ads without wasted spend.',
    icon: 'megaphone',
    subServices: [
      {
        slug: 'chatgpt-ads',
        name: 'ChatGPT Ads',
        blurb:
          'Positions your offer for emerging conversational ad placements with intent-matched landing pages, crisp proof, and immediate follow-up capture.',
      },
      {
        slug: 'reddit-ads',
        name: 'Reddit Ads',
        blurb:
          'Reaches high-intent buyers researching tools and agencies inside niche subreddits with native, non-spammy creative and dedicated landing pages.',
      },
    ],
  },
  {
    id: 'product-marketing',
    number: '07',
    slug: 'product-marketing',
    name: 'Product Marketing',
    tagline: 'The right words, from website to sales call',
    bestFor: 'Teams whose product demos well but is hard to explain',
    outcome: 'One clear message carried through your site, launches, onboarding and sales calls',
    description: 'We work out who your product is for and the words that sell it, then use them everywhere buyers and new users meet your product.',
    icon: 'package',
    subServices: [
      {
        slug: 'positioning-messaging',
        name: 'Positioning & Messaging',
        blurb: 'One agreed way to explain what you sell, who it is for, and why it beats the alternative.',
      },
      {
        slug: 'product-launches',
        name: 'Product & Feature Launches',
        blurb: 'The story, page, channel plan and team brief for every release worth talking about.',
      },
      {
        slug: 'activation-onboarding',
        name: 'Activation & Onboarding Content',
        blurb: 'Emails, tutorials and in-product copy that lead new signups to a first real result.',
      },
      {
        slug: 'sales-enablement',
        name: 'Sales Enablement',
        blurb: 'A sales story, deck, competitor one-pagers and objection answers your whole team can use.',
      },
    ],
  },
  {
    id: 'gtm',
    number: '08',
    slug: 'gtm',
    name: 'GTM Strategy & Agents',
    tagline: 'A focused plan, and agents that help run it',
    bestFor: 'Startups that need steady pipeline without a bigger team',
    outcome: 'One or two channels tested properly, with the repeatable work handled by agents you own',
    description: 'We choose the buyer, offer and channels with you, then build AI agents for the repeatable work. Your team approves what goes out.',
    icon: 'rocket',
    subServices: [
      {
        slug: 'gtm-strategy',
        name: 'Go-to-Market Strategy',
        blurb: 'One main buyer, a clear offer, and one or two channels with a proper test for each.',
      },
      {
        slug: 'signal-based-outbound',
        name: 'Signal-Based Outbound',
        blurb: 'Agents that spot buying signals at target accounts and draft a relevant message for your review.',
      },
      {
        slug: 'content-production-agents',
        name: 'Content Production Agents',
        blurb: 'Agents that research, draft and check articles so your editor starts from something good.',
      },
      {
        slug: 'distribution-agents',
        name: 'Distribution Agents',
        blurb: 'Agents that turn one finished piece into drafts for LinkedIn, email and sales.',
      },
    ],
  },
];

const SERVICE_PATHS = new Set([
  '/services',
  ...SERVICE_INDEX.flatMap((s) => [`/services/${s.slug}`, ...s.subServices.map((x) => `/services/${s.slug}/${x.slug}`)]),
]);

export const ALL_SERVICE_PATHS: string[] = [...SERVICE_PATHS];

export const isValidServicePath = (path: string): boolean => SERVICE_PATHS.has(path.replace(/\/+$/, '') || '/');
