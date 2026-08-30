'use client';

import React, { useState, useMemo } from 'react';
import { Search, Plus, Sparkles, Box, Users, Flame, UtensilsCrossed, Wine, Check } from 'lucide-react';
import { MenuCategory, MenuItem, Language, CartItem } from '../lib/types';
import menuData from '../data/menu.json';
import i18nData from '../data/i18n.json';
import { ItemModal } from './ItemModal';

interface MenuSectionProps {
  language: Language;
  onAddToCart: (cartItem: CartItem) => void;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'box':
      return <Box className="w-4 h-4" />;
    case 'sandwich':
      return <UtensilsCrossed className="w-4 h-4" />;
    case 'users':
      return <Users className="w-4 h-4" />;
    case 'flame':
      return <Flame className="w-4 h-4" />;
    case 'sparkles':
      return <Sparkles className="w-4 h-4" />;
    case 'cup':
      return <Wine className="w-4 h-4" />;
    default:
      return <Sparkles className="w-4 h-4" />;
  }
};

export const MenuSection: React.FC<MenuSectionProps> = ({ language, onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const t = i18nData[language];
  const isAr = language === 'ar';
  const categories = menuData.categories as MenuCategory[];

  const allItems = useMemo(() => {
    return categories.flatMap((cat) =>
      cat.items.map((item) => ({
        ...item,
        categoryId: cat.id,
        categoryName_ar: cat.name_ar,
        categoryName_en: cat.name_en
      }))
    );
  }, [categories]);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.categoryId === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name_ar.toLowerCase().includes(q) ||
        item.name_en.toLowerCase().includes(q) ||
        item.description_ar.toLowerCase().includes(q) ||
        item.description_en.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [allItems, activeCategory, searchQuery]);

  const handleOpenItemModal = (item: MenuItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultCartItem: CartItem = {
      cartItemId: `${item.id}-${Date.now()}`,
      item,
      quantity: 1,
      selectedOption: item.options && item.options.length > 0 ? item.options[0] : undefined,
      selectedAddons: [],
      totalPrice: item.price
    };
    onAddToCart(defaultCartItem);

    setAddedNotice(item.id);
    setTimeout(() => setAddedNotice(null), 1800);
  };

  return (
    <section id="menu" className="py-12 sm:py-16 md:py-20 bg-stone-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-shawarma-crimson" />
            <span>{isAr ? 'منيو طازج ولذيذ' : 'Fresh & Mouthwatering Menu'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-stone-900">
            {t.menuTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 font-medium">
            {t.menuSubtitle}
          </p>
        </div>

        {/* Search & Category Filter Header (Sticky / Clean) */}
        <div className="space-y-4">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-stone-400 absolute top-3.5 left-3.5 rtl:left-auto rtl:right-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث في المنيو (مثلاً: وجبة عربي، سدر، كعكة...)'
                  : 'Search menu (e.g. Arabic Meal, Sder, Kaakeh...)'
              }
              className="w-full text-xs sm:text-sm py-2.5 px-10 bg-white border border-stone-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-shawarma-gold transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute top-2.5 right-3 rtl:right-auto rtl:left-3 text-stone-400 hover:text-stone-600 text-xs bg-stone-100 px-2 py-1 rounded-md"
              >
                {isAr ? 'مسح' : 'Clear'}
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
            <button
              onClick={() => setActiveCategory('all')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4 text-shawarma-gold" />
              <span>{t.allCategories}</span>
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-stone-900 text-white shadow-md'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{isAr ? cat.name_ar : cat.name_en}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8">
            <p className="text-stone-500 text-sm font-medium">
              {isAr ? 'لا توجد نتائج مطابقة لبحثك.' : 'No menu items match your search.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenItemModal(item)}
                className="group bg-white rounded-3xl border border-stone-200/90 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer hover:-translate-y-1"
              >
                <div>
                  {/* Card Image Banner */}
                  <div className="relative h-48 w-full bg-stone-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={isAr ? item.name_ar : item.name_en}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Badge */}
                    {(item.badge_ar || item.badge_en) && (
                      <div className="absolute top-3 right-3 bg-shawarma-crimson text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-md">
                        {isAr ? item.badge_ar : item.badge_en}
                      </div>
                    )}

                    {/* Price Pill */}
                    <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-stone-900 px-3 py-1 rounded-xl text-xs font-black shadow-sm font-mono">
                      {item.price.toFixed(2)} {isAr ? 'د.أ' : 'JOD'}
                    </div>
                  </div>

                  {/* Card Text Body */}
                  <div className="p-4 space-y-1.5">
                    <h3 className="font-black text-stone-900 text-sm sm:text-base group-hover:text-shawarma-crimson transition-colors line-clamp-1">
                      {isAr ? item.name_ar : item.name_en}
                    </h3>
                    <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                      {isAr ? item.description_ar : item.description_en}
                    </p>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-4 pt-0">
                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(item, e)}
                    className={`w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-bold transition-all shadow-sm ${
                      addedNotice === item.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-50 hover:bg-shawarma-gold text-stone-900 border border-amber-200/80 hover:border-amber-400'
                    }`}
                  >
                    {addedNotice === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.addedToCart}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.addToCart}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Item Customization Modal */}
      <ItemModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={onAddToCart}
        language={language}
      />
    </section>
  );
};
