import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Homeowner, Gokulam',
    content: 'Dream Home Designers delivered exactly what they promised. The modern villa was completed on time, and the interior work is breathtaking. Truly the best builders in Mysuru.',
    rating: 5
  },
  {
    name: 'Anita Sharma',
    role: 'Business Owner, Vijayanagar',
    content: 'We hired them for our office renovation. Their professionalism, transparent pricing, and quality of work are unmatched. They handled everything perfectly.',
    rating: 5
  },
  {
    name: 'Vikram Gowda',
    role: 'Homeowner, Jayalakshmipuram',
    content: 'From the initial 3D design to the final handover, the team was incredibly supportive. They made building our luxury duplex feel completely effortless.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-brand-gold"></span>
            <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">Client Stories</span>
            <span className="h-[1px] w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] text-white mb-6">
            What Our <span className="text-brand-gold italic font-medium">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-light/5 p-8 rounded-sm border border-white/5 backdrop-blur-sm hover:border-brand-gold/30 hover:-translate-y-2 transition-all duration-300 relative group"
            >
              <Quote size={40} className="text-brand-gold/10 absolute top-6 right-6" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-white/70 leading-relaxed mb-6 italic text-sm">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wider">{testimonial.name}</h4>
                <span className="text-[10px] text-white/50 uppercase tracking-widest">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <a
            href="#contact"
            className="inline-block bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl"
          >
            Become Our Next Happy Client
          </a>
        </div>
      </div>
    </section>
  );
}
