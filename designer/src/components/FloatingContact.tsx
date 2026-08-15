import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';

export function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col gap-4">
      <motion.a
        href="tel:+919036144920"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
        className="bg-brand-gold text-brand-blue p-4 rounded-full shadow-2xl hover:bg-white hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group relative"
        aria-label="Call Us"
      >
        <Phone size={24} />
      </motion.a>
      <motion.a
        href="https://wa.me/919036144920"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
        <div className="absolute inset-0 rounded-full border-2 border-green-500 opacity-0 group-hover:animate-ping"></div>
        <div className="absolute inset-0 rounded-full border-2 border-green-400 animate-ping opacity-20"></div>
      </motion.a>
    </div>
  );
}
