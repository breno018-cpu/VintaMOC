'use client';

import React from 'react';
import { Home, LayoutGrid, Search, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

export default function VintaMocMobileBottomNav() {
  const { itemsCount, setIsCartOpen } = useCart();
  const { favoritesCount, setIsFavoritesOpen } = useFavorites();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const focusSearch = () => {
    const input = document.querySelector('input[type="text"]') as HTMLInputElement;
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <nav
      aria-label="Navegação mobile"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#EDE6DA]/95 backdrop-blur-md border-t border-[#B5AA9C]/40 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] py-2 px-3 select-none text-[#141210]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        
        {/* Início */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex flex-col items-center gap-1 text-neutral-700 hover:text-black transition-colors cursor-pointer py-1 px-2"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold font-sans">Início</span>
        </button>

        {/* Catálogo */}
        <button
          type="button"
          onClick={scrollToCatalog}
          className="flex flex-col items-center gap-1 text-neutral-700 hover:text-black transition-colors cursor-pointer py-1 px-2"
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] font-bold font-sans">Catálogo</span>
        </button>

        {/* Busca */}
        <button
          type="button"
          onClick={focusSearch}
          className="flex flex-col items-center gap-1 text-neutral-700 hover:text-black transition-colors cursor-pointer py-1 px-2"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-bold font-sans">Busca</span>
        </button>

        {/* Favoritos */}
        <button
          type="button"
          onClick={() => setIsFavoritesOpen(true)}
          className="flex flex-col items-center gap-1 text-neutral-700 hover:text-black transition-colors cursor-pointer py-1 px-2 relative"
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-black text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold font-sans">Favoritos</span>
        </button>

        {/* Sacola / Carrinho */}
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center gap-1 text-neutral-900 hover:text-black transition-colors cursor-pointer py-1 px-2 relative"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-2 bg-[#C8570F] text-[#EDE6DA] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {itemsCount}
            </span>
          </div>
          <span className="text-[10px] font-bold font-sans">Sacola</span>
        </button>

      </div>
    </nav>
  );
}