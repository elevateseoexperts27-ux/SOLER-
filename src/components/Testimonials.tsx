import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { testimonials, companyData } from '../data';
import { Star, ChevronLeft, ChevronRight, Check } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Optional: Auto-rotation of slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-brand-gray-dark overflow-hidden">
      {/* Decorative Gold Rings & Glowing Grid background */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-[30%] left-[-10%] w-[45rem] h-[45rem] rounded-full border border-brand-gold/20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Social Proof Header & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16 sm:mb-20">
          
          <div className="lg:col-span-6">
            <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block">
              UNCOMPROMISING SOCIAL PROOF
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6">
              Hear What Our Premium Clients Say
            </h2>
            <div className="w-16 h-[2px] bg-brand-gold mb-6" />
            <p className="text-base sm:text-lg text-gray-300 font-serif leading-relaxed">
              With over <strong className="text-brand-gold text-semibold">71+ active commercial and luxury residential setups</strong> in Rawalpindi, Islamabad, and Bahria Town, we are committed to providing extreme system reliability.
            </p>
          </div>

          {/* Social Proof Stats Box */}
          <div className="lg:col-span-6 lg:pl-10">
            <div className="bg-brand-gray-light p-6 sm:p-8 rounded-2xl border border-brand-gold/15 shadow-2xl flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                <span className="text-5xl font-sans font-black text-white tracking-tight mb-2 flex items-center gap-1">
                  {companyData.rating} <span className="text-brand-gold text-4xl">★</span>
                </span>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <span className="text-sm font-sans font-semibold text-gray-400">
                  Google Verified Rating
                </span>
              </div>

              <div className="h-[1px] w-full sm:h-20 sm:w-[1px] bg-brand-gray-muted/50" />

              <div className="flex flex-col justify-center text-center sm:text-left">
                <span className="text-4xl font-sans font-extrabold text-brand-gold mb-1">
                  {companyData.reviewCount}+
                </span>
                <span className="text-base font-sans font-semibold text-white mb-1">
                  Google Reviews
                </span>
                <span className="text-xs font-serif text-gray-400">
                  100% Client Satisfaction Ratio
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Slider Component */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.5 }}
              className="bg-brand-gray-light/60 backdrop-blur-sm border border-brand-gray-muted/60 p-8 sm:p-12 rounded-3xl relative shadow-2xl"
            >
              {/* Star Rating for individual testimonial */}
              <div className="flex gap-1 mb-6 justify-center">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Glowing decorative Quote mark */}
              <span className="absolute top-6 left-8 font-sans text-8xl text-brand-gold/10 font-black leading-none pointer-events-none select-none">
                “
              </span>

              {/* Review Text */}
              <blockquote className="text-lg sm:text-xl font-serif text-gray-100 hover:text-white transition-colors text-center leading-relaxed mb-8 italic relative z-10">
                "{testimonials[currentIndex].text}"
              </blockquote>

              {/* Reviewer Meta info */}
              <div className="flex flex-col items-center text-center">
                <span className="font-sans font-extrabold text-white text-base sm:text-lg tracking-wider mb-1">
                  {testimonials[currentIndex].author}
                </span>
                <div className="flex items-center gap-1.5 text-xs font-sans text-brand-gold font-medium mb-1">
                  <span>{testimonials[currentIndex].role}</span>
                  <span className="text-brand-gray-muted">•</span>
                  <span>{testimonials[currentIndex].location}</span>
                </div>
                
                {/* Verified badge */}
                {testimonials[currentIndex].verified && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-gold/15 border border-brand-gold/25 mt-2">
                    <Check size={10} className="text-brand-gold stroke-[3.5]" />
                    <span className="text-[9px] uppercase font-sans font-extrabold tracking-widest text-brand-gold">
                      Verified Installation
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Slider Dots indicators */}
            <div className="flex gap-2.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'bg-brand-gold w-6' : 'bg-brand-gray-muted hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Slider chevron buttons */}
            <div className="flex gap-4">
              <button
                onClick={prevSlide}
                className="w-11 h-11 rounded-full border border-brand-gray-muted/60 hover:border-brand-gold text-gray-300 hover:text-brand-gold flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 bg-brand-gray-light"
                aria-label="Previous Review"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextSlide}
                className="w-11 h-11 rounded-full border border-brand-gray-muted/60 hover:border-brand-gold text-gray-300 hover:text-brand-gold flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 bg-brand-gray-light"
                aria-label="Next Review"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
