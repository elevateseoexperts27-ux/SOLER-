import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs, companyData } from '../data';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQs() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="relative py-24 sm:py-32 bg-brand-gray-dark border-y border-brand-gray-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block">
            HELPFUL RESOURCES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-base sm:text-lg text-gray-300 font-serif">
            Answers to common questions regarding the Net Metering registration, Tier-1 materials, pricing, and solar structures optimized for Rawalpindi-Islamabad conditions.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-brand-gray-light border border-brand-gray-muted/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-gold/20 shadow-lg"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex gap-4 items-start col-span-11">
                    <span className="mt-1 text-brand-gold bg-brand-charcoal/80 border border-brand-gold/15 p-1.5 rounded-lg text-xs font-semibold shrink-0">
                      <HelpCircle size={15} />
                    </span>
                    <span className="font-sans font-bold text-base sm:text-lg text-white group-hover:text-brand-gold leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* Chevron rotation indicator */}
                  <span className={`p-1.5 rounded-full border border-brand-gray-muted/60 text-gray-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 border-brand-gold text-brand-gold' : ''
                  }`}>
                    <ChevronDown size={14} />
                  </span>
                </button>

                {/* Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-7 pl-16 sm:pl-20 sm:px-8 border-t border-brand-gray-muted/30 pt-4">
                        <div className="text-xs uppercase font-sans font-bold tracking-widest text-brand-gold mb-2.5">
                          Category: {faq.category}
                        </div>
                        <p className="font-serif text-sm sm:text-base text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Fast CTA */}
        <div className="mt-12 text-center bg-brand-charcoal/50 border border-brand-gray-muted/40 rounded-2xl p-6">
          <p className="font-serif text-sm sm:text-base text-gray-300">
            Have a different question about your villa roof? Speak directly to our Head Engineer on a single call: <a href={`tel:${companyData.phone.replace(/\s+/g, '')}`} className="text-brand-gold font-sans font-bold hover:underline transition-all duration-300">{companyData.phone}</a>
          </p>
        </div>

      </div>
    </section>
  );
}
