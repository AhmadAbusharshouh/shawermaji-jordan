'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { MenuSection } from '../components/MenuSection';
import { ReelsShowcase } from '../components/ReelsShowcase';
import { ReviewsMarquee } from '../components/ReviewsMarquee';
import { BranchLocator } from '../components/BranchLocator';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { Language, CartItem, Branch } from '../lib/types';
import businessData from '../data/business.json';

export default function HomePage() {
  const [language, setLanguage] = useState<Language>('ar');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch>(
    (businessData.branches as Branch[])[0]
  );

  // Sync document direction with language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const handleLanguageToggle = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      // Check if exact same item configuration exists
      const existingIdx = prev.findIndex(
        (i) =>
          i.item.id === item.item.id &&
          i.selectedOption === item.selectedOption &&
          JSON.stringify(i.selectedAddons.map((a) => a.id).sort()) ===
            JSON.stringify(item.selectedAddons.map((a) => a.id).sort())
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + item.quantity;
        const unitPrice = updated[existingIdx].totalPrice / updated[existingIdx].quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty,
          totalPrice: unitPrice * newQty
        };
        return updated;
      }
      return [...prev, item];
    });
  };

  const handleUpdateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(cartItemId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => {
        if (item.cartItemId === cartItemId) {
          const unitPrice = item.totalPrice / item.quantity;
          return {
            ...item,
            quantity: newQuantity,
            totalPrice: unitPrice * newQuantity
          };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation Header */}
      <Navbar
        language={language}
        onLanguageToggle={handleLanguageToggle}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        selectedBranch={selectedBranch}
        onSelectBranch={setSelectedBranch}
      />

      {/* Hero Banner */}
      <HeroSection language={language} selectedBranch={selectedBranch} />

      {/* Menu & Ordering Engine */}
      <MenuSection language={language} onAddToCart={handleAddToCart} />

      {/* Sizzle Videos & Reels Carousel */}
      <ReelsShowcase language={language} />

      {/* Social Proof Reviews Marquee */}
      <ReviewsMarquee language={language} />

      {/* Interactive Branch Locator */}
      <BranchLocator
        language={language}
        selectedBranch={selectedBranch}
        onSelectBranch={setSelectedBranch}
      />

      {/* FAQ Section */}
      <FaqSection language={language} />

      {/* Footer */}
      <Footer language={language} />

      {/* Cart Drawer Modal */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        selectedBranch={selectedBranch}
        onSelectBranch={setSelectedBranch}
        language={language}
      />
    </main>
  );
}
