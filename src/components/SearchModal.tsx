import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (productId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct
}) => {
  const [query, setQuery] = useState('');

  const quickTags = ['Blazer', 'Cashmere', 'Silk Dress', 'Trousers', 'Linen Skirt', 'Poplin Shirt'];

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.categoryLabel.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower) ||
        p.colors.some((c) => c.name.toLowerCase().includes(lower))
    );
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onClose} />

      <div className="relative min-h-screen flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24">
        <div className="relative bg-[#F9F8F3] border border-[#E5E5E5] w-full max-w-3xl shadow-2xl p-6 sm:p-8">
          {/* Header & Search Input */}
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5]">
            <div className="flex items-center flex-1 space-x-3">
              <Search size={22} className="text-[#1A1A1A]" />
              <input
                id="site-search-input"
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search collection, fabric, silhouette..."
                className="w-full bg-transparent font-serif text-xl sm:text-2xl text-[#1A1A1A] placeholder-[#888] focus:outline-none"
              />
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#5F5E5E] hover:text-[#1A1A1A] transition-colors ml-4"
              aria-label="Close search"
            >
              <X size={22} />
            </button>
          </div>

          {/* Quick Filter Tags */}
          <div className="pt-4 pb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-[#5F5E5E] mr-1">Suggested:</span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-3 py-1 bg-[#EEEEEE] hover:bg-[#E5E5E5] text-xs text-[#1A1A1A] font-medium transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results Area */}
          <div className="max-h-[60vh] overflow-y-auto pr-1">
            {query.trim() === '' ? (
              <div className="py-8 text-center text-[#5F5E5E] text-xs tracking-wider uppercase">
                Type keywords above to search our latest seasonal collections
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-12 text-center text-[#5F5E5E]">
                <p className="font-serif text-lg text-[#1A1A1A]">No matches found for "{query}"</p>
                <p className="text-xs mt-1">Please try searching for "Blazer", "Silk", "Trousers", or "Cashmere".</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product.id);
                      onClose();
                    }}
                    className="flex space-x-4 p-3 bg-white border border-[#E5E5E5] hover:border-[#1A1A1A] text-left transition-all group"
                  >
                    <div className="w-16 h-20 bg-[#EEEEEE] shrink-0 overflow-hidden">
                      <img
                        src={product.mainImage}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#5F5E5E]">
                          {product.categoryLabel}
                        </span>
                        <h4 className="font-serif text-sm text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors leading-snug">
                          {product.name}
                        </h4>
                      </div>
                      <div className="flex justify-between items-center text-xs font-semibold text-[#1A1A1A] mt-2">
                        <span>${product.price}</span>
                        <ArrowRight size={14} className="text-[#5F5E5E] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
