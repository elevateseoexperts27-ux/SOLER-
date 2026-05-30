import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryItems } from '../data';
import { Maximize2, X, ChevronLeft, ChevronRight, MapPin, Zap } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial' | 'hybrid'>('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Filter items based on active tag
  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    const len = filteredItems.length;
    setSelectedIdx((selectedIdx - 1 + len) % len);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    const len = filteredItems.length;
    setSelectedIdx((selectedIdx + 1) % len);
  };

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'residential', label: 'Residential Villas' },
    { value: 'commercial', label: 'Commercial & Industrial' },
    { value: 'hybrid', label: 'Hybrid Backup Blocks' },
  ];

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-brand-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.3em] text-brand-gold mb-3.5 inline-block">
            PORTFOLIO SHOWCASE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-6">
            Our Premium Installations
          </h2>
          <div className="w-16 h-[2px] bg-brand-gold mx-auto mb-6" />
          <p className="text-base sm:text-lg text-gray-300 font-serif">
            A visual documentation of high-end on-grid and hybrid solar frameworks executed for elite residences and robust industrial hubs in Bahria Town, Rawalpindi & Islamabad.
          </p>
        </div>

        {/* Categories / Filter controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-16">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value as any)}
              className={`font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase py-2.5 px-4 sm:px-6 rounded-full border transition-all duration-300 cursor-pointer ${
                filter === cat.value
                  ? 'bg-brand-gold text-brand-charcoal border-brand-gold font-bold'
                  : 'bg-brand-gray-light/40 hover:bg-brand-gray-light text-gray-400 hover:text-white border-brand-gray-muted/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="group relative bg-brand-gray-light border border-brand-gray-muted/40 rounded-2xl overflow-hidden shadow-xl aspect-video sm:aspect-square md:aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedIdx(index)}
              >
                {/* Clean Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.75]"
                  loading="lazy"
                />

                {/* Glassmorphic Gradient Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/40 to-transparent opacity-95 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Inner Overlay Details (Always visible, but text-colors gold on hover) */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="flex items-center gap-1.5 text-[9px] font-sans font-extrabold uppercase tracking-[0.2em] text-brand-gold mb-2">
                    <Zap size={10} className="stroke-[3.5]" />
                    <span>{item.capacity}</span>
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-sans font-extrabold text-white mb-2 transition-colors duration-200 group-hover:text-brand-gold">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs font-serif text-gray-400">
                    <MapPin size={11} className="text-brand-gold" />
                    <span>{item.location}</span>
                  </div>

                  {/* Icon Indicator */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-brand-charcoal/80 border border-brand-gold/15 flex items-center justify-center text-brand-gold opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                    <Maximize2 size={13} className="stroke-[2.5]" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-100 bg-brand-charcoal/95 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setSelectedIdx(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-brand-gray-light border border-brand-gray-muted/80 hover:border-brand-gold text-white hover:text-brand-gold flex items-center justify-center cursor-pointer hover:bg-brand-charcoal transition-all duration-300 z-110 shadow-2xl"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              {/* Slider Track content */}
              <div 
                className="relative max-w-5xl w-full h-[80vh] flex flex-col justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Media frame */}
                <div className="relative w-full h-[65vh] rounded-2xl overflow-hidden border border-brand-gold/15 shadow-2xl">
                  <img
                    src={filteredItems[selectedIdx].imageUrl}
                    alt={filteredItems[selectedIdx].title}
                    className="w-full h-full object-contain bg-brand-gray-dark"
                  />
                  
                  {/* Left chevron */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-brand-charcoal/80 border border-brand-gold/15 hover:border-brand-gold text-white hover:text-brand-gold flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105"
                    aria-label="Previous Project"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  {/* Right chevron */}
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-brand-charcoal/80 border border-brand-gold/15 hover:border-brand-gold text-white hover:text-brand-gold flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105"
                    aria-label="Next Project"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                {/* Details Footer */}
                <div className="mt-5 text-center px-4">
                  <div className="flex items-center justify-center gap-2 text-[10px] font-sans font-extrabold uppercase tracking-[0.25em] text-brand-gold mb-1.5">
                    <Zap size={11} className="stroke-[3.5]" />
                    <span>{filteredItems[selectedIdx].capacity}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white mb-2">
                    {filteredItems[selectedIdx].title}
                  </h3>
                  <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-serif text-gray-400">
                    <MapPin size={12} className="text-brand-gold" />
                    <span>{filteredItems[selectedIdx].location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
