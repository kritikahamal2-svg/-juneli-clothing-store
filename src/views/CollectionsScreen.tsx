import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, ChevronDown, Check, RotateCcw } from 'lucide-react';
import { Product } from '../types';

interface CollectionsScreenProps {
  products: Product[];
  initialCategory?: string;
  onSelectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

export const CollectionsScreen: React.FC<CollectionsScreenProps> = ({
  products,
  initialCategory,
  onSelectProduct,
  onQuickAdd
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Pieces' },
    { id: 'outerwear', label: 'Outerwear' },
    { id: 'dresses', label: 'Dresses' },
    { id: 'tops', label: 'Tops' },
    { id: 'trousers', label: 'Trousers' },
    { id: 'knitwear', label: 'Knitwear' },
    { id: 'skirts', label: 'Skirts' },
    { id: 'shoes', label: 'Footwear' }
  ];

  const sizes = ['all', 'XS', 'S', 'M', 'L'];
  const colors = [
    { id: 'all', label: 'All Colors' },
    { id: 'ivory', label: 'Ivory / Sand', hex: '#F9F8F3' },
    { id: 'charcoal', label: 'Charcoal / Noir', hex: '#1A1A1A' },
    { id: 'burgundy', label: 'Burgundy', hex: '#4A0E0E' },
    { id: 'grey', label: 'Soft Grey', hex: '#E5E5E5' }
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category filter
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
          return false;
        }
        // Size filter
        if (selectedSize !== 'all' && !product.sizes.includes(selectedSize)) {
          return false;
        }
        // Color filter
        if (selectedColor !== 'all') {
          const match = product.colors.some((c) =>
            c.name.toLowerCase().includes(selectedColor)
          );
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0; // featured default
      });
  }, [products, selectedCategory, selectedSize, selectedColor, sortBy]);

  const hasActiveFilters = selectedCategory !== 'all' || selectedSize !== 'all' || selectedColor !== 'all';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header (Matches Image 4 Collection Header) */}
      <div className="space-y-3 border-b border-[#E5E5E5] pb-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#4A0E0E]">
              Autumn / Winter 2024
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#1A1A1A] mt-1 tracking-tight">
              {selectedCategory === 'all'
                ? 'Full Collection'
                : categories.find((c) => c.id === selectedCategory)?.label}
            </h1>
          </div>
          <span className="text-xs text-[#5F5E5E] tracking-widest uppercase mt-2 sm:mt-0 font-medium">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'Garment' : 'Garments'}
          </span>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pt-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#1A1A1A] text-[#F9F8F3]'
                  : 'bg-[#EEEEEE] text-[#1A1A1A] hover:bg-[#E5E5E5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-[#E5E5E5] text-xs">
        {/* Left Filter Triggers */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          <button
            onClick={() => setFilterMenuOpen(!filterMenuOpen)}
            className="flex items-center space-x-2 font-semibold uppercase tracking-wider text-[#1A1A1A] hover:text-[#4A0E0E]"
          >
            <SlidersHorizontal size={14} />
            <span>Refine Filters</span>
            <ChevronDown size={14} className={`transition-transform ${filterMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Size Quick Select */}
          <div className="hidden sm:flex items-center space-x-1.5">
            <span className="text-[#5F5E5E] uppercase tracking-wider">Size:</span>
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors ${
                  selectedSize === s
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white border border-[#E5E5E5] text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>

          {/* Color Quick Select */}
          <div className="hidden md:flex items-center space-x-2">
            <span className="text-[#5F5E5E] uppercase tracking-wider">Color:</span>
            {colors.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedColor(c.id)}
                title={c.label}
                className={`px-2 py-1 text-[11px] font-medium transition-colors ${
                  selectedColor === c.id
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-white border border-[#E5E5E5] text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center space-x-1 text-[#4A0E0E] hover:underline font-semibold"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-[#5F5E5E] uppercase tracking-wider">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-[#E5E5E5] px-3 py-1.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
          >
            <option value="featured">Featured Atelier</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* Expanded Filter Panel for Mobile or Detailed refinement */}
      {filterMenuOpen && (
        <div className="p-6 bg-white border border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fadeIn">
          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs text-[#1A1A1A] mb-3">
              Categories
            </h4>
            <div className="space-y-2">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center space-x-2 text-xs text-[#5F5E5E] cursor-pointer">
                  <input
                    type="radio"
                    name="category-radio"
                    checked={selectedCategory === cat.id}
                    onChange={() => setSelectedCategory(cat.id)}
                    className="accent-[#1A1A1A]"
                  />
                  <span>{cat.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs text-[#1A1A1A] mb-3">
              Garment Sizes
            </h4>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-3 py-1.5 text-xs font-semibold uppercase ${
                    selectedSize === s
                      ? 'bg-[#1A1A1A] text-white'
                      : 'bg-[#EEEEEE] hover:bg-[#E5E5E5]'
                  }`}
                >
                  {s === 'all' ? 'All Sizes' : s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-xs text-[#1A1A1A] mb-3">
              Color Palette
            </h4>
            <div className="space-y-2">
              {colors.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedColor(c.id)}
                  className={`flex items-center space-x-2 w-full text-left text-xs py-1 px-2 ${
                    selectedColor === c.id ? 'bg-[#EEEEEE] font-semibold' : 'text-[#5F5E5E]'
                  }`}
                >
                  {c.hex && (
                    <span
                      className="w-3.5 h-3.5 border border-black/30"
                      style={{ backgroundColor: c.hex }}
                    />
                  )}
                  <span>{c.label}</span>
                  {selectedColor === c.id && <Check size={12} className="ml-auto text-[#4A0E0E]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Products Grid (Matches Image 4 grid layout) */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <p className="font-serif text-2xl text-[#1A1A1A]">No garments match your current filters</p>
          <p className="text-xs text-[#5F5E5E]">Try resetting your selected size, color, or category.</p>
          <button
            onClick={resetFilters}
            className="px-6 py-2.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col justify-between">
              {/* Product Image Container */}
              <div
                onClick={() => onSelectProduct(product.id)}
                className="relative aspect-[3/4] bg-[#EEEEEE] overflow-hidden cursor-pointer mb-4"
              >
                <img
                  src={product.mainImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
                />
                {product.hoverImage && (
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} alternate view`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                )}

                {/* Badge */}
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-semibold px-2 py-1">
                    New In
                  </span>
                )}

                {/* Quick Add overlay button */}
                <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    className="w-full bg-[#1A1A1A] text-[#F9F8F3] py-2.5 text-[11px] font-semibold uppercase tracking-widest hover:bg-[#4A0E0E] transition-colors shadow-md"
                  >
                    Quick Add • ${product.price}
                  </button>
                </div>
              </div>

              {/* Product Metadata */}
              <div className="space-y-1">
                <span className="text-[11px] uppercase tracking-widest text-[#5F5E5E]">
                  {product.categoryLabel}
                </span>
                <h3
                  onClick={() => onSelectProduct(product.id)}
                  className="font-serif text-lg text-[#1A1A1A] hover:text-[#4A0E0E] transition-colors cursor-pointer"
                >
                  {product.name}
                </h3>
                <p className="text-sm font-medium text-[#1A1A1A]">${product.price}</p>

                {/* Color swatches */}
                <div className="flex items-center space-x-1.5 pt-2">
                  {product.colors.map((c) => (
                    <span
                      key={c.name}
                      title={c.name}
                      className={`w-3.5 h-3.5 border ${c.borderClass || 'border-[#1A1A1A]/30'} ${c.bgClass}`}
                    />
                  ))}
                  <span className="text-[10px] text-[#5F5E5E] pl-1 font-medium">
                    {product.colors.length} {product.colors.length === 1 ? 'Color' : 'Colors'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
