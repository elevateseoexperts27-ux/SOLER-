import { ArrowUp, Facebook, Globe, Phone, MapPin } from 'lucide-react';
import { companyData } from '../data';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-brand-gray-dark border-t border-brand-gray-muted/40 relative z-10 pt-16 pb-12">
      {/* Scroll to Top Trigger */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-charcoal flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 shadow-xl"
          aria-label="Scroll back to top"
        >
          <ArrowUp size={18} className="stroke-[3]" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-16 pb-12 border-b border-brand-gray-muted/30">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="flex flex-col select-none"
            >
              <span className="font-sans font-extrabold text-2xl tracking-wider text-white">
                ALTERNATIVE <span className="text-brand-gold">ELECTRIC</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold-light/70 font-sans font-semibold">
                Pakistan's Most Trusted Solar Installer
              </span>
            </a>
            
            <p className="font-serif text-sm text-gray-400 leading-relaxed max-w-sm">
              Securing high-yield energy independence for Bahria Town's luxury residences and premier manufacturing plazas through certified Tier-1 engineering.
            </p>

            {/* Social handles */}
            <div className="flex gap-4 items-center pt-2">
              <a
                href={companyData.facebookUrl}
                target="_blank"
                rel="noreferrer referrer"
                className="w-10 h-10 rounded-full bg-brand-gray-light border border-brand-gray-muted text-gray-400 hover:text-brand-gold hover:border-brand-gold flex items-center justify-center transition-all duration-300"
                title="Follow us on Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={companyData.websiteUrl}
                target="_blank"
                rel="noreferrer referrer"
                className="w-10 h-10 rounded-full bg-brand-gray-light border border-brand-gray-muted text-gray-400 hover:text-brand-gold hover:border-brand-gold flex items-center justify-center transition-all duration-300"
                title="Visit our website"
              >
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans font-bold text-sm uppercase tracking-widest text-brand-gold">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm text-gray-400">
              <li>
                <a
                  href="#why-us"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('why-us')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  Why Alternative Electric
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  Our Elite Services
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  Engineering Process
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  Installation Showcase
                </a>
              </li>
              <li>
                <a
                  href="#faqs"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-brand-gold transition-colors duration-200"
                >
                  Common FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Summary */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-sans font-bold text-sm uppercase tracking-widest text-brand-gold">
              The Headquarters
            </h4>
            <div className="space-y-4.5 font-sans text-xs sm:text-sm text-gray-400">
              <div className="flex gap-3">
                <MapPin size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <span>{companyData.address}</span>
              </div>
              <div className="flex gap-3">
                <Phone size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <a href={`tel:${companyData.phone.replace(/\s+/g, '')}`} className="text-white font-semibold hover:text-brand-gold transition-colors">
                  {companyData.phone}
                </a>
              </div>
              <div className="flex gap-3">
                <Globe size={16} className="text-brand-gold shrink-0 mt-0.5" />
                <a href={companyData.websiteUrl} target="_blank" rel="noreferrer referrer" className="hover:text-brand-gold transition-colors text-brand-gold">
                  {companyData.websiteUrl.replace('https://', '')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Meta & Copy */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[11px] sm:text-xs text-gray-500 text-center sm:text-left">
            © {new Date().getFullYear()} <strong className="text-gray-400 font-semibold">Alternative Electric Solution</strong> (aesolution.pk). All premium engineering rights reserved.
          </p>
          <p className="font-sans text-[10px] sm:text-[11px] text-gray-600 tracking-wide text-center sm:text-right">
            Designed for Elite Bahria Town & Islamabad Solar Customers.
          </p>
        </div>
      </div>
    </footer>
  );
}
