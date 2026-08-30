'use client';

import React from 'react';
import { Play, Eye, Heart, Flame, Sparkles } from 'lucide-react';
import { Language, VideoReel } from '../lib/types';
import videosData from '../data/videos-showcase.json';
import i18nData from '../data/i18n.json';

interface ReelsShowcaseProps {
  language: Language;
}

export const ReelsShowcase: React.FC<ReelsShowcaseProps> = ({ language }) => {
  const t = i18nData[language];
  const isAr = language === 'ar';
  const reels = videosData.reels as VideoReel[];

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-red-100 text-shawarma-crimson px-3 py-1 rounded-full text-xs font-bold">
            <Flame className="w-3.5 h-3.5 fill-shawarma-crimson" />
            <span>{isAr ? 'فيديوهات وقرمشة' : 'Viral Sizzle & ASMR'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            {t.reelsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 font-medium">
            {t.reelsSubtitle}
          </p>
        </div>

        {/* Reels Horizontal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="group relative rounded-3xl overflow-hidden bg-stone-900 border border-stone-200 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-end aspect-[9/14] cursor-pointer"
            >
              {/* Thumbnail Background */}
              <img
                src={reel.thumbnail}
                alt={isAr ? reel.title_ar : reel.title_en}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center group-hover:scale-110 group-hover:bg-shawarma-crimson transition-all">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </div>
              </div>

              {/* Top Tag */}
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-shawarma-gold text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/10">
                {isAr ? reel.tag_ar : reel.tag_en}
              </div>

              {/* Bottom Details */}
              <div className="relative z-10 p-4 space-y-2 text-white">
                <h3 className="font-black text-sm sm:text-base leading-snug line-clamp-2">
                  {isAr ? reel.title_ar : reel.title_en}
                </h3>

                <div className="flex items-center justify-between text-xs text-stone-300 font-semibold pt-1 border-t border-white/10">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-shawarma-gold" />
                    <span>{reel.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                    <span>{reel.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
