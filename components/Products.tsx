
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { PageType } from '../types';
import ProductCard from './ProductCard';

interface ProductsProps {
  onNavigate: (page: PageType) => void;
}

const Products: React.FC<ProductsProps> = ({ onNavigate }) => {
  return (
    <section id="products" className="py-24 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Products</h2>
            <p className="text-neutral-500 max-w-xl">Curated selection of our best-selling smart devices.</p>
          </div>
          <button 
            onClick={() => onNavigate('products')}
            className="flex items-center gap-2 text-white hover:text-emerald-500 transition-colors font-medium group"
          >
            View All Products <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
