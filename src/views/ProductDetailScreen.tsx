import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Check, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Product, ProductColor, Screen } from '../types';

interface ProductDetailScreenProps {
  product: Product;
  allProducts: Product[];
  onAddToCart: (product: Product, color: ProductColor, size: string) => void;
  onSelectProduct: (productId: string) => void;
  onNavigate: (screen: Screen) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  allProducts,
  onAddToCart,
  onSelectProduct,
  onNavigate,
  onOpenSizeGuide
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.availableSizes[0] || product.sizes[0]);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [fabricOpen, setFabricOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);

  const images = product.galleryImages && product.galleryImages.length > 0
    ? product.galleryImages
    : [product.mainImage];

  // Complete the look products
  const completeLookProducts = (product.completeLookIds || [])
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#5F5E5E]">
        <button onClick={() => onNavigate('home')} className="hover:text-[#1A1A1A]">
          Home
        </button>
        <ChevronRight size={12} />
        <button onClick={() => onNavigate('collections')} className="hover:text-[#1A1A1A]">
          {product.categoryLabel}
        </button>
        <ChevronRight size={12} />
        <span className="text-[#1A1A1A] font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Two-Column Layout (Matches Image 6) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails list (4 images) */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0">
            {images.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-16 sm:w-20 aspect-[3/4] bg-[#EEEEEE] overflow-hidden border-2 transition-all focus:outline-none ${
                  selectedImageIndex === idx
                    ? 'border-[#1A1A1A] opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.name} detail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>

          {/* Primary High-Resolution Image Box */}
          <div className="flex-1 aspect-[3/4] bg-[#EEEEEE] overflow-hidden relative group">
            <img
              src={images[selectedImageIndex] || product.mainImage}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1">
                New Season
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Product Details & Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-[#E5E5E5] pb-6">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5E5E]">
              {product.categoryLabel}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
              {product.name}
            </h1>
            <p className="font-serif text-2xl text-[#1A1A1A]">${product.price}</p>
          </div>

          {/* Description */}
          <p className="text-sm text-[#5F5E5E] leading-relaxed">
            {product.description}
          </p>

          {/* Color Selection Swatches */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#1A1A1A]">
                Color: <span className="font-normal text-[#5F5E5E]">{selectedColor.name}</span>
              </span>
            </div>
            <div className="flex items-center space-x-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    className={`w-8 h-8 p-0.5 border-2 transition-all flex items-center justify-center ${
                      isSelected ? 'border-[#1A1A1A] scale-110' : 'border-transparent hover:border-[#CCCCCC]'
                    }`}
                  >
                    <span
                      className={`w-full h-full border border-black/20 ${color.bgClass}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#1A1A1A]">
                Size: <span className="font-normal text-[#5F5E5E]">{selectedSize}</span>
              </span>
              <button
                onClick={onOpenSizeGuide}
                className="text-[#4A0E0E] hover:underline font-semibold uppercase tracking-wider text-[11px]"
              >
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const isAvailable = product.availableSizes.includes(size);
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    disabled={!isAvailable}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-xs font-semibold uppercase tracking-wider transition-all border ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : isAvailable
                        ? 'bg-white text-[#1A1A1A] border-[#E5E5E5] hover:border-[#1A1A1A]'
                        : 'bg-[#F2F2F2] text-[#A0A0A0] border-[#E5E5E5] line-through cursor-not-allowed'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Bag Button */}
          <div className="pt-4 space-y-3">
            <button
              id="add-to-bag-primary-btn"
              onClick={handleAdd}
              className={`w-full py-4 text-xs uppercase tracking-[0.2em] font-semibold transition-all flex items-center justify-center space-x-2 ${
                addedAnimation
                  ? 'bg-[#4A0E0E] text-white'
                  : 'bg-[#1A1A1A] text-[#F9F8F3] hover:bg-[#4A0E0E]'
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check size={16} />
                  <span>Added to Shopping Bag</span>
                </>
              ) : (
                <span>Add to Bag • ${product.price}</span>
              )}
            </button>

            <div className="flex items-center justify-between text-[11px] text-[#5F5E5E] py-2 border-y border-[#E5E5E5]/70">
              <span className="flex items-center space-x-1.5">
                <Truck size={14} className="text-[#4A0E0E]" />
                <span>Complimentary Delivery over $200</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <RotateCcw size={14} className="text-[#4A0E0E]" />
                <span>14-Day Free Returns</span>
              </span>
            </div>
          </div>

          {/* Interactive Accordions: Fabric & Care + Delivery */}
          <div className="border-t border-[#E5E5E5] divide-y divide-[#E5E5E5]">
            {/* Fabric & Care */}
            <div className="py-4">
              <button
                onClick={() => setFabricOpen(!fabricOpen)}
                className="w-full flex justify-between items-center text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] text-left hover:text-[#4A0E0E]"
              >
                <span>Fabric & Care</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${fabricOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {fabricOpen && (
                <div className="pt-3 text-xs text-[#5F5E5E] space-y-2 leading-relaxed animate-fadeIn">
                  {product.fabricCare.map((item, idx) => (
                    <p key={idx}>• {item}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Delivery & Returns */}
            <div className="py-4">
              <button
                onClick={() => setDeliveryOpen(!deliveryOpen)}
                className="w-full flex justify-between items-center text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] text-left hover:text-[#4A0E0E]"
              >
                <span>Delivery & Returns</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${deliveryOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {deliveryOpen && (
                <div className="pt-3 text-xs text-[#5F5E5E] space-y-2 leading-relaxed animate-fadeIn">
                  {product.deliveryReturns.map((item, idx) => (
                    <p key={idx}>• {item}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Complete the Look Section (Matches Image 6) */}
      {completeLookProducts.length > 0 && (
        <section className="pt-12 border-t border-[#E5E5E5] space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5E5E]">
                Atelier Pairing
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] tracking-tight mt-1">
                Complete the Look
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {completeLookProducts.map((item) => (
              <div key={item.id} className="group flex flex-col justify-between">
                <div
                  onClick={() => onSelectProduct(item.id)}
                  className="aspect-[3/4] bg-[#EEEEEE] overflow-hidden cursor-pointer mb-3 relative"
                >
                  <img
                    src={item.mainImage}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item, item.colors[0], item.availableSizes[0] || item.sizes[0]);
                      }}
                      className="w-full bg-[#1A1A1A] text-white py-2 text-[11px] font-semibold uppercase tracking-wider hover:bg-[#4A0E0E] transition-colors"
                    >
                      Add to Bag • ${item.price}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#5F5E5E]">
                    {item.categoryLabel}
                  </span>
                  <h4
                    onClick={() => onSelectProduct(item.id)}
                    className="font-serif text-base text-[#1A1A1A] hover:text-[#4A0E0E] transition-colors cursor-pointer"
                  >
                    {item.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#1A1A1A]">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
