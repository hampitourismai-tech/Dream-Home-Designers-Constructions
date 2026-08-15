import { motion } from 'motion/react';
import { Award, ShieldCheck, Clock, ThumbsUp, Users, PenTool, CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    icon: <Users size={32} />,
    title: 'Experienced Professionals',
    description: 'Our team comprises highly skilled architects, engineers, and designers.'
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Premium Quality Materials',
    description: 'We source only the best materials to ensure durability and a luxurious finish.'
  },
  {
    icon: <Clock size={32} />,
    title: 'On-Time Project Delivery',
    description: 'We respect your time and strictly adhere to project timelines.'
  },
  {
    icon: <Award size={32} />,
    title: 'Transparent Pricing',
    description: 'No hidden costs. We provide detailed estimates and maintain financial clarity.'
  },
  {
    icon: <PenTool size={32} />,
    title: 'Customized Designs',
    description: 'Every space is uniquely designed to reflect your personal style and needs.'
  },
  {
    icon: <ThumbsUp size={32} />,
    title: 'Customer Satisfaction',
    description: 'Our ultimate goal is to exceed your expectations and deliver a home you love.'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-brand-dark text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="h-[1px] w-8 bg-brand-gold"></span>
                <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">Why Choose Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] mb-6">
                The Foundation of <br/><span className="text-brand-gold italic font-medium">Our Success</span>
              </h2>
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
                We don't just build houses; we create homes. Our commitment to excellence and attention to detail sets us apart in the construction industry.
              </p>
              
              <a
                href="#contact"
                className="inline-flex bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors duration-300"
              >
                Discuss Your Project
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/5 border border-white/5 p-8 rounded-sm backdrop-blur-sm hover:bg-white/10 hover:-translate-y-2 hover:border-brand-gold/30 transition-all duration-300"
                >
                  <div className="text-brand-gold mb-4 group-hover:scale-110 transition-transform duration-300">
                    {reason.icon}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-white">
                    {reason.title}
                  </h3>
                  <p className="text-white/60 text-sm">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
        <div className="mt-20 max-w-4xl mx-auto bg-brand-blue rounded-sm border border-white/10 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-2 text-center text-[10px] sm:text-xs uppercase tracking-widest font-bold border-b border-white/10">
            <div className="p-4 sm:p-6 text-white/50 bg-white/5">Ordinary Builders</div>
            <div className="p-4 sm:p-6 text-brand-gold bg-brand-gold/5">Dream Home Designers</div>
          </div>
          <div className="divide-y divide-white/5">
            {[
              ['Hidden costs & frequent budget overruns', '100% transparent pricing & locked estimates'],
              ['Delays and unpredictable timelines', 'Strict adherence to delivery schedules'],
              ['Compromised material quality', 'Premium, certified materials only'],
              ['Subcontracted, unsupervised labor', 'In-house expert team & daily supervision'],
              ['Stressful process for homeowners', 'Hassle-free, turnkey experience']
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-2 text-xs sm:text-sm">
                <div className="p-4 sm:p-6 text-white/50 bg-white/5 flex items-center justify-center text-center">
                  <span className="line-through">{row[0]}</span>
                </div>
                <div className="p-4 sm:p-6 text-white flex items-center justify-center text-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-gold flex-shrink-0 hidden sm:block"/>
                  <span>{row[1]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
