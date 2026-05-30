/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQs from './components/FAQs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectServiceForContact = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  return (
    <div className="min-h-screen bg-brand-charcoal text-gray-100 flex flex-col selection:bg-brand-gold selection:text-brand-charcoal">
      {/* 1. Header Navigation elements */}
      <Header />

      <main className="flex-grow">
        {/* 2. Hero Full-Screen introduction with rating elements */}
        <Hero />

        {/* 3. Floating Trust Bar strip */}
        <TrustBar />

        {/* 4. Why Us features list */}
        <WhyUs />

        {/* 5. Interactive service catalog tabs */}
        <Services onSelectService={handleSelectServiceForContact} />

        {/* 6. Mechanical installation timeline */}
        <HowItWorks />

        {/* 7. Client Reviews and Google proofs */}
        <Testimonials />

        {/* 8. Installation Showcase and Lightbox */}
        <Gallery />

        {/* 9. Local system FAQs list */}
        <FAQs />

        {/* 10. Split column Contact form + Embedded responsive maps */}
        <Contact selectedService={selectedService} />
      </main>

      {/* 11. Footer credits and socials */}
      <Footer />

      {/* 12. Persistent pulsing fast WhatsApp widget link */}
      <WhatsAppWidget />
    </div>
  );
}
