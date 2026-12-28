/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { TOOL_PATHS } from './data/tools';
import { isValidServicePath } from './data/serviceIndex';
import { isLegalPath } from './lib/legalPaths';
import { scrollToTarget } from './lib/smoothScroll';
import { ClosingCta } from './components/ClosingCta';
import DriftbarFooter from './components/DriftbarFooter';
import { NotFoundMeta } from './components/RouteMeta';
import { SiteHeader } from './components/SiteHeader';
import { HomePage } from './components/home/HomePage';
import { RouteLink } from './components/services/shared';

const BlogPage = lazy(() => import('./components/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import('./components/BlogPostPage').then((m) => ({ default: m.BlogPostPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then((m) => ({ default: m.ContactPage })));
const PricingPage = lazy(() => import('./components/PricingPage').then((m) => ({ default: m.PricingPage })));
const LegalPage = lazy(() => import('./components/LegalPage').then((m) => ({ default: m.LegalPage })));
const ToolsPage = lazy(() => import('./components/tools/ToolsPage'));
const ContactDialog = lazy(() => import('./components/ContactDialog'));
const services = () => import('./components/services/ServicePages');
const ServicesHubPage = lazy(() => services().then((m) => ({ default: m.ServicesHubPage })));
const ServicePage = lazy(() => services().then((m) => ({ default: m.ServicePage })));
const SubServicePage = lazy(() => services().then((m) => ({ default: m.SubServicePage })));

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
  const [topic, setTopic] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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
      setPathname(targetPath);
    } else if (hashPart) {
      window.history.replaceState({}, '', `${targetPath}#${hashPart}`);
    }

    if (hashPart) {
      window.setTimeout(() => scrollToSection(hashPart), targetPath !== currentPath ? 80 : 0);
    } else {
      // New pages open at the top; only same-page clicks animate.
      scrollToTarget(0, targetPath !== currentPath);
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
    <div className="relative min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy"
      >
        Skip to main content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="site-bg" aria-hidden="true" />
      <div className="relative z-10">
        <SiteHeader currentPath={path} onNavigate={navigate} />
        <main id="main-content">
          <Suspense fallback={<div className="min-h-screen" />}>{page()}</Suspense>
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
