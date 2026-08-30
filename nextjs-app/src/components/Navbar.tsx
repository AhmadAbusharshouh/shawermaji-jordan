'use client';

import React from 'react';
import { ShoppingBag, Phone, MapPin, Globe, Clock } from 'lucide-react';
import { Language, Branch } from '../lib/types';
import businessData from '../data/business.json';
import i18nData from '../data/i18n.json';

interface NavbarProps {
  language: Language;
  onLanguageToggle: () => void;
  cartCount: number;
  onOpenCart: () => void;
  selectedBranch: Branch;
  onSelectBranch: (branch: Branch) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageToggle,
  cartCount,
  onOpenCart,
  selectedBranch,
  onSelectBranch
}) => {
  const t = i18nData[language];
  const isAr = language === 'ar';
  const branches = businessData.branches as Branch[];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm transition-all">
      {/* Top Announcement & Quick Contact Bar */}
      <div className="bg-shawarma-charcoal text-white text-xs py-2 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-shawarma-gold font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>{isAr ? 'يومياً 9:00 ص - 3:30 فجراً' : 'Daily 9:00 AM - 3:30 AM'}</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-shawarma-gold" />
              <span>{isAr ? 'إربد - 3 فروع في خدمتك' : 'Irbid - 3 Branches Ready'}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${selectedBranch.phones[0]}`}
              className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white px-2.5 py-1 rounded-full transition-colors font-mono text-xs"
            >
              <Phone className="w-3 h-3 text-shawarma-gold" />
              <span>{selectedBranch.phones[0]}</span>
            </a>

            <button
              onClick={onLanguageToggle}
              className="flex items-center gap-1 bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white px-2.5 py-1 rounded-full text-xs font-bold transition-all border border-stone-700"
              title="Toggle Language"
            >
              <Globe className="w-3 h-3 text-shawarma-gold" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar with Centered Emblem */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Left Side: Branch Selector */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <label className="text-[11px] font-semibold text-stone-500 block mb-0.5">
              {isAr ? 'الفرع الحالي:' : 'Current Branch:'}
            </label>
            <select
              value={selectedBranch.id}
              onChange={(e) => {
                const b = branches.find((item) => item.id === e.target.value);
                if (b) onSelectBranch(b);
              }}
              className="bg-stone-100 hover:bg-stone-200/80 border border-stone-300 text-stone-900 text-xs font-bold rounded-lg px-2.5 py-1.5 pr-6 cursor-pointer focus:outline-none focus:ring-2 focus:ring-shawarma-gold transition-all"
            >
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {isAr ? b.name_ar : b.name_en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center: Brand Logo */}
        <div className="flex flex-col items-center">
          <a href="#" className="flex items-center gap-2 group">
            <div className="h-10 sm:h-12 w-auto flex items-center justify-center">
              <img
                src="/images/logo/shawarmaje-logo.svg"
                alt="شاورمجي | Shawermaji"
                className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </div>
          </a>
        </div>

        {/* Right Side: Fast Links & Cart Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#menu"
            className="hidden md:inline-flex items-center gap-1 text-sm font-bold text-stone-700 hover:text-shawarma-crimson transition-colors px-3 py-1.5"
          >
            {t.exploreMenu}
          </a>

          <a
            href="#branches"
            className="hidden lg:inline-flex items-center gap-1 text-sm font-bold text-stone-700 hover:text-shawarma-crimson transition-colors px-3 py-1.5"
          >
            {t.viewBranches}
          </a>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            data-testid="cart-button"
            className="relative flex items-center gap-2 bg-shawarma-crimson hover:bg-shawarma-crimsonHover text-white px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all transform active:scale-95"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-shawarma-gold" />
            <span className="hidden xs:inline">{t.viewCart}</span>
            {cartCount > 0 && (
              <span className="bg-shawarma-gold text-shawarma-charcoal font-black text-xs px-2 py-0.5 rounded-full shadow-inner animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
