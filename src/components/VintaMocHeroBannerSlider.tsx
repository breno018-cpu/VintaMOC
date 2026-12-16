'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, ArrowRight, Tag, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';

interface BannerSlide {
  id: string;
  category: string;
  tag: string;
  title: string;
  subtitle: string;
  spec: string;
  image: string;
  primaryCta: string;
  secondaryCta: string;
  productId: string;
}

export default function VintaMocHeroBannerSlider({
  onSelectCategory
}: {
  onSelectCategory?: (cat: string) => void;
}) {
  const router = useRouter();
  const { products } = useStore();
  const { buyNow } = useCart();

  const slides: BannerSlide[] = [
    {
      id: 'slide-1',
      category: 'camisetas',
      tag: 'DROP 01 // RAW EARTH & BONE',
      title: 'CAMISETAS HEAVYWEIGHT 260G',
      subtitle: 'O peso real do streetwear autêntico. Modelagem Boxy Cut com gola canelada de 3cm 2x1 indeformável e algodão BCI penteado de fibra longa.',
      spec: '260g/m² Densidade &bull; Gola 3cm Ribana &bull; Zero Encolhimento',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1800&auto=format&fit=crop&q=90',
      primaryCta: 'Comprar Agora',
      secondaryCta: 'Explorar Camisetas',
      productId: 'vm-001'
    },
    {
      id: 'slide-2',
      category: 'moletons',
      tag: 'DROP 02 // DENSIDADE TÉRMICA 90S',
      title: 'MOLETONS 400G FELPADO INDUSTRIAL',
      subtitle: 'Construção pesada em 3 cabos com capuz duplo estruturado que para em pé sem cordão fino. Punhos e barra canelados de 8cm.',
      spec: '400g/m² 3 Cabos Felpados &bull; Capuz Duplo Esculpido &bull; Caimento Rígido',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1800&auto=format&fit=crop&q=90',
      primaryCta: 'Comprar Agora',
      secondaryCta: 'Explorar Moletons',
      productId: 'vm-002'
    },
    {
      id: 'slide-3',
      category: 'calcas',
      tag: 'DROP 03 // CARPENTER & DENIM 13OZ',
      title: 'CALÇAS CARGO E JEANS WIDE LEG',
      subtitle: 'Sarjas pesadas e jeans carpenter de 13oz com caimento reto amplo autêntico dos anos 90. 6 bolsos utilitários reforçados com travetes.',
      spec: 'Denim 13oz & Sarja Pesada &bull; Costura Tripla Reforçada &bull; Corte Amplo',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1800&auto=format&fit=crop&q=90',
      primaryCta: 'Comprar Agora',
      secondaryCta: 'Explorar Calças',
      productId: 'vm-003'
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

  // Autoplay timer
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const currentSlide = slides[currentIndex];

  const handlePrimaryBuy = (productId: string) => {
    const prod = products.find((p) => p.id === productId) || products[0];
    if (prod) {
      buyNow(prod, prod.sizes[1] || prod.sizes[0] || 'M', prod.colors[0]?.name || 'Padrão', 1);
    }
  };

  const handleSecondaryCategory = (category: string) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="relative w-full bg-[#1d1512] text-[#f5f1e8] overflow-hidden group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slides with Fade Transition */}
      <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[700px]">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background High-Res Image with Dark Luxury Overlay */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className="object-cover object-center scale-102 transition-transform duration-10000 ease-out"
              unoptimized
            />
            {/* Gradient Overlays for High Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
          </div>
        ))}

        {/* Content Container (Secret Outlet & Aramis Typography) */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <div className="max-w-2xl space-y-5 animate-in fade-in slide-in-from-left duration-500">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5f1e8]/15 backdrop-blur-md text-[#cfbea9] text-[11px] font-mono font-bold uppercase tracking-widest rounded-xs border border-[#cfbea9]/30">
              <Tag className="w-3.5 h-3.5 text-[#cfbea9]" />
              <span>{currentSlide.tag}</span>
            </div>

            {/* Giant Architectural Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[-0.05em] text-[#f5f1e8] font-sans leading-[0.95]">
              {currentSlide.title}
            </h1>

            {/* Subtitle Description */}
            <p className="text-xs sm:text-base text-[#ede5da] leading-relaxed max-w-xl font-sans font-light">
              {currentSlide.subtitle}
            </p>

            {/* Technical Specification Ribbon */}
            <div className="text-[11px] font-mono text-[#cfbea9] flex items-center gap-2 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#cfbea9] flex-shrink-0" />
              <span dangerouslySetInnerHTML={{ __html: currentSlide.spec }} />
            </div>

            {/* Action Buttons: 1-Click Buy Now & Category Explore */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => handlePrimaryBuy(currentSlide.productId)}
                className="px-8 py-4 bg-[#f5f1e8] hover:bg-white text-[#1d1512] font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-all shadow-xl hover:shadow-2xl flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                <span>{currentSlide.primaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#1d1512]" />
              </button>

              <button
                onClick={() => handleSecondaryCategory(currentSlide.category)}
                className="px-6 py-4 bg-transparent hover:bg-white/10 text-[#f5f1e8] border border-[#f5f1e8]/30 font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors cursor-pointer"
              >
                <span>{currentSlide.secondaryCta}</span>
              </button>
            </div>

          </div>
        </div>

        {/* Carousel Navigation Arrows (Secret Outlet Style) */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/40 hover:bg-[#1d1512] text-[#f5f1e8] border border-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer hidden sm:flex items-center justify-center"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/40 hover:bg-[#1d1512] text-[#f5f1e8] border border-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer hidden sm:flex items-center justify-center"
          aria-label="Próximo slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Progress Indicators (Dots & Bars) */}
        <div className="absolute bottom-6 left-0 right-0 z-30 flex items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? 'w-8 bg-[#f5f1e8]' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}