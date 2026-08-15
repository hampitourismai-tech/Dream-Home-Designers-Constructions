import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it take to construct a residential home in Mysuru?',
    answer: 'The timeline depends on the size and complexity of the project. On average, a standard residential home in Mysuru takes between 8 to 12 months from planning to final handover.'
  },
  {
    question: 'Do you handle MUDA / Corporation building plan approvals?',
    answer: 'Yes, we provide end-to-end services. Our team assists with all necessary legal and regulatory approvals from MUDA, City Corporation, and other relevant authorities before starting construction.'
  },
  {
    question: 'What is the construction cost per square foot?',
    answer: 'Our construction packages start from ₹1,800 to ₹2,500+ per sq.ft depending on the materials and finishing choices (Standard, Premium, or Luxury). We provide a detailed, transparent estimate before starting.'
  },
  {
    question: 'Can you work with my existing interior design ideas?',
    answer: 'Absolutely. Our design team is highly collaborative and will work closely with you to refine your ideas and integrate them seamlessly into the final execution.'
  },
  {
    question: 'Are you legally registered and insured?',
    answer: 'Yes, DREAM HOME DESIGNERS AND CONSTRUCTIONS (R) is a fully registered and compliant entity, ensuring all safety and regulatory standards are met during construction.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-brand-blue border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-brand-gold"></span>
            <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">Got Questions?</span>
            <span className="h-[1px] w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] text-white">
            Frequently Asked <span className="text-brand-gold italic font-medium">Questions</span>
          </h2>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/5 border border-white/5 rounded-sm overflow-hidden hover:border-brand-gold/30 transition-colors"
            >
              <button
                 onClick={() => setOpenIndex(openIndex === index ? null : index)}
                 aria-expanded={openIndex === index}
                 aria-controls={`faq-answer-${index}`}
                 id={`faq-question-${index}`}
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
              >
                <span className="font-bold text-white text-sm uppercase tracking-wider pr-8">{faq.question}</span>
                <ChevronDown
                  className={`text-brand-gold transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-white/60 mb-6">Have more questions? We are here to help.</p>
          <a
            href="#contact"
            className="inline-block bg-brand-gold text-brand-blue px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-wider hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl"
          >
            Contact Our Support Team
          </a>
        </div>
      </div>
    </section>
  );
}
