'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Layers,
  Palette,
  ShieldCheck,
  Zap,
  CheckCircle2,
  X
} from 'lucide-react';
import VintaMocBrandMark from './VintaMocBrandMark';
import VintaMocHeroCarousel from './VintaMocHeroCarousel';

interface StoreBannerProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  followersCount?: number;
}

export default function MercadoLivreStoreBanner({
  activeTab,
  onTabChange
}: StoreBannerProps) {
  const [showIdentityGuide, setShowIdentityGuide] = useState(false);

  const tabs = [
    { id: 'todos', label: 'Catálogo' },
    { id: 'camisetas', label: 'Camisetas 260g' },
    { id: 'moletons', label: 'Moletons 400g' },
    { id: 'calcas', label: 'Calças & Bermudas' },
    { id: 'jaquetas', label: 'Jaquetas' },
    { id: 'acessorios', label: 'Acessórios' },
  ];

  return (
    <div className="w-full bg-white border-b border-[#ede5da]">
      
      {/* High-Fashion Streetwear Interactive Hero Carousel */}
      <VintaMocHeroCarousel onSelectCategory={onTabChange} />

      {/* Brand Architecture Spec Bar */}
      <div className="bg-[#1d1512] text-[#f5f1e8] border-b border-[#34241e] py-2.5 px-4 text-[10px] font-mono uppercase tracking-widest hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[#cfbea9]">
          <div className="flex items-center gap-6">
            <span>&bull; Algodão Penteado Fio 20.1 (260g/m²)</span>
            <span>&bull; Gola Canelada 3cm 2x1</span>
            <span>&bull; Encolhimento 0% Pré-Lavado a Vapor</span>
            <span>&bull; Tingimento Reativo Marrom & Bone</span>
          </div>
          <span className="text-[#f5f1e8] font-bold">Confecção Nacional Própria (MG)</span>
        </div>
      </div>

      {/* Category Tabs: Sleek Streetwear Architecture */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-none text-xs font-mono uppercase tracking-wider text-[#634636] pt-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-4 relative whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'text-[#1d1512] font-bold'
                  : 'text-[#8c7b6d] hover:text-[#1d1512]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#1d1512]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Modal: Guia de Identidade Visual e Paleta 90s */}
      {showIdentityGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-xs shadow-2xl border border-[#ded8cc] overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#111215] text-white">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#c5d8c5]" />
                <h3 className="font-bold text-sm tracking-wider font-mono uppercase">
                  Identidade Visual VintaMOC &bull; Padrão Têxtil 90s
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIdentityGuide(false)}
                className="text-neutral-400 hover:text-white p-1 cursor-pointer transition-colors"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <VintaMocBrandMark variant="full" />
              <VintaMocBrandMark variant="palette-bar" />
              <VintaMocBrandMark variant="spec-sheet" />

              <div className="flex justify-end pt-2">
                <Link
                  href="/sobre"
                  onClick={() => setShowIdentityGuide(false)}
                  className="text-xs font-bold font-mono uppercase text-[#111215] hover:underline"
                >
                  Ver manifesto completo &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
