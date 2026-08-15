import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Process', href: '#process' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-blue/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent border-b border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" aria-label="Dream Home Designers Home">
            <div className="w-10 h-10 border-2 border-brand-gold flex items-center justify-center text-brand-gold font-serif text-xl font-bold group-hover:bg-brand-gold group-hover:text-brand-blue transition-colors">
              DH
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-lg tracking-tight uppercase text-white">
                DREAM HOME
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-brand-gold mt-1">
                Designers & Constructions
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-widest text-white/70 hover:text-brand-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+919036144920"
              className="flex items-center gap-2 bg-brand-gold text-brand-blue px-6 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              <Phone size={16} />
              <span>Call Now</span>
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-white hover:text-brand-gold"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-blue shadow-xl border-t border-white/10 md:hidden"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white/80 text-xs uppercase tracking-widest py-2 border-b border-white/5 hover:text-brand-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:+919036144920"
                className="flex items-center justify-center gap-2 bg-brand-gold text-brand-blue px-5 py-3 rounded-sm text-xs uppercase tracking-wider font-bold mt-4"
              >
                <Phone size={16} />
                <span>+91 90361 44920</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
