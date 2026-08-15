import { motion } from 'motion/react';
import { Home, Paintbrush, Building2, PencilRuler, Hammer, DraftingCompass, Lamp, Grid3X3, Layers, Trees } from 'lucide-react';

const services = [
  {
    icon: <Home size={32} />,
    title: 'House Construction',
    description: 'Custom-built homes tailored to your lifestyle with premium materials and flawless execution.'
  },
  {
    icon: <Grid3X3 size={32} />,
    title: 'Villa Construction',
    description: 'Luxurious and spacious villas designed with elegance, incorporating modern amenities.'
  },
  {
    icon: <Paintbrush size={32} />,
    title: 'Interior Design',
    description: 'Bespoke interior solutions that blend aesthetics with functionality for every room.'
  },
  {
    icon: <DraftingCompass size={32} />,
    title: 'Architectural Planning',
    description: 'Comprehensive architectural blueprints and 3D elevations before we break ground.'
  },
  {
    icon: <Hammer size={32} />,
    title: 'Home Renovation',
    description: 'Transform your existing space with modern upgrades and structural improvements.'
  },
  {
    icon: <Building2 size={32} />,
    title: 'Commercial Construction',
    description: 'Robust commercial buildings designed for efficiency and business success.'
  },
  {
    icon: <Layers size={32} />,
    title: 'Modular Kitchen',
    description: 'Smart, space-saving, and highly functional kitchen designs customized for your needs.'
  },
  {
    icon: <Lamp size={32} />,
    title: 'False Ceiling',
    description: 'Elegant false ceiling designs with ambient lighting to elevate your interiors.'
  },
  {
    icon: <Trees size={32} />,
    title: 'Exterior Elevation',
    description: 'Striking exterior designs that give your property a premium and welcoming look.'
  },
  {
    icon: <PencilRuler size={32} />,
    title: 'Turnkey Projects',
    description: 'End-to-end solutions from conceptualization to final handover, hassle-free.'
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-brand-gold"></span>
            <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">Our Expertise</span>
            <span className="h-[1px] w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] text-white mb-6">
            Comprehensive <span className="text-brand-gold italic font-medium">Services</span>
          </h2>
          <p className="text-base md:text-lg text-white/60">
            We offer a full spectrum of construction and interior design services, ensuring a seamless experience from concept to completion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 border border-white/5 p-8 rounded-sm backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 hover:border-brand-gold/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 border border-brand-gold/30 flex items-center justify-center text-brand-gold rounded-sm mb-6 bg-brand-blue/30 group-hover:bg-brand-gold group-hover:text-brand-blue transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                {service.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-block bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl"
          >
            Request a Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}
