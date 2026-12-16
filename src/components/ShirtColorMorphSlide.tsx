'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ArrowRight, Palette, RefreshCw, Shirt, Check } from 'lucide-react';

export interface ShirtColorway {
  id: string;
  name: string;
  hex: string;
  textColor: string;
  image: string;
  tag: string;
}

export const SHIRT_COLORWAYS: ShirtColorway[] = [
  {
    id: 'cream',
    name: 'Bone White Cru',
    hex: '#f5f1e8',
    textColor: '#1d1512',
    image: '/images/vintamoc_lawn_cream.jpg',
    tag: 'Clássico Essencial'
  },
  {
    id: 'mocha',
    name: 'Mocha Washed',
    hex: '#634636',
    textColor: '#ffffff',
    image: '/images/vintamoc_lawn_mocha.jpg',
    tag: 'Estonado Vintage'
  },
  {
    id: 'neon',
    name: 'Laranja Queimado',
    hex: '#C8570F',
    textColor: '#ffffff',
    image: '/images/vintamoc_lawn_neon.jpg',
    tag: 'Assinatura Atelier'
  },
  {
    id: 'grafite',
    name: 'Grafite Estonado',
    hex: '#2b2a29',
    textColor: '#ffffff',
    image: '/images/vintamoc_lawn_grafite.jpg',
    tag: 'Dark Streetwear'
  },
  {
    id: 'pastel_blue',
    name: 'Tokyo Pastel Blue',
    hex: '#6d8c9e',
    textColor: '#ffffff',
    image: '/images/vintamoc_lawn_pastel_blue.jpg',
    tag: 'Tonal Minimalist'
  },
  {
    id: 'terracotta',
    name: 'Terracota Vintage',
    hex: '#a6543b',
    textColor: '#ffffff',
    image: '/images/vintamoc_lawn_terracotta.jpg',
    tag: 'Tingimento Argila'
  }
];

interface ShirtColorMorphSlideProps {
  onSelectCategory: (category: string) => void;
  isActiveSlide: boolean;
}

export default function ShirtColorMorphSlide({
  onSelectCategory,
  isActiveSlide
}: ShirtColorMorphSlideProps) {
  const [currentColorIndex, setCurrentColorIndex] = useState(0);
  const [isManualOverride, setIsManualOverride] = useState(false);

  // Auto-cycle through colors like an animated GIF
  useEffect(() => {
    if (!isActiveSlide || isManualOverride) return;

    const interval = setInterval(() => {
      setCurrentColorIndex((prev) => (prev + 1) % SHIRT_COLORWAYS.length);
    }, 1400); // 1.4s loop cadence

    return () => clearInterval(interval);
  }, [isActiveSlide, isManualOverride]);

  // Reset manual override after 8s of inactivity so GIF resumes
  useEffect(() => {
    if (!isManualOverride) return;
    const timer = setTimeout(() => {
      setIsManualOverride(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, [isManualOverride, currentColorIndex]);

  const activeColorway = SHIRT_COLORWAYS[currentColorIndex];

  return (
    <div className="w-full flex-shrink-0 relative h-full overflow-hidden select-none">
      {/* 
        Background Layer: All 6 pre-rendered images stacked.
        Only the active one is visible (opacity 1), giving instant GIF-like snap
        or smooth transition without re-fetching.
      */}
      <div className="absolute inset-0 w-full h-full">
        {SHIRT_COLORWAYS.map((c, idx) => (
          <div
            key={c.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-300 ease-out ${
              currentColorIndex === idx ? 'opacity-100 z-1' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={c.image}
              alt={`Rapaz na grama vestindo camiseta boxy 260g - ${c.name}`}
              fill
              priority={idx === 0 || idx === 1}
              className="object-cover object-center sm:object-[center_35%]"
              unoptimized
            />
          </div>
        ))}
      </div>

      {/* Cinematic subtle contrast gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/60 to-black/40 z-2" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-2" />

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-[1560px] mx-auto h-full px-4 sm:px-8 pl-16 sm:pl-28 md:pl-32 lg:pl-36 flex flex-col md:flex-row md:items-center justify-center md:justify-between gap-4 sm:gap-10 py-6 sm:py-12">
        
        {/* Left Column: Title, Subtitle, GIF Badge, Color Swatches */}
        <div className="space-y-2 sm:space-y-4 max-w-2xl">
          
          {/* Top Live Badge */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>GIF LIVE &bull; SÓ A CAMISA MUDA</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 border border-white/20 text-neutral-300 text-[10px] sm:text-xs font-mono font-semibold">
              <Palette className="w-3.5 h-3.5 text-[#C8570F]" />
              <span>6 Cores Exclusivas</span>
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white font-sans leading-[0.95]">
            CAMISETA BOXY 260G
          </h2>

          <p className="block text-xs sm:text-base lg:text-lg text-neutral-200 font-sans font-normal leading-relaxed line-clamp-2 max-w-xl">
            Fotografia lookbook editorial no gramado. Observe a modelagem estruturada em algodão pesado 260g/m² estonado mudando de tonalidade em tempo real.
          </p>

          {/* Live Color Switcher Swatches */}
          <div className="pt-1 sm:pt-2 space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-neutral-300">
              <span className="text-neutral-400">COR SELECIONADA:</span>
              <span className="font-bold text-white flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-sm border border-white/20 shadow-md">
                <span
                  className="w-3 h-3 rounded-full border border-white/40 shadow-xs inline-block"
                  style={{ backgroundColor: activeColorway.hex }}
                />
                {activeColorway.name}
              </span>
              <span className="hidden sm:inline text-neutral-400 text-xs font-sans">({activeColorway.tag})</span>
            </div>

            {/* Clickable Colorway Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto py-1 scrollbar-none">
              {SHIRT_COLORWAYS.map((c, idx) => {
                const isSelected = currentColorIndex === idx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentColorIndex(idx);
                      setIsManualOverride(true);
                    }}
                    title={c.name}
                    className={`group relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all cursor-pointer backdrop-blur-md ${
                      isSelected
                        ? 'bg-white text-black ring-2 ring-[#C8570F] scale-105 shadow-xl'
                        : 'bg-black/60 text-white/80 border border-white/20 hover:border-white/50 hover:bg-black/80'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-black/30 flex-shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-[11px] sm:text-xs whitespace-nowrap">
                      {c.name.split(' ')[0]}
                    </span>
                    {isSelected && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black stroke-[3]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA Action Button */}
          <div className="pt-2 sm:pt-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectCategory('camisetas');
                const el = document.getElementById('catalogo');
                if (el) {
                  const topOffset = el.getBoundingClientRect().top + window.pageYOffset - 80;
                  window.scrollTo({ top: topOffset, behavior: 'smooth' });
                }
              }}
              className="px-6 sm:px-8 py-2.5 sm:py-3.5 bg-[#C8570F] hover:bg-[#D96516] text-[#EDE6DA] font-black text-xs sm:text-sm md:text-base uppercase tracking-wider rounded-full transition-all shadow-xl flex items-center gap-2 cursor-pointer transform hover:scale-105 active:scale-95"
            >
              <Shirt className="w-4 h-4 text-[#EDE6DA] stroke-[2.5]" />
              <span>Garantir Camiseta 260G</span>
              <ArrowRight className="w-4 h-4 text-[#EDE6DA] stroke-[3]" />
            </button>
          </div>

        </div>

        {/* Right Column: Price & Black Free Day Badges */}
        <div className="md:text-right pr-4 sm:pr-10 lg:pr-16 space-y-1 sm:space-y-2">
          
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-sm bg-black/80 border border-[#C8570F]/60 text-[#C8570F] text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider">
            <span>BLACK FREE DAY &bull; FRETE GRÁTIS</span>
          </div>

          <div className="space-y-0.5 sm:space-y-1">
            <div className="flex items-center md:justify-end gap-2 text-xs sm:text-base text-neutral-400 line-through">
              <span>De R$ 149,90</span>
            </div>

            <span className="block text-xs sm:text-base font-bold text-neutral-300 uppercase tracking-wider">
              A partir de
            </span>

            <div className="flex items-baseline md:justify-end gap-1">
              <span className="text-2xl sm:text-4xl font-black text-[#C8570F] font-sans">
                R$
              </span>
              <span className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-white font-sans tracking-tighter leading-none">
                89
              </span>
              <span className="text-2xl sm:text-4xl font-black text-white font-sans">
                ,90
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] sm:text-xs md:text-sm font-mono text-neutral-300 block uppercase font-bold tracking-wide">
              ou 10x de R$ 8,99 sem juros
            </span>
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-emerald-400 font-mono font-bold bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-sm">
              <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
              <span>Cupom FREEDAY ativo</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
