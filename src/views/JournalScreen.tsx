import React, { useState } from 'react';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/products';
import { JournalArticle, Screen } from '../types';

interface JournalScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const JournalScreen: React.FC<JournalScreenProps> = ({ onNavigate }) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <button
          onClick={() => setSelectedArticle(null)}
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#5F5E5E] hover:text-[#1A1A1A] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Gazette Articles</span>
        </button>

        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#4A0E0E]">
            Editorial Essay
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1A1A1A] leading-tight">
            {selectedArticle.title}
          </h1>
          <p className="font-serif text-xl text-[#5F5E5E] italic">
            {selectedArticle.subtitle}
          </p>
          <div className="flex items-center space-x-6 text-xs text-[#5F5E5E] pt-2 border-b border-[#E5E5E5] pb-4">
            <span className="flex items-center space-x-1.5">
              <Calendar size={13} />
              <span>{selectedArticle.date}</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Clock size={13} />
              <span>{selectedArticle.readTime}</span>
            </span>
          </div>
        </div>

        <div className="aspect-[16/9] bg-[#EEEEEE] overflow-hidden">
          <img
            src={selectedArticle.image}
            alt={selectedArticle.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="space-y-6 text-base text-[#1A1A1A] font-light leading-relaxed max-w-2xl mx-auto pt-6">
          {selectedArticle.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="pt-12 text-center border-t border-[#E5E5E5]">
          <button
            onClick={() => onNavigate('collections')}
            className="bg-[#1A1A1A] text-white px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#4A0E0E] transition-colors"
          >
            Explore The Collection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#4A0E0E]">
          The kri .clo Gazette
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A] tracking-tight">
          Essays on Form & Fiber
        </h1>
        <p className="text-xs sm:text-sm text-[#5F5E5E]">
          Dispatches from our Milanese atelier on sustainable tailoring, material science, and the architecture of silhouettes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {JOURNAL_ARTICLES.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="group cursor-pointer space-y-4 bg-white border border-[#E5E5E5] p-6 hover:border-[#1A1A1A] transition-all"
          >
            <div className="aspect-[16/10] bg-[#EEEEEE] overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-[#5F5E5E] uppercase tracking-wider">
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="font-serif text-2xl text-[#1A1A1A] group-hover:text-[#4A0E0E] transition-colors">
                {article.title}
              </h3>
              <p className="text-xs text-[#5F5E5E] line-clamp-2 leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
