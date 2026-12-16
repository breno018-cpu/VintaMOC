'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Clock, ArrowRight, Eye, Flame, Check } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface CountdownOfferProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function MercadoLivreCountdownOffer({ product, onQuickView }: CountdownOfferProps) {
  const router = useRouter();
  const { buyNow } = useCart();
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 19
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNum = (n: number) => String(n).padStart(2, '0');

  const installmentVal = (product.price / 10).toFixed(2).replace('.', ',');

  return (
    <div className="bg-[#fbf9f5] border border-[#ede5da] rounded-xs p-5 sm:p-6 shadow-sm">
      
      {/* Top Banner Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#ede5da] gap-2">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-1 bg-[#1d1512] text-[#f5f1e8] text-[9.5px] font-mono font-black uppercase tracking-widest rounded-xs flex items-center gap-1.5">
            <Flame className="w-3 h-3 text-[#cfbea9]" />
            DROP DA SEMANA // MOCHA & BONE EDITION
          </span>
          <span className="text-xs font-mono text-[#634636] hidden sm:inline">
            Desconto Exclusivo na Plataforma VintaMOC
          </span>
        </div>

        {/* Live Timer */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#1d1512]">
          <Clock className="w-3.5 h-3.5 text-[#8c7b6d]" />
          <span className="text-[#634636] uppercase text-[11px] font-bold">Encerra em:</span>
          <div className="flex items-center gap-1">
            <span className="px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] font-bold rounded-xs text-xs font-mono">
              {formatNum(timeLeft.hours)}h
            </span>
            <span className="text-[#1d1512] font-bold">:</span>
            <span className="px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] font-bold rounded-xs text-xs font-mono">
              {formatNum(timeLeft.minutes)}m
            </span>
            <span className="text-[#1d1512] font-bold">:</span>
            <span className="px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] font-bold rounded-xs text-xs font-mono">
              {formatNum(timeLeft.seconds)}s
            </span>
          </div>
        </div>
      </div>

      {/* Featured Offer Product Card */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-5 items-center">
        
        {/* Left Image */}
        <div
          onClick={() => onQuickView(product)}
          className="sm:col-span-4 relative aspect-[4/3] sm:aspect-square bg-[#f8f5ee] rounded-xs overflow-hidden border border-[#ede5da] cursor-pointer group"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-3 group-hover:scale-103 transition-transform duration-300"
            unoptimized
          />
          <span className="absolute top-2.5 left-2.5 bg-[#1d1512] text-[#f5f1e8] font-mono text-[9px] font-bold px-2 py-0.5 rounded-xs tracking-wider uppercase">
            25% OFF
          </span>
        </div>

        {/* Center Details */}
        <div className="sm:col-span-5 space-y-2 text-xs">
          <span className="text-[10px] font-mono uppercase text-[#634636] font-bold tracking-widest block">
            {product.category} &bull; VINTAMOC SPEC 260G RAW BONE
          </span>
          
          <h3
            onClick={() => onQuickView(product)}
            className="text-base sm:text-lg font-black text-[#1d1512] hover:opacity-80 transition-opacity cursor-pointer leading-tight uppercase font-sans tracking-[-0.03em]"
          >
            {product.name}
          </h3>

          <div className="space-y-0.5 pt-1 font-mono">
            {product.originalPrice && (
              <div className="text-xs text-[#8c7b6d] line-through">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </div>
            )}
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#1d1512]">
                R$ {product.price.toFixed(2).replace('.', ',')}
              </span>
              <span className="text-xs text-[#634636] font-bold">
                ou 10x de R$ {installmentVal} s/ juros
              </span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-[#634636] font-bold pt-0.5 flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
            <span>Frete Grátis &bull; Despacho Imediato FULL</span>
          </div>

          {/* Sold bar progress */}
          <div className="space-y-1 pt-1.5 max-w-xs font-mono">
            <div className="flex justify-between text-[10px] text-[#634636]">
              <span>Grade promocional</span>
              <strong className="text-[#1d1512]">78% das peças reservadas</strong>
            </div>
            <div className="w-full h-1.5 bg-[#ede5da] rounded-full overflow-hidden">
              <div className="h-full bg-[#1d1512] w-[78%]" />
            </div>
          </div>
        </div>

        {/* Right CTA */}
        <div className="sm:col-span-3 space-y-2 text-center sm:text-right">
          <button
            onClick={() => {
              buyNow(product, 'M', 'Padrão', 1);
              router.push('/checkout');
            }}
            className="w-full py-3 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Comprar agora</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full py-2.5 bg-white hover:bg-[#f5f1e8] text-[#1d1512] border border-[#ede5da] font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ver detalhes da peça</span>
          </button>
        </div>

      </div>

    </div>
  );
}
