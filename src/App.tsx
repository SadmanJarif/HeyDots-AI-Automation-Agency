/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { BlogPost, CaseStudy } from './data/clavionData';
import GradientASCII from './components/GradientASCII';
import { HeroSection } from './components/HeroSection';
import { AutomationMosaicSection } from './components/AutomationMosaicSection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { GrowthShowcaseBento } from './components/GrowthShowcaseBento';
import { WhatWeBuildSection } from './components/WhatWeBuildSection';
import { AgentSystemAndFeaturesSection, FeaturesWorkflowSection } from './components/AgentSystemAndFeaturesSection';
import { AgentProcessTimelineSection } from './components/AgentProcessTimelineSection';
import { ManualProcessesSection } from './components/ManualProcessesSection';
import { WhyChooseUsAndProcess } from './components/WhyChooseUsAndProcess';
import { ComparisonAndTransformationSection } from './components/ComparisonAndTransformationSection';
import { CaseStudiesAndPricing } from './components/CaseStudiesAndPricing';
import { TestimonialsFaqBlog } from './components/TestimonialsFaqBlog';
import { FooterAndNav } from './components/FooterAndNav';
import { RainbowButton } from './components/RainbowButton';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { BlogPage } from './components/BlogPage';
import { BlogPostPage } from './components/BlogPostPage';
import { isLegalPath, LegalPage } from './components/LegalPage';
import { openIntroCallWindow } from './lib/introCall';

export default function App() {
  const { scrollYProgress } = useScroll();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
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
      window.history.replaceState({}, '', `/#${hashPart}`);
    }

    if (hashPart) {
      window.setTimeout(() => {
        const targetEl = document.getElementById(hashPart);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, targetPath !== currentPath ? 80 : 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
  const isNotFoundRoute = !isHomeRoute && !isAboutRoute && !isContactRoute && !isBlogRoute && !isBlogPostRoute && !isLegalRoute;

  const handleOpenContact = (defaultPlan = 'AI Consultation') => {
    setContactModalPlan(defaultPlan);
  };

  const handleBookIntroCall = () => {
    openIntroCallWindow();
  };

  return (
    <div className="min-h-screen relative bg-[#0a0d14] text-[#edf0f5] selection:bg-[#66bcd3]/30 selection:text-white">
      {/* Accessible Skip-to-Content Link (DEF-8) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#66bcd3] focus:text-[#0a0d14] focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <motion.div className="scroll-progress-bar" style={{ scaleX: scrollYProgress }} />

      {/* Global Full-Website <GradientASCII /> Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <GradientASCII
          colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          gradientOpacity={0.65}
          glyphOpacity={0.85}
          glow={0.25}
          dpr={1}
        />
        {/* Subtle radial atmospheric veil to preserve high contrast for typography & cards across all sections */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(10, 13, 20, 0.42) 0%, rgba(10, 13, 20, 0.52) 60%, rgba(10, 13, 20, 0.72) 100%)',
          }}
        />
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

              <AutomationMosaicSection />

              <FeaturesWorkflowSection onOpenContact={handleOpenContact} />

              <CapabilitiesBento onOpenContact={handleOpenContact} />

              <WhatWeBuildSection onOpenContact={handleOpenContact} />

              <GrowthShowcaseBento />

              <AgentSystemAndFeaturesSection onOpenContact={handleOpenContact} />

              <AgentProcessTimelineSection />

              <ManualProcessesSection onOpenContact={handleOpenContact} />

              <WhyChooseUsAndProcess onOpenContact={handleOpenContact} />

              <ComparisonAndTransformationSection
                onOpenContact={handleOpenContact}
              />

              <CaseStudiesAndPricing
                onOpenContact={handleOpenContact}
              />

              <TestimonialsFaqBlog
                onOpenContact={handleOpenContact}
              />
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
