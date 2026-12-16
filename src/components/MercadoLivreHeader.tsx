'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  MapPin,
  Heart,
  Tag,
  X,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import MercadoLivreCuponsModal from './MercadoLivreCuponsModal';
import FavoritesDrawer from './FavoritesDrawer';
import VintaMocFitGuideModal from './VintaMocFitGuideModal';

interface HeaderProps {
  searchTerm?: string;
  onSearchChange?: (val: string) => void;
  onCategorySelect?: (cat: string) => void;
}

export default function MercadoLivreHeader({
  searchTerm = '',
  onSearchChange,
  onCategorySelect
}: HeaderProps) {
  const router = useRouter();
  const { itemsCount, setIsCartOpen } = useCart();
  const { favoritesCount, setIsFavoritesOpen } = useFavorites();
  const [cepModalOpen, setCepModalOpen] = useState(false);
  const [cuponsModalOpen, setCuponsModalOpen] = useState(false);
  const [fitGuideOpen, setFitGuideOpen] = useState(false);
  const [userCep, setUserCep] = useState('01310-100');
  const [tempCep, setTempCep] = useState('');

  const categories = [
    { label: 'Catálogo', value: 'todos' },
    { label: 'Camisetas 260g', value: 'camisetas' },
    { label: 'Moletons 400g', value: 'moletons' },
    { label: 'Calças & Bermudas', value: 'calcas' },
    { label: 'Jaquetas', value: 'jaquetas' },
    { label: 'Acessórios', value: 'acessorios' },
  ];

  const handleCategoryClick = (catVal: string) => {
    if (onCategorySelect) {
      onCategorySelect(catVal);
    } else {
      router.push(`/catalogo?categoria=${catVal}`);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSearchChange && searchTerm.trim()) {
      router.push(`/catalogo?busca=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleApplyCep = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempCep.length >= 8) {
      setUserCep(tempCep);
      setCepModalOpen(false);
    }
  };

  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="bg-[#faf8f5]/95 backdrop-blur-md text-[#1d1512] sticky top-0 z-40 border-b border-[#ede5da] transition-all">
        
        {/* Top Minimal Ticker: High-Fashion Monolith */}
        <div className="bg-[#1d1512] text-[#f5f1e8] text-[9.5px] py-2 px-4 sm:px-8 font-mono tracking-[0.25em] uppercase">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#cfbea9] animate-pulse" />
              <span className="font-bold">
                VINTAMOC &bull; CONCEBIDO EM MONTES CLAROS, MG &bull; MALHAS 260G A 400G
              </span>
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setCuponsModalOpen(true)}
                className="hover:text-white text-[#cfbea9] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Tag className="w-3 h-3 text-[#cfbea9]" />
                <span>CUPOM: VINTA10</span>
              </button>
              <span className="hidden md:inline text-[#634636]">|</span>
              <span className="hidden md:inline text-[#cfbea9]">
                FRETE GRÁTIS BRASIL ACIMA DE R$ 199 &bull; ATÉ 10X SEM JUROS
              </span>
            </div>
          </div>
        </div>

        {/* Main Architectural Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-6">
            
            {/* Brand Monolith Logotype */}
            <Link href="/" className="flex items-baseline gap-3 flex-shrink-0 group">
              <span className="text-2xl sm:text-3xl font-black uppercase tracking-[-0.07em] font-sans text-[#1d1512] leading-none group-hover:tracking-[-0.05em] transition-all">
                VINTAMOC
              </span>
              <span className="text-[8.5px] font-mono uppercase tracking-[0.3em] text-[#634636] font-bold hidden sm:inline">
                ATELIER // 2025
              </span>
            </Link>

            {/* Center High-Fashion Navigation Menu */}
            <nav className="hidden lg:flex items-center gap-7 text-[11px] font-mono uppercase tracking-[0.15em] text-[#634636]">
              {categories.map((cat, idx) => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryClick(cat.value)}
                  className={`relative py-1 transition-all cursor-pointer ${
                    idx === 0
                      ? 'text-[#1d1512] font-black border-b-2 border-[#1d1512]'
                      : 'hover:text-[#1d1512] hover:font-bold'
                  }`}
                >
                  {cat.label}
                </button>
              ))}

              <Link
                href="/lookbook"
                className="hover:text-[#1d1512] hover:font-bold transition-all py-1"
              >
                Lookbook
              </Link>

              <button
                onClick={() => setFitGuideOpen(true)}
                className="hover:text-[#1d1512] hover:font-bold transition-all py-1 cursor-pointer"
              >
                Guia de Caimento
              </button>

              <Link
                href="/sobre"
                className="hover:text-[#1d1512] hover:font-bold transition-all py-1"
              >
                Manifesto
              </Link>
            </nav>

            {/* Right Minimalist Action Items */}
            <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0 font-mono text-xs">
              
              {/* Search Toggle Icon */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-[#1d1512] hover:text-[#634636] transition-colors cursor-pointer flex items-center gap-1.5"
                title="Pesquisar catálogo"
              >
                <Search className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-wider hidden sm:inline">Buscar</span>
              </button>

              {/* Wishlist Pill */}
              <button
                onClick={() => setIsFavoritesOpen(true)}
                className="p-2 text-[#1d1512] hover:text-[#634636] transition-colors cursor-pointer flex items-center gap-1.5"
                title="Favoritos"
              >
                <Heart className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-wider hidden sm:inline">Salvos</span>
                {favoritesCount > 0 && (
                  <span className="text-[10px] font-bold text-[#1d1512]">
                    [{favoritesCount}]
                  </span>
                )}
              </button>

              {/* Luxury Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="px-3.5 py-2 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] rounded-xs flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs"
                aria-label="Sacola"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Sacola</span>
                <span className="text-[#cfbea9] font-black">
                  [{itemsCount}]
                </span>
              </button>
            </div>
          </div>

          {/* Expandable Luxury Search Drawer */}
          {searchOpen && (
            <div className="mt-4 pt-4 border-t border-[#ede5da] animate-in fade-in duration-150">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 max-w-2xl mx-auto">
                <Search className="w-4 h-4 text-[#8c7b6d]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder="Pesquisar por peça, gramatura (260g, 400g), tonalidade (espresso, bone)..."
                  className="flex-1 py-2 text-xs font-mono uppercase text-[#1d1512] placeholder-[#8c7b6d] bg-transparent focus:outline-none border-b border-[#1d1512]"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-xs font-mono text-[#8c7b6d] hover:text-[#1d1512] uppercase"
                >
                  Fechar
                </button>
              </form>
            </div>
          )}

          {/* Mobile Categories Scrollbar */}
          <div className="flex lg:hidden items-center gap-4 text-xs font-mono uppercase tracking-wider text-[#634636] overflow-x-auto scrollbar-none pt-3 mt-3 border-t border-[#ede5da]">
            {categories.map((cat, idx) => (
              <button
                key={cat.value}
                onClick={() => handleCategoryClick(cat.value)}
                className={`whitespace-nowrap pb-1 cursor-pointer ${
                  idx === 0 ? 'text-[#1d1512] font-black border-b border-[#1d1512]' : 'hover:text-[#1d1512]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <Link href="/lookbook" className="whitespace-nowrap pb-1">
              Lookbook
            </Link>
          </div>

        </div>

      </header>

      {/* Modal de Simulação de CEP */}
      {cepModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-xs shadow-2xl border border-[#e4e4e7] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#ededed] pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#111215]" />
                <h3 className="font-bold text-sm uppercase font-mono tracking-wider text-[#111215]">
                  Calcular Frete & Prazo de Entrega
                </h3>
              </div>
              <button
                onClick={() => setCepModalOpen(false)}
                className="text-neutral-400 hover:text-black p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#666666] leading-relaxed">
              Consulte prazos e valores de frete para a sua região com expedição direta do nosso centro logístico.
            </p>

            <form onSubmit={handleApplyCep} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#111215] mb-1 font-mono uppercase">
                  Digitar CEP
                </label>
                <input
                  type="text"
                  maxLength={9}
                  placeholder="00000-000"
                  value={tempCep}
                  onChange={(e) => setTempCep(e.target.value)}
                  className="w-full p-2.5 border border-[#cccccc] rounded-xs text-xs focus:outline-none focus:border-[#111215] font-mono"
                  autoFocus
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCepModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold font-mono uppercase text-[#666666] hover:bg-neutral-100 rounded-xs"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#111215] hover:bg-black rounded-xs shadow-xs font-mono uppercase"
                >
                  Aplicar CEP
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cupons Modal */}
      <MercadoLivreCuponsModal
        isOpen={cuponsModalOpen}
        onClose={() => setCuponsModalOpen(false)}
      />

      {/* Favorites Drawer */}
      <FavoritesDrawer />

      {/* Levi's Style Interactive Fit Guide Modal */}
      <VintaMocFitGuideModal
        isOpen={fitGuideOpen}
        onClose={() => setFitGuideOpen(false)}
        onSelectCategory={onCategorySelect}
      />
    </>
  );
}
