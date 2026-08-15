import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export function FreeSiteVisit() {
  return (
    <section className="py-20 bg-brand-gold relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888088374-c33a79d34360?auto=format&fit=crop&w=2000&q=80')] mix-blend-overlay opacity-10 bg-cover bg-center"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-brand-blue/95 backdrop-blur-md p-8 md:p-12 rounded-sm border border-white/20 shadow-2xl text-center md:text-left flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-4">
              Book a <span className="text-brand-gold italic">Free Site Visit</span> Today
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed">
              Our experts will visit your plot, understand your vision, and provide a preliminary consultation and estimate—completely free of charge with no obligations.
            </p>
          </div>
          <form className="w-full lg:w-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Your Name" 
              aria-label="Your Name"
              className="px-4 py-4 bg-white/5 border border-white/10 rounded-sm text-white focus:border-brand-gold outline-none min-w-[200px] text-sm transition-colors" 
              required
            />
            <input 
              type="tel" 
              placeholder="Phone Number" 
              aria-label="Phone Number"
              className="px-4 py-4 bg-white/5 border border-white/10 rounded-sm text-white focus:border-brand-gold outline-none min-w-[200px] text-sm transition-colors" 
              required
            />
            <button 
              type="submit"
              className="bg-brand-gold text-brand-blue px-8 py-4 font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-xl"
            >
              <Calendar size={16} /> Book Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
