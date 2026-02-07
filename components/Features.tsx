
import React from 'react';
import { motion } from 'framer-motion';
import { FEATURES, IconMap } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-neutral-950 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Innovation in Every Detail</h2>
          <p className="text-neutral-500 max-w-xl mx-auto">Our features are designed with one goal in mind: making your life effortless and your home more secure.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => {
            const IconComponent = IconMap[feature.icon];
            return (
              <motion.div
                key={feature.id}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 group hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-neutral-800 rounded-2xl flex items-center justify-center mb-6 text-neutral-400 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                  {IconComponent && <IconComponent size={30} />}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
