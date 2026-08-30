'use client';

import React from 'react';
import { Phone, MapPin, Clock, MessageCircle, Heart } from 'lucide-react';
import { Language } from '../lib/types';
import businessData from '../data/business.json';
import i18nData from '../data/i18n.json';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = i18nData[language];
  const isAr = language === 'ar';
  const { brand, contact, branches } = businessData;

  return (
    <footer className="bg-shawarma-charcoal text-white border-t border-stone-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="h-12 w-auto flex items-center">
              <img
                src="/images/logo/shawarmaje-logo.svg"
                alt="شاورمجي"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {isAr
                ? 'مطعم شاورمجي الأردن — أصل الشاورما والجودة العالية. نقدم أشهى وجبات الشاورما العربي، الصاج، والسدور العائلية المحضرة من أجود المكونات الطازجة يومياً.'
                : 'Shawermaji Jordan — The Origin of Authentic Shawarma. Serving premium Arabic shawarma meals, crispy saj rolls, and grand family platters.'}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-shawarma-crimson text-white flex items-center justify-center text-xs font-bold transition-colors"
                title="Facebook"
              >
                f
              </a>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-shawarma-crimson text-white flex items-center justify-center text-xs font-bold transition-colors"
                title="Instagram"
              >
                ig
              </a>
              <a
                href={`https://wa.me/${contact.primary_whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center text-xs font-bold transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Branches Col */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-shawarma-gold tracking-wide">
              {isAr ? 'فروع إربد' : 'Irbid Branches'}
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              {branches.map((b) => (
                <li key={b.id} className="space-y-0.5">
                  <span className="font-bold text-white block">
                    {isAr ? b.name_ar : b.name_en}
                  </span>
                  <span className="text-stone-400 block text-[11px]">
                    {isAr ? b.address_ar : b.address_en}
                  </span>
                  <a
                    href={`tel:${b.phones[0]}`}
                    className="text-shawarma-gold hover:underline font-mono"
                  >
                    {b.phones[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-shawarma-gold tracking-wide">
              {isAr ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <a href="#menu" className="hover:text-shawarma-gold transition-colors">
                  {t.exploreMenu}
                </a>
              </li>
              <li>
                <a href="#branches" className="hover:text-shawarma-gold transition-colors">
                  {t.viewBranches}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contact.primary_whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.orderNow}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.talabat.com/jordan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-shawarma-gold transition-colors"
                >
                  {isAr ? 'طلبات الأردن (Talabat)' : 'Talabat Jordan'}
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-shawarma-gold tracking-wide">
              {t.openHours}
            </h3>
            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-shawarma-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">
                    {isAr ? 'السبت - الأربعاء:' : 'Saturday - Wednesday:'}
                  </p>
                  <p className="text-stone-400">9:00 AM - 3:30 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-shawarma-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">
                    {isAr ? 'الخميس والجمعة (سهرات):' : 'Thursday & Friday:'}
                  </p>
                  <p className="text-stone-400">9:00 AM - 4:00 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-6 border-t border-stone-800 text-center text-xs text-stone-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} {isAr ? 'مطعم شاورمجي الأردن. جميع الحقوق محفوظة.' : 'Shawermaji Jordan. All Rights Reserved.'}
          </p>
          <p className="flex items-center gap-1 text-[11px]">
            <span>{isAr ? 'صُنعت بحب وشاورما مقرمشة' : 'Crafted with passion for crispy shawarma'}</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
