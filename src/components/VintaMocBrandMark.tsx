'use client';

import React from 'react';
import { Layers, ShieldCheck, Zap, Check } from 'lucide-react';

interface BrandMarkProps {
  variant?: 'logo-header' | 'full' | 'compact' | 'stamp' | 'spec-sheet' | 'palette-bar';
  className?: string;
  showSubtitle?: boolean;
}

export default function VintaMocBrandMark({
  variant = 'full',
  className = '',
  showSubtitle = true
}: BrandMarkProps) {

  // Signature VintaMoc Earth & Bone Luxury Streetwear Palette (Marrom & Branco)
  const palette = [
    { name: 'Espresso Profundo', hex: '#1d1512', border: '#120c0a', desc: 'Base sólida de alta densidade' },
    { name: 'Mocha Envelhecido', hex: '#634636', border: '#4a3327', desc: 'Estonado reativo chocolate' },
    { name: 'Caramelo Cru', hex: '#9e7456', border: '#7e5a40', desc: 'Tom terroso de pigmento puro' },
    { name: 'Areia Sand', hex: '#cfbea9', border: '#b8a58f', desc: 'Algodão cru não alvejado' },
    { name: 'Bone White', hex: '#f5f1e8', border: '#ded5c5', desc: 'Branco noventista aveludado' },
  ];

  // 1. Logo for Header
  if (variant === 'logo-header') {
    return (
      <div className={`flex items-center gap-3 select-none ${className}`}>
        <div className="flex flex-col">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black uppercase tracking-[-0.06em] font-sans text-[#1d1512] leading-none">
              VINTAMOC
            </span>
            <span className="text-[8.5px] font-mono font-bold uppercase tracking-widest text-[#9e7456] bg-[#f5f1e8] px-1.5 py-0.5 rounded-xs border border-[#cfbea9]/40">
              HEAVYWEIGHT
            </span>
          </div>
          {showSubtitle && (
            <span className="text-[8px] font-mono uppercase tracking-[0.3em] text-[#634636] font-semibold mt-1">
              Montes Claros // Est. 2023
            </span>
          )}
        </div>
      </div>
    );
  }

  // 2. Industrial Care Label Stamp (Earth & Bone Streetwear)
  if (variant === 'stamp') {
    return (
      <div className={`inline-flex flex-col border border-[#1d1512] p-4 bg-[#f5f1e8] text-[#1d1512] font-mono tracking-tight shadow-sm select-none ${className}`}>
        {/* Top Spec Bar */}
        <div className="flex items-center justify-between text-[8px] uppercase tracking-widest font-black border-b border-[#1d1512] pb-1.5 gap-6">
          <span>SPEC 260G/M²</span>
          <span className="text-[#634636]">RAW EARTH & BONE</span>
          <span>EST. 2023</span>
        </div>

        {/* Brand Name in brutalist typography */}
        <div className="text-2xl sm:text-3xl font-black tracking-[-0.05em] uppercase font-sans py-2 leading-none text-center text-[#1d1512]">
          VINTAMOC
        </div>

        {/* Simulated Industrial Barcode */}
        <div className="flex items-center justify-center gap-[2.5px] py-1.5 border-t border-b border-[#1d1512] my-1">
          <div className="w-[1.5px] h-4 bg-[#1d1512]" />
          <div className="w-[3px] h-4 bg-[#1d1512]" />
          <div className="w-[1px] h-4 bg-[#1d1512]" />
          <div className="w-[3.5px] h-4 bg-[#1d1512]" />
          <div className="w-[4.5px] h-4 bg-[#1d1512]" />
          <div className="w-[1px] h-4 bg-[#1d1512]" />
          <div className="w-[2.5px] h-4 bg-[#1d1512]" />
          <div className="w-[4px] h-4 bg-[#1d1512]" />
          <div className="w-[1px] h-4 bg-[#1d1512]" />
          <div className="w-[3px] h-4 bg-[#1d1512]" />
          <div className="w-[2px] h-4 bg-[#1d1512]" />
        </div>

        {/* Tagline */}
        <div className="text-[8px] uppercase tracking-wider font-bold bg-[#1d1512] text-[#f5f1e8] px-2 py-1 text-center mt-1">
          CONFECÇÃO NACIONAL PRÓPRIA &bull; MONTES CLAROS - MG
        </div>
      </div>
    );
  }

  // 3. Compact Badge
  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <div className="w-8 h-8 bg-[#1d1512] text-[#f5f1e8] flex flex-col items-center justify-center font-black rounded-xs border border-[#634636]">
          <span className="text-xs leading-none font-mono">VM</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-black tracking-tight uppercase font-sans text-[#1d1512] leading-none">
            VINTAMOC
          </span>
          <span className="text-[8px] font-mono tracking-wider uppercase text-[#634636]">
            Bone & Earth Heavyweight
          </span>
        </div>
      </div>
    );
  }

  // 4. Palette Bar (Visual Identity Swatches)
  if (variant === 'palette-bar') {
    return (
      <div className={`bg-[#fbf9f5] border border-[#ede5da] p-3.5 rounded-xs ${className}`}>
        <div className="flex items-center justify-between text-[10px] font-mono text-[#634636] uppercase mb-2">
          <span className="font-bold text-[#1d1512] flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#634636] rounded-full" />
            Paleta de Tingimento VintaMOC (Tons Marrom & Branco)
          </span>
          <span className="text-[#9e7456]">Estonagem em Pigmento Reativo</span>
        </div>
        <div className="grid grid-cols-5 gap-2.5">
          {palette.map((c) => (
            <div key={c.name} className="flex flex-col items-center text-center group cursor-default">
              <div
                className="w-full h-8 rounded-xs border shadow-xs transition-transform group-hover:scale-105"
                style={{ backgroundColor: c.hex, borderColor: c.border }}
              />
              <span className="text-[9px] font-bold text-[#1d1512] mt-1.5 line-clamp-1">
                {c.name}
              </span>
              <span className="text-[8px] font-mono text-[#634636]">
                {c.hex}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. Spec Sheet (Technical Garment Architecture)
  if (variant === 'spec-sheet') {
    return (
      <div className={`bg-[#fbf9f5] border border-[#ede5da] p-5 rounded-xs text-xs font-mono space-y-3.5 ${className}`}>
        <div className="flex items-center justify-between border-b border-[#ede5da] pb-2.5">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#634636]" />
            <span className="font-bold uppercase tracking-wider text-[#1d1512]">Padrão Têxtil VintaMOC // Earth & Bone</span>
          </div>
          <span className="text-[9.5px] bg-[#1d1512] text-[#f5f1e8] px-2.5 py-0.5 rounded-xs font-bold uppercase tracking-wider">
            Confecção Autoral MG
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
          <div className="bg-[#ffffff] p-3 border border-[#ede5da] rounded-xs shadow-2xs">
            <span className="text-[#634636] text-[9px] block uppercase font-bold">Gramatura Real</span>
            <strong className="text-[#1d1512] text-sm">260g/m² & 400g/m²</strong>
            <span className="text-[9px] text-[#9e7456] font-bold block mt-0.5">Heavyweight Autêntico</span>
          </div>

          <div className="bg-[#ffffff] p-3 border border-[#ede5da] rounded-xs shadow-2xs">
            <span className="text-[#634636] text-[9px] block uppercase font-bold">Gola Canelada</span>
            <strong className="text-[#1d1512] text-sm">3.0 cm (2x1)</strong>
            <span className="text-[9px] text-[#634636] block mt-0.5">Anti-esgarçamento</span>
          </div>

          <div className="bg-[#ffffff] p-3 border border-[#ede5da] rounded-xs shadow-2xs">
            <span className="text-[#634636] text-[9px] block uppercase font-bold">Modelagem</span>
            <strong className="text-[#1d1512] text-sm">Boxy Cut 90s</strong>
            <span className="text-[9px] text-[#634636] block mt-0.5">Ombro caído & amplo</span>
          </div>

          <div className="bg-[#ffffff] p-3 border border-[#ede5da] rounded-xs shadow-2xs">
            <span className="text-[#634636] text-[9px] block uppercase font-bold">Tingimento</span>
            <strong className="text-[#1d1512] text-sm">Mocha & Bone</strong>
            <span className="text-[9px] text-[#9e7456] font-bold block mt-0.5">Toque aveludado</span>
          </div>
        </div>
      </div>
    );
  }

  // 6. Default Full Brand Manifesto Banner
  return (
    <div className={`bg-[#fbf9f5] border border-[#ede5da] p-6 rounded-xs space-y-4 shadow-sm ${className}`}>
      {/* Top Industrial Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ede5da] pb-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-[#1d1512]">
          <span className="w-2 h-2 rounded-full bg-[#634636]" />
          <span className="font-bold uppercase tracking-widest text-[10.5px]">
            VINTAMOC // RAW EARTH & BONE ARCHITECTURE
          </span>
        </div>

        <div className="flex items-center gap-2 text-[10px]">
          <span className="bg-[#f5f1e8] text-[#1d1512] px-2.5 py-0.5 font-bold rounded-xs flex items-center gap-1.5 border border-[#cfbea9] uppercase">
            <Layers className="w-3 h-3 text-[#634636]" />
            MALHAS 260G E MOLETONS 400G
          </span>
          <span className="bg-[#1d1512] text-[#f5f1e8] px-2.5 py-0.5 font-bold rounded-xs flex items-center gap-1 uppercase">
            <ShieldCheck className="w-3 h-3 text-[#cfbea9]" />
            CONFECÇÃO MONTES CLAROS - MG
          </span>
        </div>
      </div>

      {/* Main Logo & Typography Display */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-[-0.06em] text-[#1d1512] font-sans leading-none">
              VINTAMOC
            </h2>
            <span className="bg-[#1d1512] text-[#f5f1e8] text-[9px] font-bold px-2 py-0.5 rounded-xs tracking-widest uppercase font-mono">
              EST. 2023
            </span>
          </div>
          <p className="text-xs font-mono text-[#634636] tracking-wider uppercase mt-1.5">
            MONTES CLAROS &bull; BRASIL &bull; PALETA MARROM & BRANCO CRU &bull; MALHAS HEAVYWEIGHT
          </p>
        </div>

        {/* Earth & Bone Color Palette Swatches */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase text-[#634636] font-bold hidden sm:inline">
            Tons Marrom & Bone:
          </span>
          <div className="flex items-center gap-1.5 bg-[#ffffff] p-2 border border-[#ede5da] rounded-xs shadow-2xs">
            {palette.map((c) => (
              <div
                key={c.name}
                className="w-4 h-4 rounded-full border shadow-2xs"
                style={{ backgroundColor: c.hex, borderColor: c.border }}
                title={`${c.name} (${c.hex})`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Baseline Tag */}
      <div className="pt-2.5 border-t border-[#ede5da] flex flex-wrap items-center justify-between text-[10.5px] text-[#634636] font-mono">
        <span>100% Algodão Penteado Sustentável BCI &bull; Gola 3cm 2x1 &bull; Zero Encolhimento</span>
        <span className="text-[#1d1512] font-bold uppercase">Confecção Própria &bull; Montes Claros - MG</span>
      </div>
    </div>
  );
}
