
import React from 'react';
import { CATEGORIES, CONNECTIVITY_OPTIONS } from '../constants';

interface FilterSidebarProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedConnectivity: string[];
  setSelectedConnectivity: (connectivity: string[]) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedConnectivity,
  setSelectedConnectivity,
}) => {
  const toggleConnectivity = (val: string) => {
    if (selectedConnectivity.includes(val)) {
      setSelectedConnectivity(selectedConnectivity.filter(c => c !== val));
    } else {
      setSelectedConnectivity([...selectedConnectivity, val]);
    }
  };

  return (
    <aside className="space-y-12">
      {/* Categories */}
      <div>
        <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Categories</h4>
        <ul className="space-y-4">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`text-sm transition-colors ${
                  selectedCategory === cat ? 'text-emerald-500 font-semibold' : 'text-neutral-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Connectivity */}
      <div>
        <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Connectivity</h4>
        <div className="space-y-4">
          {CONNECTIVITY_OPTIONS.map((option) => (
            <label key={option} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedConnectivity.includes(option)}
                onChange={() => toggleConnectivity(option)}
                className="hidden"
              />
              <div className={`w-5 h-5 border rounded flex items-center justify-center transition-all ${
                selectedConnectivity.includes(option) ? 'bg-emerald-500 border-emerald-500' : 'border-neutral-700 group-hover:border-neutral-500'
              }`}>
                {selectedConnectivity.includes(option) && (
                  <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className={`text-sm transition-colors ${
                selectedConnectivity.includes(option) ? 'text-white' : 'text-neutral-500'
              }`}>{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range - Decorative for UI */}
      <div>
        <h4 className="text-white font-semibold mb-6 uppercase tracking-widest text-xs">Price Range</h4>
        <div className="px-1">
           <div className="h-1 bg-neutral-800 rounded-full relative">
              <div className="absolute left-0 right-1/4 h-full bg-emerald-500 rounded-full"></div>
              <div className="absolute top-1/2 -translate-y-1/2 left-0 w-3 h-3 bg-white rounded-full shadow"></div>
              <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-3 h-3 bg-white rounded-full shadow"></div>
           </div>
           <div className="flex justify-between mt-4 text-xs text-neutral-500 font-mono">
              <span>$0</span>
              <span>$500</span>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
