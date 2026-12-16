'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  CheckCircle2,
  Truck,
  Zap,
  ArrowRight,
  Layers,
  Palette,
  Stamp,
  MapPin,
  Flame,
  Award,
  Sliders,
  Check,
  Calendar,
  Compass
} from 'lucide-react';
import VintaMocHeader from '@/components/VintaMocHeader';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import CartDrawer from '@/components/CartDrawer';
import VintaMocBrandMark from '@/components/VintaMocBrandMark';
import VintaMocWhatsAppFloat from '@/components/VintaMocWhatsAppFloat';
import VintaMocRecentSalesToast from '@/components/VintaMocRecentSalesToast';

type GrammageSpec = {
  grammage: string;
  name: string;
  density: string;
  ribana: string;
  opacity: string;
  durability: string;
  feel: string;
  barWidth: string;
};

export default function SobrePage() {
  const [selectedGrammage, setSelectedGrammage] = useState<'140' | '260' | '400'>('260');

  const grammageData: Record<'140' | '260' | '400', GrammageSpec> = {
    '140': {
      grammage: '140g/m²',
      name: 'Camiseta Comercial Convencional (Fast Fashion)',
      density: 'Fio 30.1 simples open-end de baixa densidade',
      ribana: 'Gola 1.5cm frouxa (esgarça em 3 a 5 lavagens)',
      opacity: '35% de transparência sob iluminação solar',
      durability: 'Vida útil estimada de 3 a 6 meses antes de torcer',
      feel: 'Toque plástico sintético, perde o caimento ao sentar',
      barWidth: '35%'
    },
    '260': {
      grammage: '260g/m²',
      name: 'VintaMOC Heavyweight Boxy Cut (Nossa Assinatura)',
      density: 'Algodão penteado 260g/m² com fibra longa BCI nobre',
      ribana: 'Ribana 3.0cm pesada 2x1 com elastano de alta retenção',
      opacity: '100% encorpada com zero transparência solar',
      durability: 'Vida útil superior a 5 anos mantendo o caimento',
      feel: 'Toque aveludado mineral com drapeado firme que não cola no corpo',
      barWidth: '70%'
    },
    '400': {
      grammage: '400g/m²',
      name: 'VintaMOC Moletom Industrial Felpado 90s',
      density: 'Moletom 3 cabos 400g/m² com felpa interna escovada',
      ribana: 'Gola careca e punhos de 7cm em ribana canelada 2x2',
      opacity: '100% blindado contra vento térmico e baixas temperaturas',
      durability: 'Construção militar com costura reforçada ombro a ombro',
      feel: 'Armadura urbana pesada, capuz que para em pé sem cordão fino',
      barWidth: '100%'
    }
  };

  const timelineSteps = [
    {
      year: '2021',
      title: 'A Gênese na Garagem do Bairro Todos os Santos',
      desc: 'Cansados de comprar roupas de marcas famosas que ficavam transparentes ou esgarçavam a gola na primeira semana, os fundadores começaram a comprar retalhos de malhas pesadas e tingir artesanalmente em Montes Claros.'
    },
    {
      year: '2023',
      title: 'O Fio 260g Exclusivo e Fundação da VintaMOC',
      desc: 'Parceria fechada com fiações têxteis mineiras para produzir uma malha com 260 gramas por metro quadrado — quase o dobro das camisetas de shopping. Registro oficial da marca VintaMOC em Montes Claros (MG).'
    },
    {
      year: '2024',
      title: 'Atelier Central e Linha de Tingimento Mineral',
      desc: 'Inauguração do galpão de modelagem Boxy Cut. Implementação do processo de lavagem a seco e tingimento reativo mineral nas cores Café Torrado, Mocha Washed e Bone White Cru.'
    },
    {
      year: '2026',
      title: 'Drop 01 // Earth & Bone e Logística FULL',
      desc: 'Lançamento do catálogo nacional com 20 peças exclusivas numeradas, estoque a pronta-entrega em Montes Claros com despacho FULL via Mercado Pago e garantia de caimento perfeito.'
    }
  ];

  const currentSpec = grammageData[selectedGrammage];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1d1512] flex flex-col justify-between font-sans selection:bg-[#1d1512] selection:text-[#f5f1e8]">
      <VintaMocHeader />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
        
        {/* Breadcrumbs */}
        <div className="text-[11px] font-mono text-[#634636] flex items-center gap-1.5 uppercase">
          <Link href="/" className="hover:text-[#1d1512] font-bold">VintaMOC</Link>
          <span>/</span>
          <Link href="/sobre" className="hover:text-[#1d1512]">A Marca</Link>
          <span>/</span>
          <strong className="text-[#1d1512]">Manifesto & Arquitetura Têxtil</strong>
        </div>

        {/* Main Brand Card */}
        <div className="bg-white border border-[#ede5da] rounded-xs p-6 sm:p-12 shadow-2xs space-y-8">
          
          {/* Header Block with Slogan */}
          <div className="border-b border-[#ede5da] pb-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1d1512] text-[#f5f1e8] text-xs font-mono font-bold uppercase rounded-xs">
                <ShieldCheck className="w-4 h-4 text-[#cfbea9]" />
                Confecção Própria &bull; Montes Claros - MG
              </div>
              <span className="text-xs font-mono font-bold text-[#634636] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#1d1512]" />
                Latitude -16.7282° S &bull; Montes Claros, MG
              </span>
            </div>

            <h1 className="text-3xl sm:text-6xl font-black text-[#1d1512] uppercase tracking-[-0.05em] leading-[0.95]">
              RAW EARTH & BONE ARCHITECTURE
            </h1>

            <p className="text-xs sm:text-base text-[#634636] leading-relaxed max-w-3xl font-sans">
              A <strong>VintaMOC</strong> nasceu em Montes Claros (MG) para resgatar o que o fast fashion contemporâneo destruiu: a densidade, a rigidez e a nobreza das malhas noventistas. Nossa identidade visual é guiada pela singularidade dos tons terrosos — do marrom café espresso ao bone white cru —, combinada com algodão penteado BCI de 260g/m² e moletons pesados de 400g/m².
            </p>
          </div>

          {/* Official Visual Identity Stamp */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1d1512] flex items-center gap-2 font-mono">
              <Stamp className="w-4 h-4 text-[#634636]" />
              Identidade Visual & Carimbo Têxtil
            </h2>
            <VintaMocBrandMark variant="full" />
          </div>

          {/* Earth & Bone Color Palette */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#1d1512] flex items-center gap-2 font-mono">
                <Palette className="w-4 h-4 text-[#634636]" />
                Paleta Oficial: Marrom Mineral & Branco Cru (Earth & Bone)
              </h2>
            </div>
            <VintaMocBrandMark variant="palette-bar" />
          </div>

          {/* Interactive Grammage Simulator (140g vs 260g vs 400g) */}
          <div className="space-y-4 pt-6 border-t border-[#ede5da]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#1d1512] flex items-center gap-2 font-mono">
                  <Sliders className="w-4 h-4 text-[#634636]" />
                  Simulador Interativo de Gramatura Têxtil
                </h2>
                <p className="text-xs text-[#634636] mt-0.5 font-sans">
                  Clique nas opções para comparar a densidade e o comportamento estrutural do tecido:
                </p>
              </div>

              {/* Selector Tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-[#f5f1e8] rounded-xs border border-[#ede5da] font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedGrammage('140')}
                  className={`px-3 py-1.5 rounded-xs font-bold transition-colors cursor-pointer ${
                    selectedGrammage === '140'
                      ? 'bg-neutral-400 text-white shadow-2xs'
                      : 'text-[#634636] hover:text-[#1d1512]'
                  }`}
                >
                  140g Comercial
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGrammage('260')}
                  className={`px-3 py-1.5 rounded-xs font-bold transition-colors cursor-pointer ${
                    selectedGrammage === '260'
                      ? 'bg-[#1d1512] text-[#f5f1e8] shadow-2xs'
                      : 'text-[#634636] hover:text-[#1d1512]'
                  }`}
                >
                  260g Boxy VintaMOC
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedGrammage('400')}
                  className={`px-3 py-1.5 rounded-xs font-bold transition-colors cursor-pointer ${
                    selectedGrammage === '400'
                      ? 'bg-[#634636] text-[#f5f1e8] shadow-2xs'
                      : 'text-[#634636] hover:text-[#1d1512]'
                  }`}
                >
                  400g Moletom 90s
                </button>
              </div>
            </div>

            {/* Interactive Spec Box */}
            <div className="bg-[#faf8f5] border border-[#ede5da] p-6 rounded-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ede5da] pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#8c7b6d] block">Classificação Selecionada:</span>
                  <h3 className="text-lg font-black text-[#1d1512] font-mono uppercase">{currentSpec.name}</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black font-mono text-[#1d1512]">{currentSpec.grammage}</span>
                </div>
              </div>

              {/* Density Visual Gauge */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-[#634636]">
                  <span>Densidade da Malha & Rigidez Estrutural</span>
                  <span>{currentSpec.barWidth}</span>
                </div>
                <div className="w-full h-3 bg-[#ede5da] rounded-xs overflow-hidden">
                  <div
                    className="h-full bg-[#1d1512] transition-all duration-500 rounded-xs"
                    style={{ width: currentSpec.barWidth }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans pt-2">
                <div className="bg-white p-3 border border-[#ede5da] rounded-xs space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#8c7b6d] block">Gola & Ribana:</span>
                  <p className="font-bold text-[#1d1512]">{currentSpec.ribana}</p>
                </div>
                <div className="bg-white p-3 border border-[#ede5da] rounded-xs space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#8c7b6d] block">Opacidade / Transparência:</span>
                  <p className="font-bold text-[#1d1512]">{currentSpec.opacity}</p>
                </div>
                <div className="bg-white p-3 border border-[#ede5da] rounded-xs space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#8c7b6d] block">Sensação Tátil & Fit:</span>
                  <p className="font-bold text-[#1d1512]">{currentSpec.feel}</p>
                </div>
                <div className="bg-white p-3 border border-[#ede5da] rounded-xs space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#8c7b6d] block">Durabilidade Estimada:</span>
                  <p className="font-bold text-[#1d1512]">{currentSpec.durability}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Spec Sheet */}
          <div className="space-y-4 pt-4 border-t border-[#ede5da]">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1d1512] flex items-center gap-2 font-mono">
              <Layers className="w-4 h-4 text-[#634636]" />
              Ficha Técnica de Engenharia Têxtil
            </h2>
            <VintaMocBrandMark variant="spec-sheet" />
          </div>

          {/* Timeline of Montes Claros Craft */}
          <div className="space-y-6 pt-6 border-t border-[#ede5da]">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#634636]">
                <Calendar className="w-4 h-4 text-[#1d1512]" />
                <span>Nossa Jornada &bull; De 2021 ao Drop 2026</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black text-[#1d1512] uppercase tracking-tight font-sans">
                A HISTÓRIA DA VINTAMOC EM MONTES CLAROS
              </h2>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-[#1d1512]/30 space-y-8 font-sans">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-5 h-5 rounded-full bg-[#1d1512] border-4 border-[#faf8f5] shadow-xs group-hover:scale-125 transition-transform" />
                  
                  <div className="bg-[#faf8f5] border border-[#ede5da] p-4 sm:p-5 rounded-xs space-y-1.5 transition-colors group-hover:border-[#cfbea9]">
                    <span className="inline-block px-2 py-0.5 bg-[#1d1512] text-[#f5f1e8] text-[10px] font-mono font-bold rounded-xs">
                      {step.year}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#1d1512] uppercase">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#634636] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#ede5da] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#634636] font-mono">
              Pronto para vestir o peso real do streetwear mineiro?
            </div>
            <Link
              href="/catalogo"
              className="px-8 py-3.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-colors flex items-center gap-2 shadow-sm"
            >
              <span>Explorar as 20 Peças do Catálogo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </main>

      <TacoBottomFooter />
      <CartDrawer />
      <VintaMocWhatsAppFloat />
      <VintaMocRecentSalesToast />
    </div>
  );
}