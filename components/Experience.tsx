
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="solutions" className="py-24 bg-neutral-950 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-emerald-500 font-semibold tracking-widest uppercase text-xs mb-4 block">The Experience</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">Living in Harmony with Technology</h2>
          <p className="text-neutral-400 text-lg mb-10 leading-relaxed font-light">
            SmartHome is more than just connected gadgets. It's an intelligent ecosystem that learns your habits and adjusts your environment to ensure maximum comfort and efficiency.
          </p>

          <ul className="space-y-6">
            {[
              { title: 'Predictive Automation', desc: 'Lights and climate adjust before you even enter the room.' },
              { title: 'Proactive Security', desc: 'AI-driven threat detection that alerts you to unusual activity.' },
              { title: 'Adaptive Energy', desc: 'Smart power management that saves up to 30% on utility bills.' }
            ].map((item, i) => (
              <li key={i} className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle2 className="text-emerald-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-xl mb-1">{item.title}</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-emerald-500/5 blur-3xl rounded-full"></div>
          <img
            src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1000"
            alt="Smart Living Experience"
            className="rounded-3xl shadow-2xl relative z-10 border border-neutral-800"
          />
          <div className="absolute -bottom-8 -left-8 bg-neutral-900 border border-neutral-800 p-6 rounded-2xl z-20 hidden md:block max-w-xs shadow-xl">
             <p className="text-emerald-500 text-3xl font-bold mb-1">98%</p>
             <p className="text-white text-sm font-medium">Customer Satisfaction</p>
             <p className="text-neutral-500 text-xs mt-2">Based on our 2024 annual performance review of 10,000+ households.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
