'use client';

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Send, MapPin, Truck, Store, MessageCircle, AlertCircle } from 'lucide-react';
import { CartItem, Branch, Language } from '../lib/types';
import { generateWhatsAppOrderUrl } from '../lib/orderGenerator';
import businessData from '../data/business.json';
import i18nData from '../data/i18n.json';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  selectedBranch: Branch;
  onSelectBranch: (branch: Branch) => void;
  language: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  selectedBranch,
  onSelectBranch,
  language
}) => {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'takeaway'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const t = i18nData[language];
  const isAr = language === 'ar';
  const branches = businessData.branches as Branch[];
  const totalAmount = cartItems.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    if (!customerPhone.trim()) {
      setErrorMsg(isAr ? 'يرجى كتابة رقم الهاتف للمتابعة' : 'Please provide your phone number');
      return;
    }

    if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      setErrorMsg(isAr ? 'يرجى كتابة عنوان التوصيل في إربد' : 'Please provide delivery address');
      return;
    }

    setErrorMsg('');

    const url = generateWhatsAppOrderUrl({
      cartItems,
      branch: selectedBranch,
      fulfillment,
      customerName,
      customerPhone,
      deliveryAddress,
      notes,
      language
    });

    // Open WhatsApp in new tab
    window.open(url, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-shawarma-crimson text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-shawarma-gold" />
            </div>
            <div>
              <h2 className="font-black text-stone-900 text-base">{t.cartTitle}</h2>
              <span className="text-xs text-stone-500">
                {cartItems.length} {isAr ? 'أصناف مضافة' : 'items'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-stone-400 hover:text-red-600 p-1.5 transition-colors"
                title={isAr ? 'تفريغ السلة' : 'Clear cart'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              data-testid="close-cart"
              className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-16 h-16 bg-amber-100/80 rounded-full flex items-center justify-center mx-auto text-shawarma-crimson">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-sm font-bold text-stone-700">{t.cartEmpty}</p>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-shawarma-crimson hover:underline"
              >
                {t.exploreMenu} →
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="space-y-3">
                {cartItems.map((cartItem) => (
                  <div
                    key={cartItem.cartItemId}
                    className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-start justify-between">
                        <h4 className="font-black text-xs sm:text-sm text-stone-900">
                          {isAr ? cartItem.item.name_ar : cartItem.item.name_en}
                        </h4>
                        <span className="font-black text-xs sm:text-sm text-shawarma-crimson font-mono ml-2">
                          {cartItem.totalPrice.toFixed(2)} {isAr ? 'د.أ' : 'JOD'}
                        </span>
                      </div>

                      {cartItem.selectedOption && (
                        <p className="text-[11px] text-stone-600 font-medium">
                          ▫️ {cartItem.selectedOption}
                        </p>
                      )}

                      {cartItem.selectedAddons.length > 0 && (
                        <p className="text-[11px] text-stone-500">
                          ▫️ {cartItem.selectedAddons.map((a) => (isAr ? a.name_ar : a.name_en)).join(', ')}
                        </p>
                      )}

                      {cartItem.specialInstructions && (
                        <p className="text-[11px] text-amber-700 italic">
                          📝 {cartItem.specialInstructions}
                        </p>
                      )}

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 pt-2">
                        <div className="flex items-center border border-stone-300 rounded-lg bg-white p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartItemId, cartItem.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold font-mono">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartItemId, cartItem.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(cartItem.cartItemId)}
                          className="text-[11px] text-red-500 hover:text-red-700 font-medium ml-2"
                        >
                          {isAr ? 'حذف' : 'Remove'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fulfillment Switcher */}
              <div className="space-y-2 pt-3 border-t border-stone-200">
                <label className="text-xs font-bold text-stone-800 block">
                  {t.fulfillmentType}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                      fulfillment === 'delivery'
                        ? 'border-shawarma-crimson bg-red-50 text-shawarma-crimson shadow-sm'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>{t.delivery}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment('takeaway')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                      fulfillment === 'takeaway'
                        ? 'border-shawarma-crimson bg-red-50 text-shawarma-crimson shadow-sm'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{t.takeaway}</span>
                  </button>
                </div>
              </div>

              {/* Branch Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-800 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-shawarma-crimson" />
                  <span>{t.selectBranch}</span>
                </label>
                <select
                  value={selectedBranch.id}
                  onChange={(e) => {
                    const b = branches.find((item) => item.id === e.target.value);
                    if (b) onSelectBranch(b);
                  }}
                  className="w-full text-xs font-bold p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-shawarma-gold"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {isAr ? b.name_ar : b.name_en} ({b.phones[0]})
                    </option>
                  ))}
                </select>
              </div>

              {/* Customer Info Form */}
              <div className="space-y-3 pt-2 border-t border-stone-200">
                <h4 className="text-xs font-bold text-stone-800">{t.customerDetails}</h4>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.fullName}
                    className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-shawarma-gold"
                  />

                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.phoneNumber + ' (e.g. 078xxxxxxx)'}
                    className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-shawarma-gold font-mono"
                  />

                  {fulfillment === 'delivery' && (
                    <input
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder={t.deliveryAddress}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-shawarma-gold"
                    />
                  )}

                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.specialNotes}
                    className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-shawarma-gold"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Drawer Footer & WhatsApp Checkout Button */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-700">{t.cartTotal}</span>
              <span className="text-xl font-black text-stone-900 font-mono">
                {totalAmount.toFixed(2)} {isAr ? 'د.أ' : 'JOD'}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-4 rounded-2xl font-black text-sm shadow-lg shadow-emerald-600/25 transition-all transform active:scale-98"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.checkoutWhatsApp}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
