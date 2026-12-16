'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  Heart,
  Tag,
  X,
  Truck,
  RotateCcw,
  ShieldCheck,
  CreditCard,
  User,
  Ruler,
  ChevronRight,
  Menu
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useStore } from '@/context/StoreContext';
import MercadoLivreCuponsModal from './MercadoLivreCuponsModal';
import FavoritesDrawer from './FavoritesDrawer';
import VintaMocFitGuideModal from './VintaMocFitGuideModal';

interface VintaMocHeaderProps {
  searchTerm?: string;
  onSearchChange?: (val: string) => void;
  onCategorySelect?: (cat: string) => void;
  activeCategory?: string;
}

export default function VintaMocHeader({
  searchTerm = '',
  onSearchChange,
  onCategorySelect,
  activeCategory = 'todos'
}: VintaMocHeaderProps) {
  const router = useRouter();
  const { products } = useStore();
  const { itemsCount, subtotal, setIsCartOpen } = useCart();
  const { favoritesCount, setIsFavoritesOpen } = useFavorites();

  const [cuponsModalOpen, setCuponsModalOpen] = useState(false);
  const [fitGuideOpen, setFitGuideOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchTerm);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search suggestions on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navCategories = [
    { label: 'TODAS AS PEÇAS', value: 'todos' },
    { label: 'CAMISETAS 260G', value: 'camisetas' },
    { label: 'MOLETONS 400G', value: 'moletons' },
    { label: 'CALÇAS & BERMUDAS', value: 'calcas' },
    { label: 'JAQUETAS & OUTER', value: 'jaquetas' },
    { label: 'ACESSÓRIOS', value: 'acessorios' },
  ];

  const searchResults = localSearch.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(localSearch.toLowerCase()) ||
            p.category.toLowerCase().includes(localSearch.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchFocused(false);
    if (onSearchChange) {
      onSearchChange(localSearch);
    } else if (localSearch.trim()) {
      router.push(`/catalogo?busca=${encodeURIComponent(localSearch)}`);
    }
  };

  const handleCategoryClick = (catVal: string) => {
    setMobileMenuOpen(false);
    if (onCategorySelect) {
      onCategorySelect(catVal);
      const catalogEl = document.getElementById('catalogo');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/catalogo?categoria=${catVal}`);
    }
  };

  return (
    <>
      {/* 1. Top Announcement Marquee Ticker (Secret Outlet Style) */}
      <div className="bg-[#1d1512] text-[#f5f1e8] text-[10px] py-2 px-4 sm:px-8 font-mono tracking-wider uppercase border-b border-[#34241e]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6 overflow-hidden">
            <span className="flex items-center gap-1.5 text-[#cfbea9]">
              <Truck className="w-3.5 h-3.5 text-[#cfbea9]" />
              <strong>FRETE GRÁTIS</strong> PARA TODO O BRASIL ACIMA DE R$ 199
            </span>
            <span className="hidden md:inline text-[#634636]">|</span>
            <span className="hidden md:flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#cfbea9]" />
              ATÉ <strong>10X SEM JUROS</strong> NO CARTÃO OU <strong>5% OFF NO PIX</strong>
            </span>
            <span className="hidden lg:inline text-[#634636]">|</span>
            <span className="hidden lg:flex items-center gap-1.5 text-[#cfbea9]">
              <RotateCcw className="w-3.5 h-3.5 text-[#cfbea9]" />
              PRIMEIRA TROCA 100% GRÁTIS EM ATÉ 30 DIAS
            </span>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <button
              onClick={() => setCuponsModalOpen(true)}
              className="hover:text-white text-[#cfbea9] font-bold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Tag className="w-3 h-3 text-[#cfbea9]" />
              <span>CUPOM: VINTA10</span>
            </button>
            <span className="hidden sm:inline text-[#634636]">|</span>
            <button
              onClick={() => setFitGuideOpen(true)}
              className="hidden sm:flex items-center gap-1 text-[#ede5da] hover:text-white transition-colors cursor-pointer"
            >
              <Ruler className="w-3 h-3 text-[#cfbea9]" />
              <span>GUIA DE MEDIDAS</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Header Bar (Secret Outlet & Aramis High Fashion Standard) */}
      <header className="bg-white/95 backdrop-blur-md text-[#1d1512] sticky top-0 z-40 border-b border-[#ede5da] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
          <div className="flex items-center justify-between gap-4 sm:gap-8">
            
            {/* Mobile Menu Toggle & Brand Logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-xs text-[#1d1512] hover:bg-[#faf8f5] cursor-pointer"
                aria-label="Abrir menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link href="/" className="group flex flex-col">
                <span className="text-2xl sm:text-3xl font-black tracking-[-0.06em] uppercase font-sans text-[#1d1512] leading-none group-hover:text-[#634636] transition-colors">
                  VINTAMOC
                </span>
                <span className="text-[8px] font-mono tracking-[0.25em] text-[#8c7b6d] uppercase font-bold mt-0.5">
                  HEAVYWEIGHT ATELIER &bull; MONTES CLAROS
                </span>
              </Link>
            </div>

            {/* Central Search Bar with Live Dropdown (Secret Outlet style) */}
            <div ref={searchContainerRef} className="flex-1 max-w-xl relative hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Buscar camisetas 260g, moletons 400g, calças cargo..."
                  value={localSearch}
                  onChange={(e) => {
                    setLocalSearch(e.target.value);
                    if (onSearchChange) onSearchChange(e.target.value);
                  }}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full bg-[#faf8f5] border border-[#ede5da] text-[#1d1512] placeholder-[#8c7b6d] text-xs font-mono py-2.5 pl-4 pr-10 rounded-xs focus:outline-none focus:border-[#1d1512] focus:bg-white transition-all shadow-2xs"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-[#1d1512] hover:text-[#634636] cursor-pointer transition-colors"
                  aria-label="Buscar"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Live Search Autocomplete Popup */}
              {isSearchFocused && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#ede5da] rounded-xs shadow-xl z-50 overflow-hidden divide-y divide-[#ede5da]">
                  <div className="p-2 bg-[#f8f5ee] text-[10px] font-mono text-[#8c7b6d] uppercase font-bold flex justify-between">
                    <span>Produtos Encontrados ({searchResults.length})</span>
                    <span>Pressione ENTER</span>
                  </div>
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        setIsSearchFocused(false);
                        router.push(`/produto/${product.slug}`);
                      }}
                      className="p-3 hover:bg-[#faf8f5] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 bg-neutral-100 rounded-xs overflow-hidden flex-shrink-0 border border-[#ede5da]">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-[#1d1512] line-clamp-1">{product.name}</h4>
                          <span className="text-[10px] font-mono text-[#8c7b6d] uppercase">
                            {product.category} &bull; {product.sizes.join(', ')}
                          </span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 font-mono">
                        <span className="text-xs font-black text-[#1d1512]">
                          R$ {product.price.toFixed(2).replace('.', ',')}
                        </span>
                        <span className="block text-[9px] text-[#634636]">10x s/ juros</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Action Icons: Account, Wishlist, Cart */}
            <div className="flex items-center gap-2 sm:gap-4 font-mono text-xs">
              
              {/* Fit Guide Trigger */}
              <button
                onClick={() => setFitGuideOpen(true)}
                className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-[#634636] hover:text-[#1d1512] hover:bg-[#faf8f5] rounded-xs border border-transparent hover:border-[#ede5da] transition-colors cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5 text-[#1d1512]" />
                <span className="text-[11px] font-bold">Guia de Caimento</span>
              </button>

              {/* Wishlist Button with Badge */}
              <button
                onClick={() => setIsFavoritesOpen(true)}
                className="relative p-2 text-[#1d1512] hover:bg-[#faf8f5] rounded-xs transition-colors cursor-pointer flex items-center gap-1"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-[#1d1512]' : ''}`} />
                <span className="text-[11px] font-bold hidden sm:inline">[{favoritesCount}]</span>
              </button>

              {/* Cart Drawer Trigger with Badge & Subtotal (Secret Outlet Signature) */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] px-3.5 py-2 rounded-xs transition-colors cursor-pointer shadow-xs"
                aria-label="Abrir sacola de compras"
              >
                <ShoppingCart className="w-4 h-4 text-[#cfbea9]" />
                <div className="flex items-center gap-1.5 text-xs font-bold font-mono">
                  <span>[{itemsCount}]</span>
                  <span className="hidden sm:inline text-[#cfbea9]">
                    &bull; R$ {subtotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </button>
            </div>

          </div>

          {/* Mobile Search Bar */}
          <div className="mt-3 md:hidden">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Buscar camisetas, moletons..."
                value={localSearch}
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  if (onSearchChange) onSearchChange(e.target.value);
                }}
                className="w-full bg-[#faf8f5] border border-[#ede5da] text-[#1d1512] placeholder-[#8c7b6d] text-xs font-mono py-2 pl-3 pr-9 rounded-xs focus:outline-none focus:border-[#1d1512]"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-[#1d1512]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* 3. Category Navigation Strip (Secret Outlet Horizontal Bar) */}
        <nav className="border-t border-[#ede5da] bg-[#faf8f5] hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-1 overflow-x-auto scrollbar-none py-2 text-xs font-mono font-bold uppercase tracking-wider">
              {navCategories.map((cat) => {
                const isActive = activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => handleCategoryClick(cat.value)}
                    className={`px-3 py-1.5 rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#1d1512] text-[#f5f1e8]'
                        : 'text-[#634636] hover:text-[#1d1512] hover:bg-[#ede5da]/50'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}

              <div className="flex items-center gap-4 pl-4 border-l border-[#ede5da] text-[11px] text-[#634636]">
                <Link href="/lookbook" className="hover:text-[#1d1512] transition-colors">
                  LOOKBOOK
                </Link>
                <Link href="/sobre" className="hover:text-[#1d1512] transition-colors">
                  MANIFESTO 260G
                </Link>
                <Link href="/rastreio" className="hover:text-[#1d1512] transition-colors">
                  RASTREAR PEDIDO
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex">
            <div className="w-4/5 max-w-sm bg-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#ede5da] pb-4">
                  <span className="text-xl font-black uppercase text-[#1d1512]">VINTAMOC</span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-xs text-[#1d1512]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1 font-mono text-xs uppercase font-bold">
                  {navCategories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => handleCategoryClick(cat.value)}
                      className={`w-full text-left p-3 rounded-xs flex items-center justify-between ${
                        activeCategory === cat.value ? 'bg-[#1d1512] text-[#f5f1e8]' : 'hover:bg-[#faf8f5]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  ))}
                </div>

                <div className="border-t border-[#ede5da] pt-4 space-y-2 font-mono text-xs uppercase text-[#634636]">
                  <Link
                    href="/lookbook"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 hover:text-[#1d1512]"
                  >
                    Lookbook Editorial 2026
                  </Link>
                  <Link
                    href="/sobre"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 hover:text-[#1d1512]"
                  >
                    Manifesto & Fio 260g
                  </Link>
                  <Link
                    href="/rastreio"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 hover:text-[#1d1512]"
                  >
                    Rastrear Pedido
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-[#ede5da] text-[11px] font-mono text-[#8c7b6d]">
                <p>Montes Claros - Minas Gerais</p>
                <p>Estoque Físico &bull; Despacho FULL</p>
              </div>
            </div>

            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}
      </header>

      {/* Modals & Drawers */}
      <MercadoLivreCuponsModal
        isOpen={cuponsModalOpen}
        onClose={() => setCuponsModalOpen(false)}
      />
      <VintaMocFitGuideModal
        isOpen={fitGuideOpen}
        onClose={() => setFitGuideOpen(false)}
      />
      <FavoritesDrawer />
    </>
  );
}