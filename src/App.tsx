/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {PortfolioSection} from './components/PortfolioSection';
import {TransformationSection} from './components/TransformationSection';
import {ProcessSection} from './components/ProcessSection';
import {ValuesSection} from './components/ValuesSection';
import {ConsultationSection} from './components/ConsultationSection';
import {InstagramSection} from './components/InstagramSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';

export default function App() {
  const [preselectedTopic, setPreselectedTopic] = useState('');

  const handleJumpToConsultation = (topic: string) => {
    setPreselectedTopic(topic);
    const target = document.getElementById('consultation');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F9F6F1] text-[#171513]">
        <Navbar />
        <main>
          <Hero />
          <AboutSection />
          <ServicesSection onSelectService={handleJumpToConsultation} />
          <PortfolioSection onDiscussConcept={handleJumpToConsultation} />
          <TransformationSection />
          <ProcessSection />
          <ValuesSection />
          <ConsultationSection preselectedTopic={preselectedTopic} />
          <InstagramSection />
          <ContactSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
