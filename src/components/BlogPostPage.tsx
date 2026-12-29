import React, { use, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { resolveAuthor } from '../data/authors';
import { getLoadedBlogPost, getRelatedBlogPosts, loadBlogPost } from '../data/blogIndex';
import type { BlogPost, BlogSection } from '../data/blogTypes';
import { SITE_URL, usePageMeta } from '../lib/usePageMeta';
import { BLOG_COVER_HEIGHT, BLOG_COVER_WIDTH, BlogCover, blogCoverSrc } from './BlogCover';
import { PostCard } from './BlogPage';
import { ArrowTile, CONTAINER, FILL, FaqList, GLOW, RouteLink, TINT, breadcrumbSchema, faqSchema, type Navigate } from './services/shared';
import { toolForService, toolPath } from '../data/tools';
import { PixelTile } from './PixelIcon';
import { BookCallCta } from './services/shared';
import { Wordmark } from './Wordmark';
import './AboutPixelHero.css';

export { loadBlogPost };

const H2 = 'display text-[34px] sm:text-[46px]';

const Section: React.FC<{ s: BlogSection }> = ({ s }) => (
  <section id={s.id} className="">
    <h2 className={H2}>{s.heading}</h2>
    <div className="mt-5 space-y-5 text-[17.5px] leading-[1.75] text-[#d0d6e2] sm:text-[18.5px]">
      {s.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {s.bullets && (
        <ul className="space-y-3">
          {s.bullets.map((b) => (
            <li key={b} className="flex gap-3.5">
              <span aria-hidden="true" className="mt-[0.72em] h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-[#a78bfa]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
    {s.code && (
      <pre data-lenis-prevent className="mt-6 overflow-x-auto rounded-card border border-white/12 bg-[#0c1020] p-5 text-[15px] leading-[1.7] text-[#dfe6ff] sm:p-7">
        <code className="font-mono-tech">{s.code}</code>
      </pre>
    )}
    {s.callout && (
      <aside className="mt-7 rounded-card p-6 sm:p-7" style={FILL.violet}>
        <p className="text-[19px] font-semibold tracking-[-0.02em]">{s.callout.label}</p>
        <p className="mt-1.5 text-[17px] leading-[1.6]">{s.callout.text}</p>
      </aside>
    )}
  </section>
);

/** Which section is being read, for the side index. */
const useActive = (ids: string[]) => {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
};

const Figure: React.FC<{ figure: NonNullable<BlogPost['figure']> }> = ({ figure }) => (
  <figure className="overflow-hidden rounded-panel border border-[#7ea4ff]/50 p-6 sm:p-10" style={{ background: 'radial-gradient(100% 120% at 100% 0%,#3d5cff,#0523cc 52%,#03158a)' }}>
    <figcaption className="aph-serif-title text-[36px] sm:text-[46px]" style={{ lineHeight: 1 }}>
      {figure.title}
    </figcaption>
    <ol className="mt-8 grid gap-3 sm:grid-cols-2">
      {figure.steps.map((s, i) => (
        <li key={s.title} className={`flex gap-4 rounded-card bg-white p-5 text-[#14172b] ${figure.steps.length % 2 && i === figure.steps.length - 1 ? 'sm:col-span-2' : ''}`}>
          <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-[#0620bd] text-[17px] font-semibold text-white">
            {i + 1}
          </span>
          <span>
            <span className="block text-[18.5px] font-semibold tracking-[-0.02em]">{s.title}</span>
            <span className="block text-[16px] leading-[1.45] text-[#3f4560]">{s.body}</span>
          </span>
        </li>
      ))}
    </ol>
  </figure>
);

/** A free tool that fits the topic, offered halfway through the guide. */
const ToolCard: React.FC<{ post: BlogPost; onNavigate: Navigate }> = ({ post, onNavigate }) => {
  const tool = toolForService(post.category === 'AI Search & GEO' ? 'aeo-geo' : post.service?.to.split('/')[2] ?? (post.category === 'ROI & Strategy' ? 'gtm' : 'ai-agents-automation'));
  return (
    <RouteLink to={toolPath(tool.slug)} onNavigate={onNavigate} className="group flex items-center gap-5 rounded-panel bg-ice p-6 text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd] sm:p-8">
      <PixelTile name={tool.icon} accent={tool.accent} size={60} />
      <span className="flex-1">
        <span className="display block text-[29px] !text-navy sm:text-[34px]">{tool.hook}</span>
        <span className="mt-1.5 block text-[16px] leading-[1.5] text-[#414a70]">{tool.blurb}</span>
      </span>
      <ArrowRight size={24} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1 max-sm:hidden" />
    </RouteLink>
  );
};

const Article: React.FC<{ post: BlogPost; onNavigate: Navigate }> = ({ post, onNavigate }) => {
  const author = useMemo(() => resolveAuthor(post.author.name, post.category), [post]);
  const coverImage = blogCoverSrc(post.slug);
  const jsonLd = useMemo(
    () => [
      breadcrumbSchema([
        { label: 'Home', path: '/' },
        { label: 'Blog', path: '/blog' },
        { label: post.title, path: `/blog/${post.slug}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.metaDescription,
        image: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${coverImage}`,
          width: BLOG_COVER_WIDTH,
          height: BLOG_COVER_HEIGHT,
        },
        datePublished: post.isoDate,
        dateModified: post.updatedIso ?? post.isoDate,
        author: {
          '@type': 'Person',
          name: author.name,
          jobTitle: author.role,
          url: `${SITE_URL}${author.aboutPath}`,
          ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
        },
        publisher: { '@id': `${SITE_URL}/#organization` },
        wordCount: [post.excerpt, ...post.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])])].join(' ').split(/\s+/).length,
        articleSection: post.category,
        keywords: [post.targetKeyword, ...post.secondaryKeywords].join(', '),
        inLanguage: 'en',
        mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      },
      faqSchema(post.faqs),
    ],
    [post, author, coverImage]
  );
  usePageMeta({
    title: post.metaTitle,
    description: post.metaDescription,
    canonicalPath: `/blog/${post.slug}`,
    image: coverImage,
    type: 'article',
    jsonLd,
  });

  const ids = useMemo(() => post.sections.map((s) => s.id), [post]);
  const active = useActive(ids);
  const service = post.service ?? { label: 'See our AI agents service', to: '/services/ai-agents-automation' };
  const table = post.comparisonTable;

  return (
    <>
      <header
        className="overflow-hidden rounded-b-[36px] pb-12 pt-7 sm:rounded-b-[56px] sm:pb-20"
        style={{ background: 'radial-gradient(90% 120% at 75% 0%, #143ef5, #0523cc 55%, #03158a)' }}
      >
        <div className={CONTAINER}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <RouteLink to="/" onNavigate={onNavigate} aria-label="HeyDots home" className="text-white">
              <Wordmark className="h-[34px] w-auto sm:h-[38px]" />
            </RouteLink>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[15px] text-[#d6e3ff]">
                <li>
                  <RouteLink to="/" onNavigate={onNavigate} className="inline-flex min-h-[44px] items-center hover:underline">
                    Home
                  </RouteLink>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <RouteLink to="/blog" onNavigate={onNavigate} className="inline-flex min-h-[44px] items-center hover:underline">
                    Blog
                  </RouteLink>
                </li>
              </ol>
            </nav>
          </div>
          <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <h1 className="aph-serif-title text-[42px] sm:text-[60px]" style={{ lineHeight: 1.04, textWrap: 'balance' }}>
                {post.title}
              </h1>
              <p className="mt-6 max-w-[560px] text-[18px] leading-[1.6] text-[#e6eeff] sm:text-[19.5px]">{post.excerpt}</p>
              <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[16px] text-[#d6e3ff]">
                <a href="#author-bio" className="inline-flex items-center gap-2.5 font-medium text-white hover:underline">
                  <img
                    src={author.photo}
                    alt={author.name}
                    width={32}
                    height={32}
                    className={`h-8 w-8 rounded-full border border-white/40 object-cover ${author.photoPosition}`}
                  />
                  <span>{author.name}</span>
                </a>
                <span className="text-[#b8cbff]">{author.role}</span>
                <time dateTime={post.isoDate}>{post.date}</time>
                {post.updatedIso && (
                  <span>
                    Updated <time dateTime={post.updatedIso}>{new Date(`${post.updatedIso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>
                  </span>
                )}
                <span>{post.readTime}</span>
              </p>
            </div>
            <BlogCover post={post} priority className="rounded-panel shadow-[0_40px_80px_-30px_rgba(1,6,50,0.9)]" />
          </div>
        </div>
      </header>

      <div className={`${CONTAINER} grid gap-12 py-14 sm:py-20 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20`}>
        <aside className="hidden lg:block">
          <nav aria-label="In this guide" className="sticky top-12">
            <p className="text-[16px] font-medium text-white">In this guide</p>
            <ol className="mt-4 border-l border-white/15">
              {post.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}
                    className={`-ml-px block border-l-2 py-2 pl-5 text-[15px] leading-[1.4] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${active === s.id ? 'border-[#a78bfa] font-medium text-white' : 'border-transparent text-dim'}`}>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-[740px] space-y-14">
          <div className="rounded-panel p-6 sm:p-9" style={{ background: TINT.violet }}>
            <h2 className="text-[22px] font-medium tracking-[-0.03em] text-white">The short version</h2>
            <ul className="mt-5 space-y-3.5">
              {post.keyTakeaways.map((t) => (
                <li key={t} className="flex gap-3.5 text-[17px] leading-[1.6] text-[#e4e1f7]">
                  <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full" style={FILL.violet}>
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <details className="rounded-card border border-white/15 bg-[#0d1129] lg:hidden">
            <summary className="flex min-h-[60px] cursor-pointer items-center px-6 text-[17px] font-medium text-white">In this guide</summary>
            <ol className="px-6 pb-5">
              {post.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex min-h-[44px] items-center text-[16px] leading-[1.35] text-soft">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          {post.sections.map((s, i) => (
            <React.Fragment key={s.id}>
              <Section s={s} />
              {i === 0 && post.figure && <Figure figure={post.figure} />}
              {i === Math.floor(post.sections.length / 2) && <ToolCard post={post} onNavigate={onNavigate} />}
            </React.Fragment>
          ))}

          {table && (
            <section>
              <h2 className={H2}>{table.title}</h2>
              <div tabIndex={0} role="region" aria-label={table.title} data-lenis-prevent className="mt-6 overflow-x-auto rounded-card border border-white/12 bg-[#0d1129] focus-visible:outline-2 focus-visible:outline-[#c4b5fd]">
                <table className="w-full min-w-[520px] border-collapse text-left text-[16px] leading-[1.45]">
                  <thead className="bg-white/[0.06] text-white">
                    <tr>
                      {table.headers.map((h, i) => (
                        <th key={i} scope="col" className="p-4 font-medium sm:px-5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((r) => (
                      <tr key={r[0]} className="border-t border-white/10 align-top">
                        {r.map((c, i) => (
                          <td key={i} className={`p-4 sm:px-5 ${i ? 'text-soft' : 'font-medium text-white'}`}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section>
            <h2 className={H2}>Questions people ask</h2>
            <div className="mt-6">
              <FaqList items={post.faqs} />
            </div>
          </section>

          {post.sources && (
            <section>
              <h2 className="text-[20px] font-medium tracking-[-0.02em] text-white">Sources</h2>
              <ul className="mt-3">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1.5 text-[16px] text-[#a9bdff] hover:underline">
                      {s.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <aside id="author-bio" aria-label="About the author" className="flex flex-col gap-5 rounded-panel border border-white/15 bg-[#0d1129] p-6 sm:flex-row sm:items-start sm:p-8">
            <img
              src={author.photo}
              alt={`${author.name}, ${author.role}`}
              width={72}
              height={72}
              className={`h-[72px] w-[72px] shrink-0 rounded-full border-2 border-white/25 object-cover ${author.photoPosition}`}
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium uppercase tracking-[0.1em] text-lilac">Written by</p>
              <p className="mt-1 text-[21px] font-medium tracking-[-0.02em] text-white">{author.name}</p>
              <p className="text-[15px] text-dim">{author.role}</p>
              <p className="mt-2.5 text-[16px] leading-[1.6] text-soft">{author.bio}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px]">
                <RouteLink to={author.aboutPath} onNavigate={onNavigate} className="font-medium text-white underline underline-offset-4 hover:text-lilac">
                  Full founder bio
                </RouteLink>
                {author.linkedin && (
                  <a href={author.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[#a9bdff] hover:underline">
                    LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </aside>

          <div className="rounded-panel border border-[#8b7bff]/50 p-7 sm:p-10" style={{ background: GLOW.violet }}>
            <p className="display text-[38px] sm:text-[48px]">Want us to do this for you?</p>
            <p className="mt-2.5 text-[17px] leading-[1.6] text-white">See how HeyDots handles it, with prices on the site.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <BookCallCta />
              <RouteLink to={service.to} onNavigate={onNavigate} className="aph-btn-secondary">
                {service.label}
              </RouteLink>
            </div>
          </div>
        </article>
      </div>

      <section className={`${CONTAINER} pb-6`} aria-labelledby="more">
        <h2 id="more" className="display h-section">
          Read next
        </h2>
        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {getRelatedBlogPosts(post, 3).map((p) => (
            <li key={p.id}>
              <PostCard post={p} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

const Missing: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  usePageMeta({ title: 'Guide not found | HeyDots', description: 'This guide does not exist. See all HeyDots guides.', canonicalPath: '/blog', noindex: true });
  return (
    <section className={`${CONTAINER} grid min-h-[70vh] place-content-center text-center`}>
      <h1 className="aph-serif-title text-[56px]">We could not find that guide</h1>
      <div className="mt-8">
        <RouteLink to="/blog" onNavigate={onNavigate} className="aph-btn-primary gap-2">
          See all guides <ArrowTile />
        </RouteLink>
      </div>
    </section>
  );
};

const Loaded: React.FC<{ load: Promise<BlogPost>; onNavigate: Navigate }> = ({ load, onNavigate }) => (
  <Article post={use(load)} onNavigate={onNavigate} />
);

export const BlogPostPage: React.FC<{ slug: string; onNavigate: Navigate }> = ({ slug, onNavigate }) => {
  const syncPost = typeof window === 'undefined' ? getLoadedBlogPost(slug) : undefined;
  if (syncPost) return <Article post={syncPost} onNavigate={onNavigate} />;
  const load = loadBlogPost(slug);
  return load ? <Loaded load={load} onNavigate={onNavigate} /> : <Missing onNavigate={onNavigate} />;
};
