import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-brand-dark relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 -left-24 w-72 h-72 bg-brand-blue/10 rounded-full blur-2xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-brand-gold"></span>
            <span className="text-brand-gold text-xs uppercase tracking-widest font-semibold">Get In Touch</span>
            <span className="h-[1px] w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif leading-[1.1] text-white">
            Let's Build Your <span className="text-brand-gold italic font-medium">Dream</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Contact Information</h3>
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              Ready to start your project? Contact us today for a free consultation and let's discuss how we can bring your vision to life.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="text-brand-gold mt-1 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wider">Our Location</h4>
                  <p className="text-white/60 text-sm mt-1">
                    2nd Main Road, 12th Cross Rd,<br />
                    Jayanagar, Kuvempu Nagara,<br />
                    Mysuru, Karnataka 570014
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-brand-gold mt-1 flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wider">Phone Number</h4>
                  <a href="tel:+919036144920" className="text-white/60 text-sm mt-1 block hover:text-brand-gold transition-colors">
                    +91 90361 44920
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-brand-gold mt-1 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm uppercase tracking-wider">Email Address</h4>
                  <a href="mailto:info@dreamhomemysuru.com" className="text-white/60 text-sm mt-1 block hover:text-brand-gold transition-colors">
                    info@dreamhomemysuru.com
                  </a>
                </div>
              </div>
            </div>

            {/* Map Placeholder/Embed */}
            <div className="w-full h-64 border border-white/10 rounded-sm overflow-hidden relative">
              {/* Replace with actual iframe if required, using a generic map image as placeholder for aesthetics */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3898.303862217983!2d76.6218!3d12.2882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf70000000001%3A0x1234567890abcdef!2sKuvempu%20Nagara%2C%20Mysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
                className="opacity-70 mix-blend-luminosity hover:opacity-100 hover:mix-blend-normal transition-all duration-500"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 p-8 md:p-10 rounded-sm border border-white/10"
          >
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Send us a Message</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white focus:border-brand-gold focus:outline-none transition-colors"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white focus:border-brand-gold focus:outline-none transition-colors"
                    placeholder="+91 00000 00000"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Service Required</label>
                <select
                  id="service"
                  className="w-full px-4 py-3 rounded-sm bg-[#0D253F] border border-white/10 text-white focus:border-brand-gold focus:outline-none transition-colors"
                  required
                >
                  <option>House Construction</option>
                  <option>Villa Construction</option>
                  <option>Interior Design</option>
                  <option>Home Renovation</option>
                  <option>Other Services</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Your Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-sm bg-white/5 border border-white/10 text-white focus:border-brand-gold focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-gold text-brand-blue hover:bg-white py-4 rounded-sm font-bold text-xs uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Send Request</span>
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
