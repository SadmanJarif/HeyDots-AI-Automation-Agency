/** Single source for every price on the site. */
export interface Plan {
  name: string;
  short: string;
  price: string;
  prefix?: string;
  period: string;
  term: string;
  summary: string;
  /** The three numbers that size a monthly plan. */
  capacity: { value: string; label: string }[];
  /** What a normal month delivers, line by line. */
  month: { qty: string; what: string; detail: string }[];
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
    capacity: [
      { value: '6', label: 'finished pages a month' },
      { value: '25', label: 'buyer questions tracked' },
      { value: '1', label: 'Google Business Profile' },
    ],
    month: [
      { qty: '6', what: 'Finished pages', detail: 'Service, comparison and answer pages. Researched, written, designed and published on your site.' },
      { qty: '25', what: 'Buyer questions tracked', detail: 'Asked in five AI engines every month. You see who is named and which sources are used.' },
      { qty: '4', what: 'Weekly technical updates', detail: 'Schema, speed, internal links and crawler access, fixed for you.' },
      { qty: '1', what: 'Google Business Profile managed', detail: 'Posts, photos, review replies and Maps reporting, if you serve customers in person.' },
      { qty: '4', what: 'Written updates', detail: 'One every week: what went live, what moved and what is next.' },
      { qty: '1', what: 'Strategy call with a founder', detail: 'A plain report first, then a decision on what comes next.' },
    ],
    features: [
      'AEO/GEO, SEO and content, shipped weekly',
      'AI visibility tracking across AI engines',
      'Monthly report with what changed and what is next',
    ],
    extras: ['Full audit and written 90-day plan', 'You approve every page before it goes live', 'Wrong facts about you corrected across your profiles', 'Technical fixes and schema', 'Competitor tracking', 'Shared Slack channel'],
    bestFor: 'B2B and SaaS companies that need pipeline from AI search',
  },
  {
    name: 'AEO/GEO Scale',
    short: 'Scale',
    price: '$7,500',
    period: 'a month',
    term: TERM,
    summary: 'Cover more ground, and answer everyone it brings in.',
    capacity: [
      { value: '9', label: 'finished pages a month' },
      { value: '45', label: 'buyer questions tracked' },
      { value: '3', label: 'Google Business Profiles' },
    ],
    month: [
      { qty: '9', what: 'Finished pages', detail: 'Everything in Growth, plus use-case pages, a second market or a second brand.' },
      { qty: '45', what: 'Buyer questions tracked', detail: 'Across five AI engines, side by side with your main competitors.' },
      { qty: '20', what: 'Publications contacted', detail: 'Digital PR outreach to places your buyers and AI engines already read.' },
      { qty: '4', what: 'Community contributions', detail: 'Useful answers on Reddit, Quora or LinkedIn, always open about who we work for.' },
      { qty: '1', what: 'AI agent in build or improvement', detail: 'One new build every 90 days, then we keep improving it. Alone, a build starts at $3,000.' },
      { qty: '3', what: 'Google Business Profiles managed', detail: 'Up to three locations, each with its own posts, reviews and reporting.' },
      { qty: '2', what: 'Strategy calls with a founder', detail: 'One every two weeks, so changes happen quickly.' },
    ],
    features: [
      'Everything in Growth',
      'More pages, more markets or a second brand',
      'Digital PR and authority content',
      'AI agents and automation builds included',
    ],
    extras: ['Answers compared with your main competitors', 'Comparison and use-case pages', 'Conversion copy for key pages', 'Lead follow-up agent', 'Strategy call every two weeks'],
    bestFor: 'Companies competing in a crowded category',
  },
  {
    name: 'AEO/GEO Dominate',
    short: 'Dominate',
    price: '$9,500',
    period: 'a month',
    term: TERM,
    summary: 'Be the name AI gives, in every engine and every question that matters.',
    capacity: [
      { value: '12', label: 'finished pages a month' },
      { value: '75', label: 'buyer questions tracked' },
      { value: '5', label: 'Google Business Profiles' },
    ],
    month: [
      { qty: '12', what: 'Finished pages', detail: 'Enough to cover the full set of questions buyers ask in your category.' },
      { qty: '75', what: 'Buyer questions tracked', detail: 'Across five AI engines, by product, market and competitor.' },
      { qty: '40', what: 'Publications contacted', detail: 'Twice the digital PR outreach of Scale.' },
      { qty: '8', what: 'Community contributions', detail: 'Useful answers where buyers compare options, always open about who we work for.' },
      { qty: '2', what: 'AI agents in build or improvement', detail: 'Two new builds every 90 days, connected to your CRM and calendar.' },
      { qty: '5', what: 'Google Business Profiles managed', detail: 'Up to five locations, each with its own posts, reviews and reporting.' },
      { qty: '4', what: 'Strategy calls with a founder', detail: 'Every week, with first place in the work queue.' },
    ],
    features: [
      'Everything in Scale',
      'Full category coverage across AI engines',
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
  capacity: [],
  month: [],
  features: [
    'Custom AI agent or automation, connected to your tools',
    'Scoped and priced up front before we start',
    'Testing and documentation',
    'You own the code and workflows',
  ],
  extras: [],
  bestFor: 'One clear process you want automated',
};

/** The one-off entry offer. Kept out of PLANS so the plan comparison table stays as it is. */
export const AUDIT = {
  name: 'AI Visibility Audit',
  price: '$997',
  period: 'one time',
  features: [
    'What AI engines answer to your key buyer questions, and who they name',
    'Technical and fact checks: crawlability, schema, llms.txt and brand mentions',
    'A prioritised list of fixes',
    'A short call to walk through it',
  ],
};

export const PLANS: Plan[] = [...MONTHLY_PLANS, BUILD_PLAN];

/** What each monthly plan (Growth, Scale, Dominate) includes for one service. */
export const SERVICE_IN_PLANS: Record<string, [string, string, string]> = {
  'aeo-geo': ['25 buyer questions tracked in five AI engines', '45 questions, compared with your competitors', '75 questions, by product, market and competitor'],
  seo: ['Weekly technical updates and one Google Business Profile', 'Weekly updates, 20 publications contacted a month and up to three Google profiles', 'Weekly updates, 40 publications contacted a month and up to five Google profiles'],
  'content-authority': ['6 finished pages a month', '9 pages and 4 community contributions a month', '12 pages and 8 community contributions a month'],
  'ai-agents-automation': ['Add a separate build, from $3,000', 'One new build every 90 days', 'Two new builds every 90 days'],
  'product-marketing': ['Swap it in for some of your pages', 'Swap it in for some of your pages', 'Support included, with a planning session each quarter'],
  gtm: ['Swap it in for some of your pages', 'Swap it in for some of your pages', 'Support included, with a planning session each quarter'],
};
