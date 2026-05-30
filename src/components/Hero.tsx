import { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Star, Phone, ArrowRight } from 'lucide-react';
import { companyData } from '../data';

export default function Hero() {
  const handleScrollToContact = (e: MouseEvent) => {
    e.preventDefault();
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-charcoal pt-20">
      {/* Premium Ambient Background Image overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072"
          alt="Luxury Solar Panel Estate"
          className="w-full h-full object-cover scale-105 filter brightness-[0.22] contrast-[1.05]"
          onError={(e) => {
            // fallback premium background if loading issues
            e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072";
          }}
        />
        {/* Luxury Vignette and Goldish Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-charcoal/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-brand-charcoal/40 to-brand-charcoal" />
        <div className="absolute top-[25%] left-[10%] w-[35rem] h-[35rem] bg-brand-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-[25rem] h-[25rem] bg-brand-gold/3 bg-opacity-30 rounded-full filter blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* Rating Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gray-light/60 border border-brand-gold/30 backdrop-blur-md mb-8"
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} className="fill-brand-gold text-brand-gold" />
            ))}
          </div>
          <span className="text-xs sm:text-sm font-sans font-medium text-gray-200">
            <strong className="text-brand-gold font-bold">{companyData.rating} Rating</strong> ({companyData.reviewCount} Google Reviews)
          </span>
        </motion.div>

        {/* Brand/Subtitle */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs sm:text-sm md:text-md font-sans uppercase font-semibold letter tracking-[0.4em] text-brand-gold mb-4"
        >
          {companyData.name}
        </motion.span>

        {/* Main Sleek Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-white max-w-5xl leading-[1.1] mb-6"
        >
          {companyData.tagline.split('Most Trusted').map((part, index) => (
            <span key={index}>
              {index === 1 ? <span className="text-gradient bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold-dark text-transparent bg-clip-text">Most Trusted</span> : part}
            </span>
          ))}
        </motion.h1>

        {/* Description/Location info */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-gray-300 font-serif max-w-2xl leading-relaxed mb-12"
        >
          Deploying world-class Tier-1 solar engineering for elite residences and industrial plants in <span className="text-white font-medium">Bahria Town</span>, <span className="text-white font-medium">Rawalpindi</span> & <span className="text-white font-medium">Islamabad</span>. Complete Net-Metering solutions.
        </motion.p>

        {/* Two luxury CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5 justify-center w-full max-w-md sm:max-w-none px-4"
        >
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="group relative flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-dark text-brand-charcoal text-base font-sans font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-brand-gold/15 hover:shadow-brand-gold/25"
          >
            <span>Get Free Quote</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 stroke-[2.5]" />
          </a>
          
          <a
            href={`tel:${companyData.phone.replace(/\s+/g, '')}`}
            className="flex items-center justify-center gap-2.5 bg-brand-gray-light/80 border border-brand-gold/30 hover:border-brand-gold text-white text-base font-sans font-semibold py-4 px-8 rounded-xl backdrop-blur-sm transition-all duration-300 hover:bg-brand-gold/5"
          >
            <Phone size={16} className="text-brand-gold fill-brand-gold/10" />
            <span>Call Now: <strong className="text-brand-gold">{companyData.phone}</strong></span>
          </a>
        </motion.div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] sm:text-xs font-sans uppercase tracking-[0.25em] text-brand-gold-light/40">Scroll to Explore</span>
          <div className="w-5 h-8 border-2 border-brand-gray-muted rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-brand-gold rounded-full animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
