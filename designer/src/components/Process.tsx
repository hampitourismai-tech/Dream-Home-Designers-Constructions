import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We understand your requirements, budget, and vision for the space.'
  },
  {
    number: '02',
    title: 'Planning & Design',
    description: 'Our architects create blueprints, 3D designs, and detailed project plans.'
  },
  {
    number: '03',
    title: 'Construction',
    description: 'Execution begins with high-quality materials and strict quality control.'
  },
  {
    number: '04',
    title: 'Interior Finishing',
    description: 'Adding the final touches with premium interiors, painting, and fixtures.'
  },
  {
    number: '05',
    title: 'Project Handover',
    description: 'Final inspection and key handover of your dream home, on time.'
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-brand-dark border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-brand-gold"></span>
            <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">How We Work</span>
            <span className="h-[1px] w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] text-white">
            Our Streamlined <span className="text-brand-gold italic font-medium">Process</span>
          </h2>
        </div>

        <div className="relative mb-16">
          {/* Connector Line Desktop */}
          <div className="hidden lg:block absolute top-8 left-0 w-full h-[1px] bg-white/10 z-0"></div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 relative">
            {/* Mobile Timeline Line */}
            <div className="lg:hidden absolute top-8 bottom-8 left-8 w-[1px] bg-white/10 z-0"></div>

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative z-10 flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center gap-6 lg:gap-0"
              >
                <div className="w-16 h-16 shrink-0 rounded-sm bg-brand-dark border border-brand-gold flex items-center justify-center text-xl font-serif text-brand-gold lg:mb-6 group hover:bg-brand-gold hover:text-brand-blue hover:scale-110 transition-all duration-300">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 lg:mb-3 mt-2 lg:mt-0">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <a
            href="#contact"
            className="inline-block bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl"
          >
            Start Your Journey With Us
          </a>
        </div>
      </div>
    </section>
  );
}
