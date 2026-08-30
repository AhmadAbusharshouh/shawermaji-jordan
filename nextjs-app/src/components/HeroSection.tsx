'use client';

import React from 'react';
import { Sparkles, MessageCircle, Utensils, Star, ShieldCheck, Flame } from 'lucide-react';
import { Language, Branch } from '../lib/types';
import i18nData from '../data/i18n.json';
import businessData from '../data/business.json';

interface HeroSectionProps {
  language: Language;
  selectedBranch: Branch;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language, selectedBranch }) => {
  const t = i18nData[language];
  const isAr = language === 'ar';
  const phone = selectedBranch.whatsapp.replace(/[^0-9]/g, '');
  const directWhatsAppUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
    isAr
      ? 'مرحباً مطعم شاورمجي 🌯 أرغب في الطلب من الفرع مباشرة.'
      : 'Hello Shawermaji 🌯 I would like to place an order directly.'
  )}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/60 via-white to-stone-50 py-12 sm:py-16 md:py-20 border-b border-stone-200">
      {/* Decorative Warm Backdrops */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-red-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-start space-y-6">
            {/* Top Quality Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-100/80 border border-amber-300/80 text-amber-900 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm">
              <Flame className="w-4 h-4 text-shawarma-crimson fill-shawarma-crimson animate-bounce" />
              <span>{isAr ? 'أصل الشاورما والجودة العالية في الأردن' : 'Authentic Levantine Taste • Since 2018'}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-stone-900 tracking-tight leading-[1.2]">
              {t.heroHeading}
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg md:text-xl text-stone-600 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.heroSubheading}
            </p>

            {/* Trust and Rating Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-2 text-xs sm:text-sm text-stone-700">
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-stone-200 shadow-sm">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-stone-900">4.3 / 5.0</span>
                <span className="text-stone-500">({isAr ? '+5,200 تقييم' : '+5,200 reviews'})</span>
              </div>

              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-stone-200 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-stone-800">
                  {isAr ? 'دجاج ولحم بلدي طازج يومياً' : '100% Fresh Daily Cuts'}
                </span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-4">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 rounded-2xl font-black text-base shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.orderNow}</span>
              </a>

              <a
                href="#menu"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-7 py-3.5 rounded-2xl font-bold text-base shadow-md transition-all hover:bg-stone-800"
              >
                <Utensils className="w-4 h-4 text-shawarma-gold" />
                <span>{t.exploreMenu}</span>
              </a>
            </div>
          </div>

          {/* Right Visual / Hero Food Card Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Highlight Card */}
              <div className="relative bg-white rounded-3xl p-4 sm:p-6 border border-stone-200 shadow-xl overflow-hidden group">
                <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden bg-stone-900 mb-4">
                  <img
                    src="/images/menu/wajba_arabi_classic.webp"
                    alt="وجبة عربي شاورمجي"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 bg-shawarma-crimson text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
                    {isAr ? 'الأكثر طلباً 🔥' : 'Best Seller 🔥'}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-sm text-white px-3 py-1 rounded-xl text-xs font-bold">
                    {isAr ? 'خبز صاج مقمر + مثومة أصلية' : 'Crispy Saj + Signature Toum'}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black text-stone-900">
                      {isAr ? 'وجبة عربي عادي (10 قطع)' : 'Classic Arabic Meal (10 Pcs)'}
                    </h3>
                    <span className="text-xl font-black text-shawarma-crimson">
                      2.35 {isAr ? 'د.أ' : 'JOD'}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    {isAr
                      ? '10 قطع شاورما صاج مقطعة، بطاطا مقلية ذهبية، مثومة شاورمجي الشهية ومخلل بلدي.'
                      : '10 sliced chicken shawarma saj bites with golden fries, signature toum, and pickles.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600 font-semibold">
                  <span>📍 {isAr ? selectedBranch.name_ar : selectedBranch.name_en}</span>
                  <a
                    href="#menu"
                    className="text-shawarma-crimson hover:underline font-bold"
                  >
                    {isAr ? 'طلب الوجبة ←' : 'Order Now →'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
