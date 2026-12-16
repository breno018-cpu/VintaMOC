'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Zap, Star, ShoppingCart, Heart, ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';

interface MercadoLivreProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function MercadoLivreProductCard({ product, onQuickView }: MercadoLivreProductCardProps) {
  const router = useRouter();
  const { addToCart, buyNow } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const favorited = isFavorite(product.id);

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const installmentVal = (product.price / 10).toFixed(2).replace('.', ',');
  const [intPart, decPart] = product.price.toFixed(2).split('.');

  const handleDirectBuy = (e: React.MouseEvent) => {
    e.stopPropagation();
    buyNow(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
    router.push('/checkout');
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product);
  };

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');

  const handleSelectSizeAndBuy = (size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSize(size);
    buyNow(product, size, product.colors[0]?.name || 'Padrão', 1);
    router.push('/checkout');
  };

  const handleSelectColor = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.images[idx]) {
      setCurrentImgIndex(idx);
    }
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group relative bg-white border border-[#ede5da] hover:border-[#1d1512] transition-all duration-300 flex flex-col cursor-pointer rounded-xs overflow-hidden shadow-2xs hover:shadow-lg"
    >
      {/* Top Image Container: Architectural Framing */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#fbf9f5] border-b border-[#ede5da]"
        onMouseEnter={() => product.images.length > 1 && setCurrentImgIndex(1)}
        onMouseLeave={() => setCurrentImgIndex(0)}
      >
        <Image
          src={product.images[currentImgIndex] || product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 ease-out"
          unoptimized
        />

        {/* Favorite Wishlist Icon */}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-xs text-[#8c7b6d] hover:text-[#1d1512] shadow-2xs z-10 transition-colors"
          title="Adicionar à Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-[#1d1512] text-[#1d1512]' : ''}`} />
        </button>

        {/* Garment Specification Tag */}
        <div className="absolute top-3 left-3 z-10 font-mono">
          <span className="px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] text-[9px] font-bold uppercase tracking-widest rounded-xs">
            {product.category === 'moletons' ? '400 GSM // MOLETOM' : product.category === 'calcas' ? '13 OZ // DENIM' : '260 GSM // BOX-CUT'}
          </span>
        </div>

        {/* Secret Outlet / Outlet 360 Style: Quick Size Add Overlay on Hover */}
        <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-1 group-hover:translate-y-0">
          <div className="bg-white/95 backdrop-blur-md p-2 rounded-xs border border-[#cfbea9] shadow-md flex items-center justify-between gap-1 font-mono text-[10px]">
            <span className="text-[#8c7b6d] uppercase font-bold pl-1 hidden sm:inline">TAM:</span>
            <div className="flex gap-1 flex-1 justify-end">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={(e) => handleSelectSizeAndBuy(s, e)}
                  className="px-2 py-1 bg-[#f5f1e8] hover:bg-[#1d1512] text-[#1d1512] hover:text-[#f5f1e8] font-bold uppercase rounded-xs transition-colors cursor-pointer"
                  title={`Comprar no tamanho ${s} direto`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Levi's Style: Interactive Color Palette Preview that Swaps Image */}
        {product.colors && product.colors.length > 0 && (
          <div className="absolute top-11 left-3 flex flex-col gap-1 z-10">
            {product.colors.slice(0, 3).map((c, idx) => (
              <button
                key={c.name}
                onClick={(e) => handleSelectColor(idx % product.images.length, e)}
                className="w-3 h-3 rounded-full border border-neutral-300 shadow-2xs hover:scale-125 transition-transform"
                style={{ backgroundColor: c.hex }}
                title={`Ver na cor ${c.name}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info Body */}
      <div className="p-4 flex flex-col flex-1 justify-between text-[#1d1512] space-y-3 bg-white">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#8c7b6d] uppercase tracking-wider">
            <span>DROP AUTORAL</span>
            <span>ED. LIMITADA</span>
          </div>

          <h3 className="text-xs sm:text-sm text-[#1d1512] group-hover:text-[#634636] transition-colors line-clamp-1 font-black uppercase tracking-tight">
            {product.name}
          </h3>

          <div className="flex items-baseline justify-between pt-1 font-mono">
            <div>
              <span className="text-base sm:text-lg font-black text-[#1d1512] tracking-tight">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              <span className="text-[10px] text-[#8c7b6d] block font-mono">
                ou 10x de R$ {installmentVal} sem juros
              </span>
            </div>
            <span className="text-[9.5px] font-mono text-[#634636] font-bold bg-[#f5f1e8] px-1.5 py-0.5 rounded-xs border border-[#cfbea9]">
              PIX 5% OFF
            </span>
          </div>
        </div>

        {/* Action Buttons: 1-Click Buy Now & Add to Bag */}
        <div className="pt-2 border-t border-[#ede5da] flex gap-2">
          <button
            onClick={handleDirectBuy}
            className="flex-1 py-2.5 px-3 text-[11px] font-bold rounded-xs bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] transition-all flex items-center justify-center gap-1.5 uppercase font-mono tracking-wider shadow-xs cursor-pointer"
          >
            <span>Comprar</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            onClick={handleQuickAdd}
            className={`px-3 py-2.5 text-[11px] font-bold rounded-xs transition-colors flex items-center justify-center border border-[#cfbea9] cursor-pointer ${
              justAdded
                ? 'bg-[#1d1512] text-[#f5f1e8] border-[#1d1512]'
                : 'bg-[#faf8f5] hover:bg-[#ede5da] text-[#1d1512]'
            }`}
            title="Adicionar à Sacola"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
