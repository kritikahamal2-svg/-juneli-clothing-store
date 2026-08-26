import React, { useState } from 'react';
import { ArrowRight, X, Sparkles, Feather, Scissors, Globe } from 'lucide-react';
import { LookbookItem, Screen } from '../types';

interface AboutScreenProps {
  lookbookItems: LookbookItem[];
  onNavigate: (screen: Screen, productId?: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({
  lookbookItems,
  onNavigate,
  onSelectProduct
}) => {
  const [processModalOpen, setProcessModalOpen] = useState(false);

  return (
    <div className="space-y-24 pb-20">
      {/* Top Section: Architectural Hero Backdrop with Overlapping Editorial Card (Matches Image 8) */}
      <section className="relative">
        {/* Architectural Image Banner */}
        <div className="w-full h-[480px] sm:h-[560px] bg-[#EEEEEE] overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMaWNdfhtAocN8b9r6Veikcsv8_8hM2jimJtoVS2MNYkemWWjosXw0rCDNq8pHk59yZn0mHyVxX3iuX1sz1ix1McsDDucsM5OrqUn-svpOkDXQv6qzD0Un7qVwbd2MpJpaQGhcqthPUMTwjnfuMCRYXSnKKDCkAxFj4R2IEZgG5kwp8BmlAp58xKyaaU4lA_vRyOEVFbJLF718oovT8-swVAPDjUwLdi-wRwxUb5jrHSKwiNHdbnlg"
            alt="Architectural facade and concrete forms"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Overlapping Content Card */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-32 sm:-mt-40 relative z-10">
          <div className="bg-[#F9F8F3] border border-[#E5E5E5] p-8 sm:p-14 shadow-xl space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#4A0E0E]">
              Atelier Manifesto
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#1A1A1A] tracking-tight leading-tight">
              Redefining Elegance
            </h1>
            <p className="text-sm sm:text-base text-[#5F5E5E] leading-relaxed">
              Founded on the principle that luxury lies in restraint, we create garments that speak through the precision of their cut and the purity of their materials. Each piece is designed to be lived in, offering a sense of effortless confidence for the modern woman.
            </p>
            <div className="pt-2">
              <button
                id="discover-process-btn"
                onClick={() => setProcessModalOpen(true)}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1A1A1A] hover:text-[#4A0E0E] pb-1 border-b border-[#1A1A1A] transition-colors"
              >
                <span>Discover Our Process</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Deep Dive Columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-8 border-y border-[#E5E5E5]">
          <div className="space-y-3">
            <span className="font-serif text-2xl text-[#4A0E0E]">01</span>
            <h3 className="font-serif text-xl text-[#1A1A1A]">Purity of Material</h3>
            <p className="text-xs text-[#5F5E5E] leading-relaxed">
              We exclusively work with natural virgin fibers: 100% Italian Virgin Wool, heavy-gauge Mulberry Silk, and Mongolian Cashmere. No synthetic poly-blends.
            </p>
          </div>

          <div className="space-y-3">
            <span className="font-serif text-2xl text-[#4A0E0E]">02</span>
            <h3 className="font-serif text-xl text-[#1A1A1A]">Sculptural Tailoring</h3>
            <p className="text-xs text-[#5F5E5E] leading-relaxed">
              Every seam, pocket placement, and lapel angle is engineered to flatter without restriction. Our floating canvas construction moves naturally with the body.
            </p>
          </div>

          <div className="space-y-3">
            <span className="font-serif text-2xl text-[#4A0E0E]">03</span>
            <h3 className="font-serif text-xl text-[#1A1A1A]">Enduring Heirlooms</h3>
            <p className="text-xs text-[#5F5E5E] leading-relaxed">
              Rejecting seasonal fast cycles, kri .clo produces deliberate, limited-run pieces built to transcend micro-trends and last for decades.
            </p>
          </div>
        </div>
      </section>

      {/* Lookbook 2x2 Staggered Grid "In The Wild" (Matches Image 8 layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5E5E]">
            Editorial Lookbook
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] tracking-tight">
            In The Wild
          </h2>
          <p className="text-xs text-[#5F5E5E] max-w-md mx-auto">
            Captured on the streets of Milan, Paris, and New York. Effortless modern classic silhouettes in natural light.
          </p>
        </div>

        {/* 2-Column Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
          {lookbookItems.map((item) => (
            <div
              key={item.id}
              className={`group flex flex-col justify-between ${item.offsetClass || ''}`}
            >
              <div
                onClick={() => {
                  if (item.relatedProductId) {
                    onSelectProduct(item.relatedProductId);
                  }
                }}
                className="bg-[#EEEEEE] overflow-hidden cursor-pointer mb-4 relative"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="bg-[#F9F8F3] text-[#1A1A1A] px-4 py-2 text-[11px] uppercase tracking-wider font-semibold">
                    View Garment Details
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h3
                  onClick={() => {
                    if (item.relatedProductId) {
                      onSelectProduct(item.relatedProductId);
                    }
                  }}
                  className="font-serif text-xl sm:text-2xl text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors cursor-pointer"
                >
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-widest text-[#5F5E5E]">
                  {item.subtitle}
                </p>
                {item.description && (
                  <p className="text-xs text-[#5F5E5E] pt-1 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Atelier Process Interactive Modal */}
      {processModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={() => setProcessModalOpen(false)} />
          <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
            <div className="relative bg-[#F9F8F3] border border-[#E5E5E5] w-full max-w-3xl shadow-2xl p-6 sm:p-10 space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#4A0E0E] font-semibold">
                    The Craftsmanship
                  </span>
                  <h3 className="font-serif text-3xl text-[#1A1A1A] mt-1">Our Atelier Process</h3>
                </div>
                <button
                  onClick={() => setProcessModalOpen(false)}
                  className="p-2 text-[#5F5E5E] hover:text-[#1A1A1A]"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#5F5E5E]">
                <div className="space-y-2 bg-white p-5 border border-[#E5E5E5]">
                  <Scissors size={20} className="text-[#4A0E0E]" />
                  <h4 className="font-serif text-base text-[#1A1A1A]">Precision Pattern Drafting</h4>
                  <p>
                    Every silhouette begins as hand-drawn geometry in our Milan workshop, perfected over weeks of toile fittings.
                  </p>
                </div>

                <div className="space-y-2 bg-white p-5 border border-[#E5E5E5]">
                  <Feather size={20} className="text-[#4A0E0E]" />
                  <h4 className="font-serif text-base text-[#1A1A1A]">Uncompromising Fiber Selection</h4>
                  <p>
                    We travel directly to Biella, Tuscany, and Mongolia to vet weavers with generational lineage and zero-carbon practices.
                  </p>
                </div>

                <div className="space-y-2 bg-white p-5 border border-[#E5E5E5]">
                  <Sparkles size={20} className="text-[#4A0E0E]" />
                  <h4 className="font-serif text-base text-[#1A1A1A]">Hand-Finished Details</h4>
                  <p>
                    From horn button shank stitching to invisible blind hems, our master tailors execute fifty individual hand-finishing operations per coat.
                  </p>
                </div>

                <div className="space-y-2 bg-white p-5 border border-[#E5E5E5]">
                  <Globe size={20} className="text-[#4A0E0E]" />
                  <h4 className="font-serif text-base text-[#1A1A1A]">Fair Atelier Standards</h4>
                  <p>
                    We guarantee living wages, master apprentice training stipends, and safe, dignified workshop environments across Europe.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setProcessModalOpen(false);
                    onNavigate('collections');
                  }}
                  className="bg-[#1A1A1A] text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors"
                >
                  Explore The Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA Strip */}
      <section className="bg-[#1A1A1A] text-[#F9F8F3] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-[#A0A0A0] font-semibold">
            The Wardrobe Awaits
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl">
            Experience the Touch of True Craftsmanship
          </h2>
          <div className="pt-2">
            <button
              id="about-explore-collection-btn"
              onClick={() => onNavigate('collections')}
              className="bg-[#F9F8F3] text-[#1A1A1A] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#4A0E0E] hover:text-white transition-all shadow-md"
            >
              Explore the Collection
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
