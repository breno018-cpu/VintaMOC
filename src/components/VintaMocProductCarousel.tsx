'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Zap, Star, Heart, ArrowRight, Eye, ShoppingCart } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

interface VintaMocProductCarouselProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  title?: string;
  subtitle?: string;
}

export default function VintaMocProductCarousel({
  products,
  onQuickView,
  title = 'Destaques do Drop // Streetwear Pesado',
  subtitle = 'Peças com malhas de 260g/m² e 400g/m² com envio FULL imediato'
}: VintaMocProductCarouselProps) {
  const router = useRouter();
  const { buyNow, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Filter to showcase best sellers or first 8 items
  const carouselItems = products.length > 0 
    ? [...products.filter(p => p.isBestSeller || p.isNew), ...products].slice(0, 10)
    : [];

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScrollability, 300);
    }
  };

  const handleDirectBuy = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    buyNow(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
    router.push('/checkout');
  };

  if (carouselItems.length === 0) return null;

  return (
    <section className="w-full bg-[#fbf9f5] border border-[#ede5da] rounded-xs p-5 sm:p-6 shadow-sm space-y-4">
      {/* Header bar with controls */}
      <div className="flex items-center justify-between gap-4 border-b border-[#ede5da] pb-3.5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#634636]" />
            <h3 className="font-black text-sm sm:text-base uppercase font-sans tracking-[-0.03em] text-[#1d1512]">
              {title}
            </h3>
            <span className="text-[9px] font-mono font-bold uppercase bg-[#1d1512] text-[#f5f1e8] px-2 py-0.5 rounded-xs hidden sm:inline">
              Expedição Imediata
            </span>
          </div>
          <p className="text-[11px] font-mono text-[#634636] mt-0.5">
            {subtitle}
          </p>
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`p-2 rounded-xs border transition-colors cursor-pointer ${
              canScrollLeft
                ? 'bg-white hover:bg-[#1d1512] text-[#1d1512] hover:text-[#f5f1e8] border-[#ede5da]'
                : 'bg-[#f5f1e8] text-[#cfbea9] border-[#ede5da] cursor-not-allowed'
            }`}
            aria-label="Rolar carrossel para a esquerda"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`p-2 rounded-xs border transition-colors cursor-pointer ${
              canScrollRight
                ? 'bg-white hover:bg-[#1d1512] text-[#1d1512] hover:text-[#f5f1e8] border-[#ede5da]'
                : 'bg-[#f5f1e8] text-[#cfbea9] border-[#ede5da] cursor-not-allowed'
            }`}
            aria-label="Rolar carrossel para a direita"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal scrolling strip */}
      <div
        ref={scrollRef}
        onScroll={checkScrollability}
        className="flex gap-4 overflow-x-auto scrollbar-none py-1 scroll-smooth"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {carouselItems.map((product, idx) => {
          const favorited = isFavorite(product.id);
          const installmentVal = (product.price / 10).toFixed(2).replace('.', ',');
          const discountPercent = product.originalPrice
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            : 0;

          return (
            <div
              key={`${product.id}-${idx}`}
              onClick={() => onQuickView(product)}
              style={{ scrollSnapAlign: 'start' }}
              className="flex-shrink-0 w-64 sm:w-72 bg-white border border-[#ede5da] hover:border-[#1d1512] rounded-xs overflow-hidden group cursor-pointer transition-all duration-200 hover:shadow-md flex flex-col justify-between"
            >
              {/* Product Image Box */}
              <div className="relative aspect-square w-full bg-[#f8f5ee] border-b border-[#ede5da] overflow-hidden">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />

                {/* Wishlist toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(product);
                  }}
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/90 hover:bg-white text-[#8c7b6d] hover:text-[#1d1512] shadow-2xs z-10 transition-colors"
                  title="Favoritar"
                >
                  <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-[#1d1512] text-[#1d1512]' : ''}`} />
                </button>

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 z-10 font-mono">
                  <span className="px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] text-[8.5px] font-bold uppercase rounded-xs tracking-wider shadow-2xs">
                    {product.category === 'moletons' ? '400 GSM // MOLETOM' : product.category === 'camisetas' ? '260 GSM // BOX-CUT' : 'RAW EARTH'}
                  </span>
                </div>

                {/* Quick view hover icon */}
                <div className="absolute inset-0 bg-[#1d1512]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="bg-[#f5f1e8] text-[#1d1512] text-[10px] font-mono font-bold uppercase px-3 py-1.5 rounded-xs shadow-md flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    Ver Detalhes
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 flex flex-col flex-1 justify-between space-y-3 bg-white">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#8c7b6d] uppercase tracking-wider">
                    <span>ED. LIMITADA</span>
                    <span>ORIGINAL VMC</span>
                  </div>

                  <h4 className="text-xs font-black uppercase text-[#1d1512] line-clamp-1 group-hover:text-[#634636] transition-colors">
                    {product.name}
                  </h4>

                  <p className="text-[10px] text-[#8c7b6d] font-mono line-clamp-1">
                    {product.description}
                  </p>
                </div>

                {/* Price block */}
                <div className="space-y-2 border-t border-[#ede5da] pt-2.5">
                  <div className="flex items-baseline justify-between font-mono">
                    <div>
                      <span className="text-sm sm:text-base font-black text-[#1d1512]">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-[10px] text-[#8c7b6d] block font-mono">
                        10x de R$ {installmentVal} sem juros
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-[#634636] font-bold bg-[#f5f1e8] px-1.5 py-0.5 rounded-xs border border-[#cfbea9]">
                      PIX 5% OFF
                    </span>
                  </div>

                  {/* 1-Click Buy Button */}
                  <button
                    onClick={(e) => handleDirectBuy(product, e)}
                    className="w-full py-2.5 px-3 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-[11px] font-mono font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    title="Comprar agora e ir direto para o checkout"
                  >
                    <span>Comprar agora</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
