/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Suspense, lazy, useCallback, useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {LanguageProvider} from './i18n/LanguageContext';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {AboutSection} from './components/AboutSection';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {ScrollProgressBar} from './components/ScrollProgressBar';
import {SectionDivider} from './components/SectionDivider';

const loadServices = () =>
  import('./components/ServicesSection').then((m) => ({default: m.ServicesSection}));
const loadPortfolio = () =>
  import('./components/PortfolioSection').then((m) => ({default: m.PortfolioSection}));
const loadTransformations = () =>
  import('./components/TransformationSection').then((m) => ({
    default: m.TransformationSection,
  }));
const loadProcess = () =>
  import('./components/ProcessSection').then((m) => ({default: m.ProcessSection}));
const loadValues = () =>
  import('./components/ValuesSection').then((m) => ({default: m.ValuesSection}));
const loadConsultation = () =>
  import('./components/ConsultationSection').then((m) => ({
    default: m.ConsultationSection,
  }));
const loadInstagram = () =>
  import('./components/InstagramSection').then((m) => ({default: m.InstagramSection}));
const loadContact = () =>
  import('./components/ContactSection').then((m) => ({default: m.ContactSection}));
const loadFooter = () =>
  import('./components/Footer').then((m) => ({default: m.Footer}));

const ServicesSection = lazy(loadServices);
const PortfolioSection = lazy(loadPortfolio);
const TransformationSection = lazy(loadTransformations);
const ProcessSection = lazy(loadProcess);
const ValuesSection = lazy(loadValues);
const ConsultationSection = lazy(loadConsultation);
const InstagramSection = lazy(loadInstagram);
const ContactSection = lazy(loadContact);
const Footer = lazy(loadFooter);

function SectionPlaceholder({dark = false}: {dark?: boolean}) {
  return (
    <div
      aria-hidden="true"
      className={`min-h-[420px] w-full ${dark ? 'bg-[#171513]' : 'bg-[#F9F6F1]'}`}
    />
  );
}

export default function App() {
  const [preselectedTopic, setPreselectedTopic] = useState('');

  // Prefetch below-the-fold JS chunks during browser idle time for zero-latency scrolling
  useEffect(() => {
    const prefetchAll = () => {
      void loadServices();
      void loadPortfolio();
      void loadTransformations();
      void loadProcess();
      void loadValues();
      void loadConsultation();
      void loadInstagram();
      void loadContact();
      void loadFooter();
    };

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetchAll, {timeout: 1500});
      return () => window.cancelIdleCallback(id);
    }

    const timer = globalThis.setTimeout(prefetchAll, 300);
    return () => globalThis.clearTimeout(timer);
  }, []);

  const handleJumpToConsultation = useCallback((topic: string) => {
    setPreselectedTopic(topic);
    const scrollTarget = () => {
      const target = document.getElementById('consultation');
      if (target) {
        target.scrollIntoView({behavior: 'smooth'});
      }
    };
    scrollTarget();
    globalThis.setTimeout(scrollTarget, 120);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F9F6F1] text-[#171513]">
          <ScrollProgressBar />
          <Navbar />
          <main className="w-full max-w-full overflow-x-clip">
            <Hero />

            <SectionDivider
              variant="arch"
              topColor="#171513"
              bottomColor="#F9F6F1"
            />

            <AboutSection />

            <SectionDivider variant="datum" badgeBg="#F9F6F1" />

            <Suspense fallback={<SectionPlaceholder />}>
              <ServicesSection onSelectService={handleJumpToConsultation} />
            </Suspense>

            <SectionDivider variant="datum" badgeBg="#F6F2EA" />

            <Suspense fallback={<SectionPlaceholder />}>
              <PortfolioSection onDiscussConcept={handleJumpToConsultation} />
            </Suspense>

            <SectionDivider
              variant="arch"
              topColor="#F9F6F1"
              bottomColor="#171513"
            />

            <Suspense fallback={<SectionPlaceholder dark />}>
              <TransformationSection />
            </Suspense>

            <SectionDivider
              variant="arch"
              topColor="#171513"
              bottomColor="#F6F2EA"
            />

            <Suspense fallback={<SectionPlaceholder />}>
              <ProcessSection />
            </Suspense>

            <SectionDivider variant="datum" badgeBg="#F6F2EA" />

            <Suspense fallback={<SectionPlaceholder />}>
              <ValuesSection />
            </Suspense>

            <SectionDivider variant="datum" badgeBg="#F9F6F1" />

            <Suspense fallback={<SectionPlaceholder />}>
              <ConsultationSection preselectedTopic={preselectedTopic} />
            </Suspense>

            <SectionDivider variant="datum" badgeBg="#F5F0E8" />

            <Suspense fallback={<SectionPlaceholder />}>
              <InstagramSection />
            </Suspense>

            <SectionDivider
              variant="arch"
              topColor="#F9F6F1"
              bottomColor="#171513"
            />

            <Suspense fallback={<SectionPlaceholder dark />}>
              <ContactSection />
            </Suspense>
          </main>

          <SectionDivider variant="horizon" />

          <Suspense fallback={<div className="h-40 bg-[#0B0A09]" />}>
            <Footer />
          </Suspense>

          <FloatingWhatsApp />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
