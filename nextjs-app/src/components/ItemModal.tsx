'use client';

import React, { useState } from 'react';
import { X, Plus, Minus, Check, ShoppingBag, Flame, Sparkles } from 'lucide-react';
import { MenuItem, Addon, Language, CartItem } from '../lib/types';
import addonsData from '../data/addons.json';
import i18nData from '../data/i18n.json';

interface ItemModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  language: Language;
}

export const ItemModal: React.FC<ItemModalProps> = ({
  item,
  isOpen,
  onClose,
  onAddToCart,
  language
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);
  const [notes, setNotes] = useState('');

  if (!isOpen || !item) return null;

  const t = i18nData[language];
  const isAr = language === 'ar';
  const addons = addonsData as Addon[];

  // Set default option if available and none selected
  const options = item.options || [];
  const currentOption = selectedOption || (options.length > 0 ? options[0] : '');

  // Calculate base price adjustments if any option modifies price
  let optionExtra = 0;
  if (currentOption.includes('+0.40') || currentOption.includes('+0.4')) optionExtra = 0.40;
  if (currentOption.includes('+0.50') || currentOption.includes('+0.5')) optionExtra = 0.50;
  if (currentOption.includes('+0.60') || currentOption.includes('+0.6')) optionExtra = 0.60;

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + optionExtra + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (addon: Addon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleConfirm = () => {
    const newCartItem: CartItem = {
      cartItemId: `${item.id}-${Date.now()}`,
      item,
      quantity,
      selectedOption: currentOption,
      selectedAddons,
      specialInstructions: notes,
      totalPrice
    };
    onAddToCart(newCartItem);
    // Reset state and close
    setQuantity(1);
    setSelectedOption('');
    setSelectedAddons([]);
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header & Image */}
        <div className="relative h-48 sm:h-56 bg-stone-900 overflow-hidden">
          <img
            src={item.image}
            alt={isAr ? item.name_ar : item.name_en}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            data-testid="close-modal"
            className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          {(item.badge_ar || item.badge_en) && (
            <div className="absolute bottom-3 left-3 bg-shawarma-crimson text-white text-xs font-black px-3 py-1 rounded-full shadow-lg">
              {isAr ? item.badge_ar : item.badge_en}
            </div>
          )}
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-black text-stone-900">
                {isAr ? item.name_ar : item.name_en}
              </h3>
              <span className="text-xl font-black text-shawarma-crimson shrink-0">
                {item.price.toFixed(2)} {isAr ? 'د.أ' : 'JOD'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-relaxed">
              {isAr ? item.description_ar : item.description_en}
            </p>
          </div>

          {/* Options Selection (Meat Type, etc.) */}
          {options.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <label className="text-xs font-bold text-stone-800 block">
                {t.selectOption}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs font-bold transition-all ${
                      currentOption === opt
                        ? 'border-shawarma-crimson bg-red-50/60 text-shawarma-crimson shadow-sm'
                        : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <span>{opt}</span>
                    {currentOption === opt && <Check className="w-4 h-4 text-shawarma-crimson" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add-ons & Extras */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-shawarma-gold" />
              <span>{t.suggestedAddons}</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {addons.slice(0, 6).map((addon) => {
                const isSelected = selectedAddons.some((a) => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm'
                        : 'border-stone-200 bg-stone-50/50 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <span className="truncate">{isAr ? addon.name_ar : addon.name_en}</span>
                    <span className="font-bold shrink-0 ml-1">
                      +{addon.price.toFixed(2)} {isAr ? 'د.أ' : 'JOD'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Special Notes */}
          <div className="space-y-1 pt-2 border-t border-stone-100">
            <label className="text-xs font-bold text-stone-800 block">
              {t.specialNotes}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={isAr ? 'مثال: زيادة ثومية، بدون مخلل...' : 'e.g. Extra toum, no pickles...'}
              className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-shawarma-gold"
            />
          </div>
        </div>

        {/* Modal Footer (Quantity & Add to Cart CTA) */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 bg-white border border-stone-300 rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded-lg font-bold"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center font-black text-sm text-stone-900 font-mono">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded-lg font-bold"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add CTA */}
          <button
            onClick={handleConfirm}
            className="flex-1 flex items-center justify-center gap-2 bg-shawarma-crimson hover:bg-shawarma-crimsonHover text-white py-3 px-4 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.98]"
          >
            <ShoppingBag className="w-4 h-4 text-shawarma-gold" />
            <span>{t.addToCart}</span>
            <span className="font-mono ml-1 font-black">
              ({totalPrice.toFixed(2)} {isAr ? 'د.أ' : 'JOD'})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
