import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight } from 'lucide-react';
import { Screen, CartItem } from '../types';

interface NavbarProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen, productId?: string) => void;
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  cart,
  onOpenCart,
  onOpenSearch
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks: { label: string; screen: Screen }[] = [
    { label: 'Shop', screen: 'shop' },
    { label: 'New In', screen: 'new-in' },
    { label: 'Collections', screen: 'collections' },
    { label: 'About', screen: 'about' },
    { label: 'Contact', screen: 'contact' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F9F8F3]/95 backdrop-blur-md border-b border-[#E5E5E5] transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-[#1A1A1A] text-[#F9F8F3] text-[11px] tracking-[0.2em] uppercase py-2 px-4 text-center font-medium">
        <span>Complimentary Express Shipping on Orders Over $200</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-[#1A1A1A] hover:text-[#4A0E0E] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 lg:flex-none text-center lg:text-left">
            <button
              id="brand-logo-btn"
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="group inline-flex items-center font-serif text-2xl sm:text-3xl tracking-tight text-[#1A1A1A] hover:opacity-90 transition-opacity"
            >
              <span>kri</span>
              <span className="text-[#4A0E0E] mx-1">.</span>
              <span>clo</span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = currentScreen === link.screen;
              return (
                <button
                  key={link.screen}
                  id={`nav-${link.screen}-btn`}
                  onClick={() => onNavigate(link.screen)}
                  className={`text-sm tracking-[0.12em] uppercase transition-colors relative py-1 hover:text-[#4A0E0E] ${
                    isActive ? 'text-[#1A1A1A] font-semibold' : 'text-[#5F5E5E] font-normal'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#4A0E0E]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-6">
            <button
              id="search-open-btn"
              onClick={onOpenSearch}
              className="p-2 text-[#1A1A1A] hover:text-[#4A0E0E] transition-colors"
              aria-label="Search collection"
            >
              <Search size={20} />
            </button>

            <button
              id="cart-drawer-open-btn"
              onClick={onOpenCart}
              className="p-2 text-[#1A1A1A] hover:text-[#4A0E0E] transition-colors relative flex items-center"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag size={20} />
              {totalCartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#4A0E0E] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center -translate-y-1 translate-x-1">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[110px] bottom-0 bg-[#F9F8F3] z-50 border-t border-[#E5E5E5] px-6 py-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.screen}
                onClick={() => {
                  onNavigate(link.screen);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left text-2xl font-serif tracking-tight text-[#1A1A1A] hover:text-[#4A0E0E] py-2 border-b border-[#E5E5E5]/60 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowRight size={18} className="text-[#5F5E5E]" />
              </button>
            ))}
          </div>

          <div className="pt-8 border-t border-[#E5E5E5] text-xs text-[#5F5E5E] space-y-3">
            <p className="tracking-widest uppercase font-medium text-[#1A1A1A]">Concierge & Boutiques</p>
            <p>Milan Atelier • New York • Paris</p>
            <p>concierge@kriclo.com</p>
          </div>
        </div>
      )}
    </header>
  );
};
