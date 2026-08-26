import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Screen } from '../types';

interface FooterProps {
  onNavigate: (screen: Screen) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#F9F8F3] pt-20 pb-12 border-t border-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#333333]">
          {/* Brand & Newsletter */}
          <div className="md:col-span-5 space-y-6">
            <div className="font-serif text-3xl tracking-tight text-[#F9F8F3]">
              <span>kri</span>
              <span className="text-[#963737] mx-1">.</span>
              <span>clo</span>
            </div>
            <p className="text-sm text-[#A0A0A0] max-w-sm leading-relaxed">
              Timeless style, redefined. High-end modern classic womenswear crafted with artisanal precision from natural Italian virgin wool, pure mulberry silk, and Mongolian cashmere.
            </p>

            {/* Newsletter Input Form */}
            <div className="pt-2">
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#E5E5E5] mb-3">
                Subscribe to Editorial Dispatches
              </span>
              {subscribed ? (
                <div className="bg-[#262626] border border-[#3D3D3D] p-3.5 flex items-center space-x-3 text-sm text-[#E5E5E5]">
                  <Check size={18} className="text-[#84c484]" />
                  <span>Welcome. You are now subscribed to our private gazette.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex max-w-md">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-[#262626] border border-[#3D3D3D] px-4 py-3 text-sm text-[#F9F8F3] placeholder-[#737373] focus:outline-none focus:border-[#F9F8F3] transition-colors"
                  />
                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    className="bg-[#F9F8F3] text-[#1A1A1A] px-5 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-[#E5E5E5] transition-colors flex items-center space-x-2"
                  >
                    <span>Join</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5E5E5]">Collections</h4>
            <ul className="space-y-2.5 text-sm text-[#A0A0A0]">
              <li>
                <button onClick={() => onNavigate('new-in')} className="hover:text-white transition-colors">
                  New Arrivals
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-white transition-colors">
                  Outerwear & Tailoring
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-white transition-colors">
                  Silk Dresses
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-white transition-colors">
                  Knitwear & Cashmere
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-white transition-colors">
                  Footwear
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5E5E5]">Atelier & Story</h4>
            <ul className="space-y-2.5 text-sm text-[#A0A0A0]">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  Our Philosophy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  Material Sourcing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('journal')} className="hover:text-white transition-colors">
                  The Journal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  In The Wild
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5E5E5]">Client Concierge</h4>
            <ul className="space-y-2.5 text-sm text-[#A0A0A0]">
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Bespoke Appointments
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Shipping & Delivery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Boutique Locator (Milan • Paris • NY)
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#737373] space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} kri .clo Inc. All rights reserved. Modern Classic Womenswear.</p>
          <div className="flex space-x-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
