import { motion } from 'motion/react';

const stats = [
  { value: '100+', label: 'Projects Completed' },
  { value: '10+', label: 'Years Experience' },
  { value: '95%', label: 'Client Satisfaction' },
  { value: '4.9★', label: 'Google Rating' }
];

export function Stats() {
  return (
    <section className="py-24 bg-brand-blue border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-brand-gold mb-2 font-serif">
                {stat.value}
              </h3>
              <p className="text-[10px] tracking-widest uppercase text-white/50">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
