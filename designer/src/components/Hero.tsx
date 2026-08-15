import { motion } from 'motion/react';
import { ArrowRight, PhoneCall, CheckCircle2, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Home Exterior"
          className="w-full h-full object-cover origin-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/95 via-brand-blue/60 to-brand-blue"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-8 bg-brand-gold"></span>
              <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">
                Mysuru's Trusted Builders
              </span>
            </div>
            <div className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
              <span className="text-white font-bold text-xs">4.9</span>
              <div className="flex text-brand-gold">
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
                <Star size={12} fill="currentColor" />
              </div>
              <span className="text-white/70 text-[10px] ml-1 uppercase tracking-wider font-semibold">Google Reviews</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-light font-serif leading-[0.9] text-white mb-6"
          >
            Building Dream Homes with <br className="hidden md:block" />
            <span className="text-brand-gold italic font-medium">Quality & Trust</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg text-white/60 mb-10 max-w-2xl leading-relaxed"
          >
            From architectural planning to construction and premium interiors, we turn your dream home into reality. Let's build your future together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Get Free Consultation
              <ArrowRight size={16} />
            </a>
            <a
              href="tel:+919036144920"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white/5 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <PhoneCall size={16} />
              Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center gap-4 md:gap-6 text-[10px] uppercase tracking-widest text-white/70 font-semibold"
          >
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-gold"/> Quality Construction</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-gold"/> On-Time Delivery</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-gold"/> Transparent Pricing</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-gold"/> Experienced Team</span>
            <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand-gold"/> Customer Satisfaction</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-sm tracking-widest uppercase">Scroll Down</span>
        <div className="w-1 h-12 rounded-full bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-brand-gold absolute top-0 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
