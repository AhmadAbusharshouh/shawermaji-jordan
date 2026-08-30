'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Language, FaqItem } from '../lib/types';
import faqData from '../data/faq.json';
import i18nData from '../data/i18n.json';

interface FaqSectionProps {
  language: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ language }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = i18nData[language];
  const isAr = language === 'ar';
  const faqs = faqData as FaqItem[];

  return (
    <section className="py-12 sm:py-16 bg-stone-50/50 border-t border-stone-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
            <span>{isAr ? 'إجابات سريعة' : 'Need Help?'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            {t.faqTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 font-medium">
            {t.faqSubtitle}
          </p>
        </div>

        {/* Accordion Items */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-start flex items-center justify-between gap-3 font-black text-xs sm:text-sm text-stone-900 hover:bg-stone-50 transition-colors"
                >
                  <span>{isAr ? faq.q_ar : faq.q_en}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-shawarma-crimson' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 mt-1">
                    <p className="pt-2">{isAr ? faq.a_ar : faq.a_en}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
