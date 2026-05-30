import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { companyData } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of constant header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { name: 'Why Us', id: 'why-us' },
    { name: 'Services', id: 'services' },
    { name: 'How It Works', id: 'how-it-works' },
    { name: 'Reviews', id: 'testimonials' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'FAQs', id: 'faqs' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-charcoal/90 backdrop-blur-md py-4 border-b border-brand-gray-muted/40 shadow-xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex flex-col select-none"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="font-sans font-extrabold text-xl tracking-wider text-white flex items-center gap-1">
              ALTERNATIVE <span className="text-brand-gold">ELECTRIC</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-brand-gold-light/70 font-sans font-semibold">
              Premium Solar Installer
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="font-sans text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors duration-200 cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* CTA Phone */}
          <div className="hidden lg:flex items-center">
            <a
              href={`tel:${companyData.phone.replace(/\s+/g, '')}`}
              className="group flex items-center gap-3 bg-brand-gray-light border border-brand-gold/30 hover:border-brand-gold p-1 pr-4 rounded-full transition-all duration-300 hover:bg-brand-gold/5"
            >
              <span className="w-8 h-8 rounded-full bg-brand-gold text-brand-charcoal flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Phone size={14} className="fill-brand-charcoal stroke-[3]" />
              </span>
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-gray-400 font-sans tracking-tight">Call Direct 24/7</span>
                <span className="text-xs font-semibold font-sans text-brand-gold tracking-wider">
                  {companyData.phone}
                </span>
              </div>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-brand-gold p-2 cursor-pointer focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[72px] bg-brand-charcoal/98 border-b border-brand-gray-muted/60 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 shadow-2xl overflow-y-auto max-h-[calc(100vh-72px)]' : 'opacity-0 -translate-y-5 pointer-events-none'
        }`}
      >
        <div className="px-5 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left font-sans text-base font-semibold text-gray-200 hover:text-brand-gold py-3 px-4 rounded-lg hover:bg-brand-gray-light transition-all duration-200"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 border-t border-brand-gray-muted/40">
            <a
              href={`tel:${companyData.phone.replace(/\s+/g, '')}`}
              className="flex items-center justify-center gap-3 bg-brand-gold hover:bg-brand-gold-dark text-brand-charcoal py-3.5 px-4 rounded-xl font-sans font-bold transition-all duration-300"
            >
              <Phone size={16} className="fill-brand-charcoal" />
              <span>Call Now: {companyData.phone}</span>
            </a>
            <div className="text-center mt-3">
              <span className="text-xs text-brand-gold-light/60 font-sans">
                {companyData.address}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
