import { MessageCircle } from 'lucide-react';
import { companyData } from '../data';

export default function WhatsAppWidget() {
  return (
    <div className="fixed bottom-6 right-6 z-45 group">
      {/* Dynamic pulse echo */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none scale-110" />
      
      {/* Tooltip text */}
      <div className="absolute right-14 top-1/2 -translate-y-1/2 bg-brand-gray-light border border-brand-gold/20 text-white font-sans font-bold text-xs py-2 px-3.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 whitespace-nowrap shadow-xl">
        <span className="text-[#25D366]">●</span> Instant Solar Guidance
      </div>

      <a
        href={companyData.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 scale-100 active:scale-95"
        aria-label="Direct WhatsApp Consultation chat link"
      >
        <MessageCircle size={28} className="fill-white stroke-[1.5]" />
      </a>
    </div>
  );
}
