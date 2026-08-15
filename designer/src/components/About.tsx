import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10 aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Dream Home Designers and Constructions - Luxury Home Design in Mysuru"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute top-1/2 -left-8 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl -z-10"></div>
            
            <div className="absolute bottom-8 -right-8 bg-[#0D253F] p-6 rounded-sm shadow-2xl z-20 border border-white/10 hidden md:block">
              <div className="text-brand-gold font-bold text-4xl mb-1 font-serif">10+</div>
              <div className="text-white/60 font-medium text-[10px] uppercase tracking-widest">Years of<br/>Excellence</div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-[1px] w-8 bg-brand-gold"></span>
              <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">About Us</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] text-white mb-6">
              Building Dreams, <br />
              <span className="text-brand-gold italic font-medium">Crafting Reality.</span>
            </h2>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-6">
              <strong className="text-brand-gold">DREAM HOME DESIGNERS AND CONSTRUCTIONS (R)</strong> is a trusted construction and interior design company in Mysuru. We specialize in residential homes, villas, commercial buildings, renovations, architectural planning, and modern interiors.
            </p>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
              Our mission is to deliver quality craftsmanship, timely completion, and complete customer satisfaction. Every project we undertake is a testament to our commitment to excellence and our passion for building beautiful, enduring structures.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                'Quality Craftsmanship',
                'Timely Completion',
                'Transparent Process',
                'Expert Team'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-gold" size={20} />
                  <span className="font-semibold text-white/80 text-sm tracking-wide uppercase">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="inline-block text-center bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl"
              >
                Get Your Free Estimate
              </a>
              <a
                href="#services"
                className="inline-block text-center border border-white/30 text-white px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white/5 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Explore Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
