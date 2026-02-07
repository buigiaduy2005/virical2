
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  ShieldCheck, 
  Zap, 
  Briefcase, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Wifi, 
  Maximize 
} from 'lucide-react';

const CATEGORIES = [
  { icon: Home, title: 'Smart Living', desc: 'Seamless automation for your daily household routines.' },
  { icon: ShieldCheck, title: 'Home Security', desc: 'Advanced protection with AI-driven surveillance.' },
  { icon: Zap, title: 'Energy Management', desc: 'Efficiency optimized to reduce your footprint and costs.' },
  { icon: Briefcase, title: 'Smart Office', desc: 'Productivity-focused lighting and climate control.' },
];

const DETAILED_SOLUTIONS = [
  {
    title: 'Adaptive Lighting Ecosystem',
    desc: 'Transform your environment with lighting that syncs with your circadian rhythm and activities.',
    benefits: [
      'Automated scene transitions based on time of day.',
      'Integration with occupancy sensors for zero-touch control.',
      'Color temperature adjustment to enhance focus or relaxation.'
    ],
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200',
    reversed: false
  },
  {
    title: 'Fortress-Grade Protection',
    desc: 'Uncompromising security that integrates biometric access with real-time 4K surveillance.',
    benefits: [
      'End-to-end encrypted video storage and streaming.',
      'Smart perimeter alerts with human/vehicle differentiation.',
      'Seamless multi-factor authentication for entry points.'
    ],
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&q=80&w=1200',
    reversed: true
  },
  {
    title: 'Intelligent Climate Control',
    desc: 'Precision thermal management that learns your preferences and optimizes for energy savings.',
    benefits: [
      'Multi-zone sensing for uniform comfort throughout the house.',
      'Predictive heating and cooling based on weather forecasts.',
      'Remote management and detailed energy consumption reports.'
    ],
    image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&q=80&w=1200',
    reversed: false
  }
];

const SCENARIOS = [
  {
    title: 'Smart Apartment',
    desc: 'Compact efficiency for urban dwellers.',
    image: 'https://images.unsplash.com/photo-1536376074432-cd29f0524f4d?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Modern Villa',
    desc: 'Comprehensive systems for expansive estates.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Innovative Office',
    desc: 'Smart solutions for modern productivity.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
  }
];

const WHY_OUR_SOLUTIONS = [
  { icon: Lock, title: 'Secure by Design', desc: 'Hardware-level encryption for every packet sent.' },
  { icon: Wifi, title: 'Easy Integration', desc: 'Compatible with over 1,000+ smart device brands.' },
  { icon: Maximize, title: 'Scalable System', desc: 'Start with one room, expand to the entire home.' },
  { icon: CheckCircle2, title: 'User-Friendly', desc: 'An interface designed for all generations.' }
];

const SolutionsPage: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/80 to-black z-10"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tight">Smart Home Solutions</h1>
            <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl leading-relaxed">
              Tailored solutions for every modern living space. We integrate technology into your architecture.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] bg-neutral-900 border border-neutral-800 hover:border-emerald-500/30 transition-all group"
            >
              <div className="w-14 h-14 bg-neutral-800 rounded-2xl flex items-center justify-center text-neutral-400 mb-8 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                <cat.icon size={30} />
              </div>
              <h3 className="text-xl font-bold mb-4">{cat.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Detailed Solutions */}
      {DETAILED_SOLUTIONS.map((solution, idx) => (
        <section key={idx} className={`py-24 px-6 ${idx % 2 === 0 ? 'bg-neutral-950' : 'bg-black'}`}>
          <div className={`max-w-7xl mx-auto flex flex-col ${solution.reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 lg:gap-24 items-center`}>
            <motion.div 
              initial={{ opacity: 0, x: solution.reversed ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-8">{solution.title}</h2>
              <p className="text-neutral-400 text-lg mb-8 leading-relaxed font-light">{solution.desc}</p>
              <ul className="space-y-4 mb-10">
                {solution.benefits.map((benefit, bIdx) => (
                  <li key={bIdx} className="flex gap-4 items-start">
                    <CheckCircle2 className="text-emerald-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-neutral-300 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
              <button className="flex items-center gap-2 px-8 py-3 border border-neutral-800 hover:border-emerald-500 text-white rounded-full transition-all group">
                Learn More <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div className="aspect-video rounded-[2rem] overflow-hidden border border-neutral-800 shadow-2xl">
                <img src={solution.image} alt={solution.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Use Case Scenarios */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Tailored Scenarios</h2>
            <p className="text-neutral-500">Discover how our solutions adapt to different environments.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SCENARIOS.map((scenario, idx) => (
              <div key={idx} className="group relative rounded-[2rem] overflow-hidden aspect-[4/5] border border-neutral-800">
                <img src={scenario.image} alt={scenario.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h4 className="text-2xl font-bold mb-2">{scenario.title}</h4>
                  <p className="text-neutral-300 text-sm">{scenario.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Solutions Grid */}
      <section className="py-24 px-6 bg-neutral-950 border-y border-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {WHY_OUR_SOLUTIONS.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <item.icon className="text-emerald-500 mb-6" size={32} />
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-neutral-500 text-sm leading-relaxed max-w-[200px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto py-20 rounded-[3.5rem] bg-gradient-to-br from-neutral-900 to-black border border-neutral-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Find the right smart solution</h2>
            <p className="text-neutral-400 text-lg mb-12 max-w-xl mx-auto font-light leading-relaxed">
              Our experts are ready to help you design the perfect ecosystem for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-emerald-500 text-black font-bold rounded-full hover:bg-emerald-600 transition-all text-lg shadow-xl shadow-emerald-500/10">
                Get Consultation
              </button>
              <button className="px-10 py-5 border border-neutral-700 text-white font-medium rounded-full hover:border-white transition-all text-lg">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;
