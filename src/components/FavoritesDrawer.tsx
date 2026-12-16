'use client';

import React from 'react';
import Image from 'next/image';
import { X, Heart, Trash2, ShoppingCart, ArrowRight, Zap } from 'lucide-react';
import { useFavorites } from '@/context/FavoritesContext';
import { useCart } from '@/context/CartContext';

export default function FavoritesDrawer() {
  const { favorites, isFavoritesOpen, setIsFavoritesOpen, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  if (!isFavoritesOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-2xs animate-in fade-in duration-150">
      <div className="absolute inset-0" onClick={() => setIsFavoritesOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#ede5da] text-[#1d1512] flex flex-col shadow-2xl font-sans">
          
          {/* Header Earth & Bone */}
          <div className="p-4 bg-[#1d1512] border-b border-[#34241e] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 fill-[#f5f1e8] text-[#f5f1e8]" />
              <h2 className="text-xs font-mono font-black uppercase tracking-wider text-[#f5f1e8]">
                Wishlist // Favoritos ({favorites.length})
              </h2>
            </div>

            <button
              onClick={() => setIsFavoritesOpen(false)}
              className="p-1 text-[#cfbea9] hover:text-[#f5f1e8] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf8f5]">
            {favorites.length === 0 ? (
              <div className="py-20 text-center space-y-3 bg-white p-8 border border-[#ede5da] rounded-xs shadow-2xs">
                <Heart className="w-12 h-12 text-[#cfbea9] mx-auto" />
                <h3 className="text-sm font-black text-[#1d1512] uppercase tracking-tight">Sua lista está vazia</h3>
                <p className="text-xs text-[#634636]">
                  Salve suas peças preferidas do catálogo VintaMOC para comprar depois.
                </p>
                <button
                  onClick={() => setIsFavoritesOpen(false)}
                  className="px-5 py-2.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-xs font-mono font-bold rounded-xs uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              favorites.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3 bg-white p-3 border border-[#ede5da] rounded-xs shadow-2xs"
                >
                  <div className="relative w-20 h-24 bg-[#fbf9f5] overflow-hidden flex-shrink-0 border border-[#ede5da] rounded-xs">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-contain p-1"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-[#1d1512] line-clamp-1 pr-2 uppercase">
                          {product.name}
                        </h4>
                        <button
                          onClick={() => toggleFavorite(product)}
                          className="text-[#8c7b6d] hover:text-[#1d1512] p-0.5 cursor-pointer"
                          title="Remover dos favoritos"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-base font-black text-[#1d1512] font-mono pt-1">
                        R$ {product.price.toFixed(2).replace('.', ',')}
                      </div>
                      <span className="flex items-center gap-1 text-[11px] font-mono text-[#634636]">
                        <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span>Envio FULL Imediato</span>
                      </span>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => {
                          addToCart(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
                          setIsFavoritesOpen(false);
                        }}
                        className="w-full py-2 px-3 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-xs font-mono font-bold uppercase rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Mover para Sacola</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {favorites.length > 0 && (
            <div className="p-4 bg-white border-t border-[#ede5da] text-center">
              <button
                onClick={() => setIsFavoritesOpen(false)}
                className="w-full py-2.5 border border-[#cfbea9] hover:bg-[#f5f1e8] text-xs font-mono font-bold text-[#1d1512] uppercase rounded-xs cursor-pointer transition-colors"
              >
                Continuar Navegando
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
