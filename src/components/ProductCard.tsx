'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Eye, ExternalLink, Star } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Padrão');

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const installmentVal = (product.price / 3).toFixed(2).replace('.', ',');

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedSize, selectedColor, 1);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group relative bg-white border border-neutral-200/80 hover:border-neutral-400 overflow-hidden transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Top Media Area */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100"
        onMouseEnter={() => product.images.length > 1 && setCurrentImgIndex(1)}
        onMouseLeave={() => setCurrentImgIndex(0)}
      >
        <Image
          src={product.images[currentImgIndex] || product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center group-hover:scale-103 transition-transform duration-500"
          unoptimized
        />

        {/* Floating Minimalist Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {product.isBestSeller && (
            <span className="px-2 py-0.5 bg-black text-white text-[9px] font-mono font-bold uppercase tracking-wider">
              Mais Vendido
            </span>
          )}
          {product.isNew && (
            <span className="px-2 py-0.5 bg-neutral-800 text-white text-[9px] font-mono font-bold uppercase tracking-wider">
              Novo
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-1.5 py-0.5 bg-red-600 text-white text-[9px] font-mono font-bold">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Mercado Livre legacy sales */}
        {product.mercadoLivreSales && (
          <div className="absolute top-3 right-3 z-10">
            <span className="px-2 py-0.5 bg-white/95 text-neutral-800 text-[9px] font-mono font-medium border border-neutral-300 shadow-2xs">
              ML: +{product.mercadoLivreSales} vendidos
            </span>
          </div>
        )}

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 px-3 bg-white/95 hover:bg-black hover:text-white text-neutral-900 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 border border-neutral-300 shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Espiar</span>
          </button>

          <button
            onClick={handleQuickAdd}
            className="p-2.5 bg-black hover:bg-neutral-800 text-white transition-colors shadow-sm flex items-center justify-center"
            title="Adicionar à sacola"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info Body */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white">
        <div className="space-y-2">
          
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-neutral-400">
            <span className="uppercase font-mono tracking-wider font-semibold text-neutral-500">
              {product.category}
            </span>

            <div className="flex items-center gap-1 text-neutral-700">
              <Star className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              <span className="text-[11px] font-mono font-bold text-neutral-900">{product.rating.toFixed(1)}</span>
              <span className="text-[10px] text-neutral-400">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-[13px] text-neutral-900 group-hover:text-neutral-600 transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Size Pills */}
          <div className="flex items-center gap-1 pt-1" onClick={(e) => e.stopPropagation()}>
            <span className="text-[10px] text-neutral-400 uppercase font-mono mr-1">Tam:</span>
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`w-6 h-6 text-[10px] font-mono font-semibold transition-colors border ${
                  selectedSize === s
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Color preview */}
          <div className="flex items-center gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
            {product.colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setSelectedColor(c.name)}
                title={c.name}
                className={`w-3 h-3 rounded-full border transition-transform ${
                  selectedColor === c.name ? 'scale-125 border-black ring-1 ring-black' : 'border-neutral-300'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[10px] text-neutral-400 ml-1">
              {selectedColor}
            </span>
          </div>
        </div>

        {/* Pricing */}
        <div className="pt-3 mt-3 border-t border-neutral-100 flex items-end justify-between">
          <div>
            {product.originalPrice && (
              <span className="text-[11px] text-neutral-400 line-through block">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
            <div className="text-base font-black font-mono text-neutral-950 leading-none">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </div>
            <div className="text-[10px] text-neutral-500 mt-1">
              ou 3x de <span className="font-semibold text-neutral-900">R$ {installmentVal}</span>
            </div>
          </div>

          <button
            onClick={handleQuickAdd}
            className="px-3 py-1.5 bg-neutral-100 hover:bg-black text-neutral-900 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors border border-neutral-200"
          >
            + Comprar
          </button>
        </div>

        {/* Optional Mercado Livre link */}
        {product.mercadoLivreUrl && (
          <div className="mt-2 text-right">
            <a
              href={product.mercadoLivreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[10px] text-neutral-400 hover:text-neutral-700 inline-flex items-center gap-0.5 transition-colors"
            >
              <span>Ver no Mercado Livre</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
