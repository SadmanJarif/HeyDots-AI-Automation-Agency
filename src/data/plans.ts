/** Single source for every price on the site. */
export interface Plan {
  name: string;
  short: string;
  price: string;
  prefix?: string;
  period: string;
  term: string;
  summary: string;
  features: string[];
  extras: string[];
  bestFor: string;
}

const TERM = '90-day first term, then month to month';

export const MONTHLY_PLANS: Plan[] = [
  {
    name: 'AEO/GEO Growth',
    short: 'Growth',
    price: '$5,000',
    period: 'a month',
    term: TERM,
    summary: 'Get recommended by ChatGPT, Perplexity, Gemini and Google AI.',
    features: [
      'AEO/GEO, SEO and content, shipped weekly',
      'AI visibility tracking across AI engines',
      'Monthly report with what changed and what is next',
    ],
    extras: ['Full audit and written 90-day plan', 'Technical fixes and schema', 'Competitor tracking', 'Shared Slack channel'],
    bestFor: 'B2B and SaaS companies that need pipeline from AI search',
  },
  {
    name: 'AEO/GEO Scale',
    short: 'Scale',
    price: '$7,500',
    period: 'a month',
    term: TERM,
    summary: 'Cover more ground, and answer everyone it brings in.',
    features: [
      'Everything in Growth',
      'More pages, more markets or a second brand',
      'Digital PR and authority content',
      'AI agents and automation builds included',
    ],
    extras: ['Comparison and use-case pages', 'Conversion copy for key pages', 'Lead follow-up agent', 'Strategy call every two weeks'],
    bestFor: 'Companies competing in a crowded category',
  },
  {
    name: 'AEO/GEO Dominate',
    short: 'Dominate',
    price: '$9,500',
    period: 'a month',
    term: TERM,
    summary: 'Be the name AI gives, in every engine and every question that matters.',
    features: [
      'Everything in Scale',
      'Full category coverage across AI engines',
      'Paid ads management for ChatGPT Ads and Reddit Ads',
      'Priority delivery and a weekly strategy call',
    ],
    extras: ['Landing pages for each campaign', 'Product marketing and GTM support', 'Quarterly planning session', 'First place in the work queue'],
    bestFor: 'Category leaders who want to own AI recommendations',
  },
];

export const BUILD_PLAN: Plan = {
  name: 'AI Agent Build',
  short: 'Agent Build',
  prefix: 'From',
  price: '$3,000',
  period: 'one time',
  term: 'One-time project',
  summary: 'A custom AI agent or automation, connected to your tools.',
  features: [
    'Custom AI agent or automation, connected to your tools',
    'Scoped and priced up front before we start',
    'Testing and documentation',
    'You own the code and workflows',
  ],
  extras: [],
  bestFor: 'One clear process you want automated',
};

export const PLANS: Plan[] = [...MONTHLY_PLANS, BUILD_PLAN];

export const AD_SPEND_NOTE = 'Ad spend is separate. You pay it straight to the platform.';
