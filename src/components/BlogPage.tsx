import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory, BlogPost } from '../data/blogPosts';
import { GlossyAiButton } from './PillButtons';
import founderPhoto from '../../founder.png';
import hasinPhoto from '../../hasin-cofounder.jpg';

interface BlogPageProps {
  onNavigate: (to: string) => void;
  onOpenContact: (defaultPlan?: string) => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;
const FIRST_PAGE_FEATURED = 3;
const FIRST_PAGE_MORE = 8; // 2 clean rows of 4
const NEXT_PAGE_COUNT = 12; // 3 clean rows of 4

const getAuthorAvatar = (authorName: string) =>
  authorName.toLowerCase().includes('hasin') ? hasinPhoto : founderPhoto;

const SHORT_CATEGORY_LABEL: Record<BlogCategory, string> = {
  'US AI Agencies 2027': 'US Agencies',
  'AI Agents': 'AI Agents',
  'Workflow Automation': 'Automation',
  'SaaS Development': 'SaaS',
  'AI Search & GEO': 'AI Search',
  'Industry Playbooks': 'Playbooks',
  'ROI & Strategy': 'Strategy',
};

export const BlogPage: React.FC<BlogPageProps> = ({
  onNavigate,
  onOpenContact,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    document.title = 'Blog & Insights | HeyDots — AI Automation & Agent Playbooks';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore 50+ production playbooks on custom AI agents, workflow automation, GEO/AEO ranking, and choosing the best AI agency in 2027 across the US.'
      );
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://heydots.com/blog');
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: BLOG_POSTS.length };
    for (const post of BLOG_POSTS) {
      counts[post.category] = (counts[post.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.targetKeyword.toLowerCase().includes(q) ||
        (post.location && post.location.toLowerCase().includes(q)) ||
        post.secondaryKeywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  // Page 1 shows 3 featured cards + 8 compact cards (11 total).
  // Subsequent pages show 12 compact cards (3 full rows of 4).
  const firstPageTotal = FIRST_PAGE_FEATURED + FIRST_PAGE_MORE;
  const remainingAfterFirst = Math.max(0, filteredPosts.length - firstPageTotal);
  const totalPages =
    filteredPosts.length <= firstPageTotal
      ? 1
      : 1 + Math.ceil(remainingAfterFirst / NEXT_PAGE_COUNT);

  const safePage = Math.min(currentPage, totalPages);

  const featuredRow: BlogPost[] =
    safePage === 1 ? filteredPosts.slice(0, FIRST_PAGE_FEATURED) : [];

  const compactGrid: BlogPost[] =
    safePage === 1
      ? filteredPosts.slice(FIRST_PAGE_FEATURED, firstPageTotal)
      : filteredPosts.slice(
          firstPageTotal + (safePage - 2) * NEXT_PAGE_COUNT,
          firstPageTotal + (safePage - 1) * NEXT_PAGE_COUNT
        );

  const handleCategoryChange = (category: 'All' | BlogCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen relative pt-9 pb-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-5 relative z-10">
        {/* Centered Top HeyDots Brand Link matching site header rhythm */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <motion.a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: HERO_EASE }}
            className="inline-flex items-center justify-center min-h-[44px] px-3 focus:outline-none group"
            aria-label="HeyDots Home"
          >
            <span className="font-pacifico text-[32px] sm:text-[36px] text-[#f3f5fa] tracking-[0.01em] drop-shadow-[0_2px_16px_rgba(255,255,255,0.2)] group-hover:scale-[1.03] transition-transform">
              HeyDots
            </span>
          </motion.a>
        </div>

        {/* Left-Aligned Editorial Header matching Reference */}
        <header className="mb-9 sm:mb-11">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: HERO_EASE }}
                className="text-[13px] font-medium text-[#94a0b8] tracking-[-0.01em] mb-2.5"
              >
                Blog &amp; Playbooks
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: HERO_EASE, delay: 0.05 }}
                className="font-semibold tracking-[-0.032em] leading-[1.12] text-[#e6ebf5]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.15rem)' }}
              >
                <span className="block text-[#cbd5e6]">Latest guides and updates</span>
                <span className="block">
                  <span className="text-[#cbd5e6]">from </span>
                  <span className="bg-gradient-to-r from-[#60a5fa] via-[#7c8cff] to-[#a78bfa] bg-clip-text text-transparent">
                    HeyDots Team
                  </span>
                </span>
              </motion.h1>
            </div>

            {/* Compact Search Field */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: HERO_EASE, delay: 0.1 }}
              className="w-full lg:w-[320px] shrink-0"
            >
              <div className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={`Search ${BLOG_POSTS.length} articles...`}
                  aria-label="Search blog articles"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0e121e]/85 border border-white/12 text-[13.5px] text-[#edf0f5] placeholder:text-[#7f8a9f] focus:outline-none focus:border-[#7c8cff] backdrop-blur-md transition-colors"
                />
                <svg
                  className="w-4 h-4 text-[#7f8a9f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" strokeLinecap="round" />
                </svg>
              </div>
            </motion.div>
          </div>

          {/* Clean Horizontal Category Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: HERO_EASE, delay: 0.14 }}
            className="flex flex-wrap items-center gap-2"
          >
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-1.5 rounded-lg text-[12px] font-medium transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#4f6bff]/20 border-[#60a5fa]/60 text-white shadow-[0_0_20px_-6px_rgba(96,165,250,0.65)]'
                      : 'bg-[#0e121e]/75 border-white/10 text-[#9aa5b8] hover:border-white/20 hover:text-white'
                  }`}
                >
                  {category}{' '}
                  <span className={active ? 'text-[#93c5fd]' : 'text-[#6e778a]'}>
                    {categoryCounts[category] || 0}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </header>

        {/* Empty State */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0e121e]/80 backdrop-blur-md p-12 text-center mb-16">
            <p className="text-[16px] text-[#edf0f5] font-medium mb-2">
              No articles matched &ldquo;{searchQuery.trim()}&rdquo;.
            </p>
            <p className="text-[13.5px] text-[#9aa5b8] mb-6">
              Try searching for AI agents, workflow automation, GEO, or a US city.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="px-5 py-2.5 rounded-lg bg-[#6366f1] hover:bg-[#7c80f8] text-white text-[13px] font-medium cursor-pointer transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {/* ============================================================
                TOP 3 LARGE FEATURED EDITORIAL CARDS (Reference Top Row)
                ============================================================ */}
            {featuredRow.length > 0 && (
              <section
                aria-label="Featured articles"
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
              >
                {featuredRow.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: HERO_EASE,
                      delay: 0.08 + idx * 0.06,
                    }}
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    role="link"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }
                    }}
                    className="group flex flex-col overflow-hidden rounded-[18px] border border-white/[0.1] bg-[#0e121e]/85 backdrop-blur-md shadow-[0_16px_40px_-14px_rgba(0,0,0,0.65)] hover:border-[#7c8cff]/55 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    {/* Pure Editorial Cover Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0d16] border-b border-white/[0.07]">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Clean Card Copy + Author Footer */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <span className="self-start px-2.5 py-0.5 rounded-[6px] border border-white/12 bg-white/[0.04] text-[11px] font-medium text-[#b8c4d9] mb-3.5">
                        {SHORT_CATEGORY_LABEL[post.category] || post.category}
                      </span>

                      <h2 className="text-[18px] sm:text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#f3f5fa] group-hover:text-[#93c5fd] transition-colors line-clamp-2 mb-2.5">
                        {post.title}
                      </h2>

                      <p className="text-[13.5px] text-[#9aa5b8] leading-[1.58] line-clamp-2 mb-6 flex-1">
                        {post.excerpt}
                      </p>

                      {/* Bottom Author + Date Row */}
                      <div className="pt-3.5 border-t border-white/[0.07] flex items-center justify-between gap-3 text-[12px]">
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={getAuthorAvatar(post.author.name)}
                            alt={post.author.name}
                            className="w-5 h-5 rounded-full object-cover border border-white/20 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[#d5dce8] font-medium truncate">
                            {post.author.name}
                          </span>
                        </div>
                        <span className="text-[#7f8a9f] shrink-0">{post.date}</span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </section>
            )}

            {/* ============================================================
                MORE POSTS — 4-COLUMN COMPACT EDITORIAL GRID (Reference Rows)
                ============================================================ */}
            {compactGrid.length > 0 && (
              <section aria-labelledby="more-posts-heading" className="mb-14">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h2
                    id="more-posts-heading"
                    className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#8f99ad]"
                  >
                    {safePage === 1 ? 'MORE POSTS' : `MORE POSTS · PAGE ${safePage}`}
                  </h2>
                  <span className="text-[12px] text-[#758096]">
                    {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {compactGrid.map((post, idx) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.45,
                        ease: HERO_EASE,
                        delay: (idx % 4) * 0.04,
                      }}
                      onClick={() => onNavigate(`/blog/${post.slug}`)}
                      role="link"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onNavigate(`/blog/${post.slug}`);
                        }
                      }}
                      className="group flex flex-col overflow-hidden rounded-[16px] border border-white/[0.09] bg-[#0e121e]/85 backdrop-blur-md shadow-[0_12px_30px_-14px_rgba(0,0,0,0.6)] hover:border-[#7c8cff]/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                    >
                      {/* Clean Cover Thumbnail */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0d16] border-b border-white/[0.06]">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Compact Meta + 2-Line Title + Date */}
                      <div className="p-4 flex flex-col flex-1">
                        <span className="self-start font-mono-tech text-[9.5px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[5px] border border-white/10 bg-white/[0.04] text-[#9aa5b8] mb-2.5">
                          {SHORT_CATEGORY_LABEL[post.category] || post.category}
                        </span>

                        <h3 className="text-[14.5px] font-semibold leading-[1.35] tracking-[-0.015em] text-[#eef2fa] group-hover:text-[#93c5fd] transition-colors line-clamp-2 mb-3.5 flex-1">
                          {post.title}
                        </h3>

                        <span className="text-[11.5px] text-[#7f8a9f]">{post.date}</span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            )}

            {/* Clean Pagination Controls */}
            {totalPages > 1 && (
              <nav
                aria-label="Blog pagination"
                className="flex flex-wrap items-center justify-center gap-2 mb-16"
              >
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-lg border border-white/12 bg-[#0e121e]/80 text-[13px] text-[#edf0f5] disabled:opacity-40 hover:border-[#7c8cff] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-lg text-[13px] font-medium transition-all cursor-pointer border ${
                      page === safePage
                        ? 'bg-[#4f6bff] border-[#60a5fa] text-white'
                        : 'bg-[#0e121e]/80 border-white/10 text-[#9aa5b8] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-lg border border-white/12 bg-[#0e121e]/80 text-[13px] text-[#edf0f5] disabled:opacity-40 hover:border-[#7c8cff] transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </nav>
            )}
          </>
        )}

        {/* Bottom Strategy / Playbooks Banner */}
        <section className="relative rounded-[22px] border border-white/10 bg-gradient-to-br from-[#4f6bff]/15 via-[#0e121e]/90 to-[#8b5cf6]/18 overflow-hidden p-7 sm:p-10 text-center">
          <div className="relative z-10 max-w-[540px] mx-auto">
            <h2 className="text-[22px] sm:text-[28px] font-semibold tracking-[-0.025em] text-clavion-gradient leading-[1.18] mb-3">
              Want Custom AI Agents Built for Your Business?
            </h2>
            <p className="text-[14px] text-[#aeb5c0] leading-[1.6] mb-6">
              Get our weekly AI automation breakdowns—or book a free consultation with HeyDots to map your highest-ROI workflows.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-[440px] mx-auto">
              <input
                type="email"
                placeholder="Enter your work email"
                aria-label="Work email for playbooks"
                className="w-full px-4 py-3 rounded-full bg-[#0a0d14] border border-white/15 text-[14px] text-[#edf0f5] placeholder:text-[#7f8a9f] focus:outline-none focus:border-[#7c8cff]"
              />
              <GlossyAiButton
                label="Get Playbooks"
                onClick={() => onOpenContact('Newsletter & AI Playbooks')}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
