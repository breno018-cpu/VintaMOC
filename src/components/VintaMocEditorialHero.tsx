'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Layers, SlidersHorizontal } from 'lucide-react';

interface EditorialHeroProps {
  onSelectCategory: (cat: string) => void;
}

export default function VintaMocEditorialHero({ onSelectCategory }: EditorialHeroProps) {
  const [activeDrop, setActiveDrop] = useState(0);

  const drops = [
    {
      id: 'camisetas',
      code: 'DROP 01 // RAW BONE',
      title: 'CAMISETAS 260G HEAVYWEIGHT',
      subtitle: 'Algodão Penteado 20.1 & Gola Canelada 3cm 2x1',
      description: 'Estrutura sólida que cai reta no corpo sem marcar. Desenvolvida sob o clima de Montes Claros com tingimento mineral reativo em tons cru e café.',
      tag: 'MALHA 260 GSM',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&auto=format&fit=crop&q=80',
      price: 'A partir de R$ 139,00'
    },
    {
      id: 'moletons',
      code: 'DROP 02 // ESPRESSO',
      title: 'MOLETONS 400G 3 CABOS FELPADOS',
      subtitle: 'Capuz Duplo Transpassado & Ribana 2x1 Robusta',
      description: 'Gramatura máxima de 400 GSM felpada. Densidade térmica e caimento boxy volumoso sem cordões expostos para silhueta minimalista.',
      tag: 'PESO 400 GSM',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop&q=80',
      price: 'A partir de R$ 269,00'
    },
    {
      id: 'calcas',
      code: 'DROP 03 // SAND & DENIM',
      title: 'CALÇAS CARPENTER & SARJA 13OZ',
      subtitle: 'Costuras Triplas Reforçadas & Bolsos Utilitários',
      description: 'Corte reto amplo desenvolvido em sarja pesada 12oz e denim 13oz lavado a vapor. Resistência industrial com toque macio.',
      tag: 'SARJA PESADA 13OZ',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&auto=format&fit=crop&q=80',
      price: 'A partir de R$ 229,00'
    }
  ];

  const current = drops[activeDrop];

  const handleSelectDrop = (index: number) => {
    setActiveDrop(index);
    onSelectCategory(drops[index].id);
  };

  return (
    <section className="relative w-full bg-[#f5f1e8] border-b border-[#ede5da] overflow-hidden">
      
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1d1512_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Monumental Editorial Typography (7 cols) */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8 z-10">
            
            {/* Monospaced Meta Header */}
            <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono uppercase tracking-[0.25em] text-[#634636]">
              <span className="px-2.5 py-1 bg-[#1d1512] text-[#f5f1e8] font-bold rounded-xs">
                {current.code}
              </span>
              <span>&bull;</span>
              <span className="font-bold text-[#1d1512]">MONTES CLAROS // MG</span>
              <span>&bull;</span>
              <span className="text-[#8c7b6d]">{current.tag}</span>
            </div>

            {/* Giant Architectural Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[-0.06em] text-[#1d1512] leading-[0.92]">
                {current.title}
              </h1>
              <p className="text-sm sm:text-base font-mono text-[#634636] uppercase tracking-wider font-semibold">
                {current.subtitle}
              </p>
            </div>

            {/* Editorial Description */}
            <p className="text-xs sm:text-sm text-[#4a3327] leading-relaxed max-w-xl font-sans">
              {current.description}
            </p>

            {/* Interactive Drop Selector Pills */}
            <div className="space-y-2 pt-2">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#8c7b6d] block font-bold">
                SELECIONE A LINHA DE CONFECÇÃO:
              </span>
              <div className="flex flex-wrap gap-2">
                {drops.map((drop, idx) => (
                  <button
                    key={drop.id}
                    onClick={() => handleSelectDrop(idx)}
                    className={`px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                      activeDrop === idx
                        ? 'bg-[#1d1512] text-[#f5f1e8] shadow-sm'
                        : 'bg-white/80 hover:bg-white text-[#634636] border border-[#ede5da]'
                    }`}
                  >
                    {drop.code.split(' // ')[0]}: {drop.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#ede5da]">
              <a
                href="#catalogo"
                className="px-6 py-3.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-xs font-mono font-bold uppercase tracking-widest rounded-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <Link
                href="/lookbook"
                className="px-6 py-3.5 bg-white hover:bg-[#faf8f5] text-[#1d1512] border border-[#cfbea9] text-xs font-mono font-bold uppercase tracking-widest rounded-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Editorial Lookbook</span>
              </Link>

              <span className="text-xs font-mono text-[#634636] font-bold ml-auto hidden sm:inline">
                {current.price}
              </span>
            </div>

          </div>

          {/* Right Column: Hero High-Fashion Visual Showcase (5 cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Monumental Frame */}
            <div className="relative aspect-[3/4] w-full rounded-xs overflow-hidden border border-[#ede5da] shadow-xl bg-white group">
              <Image
                src={current.image}
                alt={current.title}
                fill
                priority
                className="object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                unoptimized
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d1512]/80 via-transparent to-transparent opacity-60" />

              {/* Technical Overlay Pill */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xs border border-[#ede5da] text-[#1d1512] flex items-center justify-between font-mono">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#8c7b6d] block">PADRÃO TÊXTIL VINTAMOC</span>
                  <span className="text-xs font-bold text-[#1d1512]">{current.tag} &bull; CORTE BOXY</span>
                </div>
                <a
                  href="#catalogo"
                  className="px-3 py-1.5 bg-[#1d1512] text-[#f5f1e8] text-[10px] uppercase font-bold rounded-xs tracking-wider"
                >
                  Ver Peças
                </a>
              </div>
            </div>

            {/* Decorative Corner Monolith */}
            <div className="absolute -bottom-4 -left-4 bg-[#1d1512] text-[#f5f1e8] px-3 py-1 text-[8.5px] font-mono tracking-widest uppercase hidden lg:block">
              VINTAMOC // SPEC 2025
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
