'use client';

import React, { useState } from 'react';
import { ChevronRight, Filter, ShieldCheck, RotateCcw, Truck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

interface SidebarFiltersProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  onlyFreeShipping: boolean;
  onToggleFreeShipping: (val: boolean) => void;
  onlyFull: boolean;
  onToggleFull: (val: boolean) => void;
  minPrice: number;
  maxPrice: number;
  onPriceChange: (min: number, max: number) => void;
  totalProductsCount: number;
}

export default function MercadoLivreSidebarFilters({
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  onlyFreeShipping,
  onToggleFreeShipping,
  onlyFull,
  onToggleFull,
  minPrice,
  maxPrice,
  onPriceChange,
  totalProductsCount
}: SidebarFiltersProps) {
  const { products } = useStore();
  const [tempMin, setTempMin] = useState(minPrice ? String(minPrice) : '');
  const [tempMax, setTempMax] = useState(maxPrice ? String(maxPrice) : '');

  const categories = [
    { label: 'Todos os Produtos', value: 'todos', count: products.length },
    { label: 'Camisetas 260g', value: 'camisetas', count: products.filter(p => p.category === 'camisetas').length },
    { label: 'Moletons 400g', value: 'moletons', count: products.filter(p => p.category === 'moletons').length },
    { label: 'Calças & Bermudas', value: 'calcas', count: products.filter(p => p.category === 'calcas').length },
    { label: 'Jaquetas & Outerwear', value: 'jaquetas', count: products.filter(p => p.category === 'jaquetas').length },
    { label: 'Acessórios & Bags', value: 'acessorios', count: products.filter(p => p.category === 'acessorios').length },
  ];

  const sizes = ['todos', 'P', 'M', 'G', 'GG'];

  const handlePriceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPriceChange(Number(tempMin) || 0, Number(tempMax) || 9999);
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 space-y-4 text-[#1d1512] text-xs">
      
      {/* Category List */}
      <div className="bg-white p-4 border border-[#ede5da] rounded-xs space-y-3 shadow-2xs">
        <h3 className="font-black text-xs uppercase font-mono tracking-wider text-[#1d1512] flex items-center justify-between border-b border-[#ede5da] pb-2">
          <span>Linhas de Confecção</span>
          <Filter className="w-3 h-3 text-[#8c7b6d]" />
        </h3>
        <ul className="space-y-1 text-xs">
          {categories.map((c) => (
            <li key={c.value}>
              <button
                onClick={() => onSelectCategory(c.value)}
                className={`text-left hover:text-[#1d1512] transition-colors flex items-center justify-between w-full py-1.5 px-2.5 rounded-xs cursor-pointer font-mono text-[11px] uppercase ${
                  selectedCategory === c.value
                    ? 'font-bold bg-[#1d1512] text-[#f5f1e8]'
                    : 'text-[#634636] hover:bg-[#f8f5ee]'
                }`}
              >
                <span>{c.label}</span>
                <span className={`text-[10px] ${selectedCategory === c.value ? 'text-[#cfbea9]' : 'text-[#8c7b6d]'}`}>
                  ({c.count})
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Envio & Logística */}
      <div className="bg-white p-4 border border-[#ede5da] rounded-xs space-y-3 shadow-2xs">
        <h3 className="font-black text-xs uppercase font-mono tracking-wider text-[#1d1512] border-b border-[#ede5da] pb-2">
          Entrega & Disponibilidade
        </h3>
        
        <label className="flex items-center gap-2 cursor-pointer text-[#1d1512] py-1 font-mono text-[11px] uppercase">
          <input
            type="checkbox"
            checked={onlyFreeShipping}
            onChange={() => onToggleFreeShipping(!onlyFreeShipping)}
            className="w-4 h-4 rounded-xs text-[#1d1512] focus:ring-0 border-[#cfbea9] cursor-pointer"
          />
          <span className="font-bold text-[#1d1512]">Frete Grátis (&gt; R$ 199)</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-[#1d1512] py-1 font-mono text-[11px] uppercase">
          <input
            type="checkbox"
            checked={onlyFull}
            onChange={() => onToggleFull(!onlyFull)}
            className="w-4 h-4 rounded-xs text-[#1d1512] focus:ring-0 border-[#cfbea9] cursor-pointer"
          />
          <span className="font-bold text-[#634636]">Pronta Entrega Imediata</span>
        </label>
      </div>

      {/* Faixas de Preço */}
      <div className="bg-white p-4 border border-[#ede5da] rounded-xs space-y-3 shadow-2xs">
        <h3 className="font-black text-xs uppercase font-mono tracking-wider text-[#1d1512] border-b border-[#ede5da] pb-2">
          Faixa de Preço
        </h3>
        <ul className="space-y-1.5 text-[#634636] font-mono text-[11px]">
          <li>
            <button
              onClick={() => onPriceChange(0, 100)}
              className="hover:text-[#1d1512] transition-colors cursor-pointer"
            >
              Até R$ 100
            </button>
          </li>
          <li>
            <button
              onClick={() => onPriceChange(100, 200)}
              className="hover:text-[#1d1512] transition-colors cursor-pointer"
            >
              R$ 100 a R$ 200
            </button>
          </li>
          <li>
            <button
              onClick={() => onPriceChange(200, 9999)}
              className="hover:text-[#1d1512] transition-colors cursor-pointer"
            >
              Mais de R$ 200
            </button>
          </li>
        </ul>

        <form onSubmit={handlePriceSubmit} className="flex items-center gap-1.5 pt-2 border-t border-[#ede5da]">
          <input
            type="number"
            placeholder="Min"
            value={tempMin}
            onChange={(e) => setTempMin(e.target.value)}
            className="w-20 p-1.5 border border-[#ede5da] bg-[#fbf9f5] rounded-xs text-xs focus:outline-none focus:border-[#1d1512] font-mono text-[#1d1512]"
          />
          <span className="text-[#8c7b6d]">-</span>
          <input
            type="number"
            placeholder="Max"
            value={tempMax}
            onChange={(e) => setTempMax(e.target.value)}
            className="w-20 p-1.5 border border-[#ede5da] bg-[#fbf9f5] rounded-xs text-xs focus:outline-none focus:border-[#1d1512] font-mono text-[#1d1512]"
          />
          <button
            type="submit"
            className="p-1.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] rounded-xs transition-colors cursor-pointer"
            title="Filtrar"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Grade de Tamanhos */}
      <div className="bg-white p-4 border border-[#ede5da] rounded-xs space-y-3 shadow-2xs">
        <h3 className="font-black text-xs uppercase font-mono tracking-wider text-[#1d1512] border-b border-[#ede5da] pb-2">
          Grade de Tamanho Boxy
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => onSelectSize(s)}
              className={`px-3 py-1.5 text-xs border rounded-xs font-mono font-bold transition-all cursor-pointer ${
                selectedSize === s
                  ? 'border-[#1d1512] text-[#f5f1e8] bg-[#1d1512]'
                  : 'border-[#ede5da] text-[#634636] hover:border-[#1d1512] hover:text-[#1d1512]'
              }`}
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Selo de Garantia & Padrão Têxtil VintaMOC */}
      <div className="border border-[#ede5da] bg-[#f8f5ee] p-4 space-y-3 rounded-xs shadow-2xs font-mono text-xs">
        <div className="flex items-center gap-1.5 font-bold text-[#1d1512] uppercase tracking-wider text-[11px]">
          <ShieldCheck className="w-4 h-4 text-[#634636]" />
          <span>Padrão Têxtil VintaMOC</span>
        </div>
        <p className="text-[11px] text-[#634636] leading-relaxed">
          Confecção própria em Montes Claros - MG. Peças pré-encolhidas com tingimento reativo marrom e cru.
        </p>

        <div className="space-y-2 pt-2 border-t border-[#ede5da] text-[10.5px] text-[#634636]">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
            <span>Algodão Sustentável BCI 260g/m²</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
            <span>Gola Canelada 3cm Anti-deformação</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#634636]" />
            <span>Primeira Troca Grátis em 30 Dias</span>
          </div>
        </div>
      </div>

    </aside>
  );
}
