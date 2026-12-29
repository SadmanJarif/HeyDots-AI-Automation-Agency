import React from 'react';
import type { BlogPost } from '../data/blogTypes';

export const BLOG_COVER_WIDTH = 1200;
export const BLOG_COVER_HEIGHT = 750;

export const blogCoverSrc = (slug: string) => `/assets/blog-covers/${slug}.png`;

export const coverTitle = (p: Pick<BlogPost, 'title' | 'coverTitle'>) => {
  if (p.coverTitle) return p.coverTitle;
  const short = p.title.split(/[:—?]/)[0].trim();
  return short.length > 58 ? `${short.slice(0, 55).replace(/\s+\S*$/, '')}…` : short;
};

/**
 * Unique pre-rendered 1200x750 PNG cover per blog post.
 * Served as a real <img> with descriptive alt text, explicit dimensions and lazy/priority loading for SEO & Discover.
 */
export const BlogCover: React.FC<{
  post: Pick<BlogPost, 'slug' | 'category' | 'title' | 'coverTitle'>;
  className?: string;
  priority?: boolean;
}> = ({ post, className = '', priority = false }) => {
  const topic = post.category === 'US AI Agencies 2027' ? 'AI agency' : post.category;
  return (
    <img
      src={blogCoverSrc(post.slug)}
      alt={`${post.title} — ${topic} visual guide`}
      width={BLOG_COVER_WIDTH}
      height={BLOG_COVER_HEIGHT}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={`block aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] ${className}`}
    />
  );
};
