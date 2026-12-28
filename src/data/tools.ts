import type { Accent, PixelIconName } from '../components/PixelIcon';

export interface ToolInfo {
  slug: string;
  name: string;
  /** The question a visitor has in mind. */
  hook: string;
  blurb: string;
  time: string;
  service: string;
  icon: PixelIconName;
  accent: Accent;
}

/** Free tools. Menus, service pages and the hub all read this list. */
export const TOOLS: ToolInfo[] = [
  { slug: 'ai-readiness-check', name: 'AI readiness check', hook: 'Can AI read your website?', blurb: 'Enter your address. We read your page the way an AI crawler does and list what to fix first.', time: '10 seconds', service: 'aeo-geo', icon: 'eye', accent: 'violet' },
  { slug: 'buyer-question-builder', name: 'Buyer question builder', hook: 'What do buyers ask AI about you?', blurb: 'Fill in four blanks and get 16 questions to ask ChatGPT, Gemini, Claude and Perplexity.', time: '1 minute', service: 'aeo-geo', icon: 'chat', accent: 'violet' },
  { slug: 'search-snippet-preview', name: 'Search snippet preview', hook: 'Will Google cut off your title?', blurb: 'See your page as a search result and measure the title and description as you type.', time: '1 minute', service: 'seo', icon: 'search', accent: 'cobalt' },
  { slug: 'google-profile-scorecard', name: 'Google profile scorecard', hook: 'Is your Google profile finished?', blurb: 'Tick what you have done. Get a score, and the next three jobs in order of value.', time: '2 minutes', service: 'google-business-profile', icon: 'pin', accent: 'mint' },
  { slug: 'quotable-writing-check', name: 'Quotable writing check', hook: 'Would AI quote this page?', blurb: 'Paste a paragraph. We flag long sentences, empty words and missing facts.', time: '1 minute', service: 'content-authority', icon: 'pen', accent: 'pink' },
  { slug: 'slow-reply-calculator', name: 'Slow reply calculator', hook: 'What do late replies cost you?', blurb: 'Use your own numbers to see how much revenue waits in an unanswered inbox.', time: '1 minute', service: 'ai-agents-automation', icon: 'clock', accent: 'sky' },
  { slug: 'ad-budget-calculator', name: 'Ad budget calculator', hook: 'Will your ads pay for themselves?', blurb: 'Work out leads, cost per customer and the most you can pay per click before you spend.', time: '1 minute', service: 'paid-ads', icon: 'chart', accent: 'sun' },
  { slug: 'positioning-builder', name: 'Positioning builder', hook: 'Can you say what you do in one line?', blurb: 'Answer five questions and get a headline, a pitch and an opening line for sales calls.', time: '3 minutes', service: 'product-marketing', icon: 'flag', accent: 'peach' },
  { slug: 'pipeline-planner', name: 'Pipeline planner', hook: 'How many conversations do you need?', blurb: 'Start from a revenue goal and work back to deals, meetings and new conversations each week.', time: '1 minute', service: 'gtm', icon: 'rocket', accent: 'rose' },
];

export const toolPath = (slug: string) => `/free-tools/${slug}`;
export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
export const toolForService = (service: string) => TOOLS.find((t) => t.service === service) ?? TOOLS[0];
export const TOOL_PATHS = ['/free-tools', ...TOOLS.map((t) => toolPath(t.slug))];
