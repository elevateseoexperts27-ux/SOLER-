import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { services, companyData } from '../data';
import { Check, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<string>(services[0].id);

  const activeService = services.find((s) => s.id === activeTab) || services[0];

  const handleLearnMore = (e: MouseEvent, serviceTitle: string) => {
    e.preventDefault();
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactSec = document.getElementById('contact');
    if (contactSec) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSec.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-brand-gray-dark border-y border-brand-gray-muted/20">
      {/* Light decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16sm:mb-20">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block">
            TAILORED POWER BLUEPRINTS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6">
            Our Elite Solar Services
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-base sm:text-lg text-gray-300 font-serif">
            From luxury residences to massive industrial compounds, we engineering resilient power loops that convert sunlight into continuous financial savings.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 border-b border-brand-gray-muted/40 pb-px mb-12 sm:mb-16">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`relative font-sans text-sm md:text-base font-semibold tracking-wide py-4 px-6 md:px-8 transition-all duration-300 cursor-pointer focus:outline-none w-full md:w-auto text-center ${
                activeTab === service.id
                  ? 'text-brand-gold'
                  : 'text-gray-400 hover:text-white hover:bg-white/[0.01]'
              }`}
            >
              {service.title}
              {activeTab === service.id && (
                <motion.div
                  layoutId="activeServiceTabLine"
                  className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-brand-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center"
          >
            {/* Visual Column */}
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] border border-brand-gold/15 shadow-2xl">
                <img
                  src={activeService.imageUrl}
                  alt={activeService.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 filter brightness-[0.8] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-80" />
                
                {/* Embedded luxury tag */}
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] uppercase font-sans tracking-widest text-brand-gold-light bg-brand-charcoal/85 px-3 py-1.5 rounded-full border border-brand-gold/20 backdrop-blur-sm">
                    {companyData.name} Standard
                  </span>
                </div>
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2">
              <span className="text-xs sm:text-sm font-sans font-bold text-brand-gold tracking-widest uppercase mb-3">
                {activeService.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-sans font-extrabold text-white mb-6">
                {activeService.title}
              </h3>
              
              <p className="text-base sm:text-lg text-gray-300 font-serif leading-relaxed mb-8">
                {activeService.detailedDesc}
              </p>

              {/* Core Features list with custom indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {activeService.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold shrink-0 mt-0.5">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span className="text-sm sm:text-base font-sans text-gray-300 leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div>
                <a
                  href="#contact"
                  onClick={(e) => handleLearnMore(e, activeService.title)}
                  className="group inline-flex items-center gap-2 text-sm sm:text-base font-sans font-bold hover:text-brand-gold text-brand-gold-light transition-all border-b border-brand-gold/30 hover:border-brand-gold pb-1 cursor-pointer"
                >
                  <span>Learn More & Design Quote</span>
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
