'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDown, ShieldCheck, ArrowRight } from 'lucide-react';

interface HeroProps {
  onExploreClick?: () => void;
  onBestSellersClick?: () => void;
}

export default function Hero({ onExploreClick, onBestSellersClick }: HeroProps) {
  return (
    <div className="relative bg-neutral-50 border-b border-neutral-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Minimalist Origin Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-300 text-neutral-800 text-[11px] font-mono uppercase tracking-wider shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-black" />
              <span>Origem Mercado Livre Líder Platinum</span>
              <span className="text-neutral-400">|</span>
              <span className="text-neutral-600">Loja Oficial Própria</span>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black uppercase tracking-tight text-neutral-950 leading-[0.95]">
              STREETWEAR <br />
              <span className="text-neutral-400 font-light italic">VINTAGE</span> & <br />
              HEAVYWEIGHT.
            </h1>

            <p className="text-neutral-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Modelagens boxy amplas, algodão 260g/m² estonado e gola canelada de 3cm. A marca que conquistou o topo das avaliações no Mercado Livre agora com catálogo completo, lançamentos antecipados e preços direto de fábrica.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="px-8 py-4 rounded-none bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2 group"
              >
                <span>Ver Coleção</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onBestSellersClick}
                className="px-8 py-4 rounded-none bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-xs uppercase tracking-widest border border-neutral-300 transition-all"
              >
                Mais Vendidos
              </button>
            </div>

            {/* Subtle metrics */}
            <div className="pt-6 border-t border-neutral-200 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <span className="block text-2xl font-black font-mono text-neutral-950">260g</span>
                <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">Gramatura Pesada</span>
              </div>
              <div>
                <span className="block text-2xl font-black font-mono text-neutral-950">+12.000</span>
                <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">Pedidos Entregues</span>
              </div>
              <div>
                <span className="block text-2xl font-black font-mono text-neutral-950">4.9 / 5</span>
                <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">Avaliação Média</span>
              </div>
            </div>

          </div>

          {/* Right Editorial Imagery */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-neutral-200 border border-neutral-300 shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
                alt="VintaMOC Lookbook 01"
                fill
                priority
                className="object-cover object-center"
                unoptimized
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-900 border border-neutral-200">
                Heavy Tee 260g
              </div>
            </div>

            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-neutral-200 border border-neutral-300 shadow-md mt-8">
              <Image
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80"
                alt="VintaMOC Lookbook 02"
                fill
                className="object-cover object-center"
                unoptimized
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-900 border border-neutral-200">
                Boxy Hoodie 400g
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
