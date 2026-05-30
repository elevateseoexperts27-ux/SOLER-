import { motion } from 'motion/react';
import { benefits } from '../data';
import LucideIcon from './LucideIcon';

export default function WhyUs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="why-us" className="relative py-24 sm:py-32 overflow-hidden bg-brand-charcoal">
      {/* Decorative Gold Rings & Glowing Grid background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-[10%] right-[-10%] w-[40rem] h-[40rem] rounded-full border border-brand-gold/30" />
        <div className="absolute bottom-[20%] left-[-15%] w-[30rem] h-[30rem] rounded-full border border-brand-gold/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block"
          >
            THE EXPERT SIGNATURE
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6"
          >
            Why Discerning Clients Choose <span className="text-brand-gold">Alternative Electric</span>
          </motion.h2>

          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-gray-300 font-serif"
          >
            We merge premium Grade-One physical materials with elite mechanical layout layouts to build solar plants that consistently over-deliver on output.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.id}
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                borderColor: 'rgba(212, 175, 55, 0.4)',
                boxShadow: '0 20px 40px -15px rgba(212, 175, 55, 0.08)' 
              }}
              className="group relative flex flex-col h-full bg-brand-gray-light/60 backdrop-blur-sm border border-brand-gray-muted/50 rounded-2xl p-6 sm:p-8 transition-all duration-300 overflow-hidden"
            >
              {/* Dynamic Overlay glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Icon Spot */}
              <div className="w-12 h-12 rounded-xl bg-brand-charcoal border border-brand-gold/15 group-hover:border-brand-gold/40 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold/5 transition-all duration-300 mb-6 shadow-sm">
                <LucideIcon name={benefit.iconName} className="stroke-[1.75]" size={22} />
              </div>

              {/* Heading */}
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-white mb-4 transition-colors duration-300 group-hover:text-brand-gold">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-sm font-serif text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed mt-auto">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
