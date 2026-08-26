import React from 'react';
import { ArrowRight, Sparkles, Shield, RefreshCw } from 'lucide-react';
import { Product, Screen } from '../types';

interface HomeScreenProps {
  products: Product[];
  onSelectProduct: (productId: string) => void;
  onNavigate: (screen: Screen) => void;
  onQuickAdd: (product: Product) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  products,
  onSelectProduct,
  onNavigate,
  onQuickAdd
}) => {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="space-y-24 pb-20">
      {/* Editorial Hero Section (Matches Image 1) */}
      <section className="relative w-full h-[85vh] min-h-[580px] bg-[#EEEEEE] overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHSUrXS3DePNO7xnji3n5LrNUrTP7GR0tX4G7c3aAr6TnpthS1EpnhiNkt_mpmylSUJtfPRmImZ2Xz3t7SP2jZ7vWvzwQMkouWxM7K5VAJhxYqVYs0JEXJ2FURZRukZTWoQ2ThQoJYakkBtlLHKbGqxts7F5mqZ257ffy9DJBZQJx1QZuU2QdF1DaROqTibaoFz0cu3ybF2mfiXwFldELUdWlwkLTdLkXB1M11WcEwDGx0-ESSjbEs"
          alt="kri .clo Modern Classic Womenswear Editorial Hero"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />

        {/* Hero Overlay Gradient & Editorial Typography */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16 sm:pb-24">
            <div className="max-w-2xl space-y-4 text-white">
              <span className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-[#E5E5E5]">
                Autumn / Winter Collection
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.05]">
                Timeless Style, Redefined.
              </h1>
              <p className="text-sm sm:text-base text-[#F9F8F3]/90 font-light max-w-lg leading-relaxed pt-1">
                Explore the latest in modern classic womenswear. Tailored silhouettes, fluid mulberry silk, and heirloom Mongolian cashmere.
              </p>
              <div className="pt-4">
                <button
                  id="hero-shop-arrivals-btn"
                  onClick={() => onNavigate('new-in')}
                  className="bg-[#F9F8F3] text-[#1A1A1A] px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white hover:text-[#4A0E0E] transition-all flex items-center space-x-3 shadow-lg"
                >
                  <span>Shop New Arrivals</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-[#E5E5E5]">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#EEEEEE] text-[#4A0E0E]">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="font-serif text-base text-[#1A1A1A]">Natural Fibers Only</h3>
              <p className="text-xs text-[#5F5E5E] mt-1 leading-relaxed">
                Italian virgin wool, pure mulberry silk, and grade-A Mongolian cashmere sourced directly from certified heritage mills.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#EEEEEE] text-[#4A0E0E]">
              <Shield size={20} />
            </div>
            <div>
              <h3 className="font-serif text-base text-[#1A1A1A]">Architectural Tailoring</h3>
              <p className="text-xs text-[#5F5E5E] mt-1 leading-relaxed">
                Floating canvas interlinings, hand-finished French seams, and horn buttons designed to mold to your posture.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-[#EEEEEE] text-[#4A0E0E]">
              <RefreshCw size={20} />
            </div>
            <div>
              <h3 className="font-serif text-base text-[#1A1A1A]">Enduring Circularity</h3>
              <p className="text-xs text-[#5F5E5E] mt-1 leading-relaxed">
                Created with zero synthetic blends so garments retain structural integrity and value for decades to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Collection Showcase (Featured Items) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E5E5E5]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5E5E]">
              Curated Selection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight mt-1">
              The Autumn Wardrobe
            </h2>
          </div>
          <button
            id="view-all-collections-btn"
            onClick={() => onNavigate('collections')}
            className="mt-4 sm:mt-0 text-xs uppercase tracking-[0.15em] font-semibold text-[#1A1A1A] hover:text-[#4A0E0E] flex items-center space-x-2 transition-colors group"
          >
            <span>View All Pieces</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4-Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <div key={product.id} className="group flex flex-col justify-between">
              {/* Image Box */}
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
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-semibold px-2 py-1">
                    New In
                  </span>
                )}

                {/* Quick Add overlay button on desktop */}
                <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAdd(product);
                    }}
                    className="w-full bg-[#1A1A1A] text-[#F9F8F3] py-2.5 text-[11px] font-semibold uppercase tracking-widest hover:bg-[#4A0E0E] transition-colors"
                  >
                    Quick Add • ${product.price}
                  </button>
                </div>
              </div>

              {/* Product Info */}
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
                {/* Color dots preview */}
                <div className="flex items-center space-x-1.5 pt-1.5">
                  {product.colors.map((c) => (
                    <span
                      key={c.name}
                      title={c.name}
                      className={`w-3 h-3 border ${c.borderClass || 'border-[#1A1A1A]/30'} ${c.bgClass}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Teaser Banner (Matches Narrative Theme) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#EEEEEE] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 h-[420px] sm:h-[500px] overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbbdA8Lq2wqVcl_Fhc_F8UajtsfRyQ3XDKlOoaNhMcLe8zjQpBwVbpnvy3T9i1JpLs5pY4tUgQBEfSuc-DLnaArhOVmcEk2YAizg-ulK-Fm6hX-7MB8vYYj3Ew8jc8-NJlM9kMMB6D8Y8WGthVLo1e8fKSU-CMGtGC4ZUvF2LDMBx0WFehCwgqZ5slz--rKyLl4xG6dsx_K72BkGL0a3Sfr6r-SF2BYb3aCEtZHidF52RcBlKiESvJ"
              alt="Editorial lookbook narrative"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#4A0E0E]">
              Atelier Chronicle
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] leading-tight">
              The Modern Classic Narrative
            </h2>
            <p className="text-sm text-[#5F5E5E] leading-relaxed">
              Founded on the principle that luxury lies in restraint. We create garments that speak through the precision of their cut and the purity of their materials.
            </p>
            <div>
              <button
                id="narrative-read-more-btn"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1A1A1A] hover:text-[#4A0E0E] pb-1 border-b border-[#1A1A1A] transition-colors"
              >
                <span>Read the Story & Lookbook</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lookbook Staggered Preview Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5F5E5E]">
            Editorial Journal
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A]">
            Captured In Motion
          </h2>
          <p className="text-xs text-[#5F5E5E]">
            High-fashion street editorial captured in Milan, New York, and Paris.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div
            onClick={() => onNavigate('about')}
            className="group cursor-pointer space-y-2"
          >
            <div className="aspect-[3/4] bg-[#EEEEEE] overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZrnFJaAv9mF3B2YFGElFJf2RmtJAIeIIGeMoabWDtNqLPFhq3u4bwwDXd87UMhutioG7-gIBu7QQJ-H_7WKQvzkcwqVyGmddHGvjkLXYySbkZZL3sF30CPflCuTG1if1Qwm6JwlMCwbkuiQW8DZz7-GDzHvPDFwO3DYRHz2Y6gQWR-89ZFvdnShzI6WCSlm5DUMKIH02qasXMlGR4QRFALRsSeIk3uGYiUH_c3WK0XggR9A8eDPi0"
                alt="The Silk Trench"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="font-serif text-sm text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors">
              The Silk Trench
            </p>
            <p className="text-[11px] text-[#5F5E5E]">Milan • Look 01</p>
          </div>

          <div
            onClick={() => onNavigate('about')}
            className="group cursor-pointer space-y-2"
          >
            <div className="aspect-[3/4] bg-[#EEEEEE] overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOQn3OH9W4GofYn1VTyG22FjhwKK1WjfYETo6EoGa4FWyOPpQdKynYzq1fAt83XjQ5Yn2IjpL9ueilz8neWTrnxjZeLmjOOCCFwOWwVC5cxlO22hQBEqj-yWYxhgz_IYNRD20ORNG2RTvc8phayQl2FmG0LlNnCHhEFSrsBfgms6O2s45KC31Wbp41e7smsLXDTYDBuOogC70AtJ10l09IZLhDsQZJ75ztxImsLbi5WMEk71Pb006g"
                alt="Heavyweight Knit"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="font-serif text-sm text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors">
              Heavyweight Knit
            </p>
            <p className="text-[11px] text-[#5F5E5E]">Paris • Look 02</p>
          </div>

          <div
            onClick={() => onNavigate('about')}
            className="group cursor-pointer space-y-2"
          >
            <div className="aspect-[3/4] bg-[#EEEEEE] overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0WcpgxgY5PbC7ecEtPlesMG0hjROXhMqZroumdvwioOBfonCp2b5sis_NcKjDaOq7mUFNdeJZ-GHivNOVUBdW1iLw9Q2LWvH6K3amuu6apYc3Z530gTmI7jmoIfWxEulZw2jY1wF9YNf_cgTe_wH39RYiLmNBhjKZNTLdTWMnTU21D1P8xpjIHIvyuQgh2vWwx22Kb9nRm5Z30jLoqVjApgqHWaYcoCYhLIZkhjlWl7xpPCYpLgkO"
                alt="Pleated Midi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="font-serif text-sm text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors">
              Pleated Midi Skirt
            </p>
            <p className="text-[11px] text-[#5F5E5E]">New York • Look 03</p>
          </div>

          <div
            onClick={() => onNavigate('about')}
            className="group cursor-pointer space-y-2"
          >
            <div className="aspect-[3/4] bg-[#EEEEEE] overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo6_3dr7Ce-axTjGwBmRdstR9DIt5E5rd1PAQOjEBSSBDqzx0rgsj2ZWeKgG-XKGe_jytmGLYMVR-u0JXSvcPYFuaCwAzsdaTd0IfxAm7uA25zfpNGA5DOXu1_3fNPQWM3bgA9QKbKTnNtmDFwwvQ-YIOeAj1Ivx-LHL-P4IhyXuq7fgvhPqIvTOxXeRvA-tjxmNlMph9kb7tWP22bDWWxLkRFSL7bB4NvzGMbdH_fY6s509WcOcpy"
                alt="Structured Vest"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="font-serif text-sm text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors">
              Structured Vest
            </p>
            <p className="text-[11px] text-[#5F5E5E]">Florence • Look 04</p>
          </div>
        </div>
      </section>
    </div>
  );
};
