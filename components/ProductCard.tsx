
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative">
      <div className="aspect-square overflow-hidden rounded-3xl bg-neutral-900 mb-4 border border-neutral-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="px-6 py-2 bg-white text-black text-sm font-semibold rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all">
            View Details
          </button>
        </div>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-white group-hover:text-emerald-500 transition-colors">{product.name}</h3>
          <p className="text-sm text-neutral-500">{product.description}</p>
          <div className="mt-1 flex gap-2">
             <span className="text-[10px] px-1.5 py-0.5 bg-neutral-800 text-neutral-400 rounded uppercase tracking-wider">{product.connectivity}</span>
          </div>
        </div>
        <span className="text-emerald-500 font-medium">{product.price}</span>
      </div>
    </div>
  );
};

export default ProductCard;
