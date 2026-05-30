import { motion } from 'motion/react';
import { processSteps } from '../data';
import LucideIcon from './LucideIcon';

export default function HowItWorks() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 bg-brand-charcoal overflow-hidden">
      {/* Dynamic line background */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-[50%] w-[1px] bg-brand-gold h-full hidden lg:block" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20sm:mb-24">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block">
            THE COMMISSION ROADMAP
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6">
            Our Streamlined Process
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-base sm:text-lg text-gray-300 font-serif">
            We guide you cleanly from initial solar audit to dynamic grid synchronization. Every phase is fully handled by our licensed in-house team.
          </p>
        </div>

        {/* Process Stepper */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Central Line for Large Screens */}
          <div className="absolute left-[24px] lg:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand-gold/80 via-brand-gold/30 to-brand-gold-dark/80 -translate-x-[1px] md:block" />

          <div className="space-y-16 lg:space-y-24">
            {processSteps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={step.stepNumber}
                  variants={stepVariants}
                  className="relative flex flex-col md:flex-row lg:items-center"
                >
                  {/* Indicator Dot/Icon Node */}
                  <div className="absolute left-0 lg:left-1/2 w-12 h-12 rounded-full bg-brand-charcoal border-2 border-brand-gold flex items-center justify-center text-brand-gold -translate-x-0 lg:-translate-x-6 z-15 shadow-xl shadow-brand-charcoal">
                    <LucideIcon name={step.iconName} className="stroke-[2.25] text-brand-gold" size={18} />
                  </div>

                  {/* Wrapper with layout responsive offset */}
                  <div className={`pl-16 md:pl-20 lg:pl-0 lg:w-1/2 ${
                    isEven ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:order-2 ml-auto'
                  }`}>
                    <div className="bg-brand-gray-light/50 backdrop-blur-sm border border-brand-gray-muted/40 p-6 sm:p-8 rounded-2xl relative shadow-lg hover:border-brand-gold/30 transition-all duration-300">
                      
                      {/* Step index & Duration badging */}
                      <div className={`flex flex-wrap items-center gap-3.5 mb-4 ${
                        isEven ? 'lg:justify-end' : 'justify-start'
                      }`}>
                        <span className="text-4xl font-sans font-black text-brand-gold/25">
                          0{step.stepNumber}
                        </span>
                        <span className="text-xs uppercase font-sans font-bold tracking-widest px-3 py-1 bg-brand-gold/10 text-brand-gold rounded-full border border-brand-gold/20">
                          {step.duration}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white mb-3">
                        {step.title}
                      </h3>

                      <p className="text-sm sm:text-base font-serif text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
