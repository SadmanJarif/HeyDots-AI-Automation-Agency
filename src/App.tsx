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
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { BlogPage } from './components/BlogPage';
import { BlogPostPage } from './components/BlogPostPage';
import { isLegalPath, LegalPage } from './components/LegalPage';
import { openIntroCallWindow } from './lib/introCall';
import { isValidServicePath } from './data/servicesData';
import { ShiftSection } from './components/HomeGrowthSections';
import { BuyerJourneySection } from './components/home/BuyerJourneySection';
import { BuyerAnswersSection } from './components/home/BuyerAnswersSection';
import { HowItWorksSection } from './components/home/HowItWorksSection';
import { RecommendedStackSection } from './components/home/RecommendedStackSection';
import './components/home/home.css';

const HomeLower = lazy(() => import('./components/home/HomeLower'));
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
function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  const startedAt = Date.now();
  const look = () => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior });
    else if (Date.now() - startedAt < 6000) window.setTimeout(look, 80);
  };
  look();
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [checkDomain, setCheckDomain] = useState<string>();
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

  // Open shared links such as /#visibility-check at the right section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) scrollToSection(id, 'instant');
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
      window.scrollTo({ top: 0, behavior: targetPath !== currentPath ? 'instant' : 'smooth' });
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

  const handleBookIntroCall = () => {
    openIntroCallWindow();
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
              <h1 className="text-[36px] sm:text-[48px] font-medium text-clavion-gradient tracking-[-0.03em] leading-[1.12] mb-4">
                This Route Has Been Automated Away
              </h1>
              <p className="text-[15px] text-[#aeb5c0] max-w-[440px] leading-[1.6] mb-8">
                The page <code className="text-[#edf0f5] font-mono-tech">{normalizedPath}</code> does not exist. Return to the main{' '}
                <span className="font-pacifico text-[#f3f5fa]">HeyDots</span> workspace below.
              </p>
              <RainbowButton label="BACK TO HOME" variant="rainbow" onClick={() => navigate('/')} />
            </section>
          ) : isAboutRoute ? (
            <AboutPage
              onNavigate={navigate}
              onOpenContact={handleOpenContact}
              onBookCall={handleBookIntroCall}
            />
          ) : isPricingRoute ? (
            <Suspense fallback={<div className="min-h-screen" />}>
              <PricingPage onNavigate={navigate} onOpenContact={handleOpenContact} />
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
            <ContactPage onNavigate={navigate} />
          ) : isBlogRoute ? (
            <BlogPage
              onNavigate={navigate}
              onOpenContact={handleOpenContact}
            />
          ) : isBlogPostRoute && blogPostSlug ? (
            <BlogPostPage
              slug={blogPostSlug}
              onNavigate={navigate}
              onOpenContact={handleOpenContact}
            />
          ) : isLegalRoute ? (
            <LegalPage path={normalizedPath} onNavigate={navigate} />
          ) : (
            <>
              <HeroSection onOpenContact={handleOpenContact} />

              <ShiftSection />

              <BuyerJourneySection />

              <BuyerAnswersSection />

              <HowItWorksSection />

              <RecommendedStackSection onCheck={setCheckDomain} />

              <Suspense fallback={<div className="min-h-screen" />}>
                <HomeLower checkDomain={checkDomain} onNavigate={navigate} onOpenContact={handleOpenContact} />
              </Suspense>
            </>
          )}
        </main>

        <FooterAndNav
          onNavigate={navigate}
          currentPath={normalizedPath}
          hideCtaSection={isContactRoute || isBlogRoute || isBlogPostRoute}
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
