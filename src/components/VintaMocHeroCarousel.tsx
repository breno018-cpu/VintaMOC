'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface Slide {
  id: string;
  category: string;
  tag: string;
  title: string;
  subtitle: string;
  spec: string;
  ctaText: string;
  image: string;
  targetCategory: string;
}

interface HeroCarouselProps {
  onSelectCategory: (cat: string) => void;
}

export default function VintaMocHeroCarousel({ onSelectCategory }: HeroCarouselProps) {
  const slides: Slide[] = [
    {
      id: 'slide-1',
      category: 'camisetas',
      tag: 'DROP 01 // RAW EARTH & BONE',
      title: 'CAMISETAS HEAVYWEIGHT 260G',
      subtitle: 'Modelagem boxy noventista autêntica com gola canelada 3cm 2x1 anti-esgarçamento. Tingimento em tons Café Espresso, Mocha Estonado e Bone White Cru.',
      spec: '100% Algodão Penteado BCI 260g/m² &bull; Encolhimento 0%',
      ctaText: 'Ver Camisetas 260g',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1600&auto=format&fit=crop&q=85',
      targetCategory: 'camisetas'
    },
    {
      id: 'slide-2',
      category: 'moletons',
      tag: 'DROP 02 // MOCHA & ESPRESSO',
      title: 'MOLETONS BOXY CUT 400G',
      subtitle: 'Estrutura 3 cabos ultra pesada com felpa grossa aveludada em tons Marrom Chocolate e Caramelo Queimado. Capuz duplo estruturado sem cordão.',
      spec: '400g/m² 3 Cabos Felpado &bull; Punhos 8cm &bull; Caimento Rígido',
      ctaText: 'Ver Moletons 400g',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1600&auto=format&fit=crop&q=85',
      targetCategory: 'moletons'
    },
    {
      id: 'slide-3',
      category: 'calcas',
      tag: 'DROP 03 // CARPENTER & CARGO 13OZ',
      title: 'CALÇAS CARGO SARJA AREIA & DENIM MARROM',
      subtitle: 'Sarjas encorpadas 100% algodão e denim carpenter pesado em tons Areia Sand e Marrom Tabaco. 6 bolsos utilitários com costuras travadas.',
      spec: 'Sarja 12oz & Denim Carpenter 13oz &bull; Caimento Reta Ampla',
      ctaText: 'Ver Calças & Cargos',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1600&auto=format&fit=crop&q=85',
      targetCategory: 'calcas'
    },
    {
      id: 'slide-4',
      category: 'jaquetas',
      tag: 'DROP 04 // INDUSTRIAL EARTH',
      title: 'JAQUETAS VARSITY & COACH ESPRESSO',
      subtitle: 'Jaquetas colegiais e coach pesadas com forro acolchoado matelassê térmico em tons Café e Bone Cru. Botões de pressão foscos industriais.',
      spec: 'Forro Térmico Matelassê &bull; Botões de Pressão Foscos &bull; Streetwear Pesado',
      ctaText: 'Ver Jaquetas & Outerwear',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1600&auto=format&fit=crop&q=85',
      targetCategory: 'jaquetas'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleCtaClick = (cat: string) => {
    onSelectCategory(cat);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="relative w-full bg-[#1d1512] overflow-hidden group border-b border-[#cfbea9]/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slide Image with Smooth Cross-Fade Animation */}
      <div className="relative w-full h-[420px] sm:h-[490px] lg:h-[540px]">
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentIndex ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={idx === 0}
              className="object-cover object-center brightness-[75%] transition-transform duration-1000 scale-100 group-hover:scale-102"
              unoptimized
            />

            {/* Rich Earthy Espresso & Bone Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1d1512]/95 via-[#1d1512]/45 to-black/30" />

            {/* Slide Content */}
            <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12 sm:pb-16 text-white space-y-4">
              
              {/* Tag Badges */}
              <div className="flex flex-wrap items-center gap-2 font-mono">
                <span className="px-2.5 py-1 bg-[#f5f1e8] text-[#1d1512] font-black text-[10px] uppercase tracking-widest rounded-xs shadow-xs">
                  {s.tag}
                </span>
                <span className="px-2.5 py-1 bg-[#1d1512]/80 backdrop-blur-xs text-[#cfbea9] font-bold text-[10px] uppercase tracking-widest border border-[#cfbea9]/30">
                  {s.spec}
                </span>
                <span className="px-2.5 py-1 bg-white/10 backdrop-blur-xs text-[#f5f1e8] font-bold text-[10px] uppercase tracking-widest hidden sm:inline">
                  CONFECÇÃO PRÓPRIA &bull; MONTES CLAROS - MG
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2 max-w-3xl">
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-[-0.05em] leading-none text-[#f5f1e8] font-sans drop-shadow-md">
                  {s.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#e6ded4] font-sans leading-relaxed line-clamp-2 sm:line-clamp-none max-w-2xl">
                  {s.subtitle}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleCtaClick(s.targetCategory)}
                  className="px-6 py-3.5 bg-[#f5f1e8] hover:bg-[#ffffff] text-[#1d1512] font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>{s.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleCtaClick('todos')}
                  className="px-6 py-3.5 bg-[#1d1512]/80 hover:bg-[#1d1512] text-[#f5f1e8] border border-[#cfbea9]/50 font-mono font-bold text-xs uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                >
                  <span>Ver Catálogo Completo (20 Peças)</span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Slide anterior"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-xs bg-[#1d1512]/70 hover:bg-[#1d1512] text-[#f5f1e8] flex items-center justify-center border border-[#cfbea9]/30 transition-all opacity-85 hover:opacity-100 cursor-pointer shadow-md"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Próximo slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-xs bg-[#1d1512]/70 hover:bg-[#1d1512] text-[#f5f1e8] flex items-center justify-center border border-[#cfbea9]/30 transition-all opacity-85 hover:opacity-100 cursor-pointer shadow-md"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators & Auto-play Progress */}
      <div className="absolute bottom-4 left-0 right-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Numbered Pills */}
        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all rounded-xs cursor-pointer ${
                idx === currentIndex
                  ? 'w-10 bg-[#f5f1e8]'
                  : 'w-4 bg-[#cfbea9]/40 hover:bg-[#cfbea9]'
              }`}
              title={`Ir para ${s.title}`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="font-mono text-xs text-[#cfbea9] font-bold bg-[#1d1512]/80 px-2.5 py-1 rounded-xs border border-[#cfbea9]/20">
          <span className="text-[#f5f1e8]">0{currentIndex + 1}</span> / 0{slides.length}
        </div>

      </div>

    </div>
  );
}
