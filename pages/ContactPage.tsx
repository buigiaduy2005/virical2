
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin,
  Loader2,
  CheckCircle
} from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 2000);
  };

  const contactInfo = [
    { icon: MapPin, title: 'Address', detail: '123 Smart Way, Silicon Valley, CA 94043' },
    { icon: Phone, title: 'Phone', detail: '+1 (555) 000-1234' },
    { icon: Mail, title: 'Email', detail: 'hello@smarthome-elite.com' },
    { icon: Clock, title: 'Working Hours', detail: 'Mon - Fri: 9:00 AM - 6:00 PM' },
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Let's connect and build smarter homes together. Our team of experts is ready to help you transform your space.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
              <div className="space-y-8">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-12 h-12 bg-neutral-900 rounded-xl flex items-center justify-center text-emerald-500 border border-neutral-800 group-hover:border-emerald-500/50 transition-colors">
                      <info.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-neutral-400 text-xs uppercase tracking-widest mb-1">{info.title}</h4>
                      <p className="text-white text-lg font-light">{info.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-neutral-900">
              <h4 className="text-neutral-400 text-xs uppercase tracking-widest mb-6">Follow Us</h4>
              <div className="flex gap-4">
                {[Twitter, Instagram, Facebook, Linkedin].map((Icon, i) => (
                  <a 
                    key={i} 
                    href="#" 
                    className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400 hover:text-emerald-500 hover:border-emerald-500 transition-all"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-neutral-950 border border-neutral-900 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
          >
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle size={48} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-neutral-400">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
                <button 
                  onClick={() => setFormState('idle')}
                  className="px-8 py-3 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-500 uppercase tracking-widest pl-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Jane Doe"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-500 uppercase tracking-widest pl-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="jane@example.com"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-neutral-500 uppercase tracking-widest pl-1">Subject</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Project Inquiry"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-neutral-500 uppercase tracking-widest pl-1">Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="Tell us about your smart home vision..."
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  disabled={formState === 'loading'}
                  className="w-full py-5 bg-emerald-500 text-black font-bold rounded-2xl transition-all hover:bg-emerald-600 active:scale-[0.98] flex items-center justify-center gap-3 text-lg disabled:opacity-50"
                >
                  {formState === 'loading' ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Map Section - Simplified Static Mockup */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="w-full h-[500px] bg-neutral-900 rounded-[3rem] border border-neutral-800 overflow-hidden relative group">
             {/* Map Mockup Background */}
             <div className="absolute inset-0 grayscale opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" 
                  alt="Location Map" 
                  className="w-full h-full object-cover"
                />
             </div>
             {/* Map Overlay for Dark Theme */}
             <div className="absolute inset-0 bg-emerald-950/10 pointer-events-none"></div>
             {/* Map Pin Mockup */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative">
                   <div className="w-12 h-12 bg-emerald-500 rounded-full animate-ping absolute inset-0 opacity-20"></div>
                   <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-black shadow-2xl relative">
                      <MapPin size={28} />
                   </div>
                </div>
             </div>
             {/* Map Label */}
             <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-md border border-neutral-800 p-6 rounded-2xl max-w-xs transition-transform duration-500 group-hover:-translate-y-2">
                <h4 className="text-white font-bold mb-1">Our HQ</h4>
                <p className="text-neutral-400 text-sm">Visit us for a demo in our interactive showroom.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center py-20 bg-gradient-to-br from-neutral-900 to-black rounded-[3rem] border border-neutral-800 relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full"></div>
          <div className="relative z-10">
             <h2 className="text-3xl md:text-5xl font-bold mb-6">Need a smart home consultation?</h2>
             <p className="text-neutral-400 mb-10 max-w-lg mx-auto font-light">
               Schedule a private session with our automation architects to design your perfect ecosystem.
             </p>
             <button className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-all active:scale-95">
               Get Consultation
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
