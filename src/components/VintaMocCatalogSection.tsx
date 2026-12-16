'use client';

import React, { useState, useMemo } from 'react';
import { Product } from '@/types';
import MercadoLivreProductCard from './MercadoLivreProductCard';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface CatalogSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
}

export default function VintaMocCatalogSection({
  products,
  onQuickView,
  selectedCategory,
  onSelectCategory,
  selectedSize = 'todos',
  onSelectSize
}: CatalogSectionProps) {
  const [localSize, setLocalSize] = useState<string>(selectedSize);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');

  const categories = [
    { id: 'todos', label: 'Todas as Peças', count: products.length },
    { id: 'camisetas', label: 'Camisetas 260g', count: products.filter(p => p.category === 'camisetas').length },
    { id: 'moletons', label: 'Moletons 400g', count: products.filter(p => p.category === 'moletons').length },
    { id: 'calcas', label: 'Calças & Sarjas', count: products.filter(p => p.category === 'calcas').length },
    { id: 'jaquetas', label: 'Jaquetas & Bombers', count: products.filter(p => p.category === 'jaquetas').length },
    { id: 'acessorios', label: 'Acessórios & Bags', count: products.filter(p => p.category === 'acessorios').length },
  ];

  const currentSize = onSelectSize ? selectedSize : localSize;

  const handleSizeChange = (s: string) => {
    if (onSelectSize) {
      onSelectSize(s);
    } else {
      setLocalSize(s);
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'todos' && p.category !== selectedCategory) {
        return false;
      }
      // Size filter
      if (currentSize !== 'todos' && !p.sizes.includes(currentSize as any)) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (a.isBestSeller && !b.isBestSeller) return -1;
      if (!a.isBestSeller && b.isBestSeller) return 1;
      return 0;
    });
  }, [products, selectedCategory, currentSize, sortBy]);

  return (
    <section id="catalogo" className="w-full space-y-6 scroll-mt-24">
      
      {/* Catalog Header Bar with Category Tabs and Controls */}
      <div className="bg-white border border-[#ede5da] rounded-xs p-5 sm:p-6 shadow-2xs space-y-4">
        
        {/* Title & Sorting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ede5da] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1d1512]" />
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#1d1512] font-sans">
                CATÁLOGO COMPLETO // DROP 01 EARTH & BONE
              </h2>
            </div>
            <p className="text-xs font-mono text-[#634636] mt-0.5">
              Exibindo {filteredProducts.length} peças &bull; Malhas 260g a 400g com despacho imediato
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-start sm:self-auto font-mono text-xs">
            <span className="text-[#8c7b6d] uppercase flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Ordenar por:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#faf8f5] border border-[#ede5da] text-[#1d1512] font-bold p-2 rounded-xs focus:outline-none focus:border-[#1d1512] cursor-pointer"
            >
              <option value="relevance">Mais Vendidos / Destaque</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
            </select>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xs text-xs font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#1d1512] text-[#f5f1e8] shadow-xs'
                    : 'bg-[#faf8f5] text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`ml-1.5 text-[10px] ${isActive ? 'text-[#cfbea9]' : 'text-[#8c7b6d]'}`}>
                  [{cat.count}]
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Product Grid (4 columns desktop, 2 columns mobile) */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <MercadoLivreProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#ede5da] p-12 text-center rounded-xs space-y-3 font-mono">
          <p className="text-sm font-bold text-[#1d1512] uppercase">
            Nenhuma peça encontrada com os filtros selecionados.
          </p>
          <button
            onClick={() => {
              onSelectCategory('todos');
              handleSizeChange('todos');
            }}
            className="px-4 py-2 bg-[#1d1512] text-[#f5f1e8] text-xs uppercase font-bold rounded-xs cursor-pointer"
          >
            Limpar Filtros e Ver Todas as Peças
          </button>
        </div>
      )}

    </section>
  );
}