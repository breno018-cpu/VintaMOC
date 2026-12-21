'use client';

import React, { useState } from 'react';
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

export default function VintaMocMobileBottomNav() {
  const { itemsCount, setIsCartOpen } = useCart();
  const { favoritesCount, setIsFavoritesOpen } = useFavorites();
  const [activeKey, setActiveKey] = useState<'home' | 'catalog' | 'search'>('home');

  const scrollToTop = () => {
    setActiveKey('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    setActiveKey('catalog');
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const focusSearch = () => {
    setActiveKey('search');
    const input = document.querySelector('input[type="text"]') as HTMLInputElement;
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => input.focus(), 250);
    }
  };

  return (
    <nav
      aria-label="Navegação mobile"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#EDE6DA]/98 backdrop-blur-md border-t border-[#B5AA9C]/50 shadow-[0_-6px_24px_rgba(20,18,16,0.08)] pt-1.5 pb-safe px-2 select-none text-[#141210]"
    >
      <div className="grid grid-cols-5 max-w-md mx-auto">
        <button
          type="button"
          onClick={scrollToTop}
          className={`flex flex-col items-center justify-center min-h-[46px] gap-0.5 transition-colors cursor-pointer active:scale-95 ${
            activeKey === 'home' ? 'text-[#C8570F]' : 'text-[#141210]/70'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold font-sans">Início</span>
        </button>

        <button
          type="button"
          onClick={scrollToCatalog}
          className={`flex flex-col items-center justify-center min-h-[46px] gap-0.5 transition-colors cursor-pointer active:scale-95 ${
            activeKey === 'catalog' ? 'text-[#C8570F]' : 'text-[#141210]/70'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] font-semibold font-sans">Catálogo</span>
        </button>

        <button
          type="button"
          onClick={focusSearch}
          className={`flex flex-col items-center justify-center min-h-[46px] gap-0.5 transition-colors cursor-pointer active:scale-95 ${
            activeKey === 'search' ? 'text-[#C8570F]' : 'text-[#141210]/70'
          }`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-semibold font-sans">Buscar</span>
        </button>

        <button
          type="button"
          onClick={() => setIsFavoritesOpen(true)}
          className="flex flex-col items-center justify-center min-h-[46px] gap-0.5 text-[#141210]/70 hover:text-[#141210] transition-colors cursor-pointer active:scale-95"
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#141210] text-[#EDE6DA] text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold font-sans">Salvos</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center min-h-[46px] gap-0.5 text-[#141210] transition-colors cursor-pointer active:scale-95"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-2 bg-[#C8570F] text-[#EDE6DA] text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
              {itemsCount}
            </span>
          </div>
          <span className="text-[10px] font-bold font-sans">Sacola</span>
        </button>
      </div>
    </nav>
  );
}
