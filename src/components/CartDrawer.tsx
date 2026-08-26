import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedCheckout: () => void;
  onSelectProduct: (productId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedCheckout,
  onSelectProduct
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  if (!isOpen) return null;

  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = (rawSubtotal * discountPercent) / 100;
  const subtotal = rawSubtotal - discountAmount;
  const freeShippingThreshold = 200;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    if (promoCode.trim().toUpperCase() === 'EDITORIAL10' || promoCode.trim().toUpperCase() === 'KRICLO10') {
      setDiscountPercent(10);
      setPromoApplied(true);
    } else {
      setPromoError('Invalid code. Try code "KRICLO10" for 10% off');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F9F8F3] border-l border-[#E5E5E5] flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="px-6 py-6 border-b border-[#E5E5E5] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingBag size={20} className="text-[#1A1A1A]" />
              <h2 className="font-serif text-xl text-[#1A1A1A] tracking-tight">Shopping Bag</h2>
              <span className="text-xs uppercase tracking-widest text-[#5F5E5E]">
                ({cart.reduce((s, i) => s + i.quantity, 0)} {cart.reduce((s, i) => s + i.quantity, 0) === 1 ? 'Item' : 'Items'})
              </span>
            </div>
            <button
              id="cart-drawer-close-btn"
              onClick={onClose}
              className="p-2 text-[#5F5E5E] hover:text-[#1A1A1A] transition-colors"
              aria-label="Close bag"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-6 py-3 bg-[#EEEEEE] border-b border-[#E5E5E5]">
            <div className="flex justify-between text-xs text-[#1A1A1A] font-medium mb-1.5">
              <span>
                {remainingForFreeShipping === 0
                  ? '✨ You qualify for complimentary express shipping!'
                  : `Add $${remainingForFreeShipping.toFixed(0)} more for free express shipping`}
              </span>
              <span>{Math.round(shippingProgress)}%</span>
            </div>
            <div className="w-full h-1 bg-[#D9D9D9] overflow-hidden">
              <div
                className="h-full bg-[#4A0E0E] transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 border border-[#E5E5E5] flex items-center justify-center text-[#5F5E5E]">
                  <ShoppingBag size={28} />
                </div>
                <div>
                  <p className="font-serif text-lg text-[#1A1A1A]">Your shopping bag is empty</p>
                  <p className="text-xs text-[#5F5E5E] mt-1 max-w-xs">
                    Discover timeless pieces crafted with impeccable tailoring and natural fibers.
                  </p>
                </div>
                <button
                  id="empty-cart-shop-now-btn"
                  onClick={onClose}
                  className="mt-4 px-6 py-3 bg-[#1A1A1A] text-[#F9F8F3] text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors"
                >
                  Explore Collections
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 pb-6 border-b border-[#E5E5E5]/70 last:border-0"
                >
                  <button
                    onClick={() => {
                      onSelectProduct(item.product.id);
                      onClose();
                    }}
                    className="w-20 h-28 bg-[#EEEEEE] shrink-0 overflow-hidden focus:outline-none"
                  >
                    <img
                      src={item.product.mainImage}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <button
                          onClick={() => {
                            onSelectProduct(item.product.id);
                            onClose();
                          }}
                          className="font-serif text-base text-[#1A1A1A] hover:text-[#4A0E0E] text-left leading-tight transition-colors"
                        >
                          {item.product.name}
                        </button>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#5F5E5E] hover:text-[#4A0E0E] p-1 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="text-xs text-[#5F5E5E] space-y-0.5 mt-1.5">
                        <p>
                          <span className="font-medium text-[#1A1A1A]">Color:</span> {item.selectedColor.name}
                        </p>
                        <p>
                          <span className="font-medium text-[#1A1A1A]">Size:</span> {item.selectedSize}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#E5E5E5] bg-white">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 hover:bg-[#EEEEEE] text-[#1A1A1A] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 hover:bg-[#EEEEEE] text-[#1A1A1A] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="font-medium text-sm text-[#1A1A1A]">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#E5E5E5] bg-white space-y-4">
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo Code (e.g. KRICLO10)"
                  className="flex-1 border border-[#E5E5E5] px-3 py-2 text-xs uppercase placeholder:normal-case placeholder:text-[#888] focus:outline-none focus:border-[#1A1A1A]"
                />
                <button
                  type="submit"
                  className="bg-[#EEEEEE] hover:bg-[#E5E5E5] text-[#1A1A1A] text-xs font-semibold uppercase tracking-wider px-3 py-2 transition-colors"
                >
                  Apply
                </button>
              </form>
              {promoError && <p className="text-[11px] text-[#A62626]">{promoError}</p>}
              {promoApplied && (
                <p className="text-[11px] text-[#2e7d32]">10% Atelier Promotional Discount Applied!</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5F5E5E]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#1A1A1A] font-medium">${rawSubtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#4A0E0E]">
                    <span>VIP Atelier Discount (10%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-[#1A1A1A] font-medium">
                    {subtotal >= 200 ? 'Complimentary' : '$25.00'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#1A1A1A] pt-2 border-t border-[#E5E5E5]">
                  <span>Total</span>
                  <span>${(subtotal + (subtotal >= 200 ? 0 : 25)).toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="cart-checkout-proceed-btn"
                onClick={() => {
                  onProceedCheckout();
                }}
                className="w-full bg-[#1A1A1A] text-[#F9F8F3] py-4 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#4A0E0E] transition-colors flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-[#5F5E5E] pt-1">
                <ShieldCheck size={14} className="text-[#4A0E0E]" />
                <span>Complimentary Carbon-Neutral Delivery & 14-Day Returns</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
