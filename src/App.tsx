/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState, useTransition } from 'react';
import { TOOL_PATHS } from './data/tools';
import { isValidServicePath } from './data/serviceIndex';
import { isLegalPath } from './lib/legalPaths';
import { PAGES } from './lib/routes';
import { scrollToTarget } from './lib/smoothScroll';
import { ClosingCta } from './components/ClosingCta';
import DriftbarFooter from './components/DriftbarFooter';
import { NotFoundMeta } from './components/RouteMeta';
import { SiteHeader } from './components/SiteHeader';
import { HomePage } from './components/home/HomePage';
import { RouteLink } from './components/services/shared';

const ssrPages = new Map<string, React.ComponentType<any>>();
const ssrRouteLoaders: Array<() => Promise<void>> = [];

function lazyRoute<P extends object>(key: string, load: () => Promise<{ default: React.ComponentType<P> }>) {
  if (typeof window === 'undefined') {
    ssrRouteLoaders.push(() =>
      load().then((m) => {
        ssrPages.set(key, m.default);
      })
    );
  }
  const LazyComp = lazy(load);
  const RouteComp: React.FC<P> = (props) => {
    const Sync = typeof window === 'undefined' ? (ssrPages.get(key) as React.ComponentType<P> | undefined) : undefined;
    return Sync ? <Sync {...props} /> : <LazyComp {...props} />;
  };
  return RouteComp;
}

export async function preloadAllRoutes() {
  await Promise.all(ssrRouteLoaders.map((fn) => fn()));
}

const BlogPage = lazyRoute('blog', () => PAGES.blog().then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazyRoute('post', () => PAGES.post().then((m) => ({ default: m.BlogPostPage })));
const AboutPage = lazyRoute('about', () => PAGES.about().then((m) => ({ default: m.AboutPage })));
const ContactPage = lazyRoute('contact', () => PAGES.contact().then((m) => ({ default: m.ContactPage })));
const PricingPage = lazyRoute('pricing', () => PAGES.pricing().then((m) => ({ default: m.PricingPage })));
const LegalPage = lazyRoute('legal', () => PAGES.legal().then((m) => ({ default: m.LegalPage })));
const ToolsPage = lazyRoute('tools', PAGES.tools);
const ContactDialog = lazy(() => import('./components/ContactDialog'));
const ServicesHubPage = lazyRoute('services-hub', () => PAGES.services().then((m) => ({ default: m.ServicesHubPage })));
const ServicePage = lazyRoute('service', () => PAGES.services().then((m) => ({ default: m.ServicePage })));
const SubServicePage = lazyRoute('sub-service', () => PAGES.services().then((m) => ({ default: m.SubServicePage })));

/** Sections below the fold load on demand, so wait for the target before scrolling to it. */
function scrollToSection(id: string, instant = false) {
  const startedAt = Date.now();
  const look = () => {
    const el = document.getElementById(id);
    if (el) scrollToTarget(el, instant);
    else if (Date.now() - startedAt < 6000) window.setTimeout(look, 80);
  };
  look();
}

export default function App({ ssrPath }: { ssrPath?: string }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : ssrPath ?? '/'
  );
  const [loading, startNavigation] = useTransition();
  const arrival = useRef<{ hash?: string } | null>(null);
  const [moved, setMoved] = useState(false);
  const [topic, setTopic] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      arrival.current = null;
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // The old page stays on screen until the new one is ready; only then does the view move.
  useLayoutEffect(() => {
    const to = arrival.current;
    if (!to) return;
    arrival.current = null;
    scrollToTarget(0, true);
    if (to.hash) scrollToSection(to.hash, true);
  }, [pathname]);

  // Open shared links such as /#faq at the right section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) scrollToSection(id, true);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (to.startsWith('mailto:') || to.startsWith('http')) {
      window.location.href = to;
      return;
    }

    const [rawPath, hashPart] = to.split('#');
    const targetPath = rawPath === '' ? '/' : rawPath === '/index.html' ? '/' : rawPath;
    const currentPath =
      window.location.pathname === '/index.html' ? '/' : window.location.pathname;

    if (targetPath !== currentPath) {
      window.history.pushState({}, '', to);
      arrival.current = { hash: hashPart };
      startNavigation(() => {
        setMoved(true);
        setPathname(targetPath);
      });
    } else if (hashPart) {
      window.history.replaceState({}, '', `${targetPath}#${hashPart}`);
      scrollToSection(hashPart);
    } else {
      scrollToTarget(0);
    }
  }, []);

  const path = pathname === '/index.html' ? '/' : pathname.replace(/\/+$/, '') || '/';
  const [, first, serviceSlug, subServiceSlug] = path.split('/');

  const openContact = useCallback((about = 'General question') => setTopic(about), []);
  const closeContact = useCallback(() => setTopic(null), []);

  const page = () => {
    if (path === '/') return <HomePage onNavigate={navigate} onOpenContact={openContact} />;
    if (path === '/about') return <AboutPage onNavigate={navigate} />;
    if (path === '/pricing') return <PricingPage onNavigate={navigate} />;
    if (path === '/contact') return <ContactPage onNavigate={navigate} />;
    if (path === '/blog') return <BlogPage onNavigate={navigate} />;
    if (first === 'blog' && serviceSlug && !subServiceSlug) return <BlogPostPage key={path} slug={serviceSlug} onNavigate={navigate} />;
    if (isLegalPath(path)) return <LegalPage path={path} onNavigate={navigate} />;
    if (TOOL_PATHS.includes(path)) return <ToolsPage key={path} slug={serviceSlug} onNavigate={navigate} />;
    if (isValidServicePath(path)) {
      const props = { onNavigate: navigate, onOpenContact: openContact };
      if (subServiceSlug) return <SubServicePage key={path} slug={serviceSlug} subSlug={subServiceSlug} {...props} />;
      if (serviceSlug) return <ServicePage key={path} slug={serviceSlug} {...props} />;
      return <ServicesHubPage {...props} />;
    }
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-[760px] flex-col items-center justify-center px-5 py-28 text-center">
        <NotFoundMeta />
        <p className="eyebrow">Page not found</p>
        <h1 className="display h-section mt-4">This page moved, or never existed</h1>
        <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-soft">Try the home page, or check our free tools while you are here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <RouteLink to="/" onNavigate={navigate} className="aph-btn-primary">Go to the home page</RouteLink>
          <RouteLink to="/free-tools" onNavigate={navigate} className="aph-btn-secondary">See free tools</RouteLink>
        </div>
      </section>
    );
  };
  const quiet = path === '/contact' || isLegalPath(path);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy"
      >
        Skip to main content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="route-bar" data-on={loading || undefined} aria-hidden="true" />
      <div className="site-bg" aria-hidden="true" />
      <div className="relative z-10">
        <SiteHeader currentPath={path} onNavigate={navigate} />
        <main id="main-content" aria-busy={loading || undefined}>
          <Suspense fallback={<div className="min-h-screen" />}>
            <div key={path} className={moved ? 'page-in' : undefined}>
              {page()}
            </div>
          </Suspense>
        </main>
        {!quiet && <ClosingCta onNavigate={navigate} />}
        <DriftbarFooter onNavigate={navigate} joined={!quiet} />
      </div>
      {topic && (
        <Suspense fallback={null}>
          <ContactDialog topic={topic} onClose={closeContact} />
        </Suspense>
      )}
    </div>
  );
}
