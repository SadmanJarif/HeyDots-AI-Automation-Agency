import type { BlogGroup, BlogPost, BlogSummary } from './blogTypes';
import { NEW_BLOG_POSTS } from './blogPostsNew';
import { VISIBILITY_BLOG_POSTS } from './blogPostsVisibility';
import { US_AGENCY_BLOG_POSTS } from './blogPostsUS';
import { AGENTS_AND_WORKFLOW_BLOG_POSTS } from './blogPostsAgents';
import { SAAS_DEV_BLOG_POSTS } from './blogPostsSaas';
import { GROWTH_PLAYBOOK_BLOG_POSTS } from './blogPostsGrowth';

/** Every full article. Build scripts only: pages use blogIndex.ts, which loads articles on demand. */
const GROUPS: [BlogGroup, BlogPost[]][] = [
  ['visibility', VISIBILITY_BLOG_POSTS],
  ['new', NEW_BLOG_POSTS],
  ['agents', AGENTS_AND_WORKFLOW_BLOG_POSTS],
  ['growth', GROWTH_PLAYBOOK_BLOG_POSTS],
  ['saas', SAAS_DEV_BLOG_POSTS],
  ['us', US_AGENCY_BLOG_POSTS],
];

/** Shorter search titles for guides whose full title would be cut off. */
const SHORT_TITLES: Record<string, string> = {
  'adding-ai-agents-copilots-existing-saas-without-rewrites': 'Add AI agents to an existing SaaS product',
  'ai-ecommerce-catalog-inventory-automation-shopify': 'AI catalog and inventory automation for shops',
  'audit-manual-bottlenecks-90-day-ai-automation-roadmap': 'A 90-day AI automation roadmap',
  'build-production-ai-agents-2027-without-hallucinations': 'How to build AI agents that hold up in production',
  'building-ai-native-saas-react-nextjs-python-llm-workflows': 'Building AI-native SaaS products',
  'ship-high-converting-saas-mvp-4-to-6-weeks': 'How to ship a SaaS MVP in 4 to 6 weeks',
  'structuring-b2b-content-google-and-ai-assistants-cite': 'How to structure B2B content AI will cite',
  'technical-seo-geo-checklist-saas-agency-websites-2027': 'Technical SEO and GEO checklist',
};

/** Search results cut titles at about 60 characters, so long ones lose their subtitle. */
const shortTitle = (p: BlogPost) => {
  if (SHORT_TITLES[p.slug]) return `${SHORT_TITLES[p.slug]} | HeyDots`;
  if (p.metaTitle.length <= 65) return p.metaTitle;
  const main = p.title.split(/[:—]/)[0].trim();
  return main.length <= 55 ? `${main} | HeyDots` : main;
};

export const BLOG_POSTS: BlogPost[] = GROUPS.flatMap(([, posts]) => posts);

/** What lists, cards and search need. Written to blogIndex.json by `npm run seo`. */
export const BLOG_SUMMARIES: BlogSummary[] = GROUPS.flatMap(([group, posts]) =>
  posts.map((p) => ({
    id: p.id,
    slug: p.slug,
    category: p.category,
    isoDate: p.isoDate,
    title: p.title,
    metaTitle: shortTitle(p),
    coverTitle: p.coverTitle,
    targetKeyword: p.targetKeyword,
    secondaryKeywords: p.secondaryKeywords,
    excerpt: p.excerpt,
    readTime: p.readTime,
    group,
  }))
);
