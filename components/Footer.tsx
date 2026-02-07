
import React from 'react';
import { Instagram, Twitter, Facebook, Youtube, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-neutral-900 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg"></div>
              <span className="text-white">SmartHome</span>
            </a>
            <p className="text-neutral-500 text-sm font-light max-w-xs leading-relaxed">
              Pioneering the future of domestic intelligence since 2018. We create products that seamlessly integrate into your life.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Instagram, Facebook, Youtube, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-neutral-500 hover:text-emerald-500 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Products</h4>
            <ul className="space-y-4">
              {['Smart Hubs', 'Security', 'Lighting', 'Climate Control', 'Appliances'].map((item) => (
                <li key={item}><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Privacy Policy', 'Terms of Service', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Installation Guide', 'Community', 'Warranty', 'Returns'].map((item) => (
                <li key={item}><a href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <p>© 2024 SmartHome Systems Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-neutral-400">Cookie Policy</a>
            <a href="#" className="hover:text-neutral-400">Security Disclosure</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
