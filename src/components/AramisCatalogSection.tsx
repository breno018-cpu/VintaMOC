'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Heart,
  Bookmark,
  ArrowUpDown,
  Zap,
  SlidersHorizontal,
  X,
  Check,
  Star,
  Eye,
  Maximize2,
  LayoutGrid,
  Grid2X2,
  ShoppingBag,
  Layers,
  ShieldCheck,
  Award,
  Flame,
  ArrowRight,
  ChevronDown,
  Tag,
  RotateCcw,
  BadgePercent,
  Shirt,
  Scissors,
  Glasses,
  PackagePlus,
  Sparkles
} from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useProductTransition } from '@/context/ProductTransitionContext';
import VintaMocMobileShowcase from './VintaMocMobileShowcase';

interface AramisCatalogSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
  searchQuery?: string;
  onClearSearch?: () => void;
}

export default function AramisCatalogSection({
  products,
  onQuickView,
  selectedCategory,
  onSelectCategory,
  selectedSize = 'todos',
  onSelectSize,
  searchQuery = '',
  onClearSearch
}: AramisCatalogSectionProps) {
  const router = useRouter();
  const { addToCart, buyNow } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { navigateToProduct } = useProductTransition();

  type SortType = 'relevance' | 'discount' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  const [sortBy, setSortBy] = useState<SortType>('relevance');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  const [columnsView, setColumnsView] = useState<'4-col' | '2-col'>('4-col');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [selectedProductColors, setSelectedProductColors] = useState<{ [productId: string]: number }>({});
  const [addedToast, setAddedToast] = useState<{ id: string; size: string } | null>(null);

  // Close sort dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sortOptions = [
    {
      id: 'relevance' as SortType,
      label: 'Mais Vendidos & Curadoria',
      desc: 'Peças mais procuradas da coleção autoral',
      icon: Flame,
      badge: 'Popular'
    },
    {
      id: 'discount' as SortType,
      label: 'Maior Desconto (%)',
      desc: 'Maiores reduções de preço ativas do drop',
      icon: Tag,
      badge: 'Ofertas'
    },
    {
      id: 'price-asc' as SortType,
      label: 'Menor Preço',
      desc: 'Do valor mais acessível ao mais premium',
      icon: ArrowUpDown,
      badge: 'Econômico'
    },
    {
      id: 'price-desc' as SortType,
      label: 'Maior Preço',
      desc: 'Peças de maior gramatura e alfaiataria',
      icon: Award,
      badge: 'Heavy'
    },
    {
      id: 'rating' as SortType,
      label: 'Melhor Avaliados',
      desc: 'Peças com avaliação 4.9 a 5.0 estrelas',
      icon: Award,
      badge: 'Nota 4.9+'
    },
    {
      id: 'newest' as SortType,
      label: 'Lançamentos & Novos Drops',
      desc: 'Novidades recém-saídas da confecção',
      icon: PackagePlus,
      badge: 'Novo'
    }
  ];

  const currentSortOption = sortOptions.find(o => o.id === sortBy) || sortOptions[0];

  const categories = useMemo(() => [
    { id: 'todos', label: 'Todas as Peças', count: products.length, icon: LayoutGrid },
    {
      id: 'promocoes',
      label: 'Em Promoção',
      count: products.filter(p => p.originalPrice && p.originalPrice > p.price).length,
      icon: BadgePercent
    },
    {
      id: 'camisetas',
      label: 'Camisetas 260g',
      count: products.filter(p => p.category === 'camisetas').length,
      icon: Shirt
    },
    {
      id: 'moletons',
      label: 'Moletons 400g',
      count: products.filter(p => p.category === 'moletons').length,
      icon: Layers
    },
    {
      id: 'calcas',
      label: 'Calças & Sarjas',
      count: products.filter(p => p.category === 'calcas').length,
      icon: Scissors
    },
    {
      id: 'jaquetas',
      label: 'Jaquetas & Bombers',
      count: products.filter(p => p.category === 'jaquetas').length,
      icon: ShieldCheck
    },
    {
      id: 'acessorios',
      label: 'Acessórios & Bags',
      count: products.filter(p => p.category === 'acessorios').length,
      icon: Glasses
    },
    {
      id: 'outlet',
      label: 'Outlet 60%',
      count: products.filter(p => {
        if (!p.originalPrice) return false;
        return ((p.originalPrice - p.price) / p.originalPrice) >= 0.20;
      }).length,
      icon: Flame
    }
  ], [products]);

  const availableSizes = ['TODOS', 'P', 'M', 'G', 'GG', 'XG'];

  // Calculate size counts dynamically based on active category and search
  const sizeCounts = useMemo(() => {
    const counts: { [key: string]: number } = { TODOS: 0 };
    availableSizes.forEach((s) => {
      counts[s] = products.filter((p) => {
        // category match
        if (selectedCategory === 'promocoes') {
          if (!p.originalPrice || p.originalPrice <= p.price) return false;
        } else if (selectedCategory === 'outlet') {
          const disc = p.originalPrice ? (p.originalPrice - p.price) / p.originalPrice : 0;
          if (disc < 0.20) return false;
        } else if (selectedCategory !== 'todos' && p.category !== selectedCategory) {
          return false;
        }
        // search match
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const match = p.name.toLowerCase().includes(query) ||
                        p.category.toLowerCase().includes(query) ||
                        p.description.toLowerCase().includes(query);
          if (!match) return false;
        }
        if (s === 'TODOS') return true;
        return p.sizes.includes(s as any);
      }).length;
    });
    return counts;
  }, [products, selectedCategory, searchQuery]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // 1. Search Query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesCategory = p.category.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesDesc) return false;
      }
      // 2. Category filter with real promotion and outlet modes
      if (selectedCategory === 'promocoes') {
        if (!p.originalPrice || p.originalPrice <= p.price) return false;
      } else if (selectedCategory === 'outlet') {
        const disc = p.originalPrice ? (p.originalPrice - p.price) / p.originalPrice : 0;
        if (disc < 0.20) return false;
      } else if (selectedCategory !== 'todos' && p.category !== selectedCategory) {
        return false;
      }
      // 3. Size filter
      if (selectedSize !== 'todos' && !p.sizes.includes(selectedSize as any)) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'discount') {
        const discA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) : 0;
        const discB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) : 0;
        return discB - discA;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'newest') {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return 0;
      }
      // relevance (default)
      if (a.isBestSeller && !b.isBestSeller) return -1;
      if (!a.isBestSeller && b.isBestSeller) return 1;
      return 0;
    });
  }, [products, selectedCategory, selectedSize, sortBy, searchQuery]);

  const flagshipProduct = useMemo(() => {
    return filteredProducts.find(p => p.isBestSeller) || filteredProducts[0];
  }, [filteredProducts]);

  const gridProducts = useMemo(() => {
    return filteredProducts;
  }, [filteredProducts]);

  const firstBatch = gridProducts.slice(0, 4);
  const remainingBatch = gridProducts.slice(4);

  const handleQuickAdd = (product: Product, size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const colorIndex = selectedProductColors[product.id] || 0;
    const colorName = product.colors[colorIndex]?.name || 'Padrão';
    addToCart(product, size, colorName, 1);
    setAddedToast({ id: product.id, size });
    setTimeout(() => setAddedToast(null), 2500);
  };

  const handleDirectBuy = (product: Product, size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const colorIndex = selectedProductColors[product.id] || 0;
    const colorName = product.colors[colorIndex]?.name || 'Padrão';
    buyNow(product, size, colorName, 1);
  };

  const handleSaveFavorite = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product);
  };

  const handleColorSelect = (productId: string, colorIdx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProductColors(prev => ({ ...prev, [productId]: colorIdx }));
  };

  // Reusable Modern Soft-Curved Product Card Renderer
  const renderProductCard = (product: Product, isHighlighted: boolean = false) => {
    const isFav = isFavorite(product.id);
    const isHovered = hoveredCardId === product.id;
    const discountPercent = product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

    const selectedColorIdx = selectedProductColors[product.id] || 0;
    const activeColor = product.colors[selectedColorIdx] || product.colors[0];

    const primaryImage = product.images[selectedColorIdx % product.images.length] || product.images[0];
    const secondaryImage = product.images[1] || primaryImage;

    const installmentVal = (product.price / 10).toFixed(2).replace('.', ',');
    const pixPrice = (product.price * 0.95).toFixed(2).replace('.', ',');

    return (
      <article
        key={product.id}
        onClick={() => onQuickView(product)}
        onMouseEnter={() => setHoveredCardId(product.id)}
        onMouseLeave={() => setHoveredCardId(null)}
        className={`group relative bg-white transition-all duration-500 flex flex-col justify-between cursor-pointer rounded-2xl sm:rounded-3xl p-2 sm:p-3.5 border shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 ${
          isHighlighted
            ? 'border-neutral-900/30 ring-2 ring-black/10'
            : 'border-neutral-200/70 hover:border-black/30'
        }`}
      >
        {/* 1. Media Frame: Wider Proportions for Boxy Streetwear Silhouette */}
        <div className="relative aspect-[3/3.65] w-full bg-[#f6f5f1] overflow-hidden rounded-xl sm:rounded-2xl shadow-inner">
          
          {/* Primary & Hover Flip Images */}
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 ease-out group-hover:scale-106 ${
              isHovered && product.images.length > 1 ? 'opacity-0' : 'opacity-100'
            }`}
            unoptimized
          />
          {product.images.length > 1 && (
            <Image
              src={secondaryImage}
              alt={`${product.name} caimento costas`}
              fill
              className={`object-cover transition-all duration-700 ease-out group-hover:scale-106 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
              unoptimized
            />
          )}

          {/* Top Left Flag: Organic Pill Badge */}
          <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-10 font-mono pointer-events-none flex flex-col gap-1 items-start">
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-black/85 backdrop-blur-md text-white text-[7.5px] sm:text-[9px] font-bold uppercase tracking-widest rounded-full shadow-md">
              VINTAMOC &bull; {product.category === 'moletons' ? '400G' : '260G'}
            </span>
            {isHighlighted && (
              <span className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 bg-[#C8570F] text-[#EDE6DA] text-[7.5px] sm:text-[8.5px] font-black uppercase tracking-wider rounded-full shadow-md flex items-center gap-0.5">
                <Flame className="w-2.5 h-2.5 fill-white" />
                DESTAQUE
              </span>
            )}
          </div>

          {/* Top Right Floating Action Buttons: Quick View & Heart (Elevated z-30) */}
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-30 flex items-center gap-1.5">
            {discountPercent > 0 && (
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-black/90 backdrop-blur-md text-[#C8570F] text-[8px] sm:text-[9.5px] font-black uppercase rounded-full shadow-md border border-[#C8570F]/40 font-mono">
                -{discountPercent}%
              </span>
            )}
            
            {/* Botão de Painel Técnico Maximizado */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full flex items-center gap-1 transition-all shadow-md cursor-pointer backdrop-blur-md bg-white/95 text-neutral-800 hover:bg-black hover:text-white hover:scale-105 border border-neutral-200/80 text-[8.5px] sm:text-[10px] font-mono font-bold"
              title="Abrir Painel Técnico Maximizado"
              aria-label="Abrir Painel Técnico Maximizado"
            >
              <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden xs:inline">Painel</span>
            </button>

            <button
              type="button"
              onClick={(e) => handleSaveFavorite(product, e)}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer backdrop-blur-md ${
                isFav
                  ? 'bg-black text-white scale-105'
                  : 'bg-white/95 text-neutral-800 hover:bg-black hover:text-white hover:scale-108'
              }`}
              title="Salvar nos favoritos"
              aria-label="Salvar nos favoritos"
            >
              <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFav ? 'fill-white text-white' : ''}`} />
            </button>
          </div>

          {/* Hover Quick Size Selector: Floating Rounded Island (Desktop only) */}
          <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hidden sm:block">
            <div className="bg-white/95 backdrop-blur-lg p-2.5 rounded-2xl border border-neutral-200/90 shadow-2xl flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-neutral-500 font-bold uppercase hidden sm:inline pl-1">TAM:</span>
              <div className="flex gap-1.5 flex-1 justify-end flex-wrap">
                {['P', 'M', 'G', 'GG', 'XG'].map((s) => {
                  const isAvailable = product.sizes.includes(s as any);
                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={!isAvailable}
                      onClick={(e) => handleQuickAdd(product, s, e)}
                      className={`w-7 h-7 rounded-full font-black uppercase transition-all cursor-pointer flex items-center justify-center text-xs ${
                        isAvailable
                          ? 'bg-neutral-100 hover:bg-black text-neutral-900 hover:text-white shadow-2xs hover:scale-110'
                          : 'bg-neutral-100/50 text-neutral-300 cursor-not-allowed line-through'
                      }`}
                      title={isAvailable ? `Adicionar tamanho ${s} direto` : `Tamanho ${s} esgotado`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* 2. Card Info: Fluid Typography & Price Stack */}
        <div className="pt-3.5 pb-1 px-1.5 flex flex-col flex-1 justify-between space-y-3">
          
          {/* Category, Material & Star Rating */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-bold">
              <span>{product.category} &bull; 100% ALGODÃO</span>
              
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 font-bold">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="font-mono text-[10.5px]">
                  {product.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <h3 className="text-xs sm:text-sm font-black text-neutral-900 group-hover:text-black transition-colors uppercase line-clamp-2 font-sans tracking-tight leading-snug">
              {product.name}
            </h3>
          </div>

          {/* Color Swatches (Organic Circular Chips) */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-1 pt-0.5">
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase">
                <span>Cor: <strong className="text-neutral-900 font-bold">{activeColor?.name}</strong></span>
                {product.colors.length > 1 && (
                  <span className="text-[9.5px] text-neutral-400">+{product.colors.length} cores</span>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {product.colors.map((c, idx) => {
                  const isColorActive = selectedColorIdx === idx;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={(e) => handleColorSelect(product.id, idx, e)}
                      className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                        isColorActive
                          ? 'ring-2 ring-black ring-offset-2 scale-110 border-white shadow-xs'
                          : 'border-neutral-300 hover:scale-110'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={`Cor ${c.name}`}
                      aria-label={`Cor ${c.name}`}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Price Stack & Rounded Pill Button */}
          <div className="pt-1.5 sm:pt-2 border-t border-neutral-100 space-y-1.5 sm:space-y-2.5">
            
            <div className="font-mono">
              <div className="flex items-baseline gap-1.5 sm:gap-2">
                {product.originalPrice && (
                  <span className="line-through text-[10px] sm:text-xs text-neutral-400">
                    R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                  </span>
                )}
                <span className="text-sm sm:text-lg font-black text-black">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <span className="text-[9px] sm:text-[10.5px] text-neutral-600 block font-mono line-clamp-1">
                ou 10x de R$ {installmentVal} sem juros
              </span>

              {/* Pix Discount Callout Pill */}
              <div className="mt-1 inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 bg-emerald-50 text-emerald-800 text-[8.5px] sm:text-[10px] font-bold rounded-full">
                <span>R$ {pixPrice} no Pix (5% OFF)</span>
              </div>
            </div>

            {/* Quick Buy & Action Buttons: Rounded Pill Bar */}
            <div className="pt-0.5 sm:pt-1 flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={(e) => handleDirectBuy(product, product.sizes[0] || 'M', e)}
                className="flex-1 py-1.5 sm:py-2.5 px-2 sm:px-4 bg-black hover:bg-neutral-800 text-white font-bold text-[10px] sm:text-xs uppercase rounded-full transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm hover:shadow-lg active:scale-95"
              >
                <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C8570F]" />
                <span>Comprar</span>
              </button>

              <button
                type="button"
                onClick={(e) => handleQuickAdd(product, product.sizes[0] || 'M', e)}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 hover:text-black flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                title="Adicionar à sacola"
                aria-label="Adicionar à sacola"
              >
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-neutral-100 hover:bg-black text-neutral-700 hover:text-white flex items-center justify-center transition-all cursor-pointer flex-shrink-0"
                title="Abrir Painel Técnico Maximizado"
                aria-label="Abrir Painel Técnico Maximizado"
              >
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateToProduct(product);
                }}
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black hover:bg-[#C8570F] text-white hover:text-white flex items-center justify-center transition-all cursor-pointer flex-shrink-0 shadow-xs"
                title="Ver catálogo da peça com animação cinética"
                aria-label="Ver catálogo da peça com animação cinética"
              >
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Instant Feedback Toast */}
        {addedToast?.id === product.id && (
          <div className="absolute inset-x-3 bottom-4 z-30 bg-black text-white text-xs font-mono py-2.5 px-3.5 rounded-2xl shadow-2xl flex items-center justify-between animate-fade-in">
            <span className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#C8570F]" />
              Tam {addedToast.size} adicionado!
            </span>
            <span className="text-[10px] text-neutral-400">Ver sacola &rarr;</span>
          </div>
        )}

      </article>
    );
  };

  return (
    <section id="catalogo" className="w-full space-y-10 scroll-mt-24 sm:scroll-mt-28">
      
      {/* ========================================================
          1. HEADER EDITORIAL ARAMIS & CONTROLES DE VITRINE
          ======================================================== */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-neutral-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-5">
        
        {/* Title, Kicker & Stats */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#111111]" />
              <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-neutral-600 font-bold">
                CONFECÇÃO PRÓPRIA (MONTES CLAROS - MG) &bull; ARAMIS EDITORIAL
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-900 font-sans">
              CATÁLOGO & VITRINE EXCLUSIVA
            </h2>
          </div>

          {/* Right Toolbar: View Toggle & Sort */}
          <div className="flex items-center gap-3 font-mono text-xs self-start md:self-auto flex-wrap">
            
            {/* View Grid Switcher: 4-cols vs 2-cols */}
            <div className="hidden sm:flex items-center border border-neutral-200 rounded-full overflow-hidden p-1 bg-neutral-50 shadow-2xs">
              <button
                onClick={() => setColumnsView('4-col')}
                className={`p-2 rounded-full transition-all cursor-pointer ${
                  columnsView === '4-col' ? 'bg-black text-white shadow-xs' : 'text-neutral-600 hover:text-black'
                }`}
                title="Visualização 4 colunas (Padrão Editorial)"
                aria-label="4 colunas"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setColumnsView('2-col')}
                className={`p-2 rounded-full transition-all cursor-pointer ${
                  columnsView === '2-col' ? 'bg-black text-white shadow-xs' : 'text-neutral-600 hover:text-black'
                }`}
                title="Visualização 2 colunas (Foco em Detalhes)"
                aria-label="2 colunas"
              >
                <Grid2X2 className="w-4 h-4" />
              </button>
            </div>

            <span className="text-neutral-500 font-bold hidden lg:inline">
              ({filteredProducts.length} peças encontradas)
            </span>

            {/* Custom Animated Sort Dropdown */}
            <div className="relative" ref={sortRef}>
              <button
                type="button"
                onClick={() => setIsSortOpen(!isSortOpen)}
                className={`flex items-center gap-2 py-2 px-3.5 sm:px-4 rounded-full transition-all cursor-pointer text-xs font-bold shadow-xs border ${
                  isSortOpen || sortBy !== 'relevance'
                    ? 'bg-black text-white border-black shadow-md'
                    : 'bg-[#f7f7f7] text-neutral-800 border-neutral-300 hover:border-black'
                }`}
                aria-expanded={isSortOpen}
                aria-haspopup="listbox"
                aria-label="Abrir menu de ordenação de produtos"
              >
                <ArrowUpDown className={`w-3.5 h-3.5 ${sortBy !== 'relevance' ? 'text-[#C8570F]' : 'text-neutral-500'}`} />
                <span className="hidden sm:inline text-neutral-400 font-normal">Ordem:</span>
                <span className="truncate max-w-[130px] sm:max-w-none">{currentSortOption.label}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${isSortOpen ? 'rotate-180 text-white' : ''}`} />
              </button>

              {/* Animated Editorial Popover */}
              {isSortOpen && (
                <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-72 sm:w-80 max-w-[calc(100vw-2.5rem)] bg-white rounded-2xl shadow-2xl border border-neutral-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 border-b border-neutral-100 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-bold">
                      ORDENAR CATÁLOGO
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">
                      {sortOptions.length} opções
                    </span>
                  </div>
                  <div className="py-1 space-y-1" role="listbox">
                    {sortOptions.map((opt) => {
                      const isCurrent = opt.id === sortBy;
                      const IconComp = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="option"
                          aria-selected={isCurrent}
                          onClick={() => {
                            setSortBy(opt.id);
                            setIsSortOpen(false);
                          }}
                          className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between group ${
                            isCurrent 
                              ? 'bg-neutral-900 text-white shadow-xs' 
                              : 'text-neutral-800 hover:bg-neutral-100'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className={`p-1.5 rounded-lg shrink-0 ${
                              isCurrent ? 'bg-white/10 text-[#C8570F]' : 'bg-neutral-100 text-neutral-700 group-hover:bg-white'
                            }`}>
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold leading-tight flex items-center gap-1.5 flex-wrap">
                                <span className="truncate">{opt.label}</span>
                                {opt.badge && (
                                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                                    isCurrent ? 'bg-white/20 text-[#C8570F]' : 'bg-neutral-200 text-neutral-700'
                                  }`}>
                                    {opt.badge}
                                  </span>
                                )}
                              </div>
                              <div className={`text-[10px] truncate ${isCurrent ? 'text-neutral-400' : 'text-neutral-500'} leading-tight mt-0.5`}>
                                {opt.desc}
                              </div>
                            </div>
                          </div>
                          {isCurrent && (
                            <Check className="w-4 h-4 text-[#C8570F] shrink-0 ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Category Tabs: Rounded Pills with Live Counts & Group Icons */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1 border-t border-neutral-100 pt-3.5 font-mono text-xs">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const isPromo = cat.id === 'promocoes' || cat.id === 'outlet';
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(isActive && cat.id !== 'todos' ? 'todos' : cat.id)}
                className={`px-4 py-2 rounded-full uppercase tracking-wider font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 text-xs ${
                  isActive
                    ? 'bg-black text-white shadow-md scale-102 ring-2 ring-neutral-900/10'
                    : isPromo
                    ? 'bg-amber-50 text-amber-900 border border-amber-200/80 hover:bg-amber-100'
                    : 'bg-neutral-100 text-neutral-700 hover:text-black hover:bg-neutral-200'
                }`}
              >
                {Icon && (
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive
                        ? 'text-[#C8570F]'
                        : cat.id === 'outlet'
                        ? 'text-rose-500 fill-rose-500'
                        : cat.id === 'promocoes'
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-neutral-500'
                    }`}
                  />
                )}
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive 
                    ? 'bg-white/20 text-[#C8570F]' 
                    : isPromo
                    ? 'bg-amber-200/60 text-amber-950 font-bold'
                    : 'bg-neutral-200 text-neutral-600'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Size Filter Row with Dynamic Counts and Availability */}
        {onSelectSize && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-neutral-100">
            <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-600 uppercase font-bold">
              <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-800" />
              <span>Filtrar por Tamanho:</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap font-sans text-xs">
              {availableSizes.map((s) => {
                const isSelected = s === 'TODOS' ? selectedSize === 'todos' : selectedSize === s;
                const count = sizeCounts[s] || 0;
                const isDisabled = count === 0 && s !== 'TODOS';
                return (
                  <button
                    key={s}
                    disabled={isDisabled}
                    onClick={() => onSelectSize(isSelected && s !== 'TODOS' ? 'todos' : (s === 'TODOS' ? 'todos' : s))}
                    className={`min-w-11 h-9 px-3 rounded-full font-bold uppercase transition-all flex items-center justify-center gap-1.5 text-xs ${
                      isDisabled
                        ? 'bg-neutral-100 text-neutral-300 border border-neutral-200 cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-black text-white shadow-md scale-105 cursor-pointer ring-2 ring-black/10'
                        : 'bg-white text-neutral-700 border border-neutral-200 hover:border-black hover:text-black shadow-2xs cursor-pointer active:scale-95'
                    }`}
                    title={isDisabled ? `Tamanho ${s} esgotado nesta seleção` : `${count} peças disponíveis`}
                  >
                    <span>{s}</span>
                    {s !== 'TODOS' && (
                      <span className={`text-[9.5px] font-mono ${isSelected ? 'text-[#C8570F]' : 'text-neutral-400'}`}>
                        ({count})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Filter Chips Bar with 1-Click Clear All */}
        {(selectedCategory !== 'todos' || (selectedSize && selectedSize !== 'todos') || (searchQuery && searchQuery.trim().length > 0) || sortBy !== 'relevance') && (
          <div className="flex items-center gap-2 flex-wrap pt-3 border-t border-neutral-100 text-xs font-mono animate-in fade-in duration-200">
            <span className="text-neutral-500 font-bold uppercase text-[10.5px] tracking-wider flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-neutral-700" />
              Filtros Ativos:
            </span>

            {/* Category Chip */}
            {selectedCategory !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 text-white text-[11px] font-bold shadow-xs">
                <span>Cat: {categories.find(c => c.id === selectedCategory)?.label || selectedCategory}</span>
                <button
                  type="button"
                  onClick={() => onSelectCategory('todos')}
                  className="hover:text-[#C8570F] cursor-pointer transition-colors"
                  title="Remover filtro de categoria"
                  aria-label="Remover categoria"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Size Chip */}
            {selectedSize && selectedSize !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 text-white text-[11px] font-bold shadow-xs">
                <span>Tam: {selectedSize}</span>
                <button
                  type="button"
                  onClick={() => onSelectSize && onSelectSize('todos')}
                  className="hover:text-[#C8570F] cursor-pointer transition-colors"
                  title="Remover filtro de tamanho"
                  aria-label="Remover tamanho"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Search Chip */}
            {searchQuery && searchQuery.trim() && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 text-white text-[11px] font-bold shadow-xs">
                <span>Busca: &ldquo;{searchQuery}&rdquo;</span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="hover:text-[#C8570F] cursor-pointer transition-colors"
                  title="Limpar busca"
                  aria-label="Limpar busca"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Sort Chip */}
            {sortBy !== 'relevance' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-neutral-200 text-[11px] font-bold shadow-xs">
                <span>Ordem: {currentSortOption.label}</span>
                <button
                  type="button"
                  onClick={() => setSortBy('relevance')}
                  className="hover:text-white cursor-pointer transition-colors"
                  title="Restaurar ordenação padrão"
                  aria-label="Restaurar ordenação padrão"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Clear All Button */}
            <button
              type="button"
              onClick={() => {
                onSelectCategory('todos');
                if (onSelectSize) onSelectSize('todos');
                if (onClearSearch) onClearSearch();
                setSortBy('relevance');
              }}
              className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-700 hover:text-rose-900 cursor-pointer py-1 px-3 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors shadow-2xs"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Limpar Todos os Filtros</span>
            </button>
          </div>
        )}

      </div>

      {/* ========================================================
          2. PEÇA FLAGSHIP EM DESTAQUE EDITORIAL (CARD ORGÂNICO ESCULPIDO)
          (Exibida apenas na visão inicial geral sem filtros ativos)
          ======================================================== */}
      {flagshipProduct && selectedCategory === 'todos' && (!selectedSize || selectedSize === 'todos') && !searchQuery.trim() && sortBy === 'relevance' && (
        <div className="w-full bg-gradient-to-br from-white via-[#faf9f6] to-[#f4f2ec] border border-neutral-200/90 rounded-[24px] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.05)] p-4 sm:p-5 lg:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
            
            {/* Left 4 cols: Compact Rounded-2xl Hero Image (Abre a Aba da Roupa) */}
            <div
              onClick={() => onQuickView(flagshipProduct)}
              className="lg:col-span-4 relative aspect-[4/4.2] max-h-[360px] w-full rounded-2xl overflow-hidden bg-neutral-200 group shadow-md cursor-pointer"
            >
              <Image
                src={flagshipProduct.images[0]}
                alt={flagshipProduct.name}
                fill
                className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                unoptimized
              />
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start font-mono">
                <span className="px-2.5 py-1 bg-[#141210] text-[#C8570F] text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg border border-[#C8570F]/40 flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#C8570F]" />
                  PEÇA DO DROP // DESTAQUE
                </span>
                <span className="px-2.5 py-0.5 bg-white/95 backdrop-blur-md text-black text-[8.5px] font-bold uppercase rounded-full shadow-sm">
                  GRAMATURA 260G HEAVYWEIGHT
                </span>
              </div>
              <div className="absolute bottom-3 left-3 z-10 font-mono text-[9.5px] text-white bg-black/85 backdrop-blur-md px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-white/20">
                <Eye className="w-3 h-3 text-[#C8570F]" />
                <span>Clique para ver detalhes</span>
              </div>
            </div>

            {/* Right 8 cols: Technical Details, Story & Instant Buy */}
            <div className="lg:col-span-8 space-y-3.5">
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 uppercase font-bold">
                  <span>CONFECÇÃO AUTORAL</span>
                  <span>&bull;</span>
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                    <span className="text-neutral-500 font-normal">(48)</span>
                  </div>
                </div>

                <h3
                  onClick={() => onQuickView(flagshipProduct)}
                  className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-neutral-900 font-sans leading-tight cursor-pointer hover:text-neutral-700 transition-colors"
                >
                  {flagshipProduct.name}
                </h3>

                <p className="text-xs text-neutral-600 font-sans leading-relaxed line-clamp-2">
                  {flagshipProduct.description}
                </p>
              </div>

              {/* 4 Technical Feature Badges (Compact 4-col on desktop) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2.5 bg-white/90 border border-neutral-200/70 rounded-xl shadow-2xs">
                  <span className="block text-[9px] font-mono text-neutral-400 uppercase font-bold">Material</span>
                  <strong className="text-[11px] font-black text-neutral-900">Algodão 260g/m²</strong>
                </div>
                <div className="p-2.5 bg-white/90 border border-neutral-200/70 rounded-xl shadow-2xs">
                  <span className="block text-[9px] font-mono text-neutral-400 uppercase font-bold">Gola</span>
                  <strong className="text-[11px] font-black text-neutral-900">Canelada 3cm</strong>
                </div>
                <div className="p-2.5 bg-white/90 border border-neutral-200/70 rounded-xl shadow-2xs">
                  <span className="block text-[9px] font-mono text-neutral-400 uppercase font-bold">Tinturaria</span>
                  <strong className="text-[11px] font-black text-neutral-900">Acid Wash Vintage</strong>
                </div>
                <div className="p-2.5 bg-white/90 border border-neutral-200/70 rounded-xl shadow-2xs">
                  <span className="block text-[9px] font-mono text-neutral-400 uppercase font-bold">Modelagem</span>
                  <strong className="text-[11px] font-black text-neutral-900">Boxy Drop Shoulder</strong>
                </div>
              </div>

              {/* Price Stack & Buy Action */}
              <div className="pt-2.5 border-t border-neutral-200/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 font-mono">
                  <div className="flex items-baseline gap-2.5">
                    {flagshipProduct.originalPrice && (
                      <span className="line-through text-sm text-neutral-400">
                        R$ {flagshipProduct.originalPrice.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                    <span className="text-2xl sm:text-3xl font-black text-black">
                      R$ {flagshipProduct.price.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="px-3 py-1 bg-[#C8570F] text-[#EDE6DA] text-xs font-black uppercase rounded-full shadow-xs">
                      5% OFF NO PIX: R$ {(flagshipProduct.price * 0.95).toFixed(2).replace('.', ',')}
                    </span>
                  </div>

                  <span className="text-xs text-neutral-500 font-bold">
                    ou 10x de R$ {(flagshipProduct.price / 10).toFixed(2).replace('.', ',')} sem juros
                  </span>
                </div>

                {/* Instant Size Selector Buttons (Organic Pills) */}
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs font-mono text-neutral-500 uppercase font-bold">Escolha seu tamanho:</span>
                  <div className="flex gap-2">
                    {flagshipProduct.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={(e) => handleDirectBuy(flagshipProduct, s, e)}
                        className="w-10 h-10 bg-white hover:bg-black text-black hover:text-white font-mono text-xs font-black uppercase rounded-full transition-all cursor-pointer border border-neutral-300 shadow-2xs hover:scale-105 flex items-center justify-center"
                        title={`Comprar no tamanho ${s}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={(e) => handleDirectBuy(flagshipProduct, flagshipProduct.sizes[1] || 'M', e)}
                    className="flex-1 py-4 px-6 bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl hover:shadow-2xl active:scale-98"
                  >
                    <Zap className="w-4 h-4 text-[#C8570F]" />
                    <span>Garantir Peça Flagship</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickView(flagshipProduct)}
                    className="py-4 px-6 bg-white hover:bg-neutral-100 text-black font-bold text-xs uppercase rounded-full transition-all cursor-pointer border border-neutral-300 shadow-xs flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Painel Maximizado</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToProduct(flagshipProduct)}
                    className="py-4 px-6 bg-[#141210] hover:bg-[#C8570F] hover:text-[#EDE6DA] text-[#EDE6DA] font-bold text-xs uppercase rounded-full transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5 font-mono"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>Ver Catálogo</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* ========================================================
          3. GRADE UNIFICADA DE PRODUTOS (RESPOSTA IMEDIATA AOS FILTROS)
          ======================================================== */}
      {filteredProducts.length > 0 ? (
        <div
          className={`grid gap-3.5 sm:gap-6 ${
            columnsView === '4-col'
              ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8'
          }`}
        >
          {filteredProducts.map((product, idx) => renderProductCard(product, idx === 0 && selectedCategory === 'todos'))}
        </div>
      ) : (
        <div className="bg-white border border-neutral-200/80 p-12 text-center rounded-3xl space-y-3 font-mono shadow-xs">
          <p className="text-sm font-bold text-neutral-900 uppercase">
            Nenhuma peça encontrada com os filtros selecionados.
          </p>
          <button
            onClick={() => {
              onSelectCategory('todos');
              if (onSelectSize) onSelectSize('todos');
              if (onClearSearch) onClearSearch();
            }}
            className="px-6 py-2.5 bg-black text-white text-xs uppercase font-bold rounded-full cursor-pointer shadow-md"
          >
            Ver Todas as Peças
          </button>
        </div>
      )}

      {/* ========================================================
          4. DESTAQUE ESPECIAL MOBILE: IPHONE 18 PRO MAX SHOWCASE
          (Exibido no rodapé do catálogo para não quebrar os filtros)
          ======================================================== */}
      {selectedCategory === 'todos' && (!selectedSize || selectedSize === 'todos') && !searchQuery.trim() && (
        <VintaMocMobileShowcase />
      )}

    </section>
  );
}
