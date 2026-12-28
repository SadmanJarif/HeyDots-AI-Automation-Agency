import { BlogPost } from './blogTypes';
import { NEW_BLOG_POSTS } from './blogPostsNew';
import { VISIBILITY_BLOG_POSTS } from './blogPostsVisibility';
import { US_AGENCY_BLOG_POSTS } from './blogPostsUS';
import { AGENTS_AND_WORKFLOW_BLOG_POSTS } from './blogPostsAgents';
import { SAAS_DEV_BLOG_POSTS } from './blogPostsSaas';
import { GROWTH_PLAYBOOK_BLOG_POSTS } from './blogPostsGrowth';

export * from './blogTypes';

const ALL_POSTS: BlogPost[] = [
  ...VISIBILITY_BLOG_POSTS,
  ...NEW_BLOG_POSTS,
  ...AGENTS_AND_WORKFLOW_BLOG_POSTS,
  ...GROWTH_PLAYBOOK_BLOG_POSTS,
  ...SAAS_DEV_BLOG_POSTS,
  ...US_AGENCY_BLOG_POSTS,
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

export const BLOG_POSTS: BlogPost[] = ALL_POSTS.map((p) => ({ ...p, metaTitle: shortTitle(p) }));

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(currentPost: BlogPost, count = 3): BlogPost[] {
  const chosen = (currentPost.next ?? []).map(getBlogPostBySlug).filter((p): p is BlogPost => Boolean(p));
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.id !== currentPost.id && p.category === currentPost.category
  );
  const otherCategory = BLOG_POSTS.filter(
    (p) => p.id !== currentPost.id && p.category !== currentPost.category
  );
  return [...new Set([...chosen, ...sameCategory, ...otherCategory])].slice(0, count);
}
