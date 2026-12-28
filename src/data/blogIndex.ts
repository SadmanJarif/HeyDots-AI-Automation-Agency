import index from './blogIndex.json';
import type { BlogGroup, BlogPost, BlogSummary } from './blogTypes';

/** Every guide without its text, so lists stay light. blogIndex.json is written by `npm run seo`. */
export const BLOG_INDEX = index as BlogSummary[];

const LOAD: Record<BlogGroup, () => Promise<BlogPost[]>> = {
  visibility: () => import('./blogPostsVisibility').then((m) => m.VISIBILITY_BLOG_POSTS),
  new: () => import('./blogPostsNew').then((m) => m.NEW_BLOG_POSTS),
  agents: () => import('./blogPostsAgents').then((m) => m.AGENTS_AND_WORKFLOW_BLOG_POSTS),
  growth: () => import('./blogPostsGrowth').then((m) => m.GROWTH_PLAYBOOK_BLOG_POSTS),
  saas: () => import('./blogPostsSaas').then((m) => m.SAAS_DEV_BLOG_POSTS),
  us: () => import('./blogPostsUS').then((m) => m.US_AGENCY_BLOG_POSTS),
};

const cache = new Map<string, Promise<BlogPost>>();

/** The full article, or undefined for an unknown slug. The same promise is returned every time, as React's `use` needs. */
export function loadBlogPost(slug: string): Promise<BlogPost> | undefined {
  const entry = BLOG_INDEX.find((p) => p.slug === slug);
  if (!entry) return undefined;
  let post = cache.get(slug);
  if (!post) {
    post = LOAD[entry.group]().then((posts) => ({ ...posts.find((p) => p.slug === slug)!, metaTitle: entry.metaTitle }));
    post.catch(() => cache.delete(slug));
    cache.set(slug, post);
  }
  return post;
}

export function getRelatedBlogPosts(current: BlogPost, count = 3): BlogSummary[] {
  const chosen = (current.next ?? []).map((slug) => BLOG_INDEX.find((p) => p.slug === slug)).filter((p): p is BlogSummary => Boolean(p));
  const others = BLOG_INDEX.filter((p) => p.id !== current.id);
  const same = others.filter((p) => p.category === current.category);
  return [...new Set([...chosen, ...same, ...others])].slice(0, count);
}
