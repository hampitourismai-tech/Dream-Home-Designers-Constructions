import { Phone, MessageCircle, FileText } from 'lucide-react';

export function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-dark border-t border-white/10 z-[100] flex items-center shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <a 
        href="tel:+919036144920" 
        className="flex-1 py-3 flex flex-col items-center justify-center gap-1 text-white hover:bg-white/5 transition-colors border-r border-white/10"
      >
        <Phone size={18} className="text-brand-gold" />
        <span className="text-[10px] uppercase tracking-wider font-semibold">Call Now</span>
      </a>
      <a 
        href="https://wa.me/919036144920" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex-1 py-3 flex flex-col items-center justify-center gap-1 text-white hover:bg-white/5 transition-colors border-r border-white/10 bg-green-500/10"
      >
        <MessageCircle size={18} className="text-green-500" />
        <span className="text-[10px] uppercase tracking-wider font-semibold">WhatsApp</span>
      </a>
      <a 
        href="#contact" 
        className="flex-1 py-3 flex flex-col items-center justify-center gap-1 text-brand-blue bg-brand-gold hover:bg-white transition-colors"
      >
        <FileText size={18} />
        <span className="text-[10px] uppercase tracking-wider font-bold">Get Quote</span>
      </a>
    </div>
  );
}
