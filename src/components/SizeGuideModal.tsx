import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState<'cm' | 'inches'>('cm');

  if (!isOpen) return null;

  const sizeChart = [
    {
      size: 'XS / IT 38 / US 2',
      bust: unit === 'cm' ? '80 - 84' : '31.5 - 33',
      waist: unit === 'cm' ? '62 - 66' : '24.5 - 26',
      hip: unit === 'cm' ? '88 - 92' : '34.5 - 36'
    },
    {
      size: 'S / IT 40 / US 4',
      bust: unit === 'cm' ? '85 - 89' : '33.5 - 35',
      waist: unit === 'cm' ? '67 - 71' : '26.5 - 28',
      hip: unit === 'cm' ? '93 - 97' : '36.5 - 38'
    },
    {
      size: 'M / IT 42 / US 6',
      bust: unit === 'cm' ? '90 - 94' : '35.5 - 37',
      waist: unit === 'cm' ? '72 - 76' : '28.5 - 30',
      hip: unit === 'cm' ? '98 - 102' : '38.5 - 40'
    },
    {
      size: 'L / IT 44 / US 8',
      bust: unit === 'cm' ? '95 - 100' : '37.5 - 39.5',
      waist: unit === 'cm' ? '77 - 82' : '30.5 - 32.5',
      hip: unit === 'cm' ? '103 - 108' : '40.5 - 42.5'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div className="relative bg-[#F9F8F3] border border-[#E5E5E5] w-full max-w-2xl shadow-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5]">
            <div className="flex items-center space-x-3">
              <Ruler size={20} className="text-[#1A1A1A]" />
              <h3 className="font-serif text-2xl text-[#1A1A1A]">Atelier Size & Fit Guide</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#5F5E5E] hover:text-[#1A1A1A] transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center justify-between py-4 border-b border-[#E5E5E5]/60">
            <p className="text-xs text-[#5F5E5E]">
              All garments are tailored true to European standard sizing.
            </p>
            <div className="flex border border-[#E5E5E5] bg-white">
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  unit === 'cm' ? 'bg-[#1A1A1A] text-white' : 'text-[#5F5E5E] hover:bg-[#EEEEEE]'
                }`}
              >
                CM
              </button>
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  unit === 'inches' ? 'bg-[#1A1A1A] text-white' : 'text-[#5F5E5E] hover:bg-[#EEEEEE]'
                }`}
              >
                Inches
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="py-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#1A1A1A] text-[11px] uppercase tracking-widest text-[#5F5E5E]">
                  <th className="pb-3 font-semibold">Standard Size</th>
                  <th className="pb-3 font-semibold">Bust ({unit})</th>
                  <th className="pb-3 font-semibold">Waist ({unit})</th>
                  <th className="pb-3 font-semibold">Hip ({unit})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {sizeChart.map((row) => (
                  <tr key={row.size} className="hover:bg-white/60 transition-colors">
                    <td className="py-3.5 font-medium text-[#1A1A1A]">{row.size}</td>
                    <td className="py-3.5 text-[#5F5E5E]">{row.bust}</td>
                    <td className="py-3.5 text-[#5F5E5E]">{row.waist}</td>
                    <td className="py-3.5 text-[#5F5E5E]">{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Measuring Advice */}
          <div className="bg-white p-4 border border-[#E5E5E5] text-xs text-[#5F5E5E] space-y-2">
            <p className="font-semibold text-[#1A1A1A] uppercase tracking-wider text-[11px]">
              How to Measure
            </p>
            <p>
              • <strong className="text-[#1A1A1A]">Bust:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.
            </p>
            <p>
              • <strong className="text-[#1A1A1A]">Waist:</strong> Measure around your natural waistline, where your trousers or skirts naturally rest.
            </p>
            <p>
              • <strong className="text-[#1A1A1A]">Hips:</strong> Measure around the fullest point of your hips with feet together.
            </p>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-[#1A1A1A] text-[#F9F8F3] text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors"
            >
              Close Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
