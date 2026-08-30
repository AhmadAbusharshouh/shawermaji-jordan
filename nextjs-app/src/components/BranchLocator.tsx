'use client';

import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, Navigation, Check } from 'lucide-react';
import { Branch, Language } from '../lib/types';
import businessData from '../data/business.json';
import i18nData from '../data/i18n.json';

interface BranchLocatorProps {
  language: Language;
  selectedBranch: Branch;
  onSelectBranch: (branch: Branch) => void;
}

export const BranchLocator: React.FC<BranchLocatorProps> = ({
  language,
  selectedBranch,
  onSelectBranch
}) => {
  const t = i18nData[language];
  const isAr = language === 'ar';
  const branches = businessData.branches as Branch[];

  return (
    <section id="branches" className="py-12 sm:py-16 md:py-20 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
            <MapPin className="w-3.5 h-3.5 text-shawarma-crimson" />
            <span>{isAr ? 'عناوين الفروع' : 'Our Locations'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            {t.branchesTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 font-medium">
            {t.branchesSubtitle}
          </p>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {branches.map((branch) => {
            const isSelected = selectedBranch.id === branch.id;
            const whatsappPhone = branch.whatsapp.replace(/[^0-9]/g, '');

            return (
              <div
                key={branch.id}
                onClick={() => onSelectBranch(branch)}
                className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between space-y-5 ${
                  isSelected
                    ? 'border-shawarma-crimson bg-red-50/40 shadow-card-hover ring-2 ring-shawarma-crimson/20'
                    : 'border-stone-200 bg-white hover:border-stone-300 shadow-card'
                }`}
              >
                <div className="space-y-3">
                  {/* Branch Title & Selected Indicator */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-black text-base sm:text-lg text-stone-900 leading-snug">
                      {isAr ? branch.name_ar : branch.name_en}
                    </h3>
                    {isSelected && (
                      <span className="bg-shawarma-crimson text-white text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                        <Check className="w-3 h-3" />
                        <span>{isAr ? 'الفرع المختار' : 'Selected'}</span>
                      </span>
                    )}
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-2 text-xs sm:text-sm text-stone-600">
                    <MapPin className="w-4 h-4 text-shawarma-crimson shrink-0 mt-0.5" />
                    <span>{isAr ? branch.address_ar : branch.address_en}</span>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-2 text-xs text-stone-500">
                    <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{isAr ? branch.hours_ar : branch.hours_en}</span>
                  </div>

                  {/* Phone list */}
                  <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-2">
                    {branch.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-colors"
                      >
                        <Phone className="w-3 h-3 text-shawarma-crimson" />
                        <span>{phone}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Actions: Directions & WhatsApp Direct */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={branch.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 text-xs font-bold transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5 text-stone-600" />
                    <span>{t.getDirections}</span>
                  </a>

                  <a
                    href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                      isAr ? 'مرحباً، أرغب بالطلب من الفرع مباشرة' : 'Hello, I want to order from this branch'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
