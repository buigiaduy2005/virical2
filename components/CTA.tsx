
import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-emerald-500 opacity-[0.03]"></div>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-900 border border-neutral-800 rounded-[3rem] p-12 md:p-20 shadow-2xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Build Your Smart Home Today</h2>
          <p className="text-neutral-400 text-lg mb-10 font-light max-w-xl mx-auto">
            Ready to upgrade your lifestyle? Join thousands of happy homeowners who have revolutionized their living space with SmartHome.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-full transition-all text-lg shadow-lg shadow-emerald-500/20">
              Get Free Consultation
            </button>
            <button className="px-10 py-5 border border-neutral-700 hover:border-white text-white font-medium rounded-full transition-all text-lg">
              Contact Sales
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
