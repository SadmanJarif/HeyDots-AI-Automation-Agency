import React, { useDeferredValue, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BLOG_INDEX } from '../data/blogIndex';
import { BLOG_CATEGORIES, type BlogCategory, type BlogSummary } from '../data/blogTypes';
import { SITE_URL, usePageMeta } from '../lib/usePageMeta';
import { BlogCover } from './BlogCover';
import { PageHero } from './PageHero';
import { CONTAINER, FILL, PANEL, RouteLink, breadcrumbSchema, type Navigate } from './services/shared';

const STEP = 12;

export const PostCard: React.FC<{ post: BlogSummary; onNavigate: Navigate; level?: 'h2' | 'h3' }> = ({ post, onNavigate, level: H = 'h3' }) => (
  <article className="h-full">
    <RouteLink
      to={`/blog/${post.slug}`}
      onNavigate={onNavigate}
      className="group flex h-full flex-col overflow-hidden rounded-panel border border-white/10 bg-[#0d1129] transition-colors hover:border-[#a78bfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
    >
      <span className="block overflow-hidden">
        <BlogCover post={post} />
      </span>
      <span className="flex flex-1 flex-col p-6">
        <H className="text-[20px] font-medium leading-[1.25] tracking-[-0.025em] text-white">{post.title}</H>
        <span className="mt-2.5 line-clamp-3 text-[15.5px] leading-[1.55] text-soft">{post.excerpt}</span>
        <span className="mt-auto flex flex-wrap justify-between gap-2 pt-6 text-[14.5px] text-dim">
          <span>{post.category === 'US AI Agencies 2027' ? 'Choosing an agency' : post.category}</span>
          <span>{post.readTime}</span>
        </span>
      </span>
    </RouteLink>
  </article>
);

export const BlogPage: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const [category, setCategory] = useState<'All' | BlogCategory>('All');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(STEP);
  const q = useDeferredValue(query.trim().toLowerCase());

  const posts = useMemo(
    () =>
      BLOG_INDEX.filter(
        (p) =>
          (category === 'All' || p.category === category) &&
          (!q || `${p.title} ${p.excerpt} ${p.targetKeyword} ${p.secondaryKeywords.join(' ')}`.toLowerCase().includes(q))
      ),
    [category, q]
  );
  const browsing = category === 'All' && !q;
  const lead = browsing ? posts[0] : undefined;
  const list = lead ? posts.slice(1) : posts;

  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Blog', path: '/blog' }]),
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'HeyDots Blog',
        url: `${SITE_URL}/blog`,
        blogPost: BLOG_INDEX.slice(0, 12).map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.isoDate })),
      },
    ],
    []
  );
  usePageMeta({
    title: 'Blog: AI Search, AEO/GEO and AI Agents | HeyDots',
    description: 'Practical guides on getting recommended by ChatGPT, Gemini and Google AI Overviews, and on AI agents that handle the leads. Written by HeyDots.',
    canonicalPath: '/blog',
    jsonLd,
  });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        lines={['AI search,', 'explained simply.']}
        body="Guides you can use the same day: how to get recommended, how to check it, and what to do with the leads."
        seed={17320}
        compact
        visual={
          lead ? (
            <RouteLink
              to={`/blog/${lead.slug}`}
              onNavigate={onNavigate}
              className={`${PANEL} group mx-auto grid max-w-[980px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:grid-cols-[1.15fr_1fr] lg:items-center`}
              style={{ background: '#f7f7fd', color: '#14172b' }}
            >
              <BlogCover post={lead} priority className="w-full lg:self-center lg:rounded-[22px] lg:m-4 lg:!w-[calc(100%-1rem)]" />
              <span className="flex flex-col p-6 sm:p-8">
                <span className="w-fit rounded-full px-4 py-1.5 text-[15px] font-medium" style={FILL.violet}>
                  Start here
                </span>
                <h2 className="display mt-5 text-[28px] !text-navy sm:text-[34px]">{lead.title}</h2>
                <span className="mt-3 text-[16px] leading-[1.55] text-[#3f4560]">{lead.excerpt}</span>
                <span className="mt-auto flex items-center justify-between gap-4 pt-6 text-[15px] font-medium">
                  {lead.readTime}
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1b1147] text-white transition-transform group-hover:translate-x-1">
                    <ArrowRight size={20} aria-hidden="true" />
                  </span>
                </span>
              </span>
            </RouteLink>
          ) : (
            <div className="h-24" />
          )
        }
      />

      <section className={`${CONTAINER} py-14 sm:py-20`} aria-labelledby="all-posts">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="all-posts" className="display h-section">
            {browsing ? 'Every guide' : `${posts.length} ${posts.length === 1 ? 'guide' : 'guides'}`}
          </h2>
          <label className="flex min-h-[52px] w-full items-center gap-3 rounded-inner border border-white/20 bg-[#0c1020] px-4 focus-within:border-[#a78bfa] lg:w-[340px]">
            <Search size={18} aria-hidden="true" className="text-dim" />
            <span className="sr-only">Search guides</span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShown(STEP);
              }}
              placeholder="Search guides"
              className="min-w-0 flex-1 bg-transparent text-[16px] text-white placeholder:text-[#8b93a6] focus:outline-none"
            />
          </label>
        </div>
        <div role="group" aria-label="Topics" className="mt-7 flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => {
                setCategory(c);
                setShown(STEP);
              }}
              className={`min-h-[44px] cursor-pointer rounded-control border px-4 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd] ${
                category === c ? 'border-white bg-white font-medium text-[#14172b]' : 'border-white/20 text-soft hover:border-white/50 hover:text-white'
              }`}
            >
              {c === 'US AI Agencies 2027' ? 'Choosing an agency' : c}
            </button>
          ))}
        </div>
        {posts.length === 0 ? (
          <div className="mt-12 rounded-panel bg-[#0d1129] p-10 text-center">
            <p className="text-[21px] font-medium text-white">Nothing found for “{query.trim()}”</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="aph-btn-secondary mt-6"
            >
              Show all guides
            </button>
          </div>
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {list.slice(0, shown).map((p) => (
              <li key={p.id}>
                <PostCard post={p} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        )}
        {list.length > shown && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShown((n) => n + STEP)} className="aph-btn-secondary">
              Show more guides
            </button>
          </div>
        )}
      </section>
    </>
  );
};
