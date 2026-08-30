'use client';

import React from 'react';
import { Star, MessageSquareQuote, CheckCircle2, ThumbsUp } from 'lucide-react';
import { Language, CustomerReview } from '../lib/types';
import reviewsData from '../data/reviews.json';
import i18nData from '../data/i18n.json';

interface ReviewsMarqueeProps {
  language: Language;
}

export const ReviewsMarquee: React.FC<ReviewsMarqueeProps> = ({ language }) => {
  const t = i18nData[language];
  const isAr = language === 'ar';
  const reviews = reviewsData as CustomerReview[];

  return (
    <section className="py-12 sm:py-16 bg-stone-50/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
            <ThumbsUp className="w-3.5 h-3.5 text-amber-700" />
            <span>{isAr ? 'ثقة زبائننا' : 'Customer Testimonials'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
            {t.reviewsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 font-medium">
            {t.reviewsSubtitle}
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-5 rounded-3xl border border-stone-200 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating Stars & Source */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] bg-stone-100 text-stone-600 font-semibold px-2 py-0.5 rounded-md">
                    {review.source}
                  </span>
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
                  "{isAr ? review.comment_ar : review.comment_en}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-stone-900 flex items-center gap-1">
                    <span>{isAr ? review.author_ar : review.author_en}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <span className="text-[11px] text-stone-400">{review.date}</span>
                </div>
                <span className="text-[11px] font-bold text-shawarma-crimson">
                  {review.branch_ar}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
