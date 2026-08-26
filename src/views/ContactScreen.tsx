import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Clock, Calendar } from 'lucide-react';

export const ContactScreen: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Bespoke Fitting Consultation',
    message: '',
    boutique: 'Milan Flagship Atelier'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const boutiques = [
    {
      city: 'Milan Atelier',
      address: 'Via Montenapoleone 18, 20121 Milano, Italy',
      hours: 'Mon - Sat: 10:00 - 19:30',
      phone: '+39 02 8901 4452',
      email: 'milano@kriclo.com'
    },
    {
      city: 'Paris Saint-Germain',
      address: '42 Rue du Bac, 75007 Paris, France',
      hours: 'Mon - Sat: 10:30 - 19:00',
      phone: '+33 1 42 68 55 10',
      email: 'paris@kriclo.com'
    },
    {
      city: 'New York Madison',
      address: '812 Madison Avenue, New York, NY 10065',
      hours: 'Mon - Sat: 10:00 - 18:30 | Sun: 12:00 - 17:00',
      phone: '+1 212 555 0192',
      email: 'newyork@kriclo.com'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#4A0E0E]">
          Client Services & Concierge
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] tracking-tight">
          Private Appointments & Inquiries
        </h1>
        <p className="text-xs sm:text-sm text-[#5F5E5E] leading-relaxed">
          Our client advisory team is available for styling guidance, bespoke garment commissions, size recommendations, and private salon appointments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#E5E5E5] p-8 sm:p-10 shadow-xs">
          <h2 className="font-serif text-2xl text-[#1A1A1A] mb-6">Send an Atelier Inquiry</h2>

          {formSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 bg-[#4A0E0E] text-white mx-auto flex items-center justify-center">
                <CheckCircle size={28} />
              </div>
              <h3 className="font-serif text-2xl text-[#1A1A1A]">Inquiry Received</h3>
              <p className="text-xs text-[#5F5E5E] max-w-sm mx-auto leading-relaxed">
                Thank you, <strong className="text-[#1A1A1A]">{formData.name}</strong>. A dedicated senior client advisor from our {formData.boutique} will contact you within 24 business hours.
              </p>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ ...formData, message: '' });
                }}
                className="mt-4 px-6 py-2.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#4A0E0E] transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Charlotte Dubois"
                    className="w-full bg-[#F9F8F3] border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="charlotte@example.com"
                    className="w-full bg-[#F9F8F3] border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Inquiry Topic
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#F9F8F3] border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  >
                    <option value="Bespoke Fitting Consultation">Bespoke Fitting Consultation</option>
                    <option value="Garment Sizing Guidance">Garment Sizing Guidance</option>
                    <option value="Order Tracking & Logistics">Order Tracking & Logistics</option>
                    <option value="Press & Editorial Loans">Press & Editorial Loans</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                    Preferred Salon
                  </label>
                  <select
                    value={formData.boutique}
                    onChange={(e) => setFormData({ ...formData, boutique: e.target.value })}
                    className="w-full bg-[#F9F8F3] border border-[#E5E5E5] px-3.5 py-2.5 text-sm focus:border-[#1A1A1A] focus:outline-none"
                  >
                    <option value="Milan Flagship Atelier">Milan Flagship Atelier</option>
                    <option value="Paris Saint-Germain Boutique">Paris Saint-Germain Boutique</option>
                    <option value="New York Madison Salon">New York Madison Salon</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5F5E5E] mb-1">
                  Message Details
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Please specify desired garments, size requirements, or preferred appointment dates..."
                  className="w-full bg-[#F9F8F3] border border-[#E5E5E5] p-3.5 text-sm focus:border-[#1A1A1A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1A1A1A] text-[#F9F8F3] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#4A0E0E] transition-colors"
              >
                Submit Consultation Request
              </button>
            </form>
          )}
        </div>

        {/* Boutique Directory */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-serif text-2xl text-[#1A1A1A]">Global Boutiques & Salons</h2>

          <div className="space-y-4">
            {boutiques.map((b) => (
              <div key={b.city} className="bg-white border border-[#E5E5E5] p-6 space-y-3">
                <h3 className="font-serif text-xl text-[#1A1A1A] flex items-center justify-between">
                  <span>{b.city}</span>
                  <span className="text-[10px] uppercase tracking-wider bg-[#EEEEEE] text-[#1A1A1A] px-2 py-0.5">
                    Flagship
                  </span>
                </h3>
                <div className="text-xs text-[#5F5E5E] space-y-2">
                  <p className="flex items-start space-x-2">
                    <MapPin size={14} className="text-[#4A0E0E] shrink-0 mt-0.5" />
                    <span>{b.address}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Clock size={14} className="text-[#4A0E0E] shrink-0" />
                    <span>{b.hours}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Phone size={14} className="text-[#4A0E0E] shrink-0" />
                    <span>{b.phone}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Mail size={14} className="text-[#4A0E0E] shrink-0" />
                    <span>{b.email}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#EEEEEE] p-5 border border-[#E5E5E5] text-xs text-[#5F5E5E] space-y-2">
            <p className="font-semibold uppercase tracking-wider text-[#1A1A1A] flex items-center space-x-2">
              <Calendar size={14} className="text-[#4A0E0E]" />
              <span>Private VIP Fittings</span>
            </p>
            <p>
              Complimentary champagne salon appointments include personal measurements by a master tailor and bespoke garment adjustments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
