'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  LayoutGrid,
  Columns3,
  ListFilter,
  ArrowRight,
  Heart,
  ShoppingCart,
  Eye,
  SlidersHorizontal
} from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

interface ArtGalleryCatalogProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

export default function VintaMocArtGalleryCatalog({
  products,
  onQuickView,
  selectedCategory,
  onSelectCategory
}: ArtGalleryCatalogProps) {
  const router = useRouter();
  const { buyNow, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  // 3 Distinct Architectural View Modes
  const [viewMode, setViewMode] = useState<'editorial' | 'grid' | 'blueprint'>('editorial');
  const [selectedTone, setSelectedTone] = useState<string>('todos');
  const [selectedSize, setSelectedSize] = useState<string>('todos');
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');

  const categories = [
    { id: 'todos', label: 'Todas as Peças', count: products.length },
    { id: 'camisetas', label: 'Camisetas 260g', count: products.filter(p => p.category === 'camisetas').length },
    { id: 'moletons', label: 'Moletons 400g', count: products.filter(p => p.category === 'moletons').length },
    { id: 'calcas', label: 'Calças & Sarja', count: products.filter(p => p.category === 'calcas').length },
    { id: 'jaquetas', label: 'Jaquetas & Bombers', count: products.filter(p => p.category === 'jaquetas').length },
    { id: 'acessorios', label: 'Acessórios & Bags', count: products.filter(p => p.category === 'acessorios').length },
  ];

  const mineralTones = [
    { id: 'todos', name: 'Todas as Cores', hex: '#cfbea9' },
    { id: 'cafe', name: 'Café Mineral', hex: '#1d1512' },
    { id: 'mocha', name: 'Mocha Washed', hex: '#634636' },
    { id: 'bone', name: 'Bone White Cru', hex: '#f5f1e8' },
    { id: 'sand', name: 'Areia Sand', hex: '#cfbea9' },
  ];

  const sizes = ['todos', 'P', 'M', 'G', 'GG'];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category
      if (selectedCategory !== 'todos' && p.category !== selectedCategory) {
        return false;
      }
      // Size
      if (selectedSize !== 'todos' && !p.sizes.includes(selectedSize as any)) {
        return false;
      }
      // Tone
      if (selectedTone !== 'todos') {
        const hasTone = p.colors.some(c => {
          const name = c.name.toLowerCase();
          if (selectedTone === 'cafe') return name.includes('café') || name.includes('mineral') || name.includes('preto') || name.includes('espresso');
          if (selectedTone === 'mocha') return name.includes('mocha') || name.includes('marrom') || name.includes('cacau');
          if (selectedTone === 'bone') return name.includes('bone') || name.includes('off') || name.includes('branco') || name.includes('cru');
          if (selectedTone === 'sand') return name.includes('sand') || name.includes('areia') || name.includes('caramelo') || name.includes('bege');
          return true;
        });
        if (!hasTone) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (a.isBestSeller && !b.isBestSeller) return -1;
      if (!a.isBestSeller && b.isBestSeller) return 1;
      return 0;
    });
  }, [products, selectedCategory, selectedSize, selectedTone, sortBy]);

  const handleDirectBuy = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    buyNow(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
    router.push('/checkout');
  };

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
  };

  return (
    <section id="catalogo" className="w-full space-y-10 scroll-mt-24">
      
      {/* Museum Curator Control Ribbon */}
      <div className="bg-white border border-[#ede5da] rounded-xs p-6 sm:p-8 space-y-6 shadow-sm">
        
        {/* Top Title & View Mode Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#ede5da] pb-6">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#8c7b6d] font-bold block">
              GALERIA DE ALTA COSTURA STREETWEAR
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-[-0.05em] text-[#1d1512]">
              ARQUIVO DE CONFECÇÃO AUTORAL
            </h2>
            <p className="text-xs font-mono text-[#634636]">
              {filteredProducts.length} peças exclusivas desenvolvidas em Montes Claros &bull; Malhas 260g e 400g
            </p>
          </div>

          {/* Architectural View Modes Switcher */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto font-mono text-xs">
            <span className="text-[10px] uppercase text-[#8c7b6d] mr-1 hidden sm:inline">Modo de Exibição:</span>
            
            <button
              onClick={() => setViewMode('editorial')}
              className={`px-3 py-1.5 rounded-xs flex items-center gap-1.5 text-xs font-bold uppercase transition-all cursor-pointer ${
                viewMode === 'editorial'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span>Editorial</span>
            </button>

            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-xs flex items-center gap-1.5 text-xs font-bold uppercase transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grade (4 Cols)</span>
            </button>

            <button
              onClick={() => setViewMode('blueprint')}
              className={`px-3 py-1.5 rounded-xs flex items-center gap-1.5 text-xs font-bold uppercase transition-all cursor-pointer ${
                viewMode === 'blueprint'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Blueprint Técnico</span>
            </button>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-xs text-xs font-mono font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#1d1512] text-[#f5f1e8] shadow-xs'
                    : 'bg-[#fbf9f5] text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`ml-1.5 text-[10px] ${selectedCategory === cat.id ? 'text-[#cfbea9]' : 'text-[#8c7b6d]'}`}>
                  [{cat.count}]
                </span>
              </button>
            ))}
          </div>

          {/* Mineral Soil Lab: Tone Swatches Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#ede5da]">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-[10px] text-[#8c7b6d] uppercase tracking-wider font-bold">Laboratório Mineral:</span>
              <div className="flex flex-wrap gap-1.5">
                {mineralTones.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => setSelectedTone(tone.id)}
                    className={`px-2.5 py-1 rounded-xs flex items-center gap-1.5 text-[11px] font-mono transition-all cursor-pointer ${
                      selectedTone === tone.id
                        ? 'bg-[#1d1512] text-[#f5f1e8] font-bold'
                        : 'bg-[#fbf9f5] text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
                    }`}
                  >
                    {tone.id !== 'todos' && (
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-neutral-300 inline-block"
                        style={{ backgroundColor: tone.hex }}
                      />
                    )}
                    <span>{tone.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Pills */}
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-[10px] text-[#8c7b6d] uppercase tracking-wider font-bold">Grade:</span>
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-7 h-7 rounded-xs font-bold uppercase flex items-center justify-center transition-all cursor-pointer text-xs ${
                    selectedSize === s
                      ? 'bg-[#1d1512] text-[#f5f1e8]'
                      : 'bg-[#fbf9f5] border border-[#ede5da] text-[#634636] hover:border-[#1d1512]'
                  }`}
                >
                  {s === 'todos' ? 'ALL' : s}
                </button>
              ))}

              <div className="ml-3 pl-3 border-l border-[#ede5da]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-xs font-mono font-bold uppercase text-[#1d1512] focus:outline-none cursor-pointer"
                >
                  <option value="relevance">Drops</option>
                  <option value="price-asc">Menor R$</option>
                  <option value="price-desc">Maior R$</option>
                </select>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* VIEW MODE 1: SCULPTURAL EDITORIAL (Art Gallery Lookbook Style) */}
      {viewMode === 'editorial' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod, index) => {
            const installmentVal = (prod.price / 10).toFixed(2).replace('.', ',');
            const favorited = isFavorite(prod.id);

            return (
              <div
                key={prod.id}
                onClick={() => onQuickView(prod)}
                className="group relative bg-white border border-[#ede5da] hover:border-[#1d1512] rounded-xs overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-2xs hover:shadow-lg cursor-pointer"
              >
                {/* Visual Frame */}
                <div className="relative aspect-[3/4] w-full bg-[#fbf9f5] border-b border-[#ede5da] overflow-hidden">
                  <Image
                    src={prod.images[0]}
                    alt={prod.name}
                    fill
                    className="object-contain p-6 group-hover:scale-105 transition-transform duration-700 ease-out"
                    unoptimized
                  />

                  {/* Top Monospaced Tag */}
                  <div className="absolute top-4 left-4 z-10 font-mono">
                    <span className="px-2.5 py-1 bg-[#1d1512] text-[#f5f1e8] text-[9px] font-bold uppercase tracking-widest rounded-xs">
                      {prod.category === 'moletons' ? '400 GSM FELPADO' : prod.category === 'calcas' ? '13 OZ DENIM' : '260 GSM HEAVYWEIGHT'}
                    </span>
                  </div>

                  {/* Wishlist Icon */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(prod);
                    }}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-xs text-[#8c7b6d] hover:text-[#1d1512] shadow-2xs z-10 transition-colors"
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-[#1d1512] text-[#1d1512]' : ''}`} />
                  </button>

                  {/* Corner Coordinates */}
                  <div className="absolute bottom-3 left-4 text-[9px] font-mono text-[#8c7b6d] tracking-widest uppercase">
                    VMC // INDEX 0{index + 1}
                  </div>
                </div>

                {/* Editorial Content */}
                <div className="p-5 space-y-4 bg-white flex flex-col flex-1 justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#8c7b6d] uppercase tracking-wider">
                      <span>{prod.material}</span>
                      <span>ED. LIMITADA</span>
                    </div>

                    <h3 className="text-base font-black uppercase tracking-tight text-[#1d1512] group-hover:text-[#634636] transition-colors leading-snug">
                      {prod.name}
                    </h3>

                    <p className="text-xs text-[#634636] line-clamp-2 leading-relaxed">
                      {prod.description}
                    </p>
                  </div>

                  {/* Pricing & Direct 1-Click Buy */}
                  <div className="pt-3 border-t border-[#ede5da] space-y-3">
                    <div className="flex items-baseline justify-between font-mono">
                      <div>
                        <span className="text-xl font-black text-[#1d1512] tracking-tight">
                          R$ {prod.price.toFixed(2).replace('.', ',')}
                        </span>
                        <span className="text-[10px] text-[#8c7b6d] block">
                          ou 10x de R$ {installmentVal} sem juros
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#634636] bg-[#f5f1e8] px-2 py-0.5 rounded-xs border border-[#cfbea9]">
                        PIX 5% OFF
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={(e) => handleDirectBuy(prod, e)}
                        className="flex-1 py-3 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-xs font-mono font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                      >
                        <span>Comprar Agora</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => handleQuickAdd(prod, e)}
                        className="px-3.5 py-3 bg-[#faf8f5] hover:bg-[#ede5da] text-[#1d1512] border border-[#cfbea9] rounded-xs transition-colors cursor-pointer"
                        title="Adicionar à Sacola"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW MODE 2: MINIMALIST SCULPTURAL GRID (4 Cols) */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => {
            const installmentVal = (prod.price / 10).toFixed(2).replace('.', ',');
            return (
              <div
                key={prod.id}
                onClick={() => onQuickView(prod)}
                className="group relative bg-white border border-[#ede5da] hover:border-[#1d1512] rounded-xs overflow-hidden transition-all duration-200 flex flex-col justify-between shadow-2xs hover:shadow-md cursor-pointer"
              >
                <div className="relative aspect-[4/5] w-full bg-[#fbf9f5] border-b border-[#ede5da] overflow-hidden">
                  <Image
                    src={prod.images[0]}
                    alt={prod.name}
                    fill
                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute top-2.5 left-2.5 z-10 font-mono">
                    <span className="px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] text-[8.5px] font-bold uppercase tracking-wider rounded-xs">
                      {prod.category === 'moletons' ? '400G' : '260G'}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2 bg-white">
                  <h4 className="text-xs font-black uppercase text-[#1d1512] line-clamp-1 group-hover:text-[#634636]">
                    {prod.name}
                  </h4>
                  <div className="flex items-baseline justify-between font-mono">
                    <span className="text-base font-black text-[#1d1512]">
                      R$ {prod.price.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="text-[10px] text-[#8c7b6d]">
                      10x R$ {installmentVal}
                    </span>
                  </div>

                  <button
                    onClick={(e) => handleDirectBuy(prod, e)}
                    className="w-full py-2 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-[11px] font-mono font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Comprar</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW MODE 3: TECHNICAL BLUEPRINT SCHEMATIC (Atelier Index Table) */}
      {viewMode === 'blueprint' && (
        <div className="bg-white border border-[#ede5da] rounded-xs overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs font-mono divide-y divide-[#ede5da]">
            <thead className="bg-[#f5f1e8] text-[#1d1512] uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Ref / Peça</th>
                <th className="p-3.5">Categoria</th>
                <th className="p-3.5">Construção Têxtil</th>
                <th className="p-3.5">Grade</th>
                <th className="p-3.5">Preço à Vista</th>
                <th className="p-3.5 text-right">Ação Direta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ede5da] text-[#1d1512]">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="hover:bg-[#faf8f5] transition-colors">
                  <td className="p-3.5 flex items-center gap-3">
                    <div className="relative w-10 h-10 bg-[#fbf9f5] border border-[#ede5da] rounded-xs overflow-hidden flex-shrink-0">
                      <Image src={prod.images[0]} alt={prod.name} fill className="object-contain p-0.5" unoptimized />
                    </div>
                    <div>
                      <strong className="font-black uppercase block text-xs">{prod.name}</strong>
                      <span className="text-[10px] text-[#8c7b6d]">REF-{prod.id}</span>
                    </div>
                  </td>
                  <td className="p-3.5 uppercase text-[#634636] font-bold">{prod.category}</td>
                  <td className="p-3.5 text-xs text-[#4a3327]">{prod.material}</td>
                  <td className="p-3.5">{prod.sizes.join(' &bull; ')}</td>
                  <td className="p-3.5 font-bold">
                    R$ {prod.price.toFixed(2).replace('.', ',')}
                    <span className="block text-[10px] text-[#634636]">5% OFF Pix</span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={(e) => handleDirectBuy(prod, e)}
                      className="px-4 py-2 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-[10px] font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                    >
                      Comprar (1-Clique)
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="py-20 text-center space-y-4 bg-white border border-[#ede5da] p-8 rounded-xs">
          <p className="text-sm font-mono text-[#8c7b6d] uppercase">Nenhuma peça encontrada com essa filtragem mineral.</p>
          <button
            onClick={() => {
              onSelectCategory('todos');
              setSelectedTone('todos');
              setSelectedSize('todos');
            }}
            className="px-6 py-2.5 bg-[#1d1512] text-[#f5f1e8] text-xs font-mono font-bold uppercase tracking-wider rounded-xs cursor-pointer"
          >
            Restaurar Acervo Completo
          </button>
        </div>
      )}

    </section>
  );
}
