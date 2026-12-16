'use client';

import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchTerm?: string;
}

export default function ProductGrid({
  products,
  onQuickView,
  selectedCategory,
  onSelectCategory,
  searchTerm = ''
}: ProductGridProps) {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('todos');

  const categories = [
    { label: 'Todos os Produtos', value: 'todos' },
    { label: 'Camisetas', value: 'camisetas' },
    { label: 'Moletons', value: 'moletons' },
    { label: 'Calças', value: 'calcas' },
    { label: 'Jaquetas', value: 'jaquetas' },
    { label: 'Acessórios', value: 'acessorios' },
  ];

  const sizes = ['todos', 'P', 'M', 'G', 'GG'];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'todos' && p.category !== selectedCategory) {
        return false;
      }
      // Size filter
      if (selectedSizeFilter !== 'todos' && !p.sizes.includes(selectedSizeFilter as any)) {
        return false;
      }
      // Search term filter
      if (searchTerm.trim() !== '') {
        const term = searchTerm.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(term);
        const matchesDesc = p.description.toLowerCase().includes(term);
        const matchesCategory = p.category.toLowerCase().includes(term);
        if (!matchesName && !matchesDesc && !matchesCategory) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (a.isBestSeller && !b.isBestSeller) return -1;
      if (!a.isBestSeller && b.isBestSeller) return 1;
      return 0;
    });
  }, [products, selectedCategory, selectedSizeFilter, searchTerm, sortBy]);

  return (
    <section id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white">
      
      {/* Category Pills Header */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-6 border-b border-neutral-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950 flex items-center gap-3">
            <span>Catálogo</span>
            <span className="text-xs font-mono font-medium text-neutral-500 bg-neutral-100 px-2 py-0.5 border border-neutral-200">
              {filteredProducts.length} itens
            </span>
          </h2>
          <p className="text-neutral-500 text-xs sm:text-sm mt-1">
            Produção nacional com modelagens boxy e caimento vintage autêntico.
          </p>
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
          <span className="text-xs text-neutral-500 font-medium">Ordenar:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-neutral-50 border border-neutral-300 text-neutral-800 text-xs px-3 py-2 focus:outline-none focus:border-black font-medium cursor-pointer"
          >
            <option value="featured">Destaques / Mais Vendidos</option>
            <option value="price-asc">Menor Preço</option>
            <option value="price-desc">Maior Preço</option>
            <option value="rating">Melhor Avaliados</option>
          </select>
        </div>
      </div>

      {/* Filter Toolbar: Categories & Sizes */}
      <div className="py-6 flex flex-wrap items-center justify-between gap-4">
        
        {/* Category horizontal buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onSelectCategory(cat.value)}
              className={`px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all uppercase tracking-wider border ${
                selectedCategory === cat.value
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-neutral-600 border-neutral-300 hover:border-black hover:text-black'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Size Filter */}
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-neutral-400 text-[11px] uppercase font-mono mr-1 flex items-center gap-1">
            <SlidersHorizontal className="w-3 h-3 text-neutral-400" />
            Tamanho:
          </span>
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSizeFilter(s)}
              className={`px-2.5 py-1 text-xs font-mono font-bold uppercase transition-colors border ${
                selectedSizeFilter === s
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-neutral-500 border-neutral-300 hover:border-black'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Active Search Notification */}
      {searchTerm && (
        <div className="mb-6 p-3 bg-neutral-100 border border-neutral-300 text-xs text-neutral-800 flex items-center justify-between">
          <span>
            Resultados para: <strong className="text-black">&quot;{searchTerm}&quot;</strong>
          </span>
          <button
            onClick={() => onSelectCategory('todos')}
            className="text-black font-semibold underline hover:text-neutral-600"
          >
            Limpar busca
          </button>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-2">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-dashed border-neutral-300 p-8">
          <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400 mb-3">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-neutral-900 mb-1">Nenhum produto encontrado</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-4">
            Não encontramos peças com os filtros selecionados. Tente selecionar outra categoria.
          </p>
          <button
            onClick={() => {
              onSelectCategory('todos');
              setSelectedSizeFilter('todos');
            }}
            className="px-5 py-2 bg-black text-white font-bold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            Ver catálogo completo
          </button>
        </div>
      )}
    </section>
  );
}
