import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, Lock, CreditCard, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onCompleteOrder: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onCompleteOrder
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [formData, setFormData] = useState({
    firstName: 'Eleanor',
    lastName: 'Vance',
    email: 'eleanor.vance@example.com',
    address: '450 West 14th Street',
    city: 'New York',
    country: 'United States',
    postalCode: '10014',
    cardNumber: '•••• •••• •••• 4028',
    cardExp: '08/28',
    cardCvc: '•••'
  });
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const rawSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = rawSubtotal >= 200 ? 0 : 25;
  const total = rawSubtotal + shipping;

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleFinalizeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedOrder = 'KC-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(generatedOrder);
    setStep('confirmation');
    onCompleteOrder();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={step === 'confirmation' ? onClose : undefined} />

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div className="relative bg-[#F9F8F3] border border-[#E5E5E5] w-full max-w-2xl shadow-2xl p-6 sm:p-10">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5]">
            <div className="flex items-center space-x-2">
              <span className="font-serif text-2xl text-[#1A1A1A]">kri</span>
              <span className="text-[#4A0E0E] text-2xl font-serif">.</span>
              <span className="font-serif text-2xl text-[#1A1A1A]">clo</span>
              <span className="text-xs uppercase tracking-widest text-[#5F5E5E] ml-4">
                {step === 'confirmation' ? 'Order Confirmed' : 'Secure Atelier Checkout'}
              </span>
            </div>
            {step !== 'confirmation' && (
              <button
                onClick={onClose}
                className="p-2 text-[#5F5E5E] hover:text-[#1A1A1A] transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Steps Indicator */}
          {step !== 'confirmation' && (
            <div className="flex items-center justify-between py-4 border-b border-[#E5E5E5]/60 text-xs font-semibold uppercase tracking-wider">
              <span className={step === 'shipping' ? 'text-[#4A0E0E]' : 'text-[#1A1A1A]'}>
                1. Shipping Address
              </span>
              <span className="text-[#5F5E5E]">→</span>
              <span className={step === 'payment' ? 'text-[#4A0E0E]' : 'text-[#5F5E5E]'}>
                2. Luxury Payment
              </span>
              <span className="text-[#5F5E5E]">→</span>
              <span className="text-[#5F5E5E]">3. Confirmation</span>
            </div>
          )}

          {/* STEP 1: Shipping */}
          {step === 'shipping' && (
            <form onSubmit={handleProceedToPayment} className="py-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                  Email Address (for order receipts & tracking)
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-[#E5E5E5] mt-6">
                <div>
                  <p className="text-xs text-[#5F5E5E]">Estimated Total:</p>
                  <p className="font-serif text-lg text-[#1A1A1A] font-medium">${total.toFixed(2)}</p>
                </div>
                <button
                  type="submit"
                  className="bg-[#1A1A1A] text-[#F9F8F3] px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors flex items-center space-x-2"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Payment */}
          {step === 'payment' && (
            <form onSubmit={handleFinalizeOrder} className="py-6 space-y-4">
              <div className="bg-white p-4 border border-[#E5E5E5] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CreditCard size={20} className="text-[#1A1A1A]" />
                  <span className="text-sm font-medium text-[#1A1A1A]">Credit / Debit Card</span>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-[#5F5E5E]">
                  <Lock size={12} />
                  <span>256-bit Encrypted</span>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  required
                  value={formData.cardNumber}
                  onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm font-mono focus:border-[#1A1A1A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Expiration
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cardExp}
                    onChange={(e) => setFormData({ ...formData, cardExp: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm font-mono focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    CVC / CVV
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cardCvc}
                    onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                    className="w-full bg-white border border-[#E5E5E5] px-3 py-2 text-sm font-mono focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-[#EEEEEE] p-3 text-xs text-[#5F5E5E] space-y-1">
                <div className="flex justify-between">
                  <span>Shipping to:</span>
                  <span className="font-medium text-[#1A1A1A]">{formData.city}, {formData.country}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total charged:</span>
                  <span className="font-serif font-bold text-[#1A1A1A]">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-[#E5E5E5] mt-6">
                <button
                  type="button"
                  onClick={() => setStep('shipping')}
                  className="text-xs uppercase tracking-wider text-[#5F5E5E] hover:text-[#1A1A1A]"
                >
                  ← Back to Shipping
                </button>
                <button
                  type="submit"
                  className="bg-[#4A0E0E] text-white px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#380a0a] transition-colors flex items-center space-x-2"
                >
                  <ShieldCheck size={16} />
                  <span>Place Order • ${total.toFixed(2)}</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Order Confirmed */}
          {step === 'confirmation' && (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 bg-[#4A0E0E] text-white mx-auto flex items-center justify-center">
                <CheckCircle size={32} />
              </div>
              <div>
                <h3 className="font-serif text-3xl text-[#1A1A1A]">Thank You for Your Order</h3>
                <p className="text-sm text-[#5F5E5E] mt-2">
                  Order Number: <strong className="text-[#1A1A1A] font-mono">{orderNumber}</strong>
                </p>
                <p className="text-xs text-[#5F5E5E] mt-1">
                  A confirmation email with garment dispatch tracking has been sent to{' '}
                  <strong className="text-[#1A1A1A]">{formData.email}</strong>.
                </p>
              </div>

              <div className="bg-white border border-[#E5E5E5] p-4 text-left text-xs space-y-2 max-w-md mx-auto">
                <p className="font-semibold uppercase tracking-wider text-[#1A1A1A]">Estimated Delivery</p>
                <p className="text-[#5F5E5E]">2 - 4 Business Days • Compliments of kri .clo White-Glove Courier</p>
              </div>

              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="bg-[#1A1A1A] text-[#F9F8F3] px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors"
                >
                  Return to Boutique
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
