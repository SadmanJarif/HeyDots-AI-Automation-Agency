import { BlogPost } from './blogTypes';
import { VISIBILITY_BLOG_POSTS } from './blogPostsVisibility';
import { US_AGENCY_BLOG_POSTS } from './blogPostsUS';
import { AGENTS_AND_WORKFLOW_BLOG_POSTS } from './blogPostsAgents';
import { SAAS_DEV_BLOG_POSTS } from './blogPostsSaas';
import { GROWTH_PLAYBOOK_BLOG_POSTS } from './blogPostsGrowth';

export * from './blogTypes';

const ALL_POSTS: BlogPost[] = [
  ...VISIBILITY_BLOG_POSTS,
  ...AGENTS_AND_WORKFLOW_BLOG_POSTS,
  ...GROWTH_PLAYBOOK_BLOG_POSTS,
  ...SAAS_DEV_BLOG_POSTS,
  ...US_AGENCY_BLOG_POSTS,
];

/** Search results cut titles at about 60 characters, so long ones lose their subtitle. */
const shortTitle = (p: BlogPost) => {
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
