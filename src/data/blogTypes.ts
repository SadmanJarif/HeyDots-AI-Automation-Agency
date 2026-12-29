export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: string;
  callout?: {
    label: string;
    text: string;
  };
}

export interface BlogComparisonTable {
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
}

export interface BlogVisualBlock {
  badge: string;
  title: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  steps: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export type BlogCategory =
  | 'Choosing an agency'
  | 'AI Agents'
  | 'Workflow Automation'
  | 'SaaS Development'
  | 'AI Search & GEO'
  | 'Industry Playbooks'
  | 'ROI & Strategy';

export const BLOG_CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'AI Search & GEO',
  'AI Agents',
  'Workflow Automation',
  'Industry Playbooks',
  'ROI & Strategy',
  'SaaS Development',
  'Choosing an agency',
];

export interface BlogPost {
  id: string;
  slug: string;
  category: BlogCategory;
  date: string;
  isoDate: string;
  /** Set when an older guide was substantially rewritten. */
  updatedIso?: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  location?: string;
  author: {
    name: string;
    role: string;
  };
  image: string;
  accent: 'violet' | 'cyan' | 'emerald' | 'indigo' | 'amber' | 'rose';
  heroStat: string;
  excerpt: string;
  readTime: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  /** Short title used on the featured image. */
  coverTitle?: string;
  figure?: { title: string; steps: { title: string; body: string }[] };
  /** Slugs of guides to read next. */
  next?: string[];
  sources?: { label: string; url: string }[];
  service?: { label: string; to: string };
  visualBlock?: BlogVisualBlock;
  comparisonTable?: BlogComparisonTable;
  faqs: BlogFaq[];
  /** Legacy flat paragraphs kept for compatibility */
  body: string[];
}

export type BlogGroup = 'visibility' | 'new' | 'agents' | 'growth' | 'saas' | 'guides';

/** The part of a post that cards, search and links need. */
export type BlogSummary = Pick<
  BlogPost,
  'id' | 'slug' | 'category' | 'isoDate' | 'title' | 'metaTitle' | 'coverTitle' | 'targetKeyword' | 'secondaryKeywords' | 'excerpt' | 'readTime'
> & { group: BlogGroup };
