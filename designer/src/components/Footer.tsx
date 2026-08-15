import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-transparent text-white/60 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border-2 border-brand-gold flex items-center justify-center text-brand-gold font-serif text-xl font-bold">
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
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Building premium homes and crafting luxurious interiors with unparalleled quality and trust in Mysuru.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/40 hover:text-brand-gold transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/40 hover:text-brand-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/40 hover:text-brand-gold transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Projects', 'Process', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-brand-gold transition-colors flex items-center gap-2 text-sm">
                    <span className="w-1 h-1 rounded-full bg-brand-gold"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['House Construction', 'Interior Design', 'Architectural Planning', 'Home Renovation', 'Commercial Building'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-white/60 hover:text-brand-gold transition-colors flex items-center gap-2 text-sm">
                    <span className="w-1 h-1 rounded-full bg-brand-gold"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-gold shrink-0 mt-1" size={18} />
                <span className="text-white/60 text-sm">
                  2nd Main Road, 12th Cross Rd,<br />
                  Jayanagar, Kuvempu Nagara,<br />
                  Mysuru, Karnataka 570014
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-gold shrink-0" size={18} />
                <a href="tel:+919036144920" className="text-white/60 text-sm hover:text-white transition-colors">
                  +91 90361 44920
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-gold shrink-0" size={18} />
                <a href="mailto:info@dreamhomemysuru.com" className="text-white/60 text-sm hover:text-white transition-colors">
                  info@dreamhomemysuru.com
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Business Hours</h4>
            <ul className="space-y-4">
              <li className="flex flex-col gap-1 text-sm border-b border-white/10 pb-2">
                <span className="text-white/60">Monday - Saturday</span>
                <span className="text-brand-gold font-medium">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex flex-col gap-1 text-sm">
                <span className="text-white/60">Sunday</span>
                <span className="text-brand-gold font-medium">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} DREAM HOME DESIGNERS AND CONSTRUCTIONS (R). All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
