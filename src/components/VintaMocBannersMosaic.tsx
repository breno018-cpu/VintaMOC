'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface BannersMosaicProps {
  onSelectCategory?: (cat: string) => void;
}

export default function VintaMocBannersMosaic({ onSelectCategory }: BannersMosaicProps) {
  const cards = [
    {
      id: 'camisetas',
      tag: 'MALHA 260G NOBRE',
      title: 'CAMISETAS BOXY CUT',
      desc: 'Caimento reto noventista em fio 20.1 penteado com ribana 3cm',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=85',
      category: 'camisetas'
    },
    {
      id: 'moletons',
      tag: 'ESTRUTURA 400G',
      title: 'MOLETONS 3 CABOS',
      desc: 'Felpa industrial macia com capuz arquitetural duplo',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=85',
      category: 'moletons'
    },
    {
      id: 'calcas',
      tag: 'SARJA & DENIM 13OZ',
      title: 'CALÇAS & CARGOS',
      desc: 'Bolsos utilitários e modelagem relaxed fit skate noventista',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=85',
      category: 'calcas'
    }
  ];

  const handleClick = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {cards.map((c) => (
          <div
            key={c.id}
            onClick={() => handleClick(c.category)}
            className="group relative h-[200px] sm:h-[240px] rounded-xs overflow-hidden border border-[#ede5da] cursor-pointer shadow-2xs hover:shadow-lg transition-all"
          >
            {/* Background Image with Hover Scale */}
            <Image
              src={c.image}
              alt={c.title}
              fill
              className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
              unoptimized
            />
            {/* Dark Luxury Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 group-hover:from-black/95 transition-colors" />

            {/* Content overlay */}
            <div className="absolute inset-0 p-4 flex flex-col justify-end text-[#f5f1e8] space-y-1">
              <span className="text-[9px] font-mono text-[#cfbea9] uppercase tracking-widest font-bold">
                {c.tag}
              </span>
              <h3 className="text-base sm:text-lg font-black uppercase tracking-tight font-sans">
                {c.title}
              </h3>
              <p className="text-[11px] text-[#ede5da] font-sans line-clamp-2 leading-snug">
                {c.desc}
              </p>
              
              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#cfbea9] group-hover:text-white transition-colors">
                  <span>Explorar Coleção</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}