'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, ShieldCheck, Ruler, ArrowRight } from 'lucide-react';

export default function VintaMocGarmentArchitecture() {
  const pillars = [
    {
      num: '01',
      title: 'GRAMATURA HEAVYWEIGHT (260G E 400G)',
      desc: 'Mais do que o dobro do peso de camisetas convencionais (140g). Nossas peças mantêm o drapeado reto e imponente no corpo.',
      spec: 'MALHA FIO 20.1 PENTEADO'
    },
    {
      num: '02',
      title: 'GOLA CANELADA ROBUSTA 3CM 2X1',
      desc: 'Ribana de alta densidade com reforço ombro a ombro. Não deforma e não esgarça mesmo após dezenas de lavagens industriais.',
      spec: 'ANTI-ESGARÇAMENTO PERMANENTE'
    },
    {
      num: '03',
      title: 'SILHUETA BOXY CUT AUTÊNTICA',
      desc: 'Modelagem ampla desenvolvida nos cortes vintage dos anos 90. Ombros rebaixados, manga na linha do cotovelo e caimento reto.',
      spec: 'CORTE BOXY // UNISSEX'
    },
    {
      num: '04',
      title: 'PALETA MINERAL // EARTH & BONE',
      desc: 'Pigmentos minerais desenvolvidos para tonalidades naturais atemporais: Café Expresso, Mocha Washed, Bone White e Areia Sand.',
      spec: 'ENCOLHIMENTO 0% PRÉ-ENCOLHIDO'
    }
  ];

  return (
    <section className="w-full bg-[#1d1512] text-[#f5f1e8] py-16 px-4 sm:px-6 lg:px-8 border-y border-[#34241e]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#34241e] pb-8">
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#cfbea9] block font-bold">
              ENGENHARIA DE PRODUTO // MONTES CLAROS - MG
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[-0.05em] text-[#f5f1e8] leading-tight">
              A ARQUITETURA POR TRÁS DO PADRÃO VINTAMOC
            </h2>
          </div>

          <Link
            href="/sobre"
            className="px-5 py-3 bg-[#f5f1e8] hover:bg-white text-[#1d1512] text-xs font-mono font-bold uppercase tracking-widest rounded-xs transition-colors flex items-center gap-2 flex-shrink-0"
          >
            <span>Ler Nosso Manifesto</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="space-y-4 p-6 bg-[#241a15] border border-[#34241e] rounded-xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-3xl font-black font-mono text-[#cfbea9]">
                  {pillar.num}
                </span>
                <h3 className="text-sm font-black uppercase tracking-tight text-[#f5f1e8] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#c4b5a5] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#34241e]">
                <span className="text-[9.5px] font-mono uppercase tracking-wider text-[#9e7456] font-bold block">
                  {pillar.spec}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Origin Stamp */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#8c7b6d] border-t border-[#34241e]">
          <span>CONCEBIDO E FABRICADO NO BRASIL</span>
          <span>CHECKOUT OFICIAL INTEGRADO MERCADO PAGO &bull; PIX 5% OFF &bull; 10X SEM JUROS</span>
          <span>TROCA GRÁTIS EM 30 DIAS</span>
        </div>

      </div>
    </section>
  );
}
