/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { BlogPost, CaseStudy } from './data/clavionData';
import { Hero as SiteRadialBackground } from '@/components/ui/tailwind-css-background-snippet';
import { HeroSection } from './components/HeroSection';
import { FooterAndNav } from './components/FooterAndNav';
import { RainbowButton } from './components/RainbowButton';
import { isLegalPath, LegalPage } from './components/LegalPage';
import { isValidServicePath } from './data/servicesData';
import { scrollToTarget } from './lib/smoothScroll';
import { HomeMeta, NotFoundMeta } from './components/RouteMeta';
import { ShiftSection } from './components/HomeGrowthSections';
import { BuyerJourneySection } from './components/home/BuyerJourneySection';
import { BuyerAnswersSection } from './components/home/BuyerAnswersSection';
import { HowItWorksSection } from './components/home/HowItWorksSection';
import { RecommendedStackSection } from './components/home/RecommendedStackSection';
import './components/home/home.css';

const HomeLower = lazy(() => import('./components/home/HomeLower'));
const BlogPage = lazy(() => import('./components/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import('./components/BlogPostPage').then((m) => ({ default: m.BlogPostPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then((m) => ({ default: m.ContactPage })));
const PricingPage = lazy(() =>
  import('./components/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const ServicesHubPage = lazy(() =>
  import('./components/services/ServicePages').then((m) => ({ default: m.ServicesHubPage }))
);
const ServicePage = lazy(() =>
  import('./components/services/ServicePages').then((m) => ({ default: m.ServicePage }))
);
const SubServicePage = lazy(() =>
  import('./components/services/ServicePages').then((m) => ({ default: m.SubServicePage }))
);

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
  const { scrollYProgress } = useScroll();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : ssrPath ?? '/'
  );
  const [contactModalPlan, setContactModalPlan] = useState<string | null>(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [infoModalPage, setInfoModalPage] = useState<'about' | 'privacy' | '404' | null>(null);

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

  const normalizedPath = pathname === '/index.html' ? '/' : pathname.replace(/\/+$/, '') || '/';
  const isHomeRoute = normalizedPath === '/';
  const isAboutRoute = normalizedPath === '/about';
  const isContactRoute = normalizedPath === '/contact';
  const isBlogRoute = normalizedPath === '/blog';
  const isBlogPostRoute = normalizedPath.startsWith('/blog/');
  const blogPostSlug = isBlogPostRoute ? normalizedPath.replace('/blog/', '') : null;
  const isLegalRoute = isLegalPath(normalizedPath);
  const isPricingRoute = normalizedPath === '/pricing';
  const isServiceRoute = isValidServicePath(normalizedPath);
  const [, , serviceSlug, subServiceSlug] = normalizedPath.split('/');
  const isNotFoundRoute = !isPricingRoute && !isServiceRoute && !isHomeRoute && !isAboutRoute && !isContactRoute && !isBlogRoute && !isBlogPostRoute && !isLegalRoute;

  const handleOpenContact = (defaultPlan = 'AI Consultation') => {
    setContactModalPlan(defaultPlan);
  };

  return (
    <div className="min-h-screen relative bg-black text-[#edf0f5] selection:bg-[#66bcd3]/30 selection:text-white">
      {/* Accessible Skip-to-Content Link (DEF-8) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#66bcd3] focus:text-black focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <motion.div className="scroll-progress-bar" style={{ scaleX: scrollYProgress }} />

      {/* Global Full-Website Pure Obsidian-to-Violet (#000 -> #63e) Radial Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <SiteRadialBackground className="h-full" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10">
        <main id="main-content">
          {isNotFoundRoute ? (
            <section className="min-h-[80vh] max-w-[680px] mx-auto px-5 py-24 flex flex-col items-center justify-center text-center">
              <p className="font-mono-tech text-[12px] uppercase tracking-[0.16em] text-[#e06368] mb-3">
                [ ERROR 404 — PAGE NOT FOUND ]
              </p>
              <NotFoundMeta />
              <h1 className="text-[36px] sm:text-[48px] font-medium text-clavion-gradient tracking-[-0.03em] leading-[1.12] mb-4">
                We could not find that page
              </h1>
              <p className="text-[15px] text-[#aeb5c0] max-w-[440px] leading-[1.6] mb-8">
                The page <code className="text-[#edf0f5] font-mono-tech">{normalizedPath}</code> does not exist. Return to the main{' '}
                <span className="font-pacifico text-[#f3f5fa]">HeyDots</span> workspace below.
              </p>
              <RainbowButton label="BACK TO HOME" variant="rainbow" onClick={() => navigate('/')} />
            </section>
          ) : isAboutRoute ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <AboutPage onNavigate={navigate} />
            </Suspense>
          ) : isPricingRoute ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <PricingPage onNavigate={navigate} />
            </Suspense>
          ) : isServiceRoute ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              {subServiceSlug ? (
                <SubServicePage
                  key={normalizedPath}
                  slug={serviceSlug}
                  subSlug={subServiceSlug}
                  onNavigate={navigate}
                  onOpenContact={handleOpenContact}
                />
              ) : serviceSlug ? (
                <ServicePage
                  key={normalizedPath}
                  slug={serviceSlug}
                  onNavigate={navigate}
                  onOpenContact={handleOpenContact}
                />
              ) : (
                <ServicesHubPage onNavigate={navigate} onOpenContact={handleOpenContact} />
              )}
            </Suspense>
          ) : isContactRoute ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <ContactPage onNavigate={navigate} />
            </Suspense>
          ) : isBlogRoute ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <BlogPage onNavigate={navigate} />
            </Suspense>
          ) : isBlogPostRoute && blogPostSlug ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <BlogPostPage key={blogPostSlug} slug={blogPostSlug} onNavigate={navigate} />
            </Suspense>
          ) : isLegalRoute ? (
            <LegalPage path={normalizedPath} onNavigate={navigate} />
          ) : (
            <>
              <HomeMeta />
              <HeroSection />

              <ShiftSection />

              <BuyerJourneySection />

              <BuyerAnswersSection />

              <HowItWorksSection />

              <RecommendedStackSection />

              <Suspense fallback={<div className="min-h-screen" />}>
                <HomeLower onNavigate={navigate} onOpenContact={handleOpenContact} />
              </Suspense>
            </>
          )}
        </main>

        <FooterAndNav
          onNavigate={navigate}
          currentPath={normalizedPath}
          hideCtaSection={isContactRoute || isLegalRoute}
          onOpenContact={handleOpenContact}
          contactModalPlan={contactModalPlan}
          onCloseContact={() => setContactModalPlan(null)}
          selectedCaseStudy={selectedCaseStudy}
          onCloseCaseStudy={() => setSelectedCaseStudy(null)}
          selectedBlogPost={selectedBlogPost}
          onCloseBlogPost={() => setSelectedBlogPost(null)}
          infoModalPage={infoModalPage}
          onSelectInfoModal={(page) => setInfoModalPage(page)}
        />
      </div>
    </div>
  );
}
