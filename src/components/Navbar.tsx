'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, X, ArrowUpRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface NavbarProps {
  onSearchChange?: (term: string) => void;
  searchTerm?: string;
  onCategorySelect?: (cat: string) => void;
}

export default function Navbar({ onSearchChange, searchTerm = '', onCategorySelect }: NavbarProps) {
  const { itemsCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const categories = [
    { label: 'Todos', value: 'todos' },
    { label: 'Camisetas', value: 'camisetas' },
    { label: 'Moletons', value: 'moletons' },
    { label: 'Calças', value: 'calcas' },
    { label: 'Jaquetas', value: 'jaquetas' },
    { label: 'Acessórios', value: 'acessorios' },
  ];

  const handleCategoryClick = (val: string) => {
    if (onCategorySelect) {
      onCategorySelect(val);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 text-neutral-900 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-neutral-700 hover:text-black focus:outline-none"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black tracking-[-0.05em] uppercase font-sans text-neutral-950">
                VINTAMOC
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400 font-semibold -mt-1">
                Studio &bull; Brasil
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-[12px] font-semibold tracking-widest uppercase text-neutral-600">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleCategoryClick(cat.value)}
                className="hover:text-black transition-colors py-2 relative group"
              >
                {cat.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-black transition-all duration-200 group-hover:w-full" />
              </button>
            ))}
            <Link
              href="/sobre"
              className="hover:text-black transition-colors py-2"
            >
              Nossa História
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              {searchOpen ? (
                <div className="flex items-center bg-neutral-100 rounded-full pl-3 pr-2 py-1.5 border border-neutral-300 w-44 sm:w-60 transition-all">
                  <Search className="w-3.5 h-3.5 text-neutral-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder="Buscar peça..."
                    autoFocus
                    className="bg-transparent border-none text-xs text-neutral-900 placeholder-neutral-400 px-2 focus:outline-none w-full"
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      onSearchChange?.('');
                    }}
                    className="text-neutral-400 hover:text-black p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-neutral-600 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
                  aria-label="Buscar"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* External Mercado Livre Link */}
            <a
              href="https://lista.mercadolivre.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1 text-[11px] font-medium text-neutral-500 hover:text-black px-2.5 py-1 rounded-full border border-neutral-200 hover:border-neutral-400 transition-all"
            >
              <span>Mercado Livre</span>
              <ArrowUpRight className="w-3 h-3 text-neutral-400" />
            </a>

            {/* Admin discreet link */}
            <Link
              href="/admin"
              className="hidden sm:inline-block text-[11px] uppercase font-mono tracking-wider text-neutral-400 hover:text-black px-2 py-1 rounded hover:bg-neutral-100 transition-colors"
            >
              Admin
            </Link>

            {/* Bag Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-neutral-900 hover:text-black transition-transform active:scale-95 flex items-center justify-center"
              aria-label="Sacola de Compras"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
              {itemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-5 py-6 space-y-4 shadow-lg">
          <div className="flex items-center bg-neutral-100 rounded-lg p-2.5 border border-neutral-200">
            <Search className="w-4 h-4 text-neutral-400 mr-2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Buscar produtos..."
              className="bg-transparent border-none text-xs text-neutral-900 placeholder-neutral-500 w-full focus:outline-none"
            />
          </div>

          <div className="space-y-1 pt-2">
            <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-400 px-1 mb-2">
              Categorias
            </p>
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleCategoryClick(cat.value)}
                className="block w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-neutral-800 hover:bg-neutral-100 uppercase tracking-wider"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-neutral-200 space-y-2">
            <Link
              href="/sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 text-xs uppercase font-bold tracking-wider text-neutral-600 hover:text-black"
            >
              Nossa História (Mercado Livre &bull; Loja Oficial)
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 text-xs uppercase font-mono tracking-wider text-neutral-400 hover:text-black"
            >
              Painel do Lojista (Admin)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
