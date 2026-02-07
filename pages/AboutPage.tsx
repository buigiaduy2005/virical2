
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Zap, Heart, Leaf, ArrowRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/80 to-black z-10"></div>
          <div className="absolute inset-0 bg-emerald-500/5 blur-[120px] rounded-full -top-1/2 -left-1/4"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tight">About Us</h1>
            <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl mx-auto">
              Building smarter living experiences for the future, one home at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Our Story</h2>
            <div className="space-y-6 text-neutral-400 text-lg font-light leading-relaxed">
              <p>
                Founded in 2018, SmartHome Elite began with a simple observation: technology was advancing rapidly, but our homes remained largely static and disconnected.
              </p>
              <p>
                What started as a small team of engineers in a garage has grown into a global leader in home automation. We set out to create an ecosystem that doesn't just "connect" devices, but truly understands the rhythm of daily life.
              </p>
              <p>
                Today, we serve thousands of households worldwide, providing security, comfort, and efficiency through a single, elegant interface.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-800">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Office Culture" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ y: -10 }}
            className="p-12 rounded-[2.5rem] bg-neutral-900 border border-neutral-800 flex flex-col items-center text-center group transition-all duration-500"
          >
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-8 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
              <Eye size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-neutral-400 font-light leading-relaxed">
              To define the next era of human-centric living, where technology is invisible, intuitive, and universally accessible.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="p-12 rounded-[2.5rem] bg-neutral-900 border border-neutral-800 flex flex-col items-center text-center group transition-all duration-500"
          >
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-8 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-neutral-400 font-light leading-relaxed">
              To empower every individual with seamless control over their environment, enhancing safety, energy efficiency, and peace of mind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Values</h2>
            <p className="text-neutral-500">The principles that guide every decision we make.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Security First', desc: 'Privacy and data protection are at the core of our engineering.' },
              { icon: Zap, title: 'Innovation', desc: 'Constantly pushing the boundaries of what home automation can do.' },
              { icon: Heart, title: 'Simplicity', desc: 'Complexity is for us to handle, ease of use is for you to enjoy.' },
              { icon: Leaf, title: 'Sustainability', desc: 'Using technology to reduce waste and optimize energy consumption.' }
            ].map((value, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 hover:border-emerald-500/30 transition-colors">
                <value.icon className="text-emerald-500 mb-6" size={28} />
                <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 border-t border-neutral-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Why Choose Us</h2>
          <div className="space-y-12">
            {[
              { title: 'Trusted Technology', desc: 'Over 5 million devices installed with a 99.9% uptime guarantee across our cloud services.' },
              { title: 'Seamless Integration', desc: 'Our platform works with 1,000+ third-party devices, making us the most open ecosystem on the market.' },
              { title: 'User-Focused Design', desc: 'Every button, every screen, and every interaction is designed for maximum clarity.' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-12 pb-12 border-b border-neutral-900 last:border-0">
                <span className="text-emerald-500 font-mono text-xl">0{idx + 1}</span>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                  <p className="text-neutral-400 font-light text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-emerald-500 rounded-[3rem] p-12 md:p-20 text-black text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-700"></div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">Join Us in Building Smarter Homes</h2>
            <p className="text-black/70 text-lg mb-10 max-w-xl mx-auto font-medium relative z-10">
              We are always looking for passionate people to join our mission. Or just reach out to see how we can help your home.
            </p>
            <button className="px-10 py-5 bg-black text-white font-bold rounded-full transition-all text-lg hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto relative z-10">
              Contact Us <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
