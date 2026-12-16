'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Ruler, ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface AnatomyInspectorProps {
  product: Product;
}

export default function VintaMocAnatomyInspector({ product }: AnatomyInspectorProps) {
  const router = useRouter();
  const { buyNow } = useCart();
  const [activeHotspot, setActiveHotspot] = useState<number>(0);

  const hotspots = [
    {
      id: 0,
      name: 'GOLA CANELADA 3CM 2X1',
      tag: 'ANTI-ESGARÇAMENTO',
      top: '18%',
      left: '50%',
      headline: 'Ribana Canelada de 30mm com Fio Elastano',
      description: 'Estruturada em ribana grossa 2x1 com pesponto duplo ombro a ombro. Não tomba, não abre decote e mantém a gola ajustada ao pescoço mesmo após 100+ ciclos de lavagem.',
      specs: [
        { label: 'Espessura', val: '3,0 cm (Padrão 90s)' },
        { label: 'Costura', val: 'Pesponto Duplo Trançado' },
        { label: 'Elasticidade', val: 'Fio com Memória Elástica' },
      ],
      detailImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 1,
      name: 'OMBRO REBAIXADO (DROP SHOULDER)',
      tag: 'SILHUETA BOXY',
      top: '32%',
      left: '26%',
      headline: 'Corte Boxy Vintage Autêntico',
      description: 'A costura do ombro é projetada 4,5 cm abaixo da articulação natural. Cria o clássico efeito de ombreira desconstruída sem acolchoamento, proporcionando imponência e postura atlética.',
      specs: [
        { label: 'Rebaixamento', val: '45mm além do ombro' },
        { label: 'Caimento', val: 'Boxy Desestruturado' },
        { label: 'Manga', val: 'Cobre até o meio do bíceps' },
      ],
      detailImage: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 2,
      name: 'MALHA PESADA 260 GSM (FIO 20.1)',
      tag: 'DENSIDADE TÊXTIL',
      top: '52%',
      left: '60%',
      headline: 'Algodão Penteado Puro BCI 260g/m²',
      description: 'Desenvolvido com fios de fibra longa penteada. A densidade de 260 gramas confere drapeado reto que cai como uma escultura no corpo, sem marcar a silhueta ou grudar na pele.',
      specs: [
        { label: 'Gramatura', val: '260 g/m² (Heavyweight)' },
        { label: 'Fio', val: '20.1 Algodão Penteado' },
        { label: 'Toque', val: 'Peletizado Aveludado' },
      ],
      detailImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 3,
      name: 'TINGIMENTO MINERAL & PRÉ-ENCOLHIMENTO',
      tag: '0% ENCOLHIMENTO',
      top: '72%',
      left: '42%',
      headline: 'Lavagem a Vapor em Tons Terra e Osso',
      description: 'Todas as peças passam por túnel de vapor quente antes do corte final. O tecido já entra pré-encolhido e o tingimento mineral reativo não desbota nas lavagens diárias.',
      specs: [
        { label: 'Encolhimento', val: '0% (Garantido)' },
        { label: 'Paleta', val: 'Mineral Earth & Bone' },
        { label: 'Fixação', val: 'Reativa Molecular' },
      ],
      detailImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80'
    }
  ];

  const current = hotspots[activeHotspot];

  const handleBuyThisLook = () => {
    buyNow(product, product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
    router.push('/checkout');
  };

  return (
    <section className="w-full bg-[#16100d] text-[#f5f1e8] py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#34241e] relative overflow-hidden">
      
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#f5f1e8_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#34241e] pb-8">
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#cfbea9] block font-bold">
              RAIO-X DE ENGENHARIA // INTERACTIVE BLUEPRINT
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-[-0.05em] text-[#f5f1e8] leading-tight">
              A ANATOMIA DE UMA PEÇA VINTAMOC
            </h2>
            <p className="text-xs sm:text-sm text-[#c4b5a5] max-w-2xl font-mono">
              Clique nos pontos pulsantes para inspecionar cada milímetro da modelagem e construção têxtil.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-[#8c7b6d] uppercase">Origem:</span>
            <span className="px-3 py-1 bg-[#241a15] text-[#f5f1e8] rounded-xs border border-[#34241e] font-bold">
              MONTES CLAROS &bull; MG
            </span>
          </div>
        </div>

        {/* Interactive Anatomy Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Interactive Garment View with Hotspots (6 cols) */}
          <div className="lg:col-span-6 relative aspect-[4/5] bg-[#1d1512] rounded-xs border border-[#34241e] overflow-hidden flex items-center justify-center p-6 shadow-2xl">
            
            {/* Garment Visual */}
            <div className="relative w-full h-full">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                priority
                className="object-contain p-4 filter contrast-105"
                unoptimized
              />
            </div>

            {/* Hotspot Markers */}
            {hotspots.map((h) => {
              const isActive = activeHotspot === h.id;
              return (
                <button
                  key={h.id}
                  onClick={() => setActiveHotspot(h.id)}
                  style={{ top: h.top, left: h.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer transition-all duration-300 z-20 group ${
                    isActive ? 'scale-125' : 'hover:scale-110'
                  }`}
                  aria-label={`Inspecionar ${h.name}`}
                >
                  {/* Outer Pulsing Ring */}
                  <span
                    className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
                      isActive ? 'bg-[#cfbea9]' : 'bg-[#9e7456]'
                    }`}
                  />
                  {/* Center Dot */}
                  <span
                    className={`relative flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-mono font-black shadow-lg transition-colors ${
                      isActive
                        ? 'bg-[#f5f1e8] text-[#1d1512] ring-4 ring-[#1d1512]'
                        : 'bg-[#1d1512] text-[#f5f1e8] border border-[#cfbea9]'
                    }`}
                  >
                    0{h.id + 1}
                  </span>

                  {/* Hover Tag */}
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#1d1512]/95 backdrop-blur-md px-2.5 py-1 text-[9px] font-mono font-bold tracking-wider rounded-xs border border-[#34241e] text-[#f5f1e8] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
                    {h.name}
                  </span>
                </button>
              );
            })}

            {/* Coordinates Badge */}
            <div className="absolute bottom-4 left-4 font-mono text-[9px] text-[#8c7b6d] tracking-widest uppercase">
              VMC SPEC // ANATOMY 0{activeHotspot + 1}
            </div>

          </div>

          {/* Right Column: Blueprint Specification Card (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Nav Switcher */}
            <div className="flex flex-wrap gap-2 pb-2">
              {hotspots.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setActiveHotspot(h.id)}
                  className={`px-3 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider rounded-xs transition-all cursor-pointer ${
                    activeHotspot === h.id
                      ? 'bg-[#f5f1e8] text-[#1d1512]'
                      : 'bg-[#241a15] text-[#8c7b6d] border border-[#34241e] hover:text-[#f5f1e8]'
                  }`}
                >
                  0{h.id + 1} {h.tag}
                </button>
              ))}
            </div>

            {/* Selected Spec Info Box */}
            <div className="bg-[#241a15] border border-[#34241e] rounded-xs p-6 sm:p-8 space-y-6 shadow-xl">
              
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#cfbea9]">
                  <span className="px-2 py-0.5 bg-[#16100d] rounded-xs border border-[#34241e]">
                    ESPECIFICAÇÃO 0{current.id + 1}
                  </span>
                  <span>&bull;</span>
                  <span className="text-[#9e7456] font-bold">{current.tag}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#f5f1e8]">
                  {current.headline}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#d4c5b5] leading-relaxed font-sans">
                {current.description}
              </p>

              {/* Technical Measurement Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {current.specs.map((s, idx) => (
                  <div key={idx} className="bg-[#16100d] p-3 rounded-xs border border-[#34241e] space-y-1">
                    <span className="text-[9.5px] font-mono text-[#8c7b6d] uppercase block">
                      {s.label}
                    </span>
                    <strong className="text-xs font-mono font-bold text-[#f5f1e8] block">
                      {s.val}
                    </strong>
                  </div>
                ))}
              </div>

              {/* Direct Purchase Call To Action */}
              <div className="pt-4 border-t border-[#34241e] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-[#8c7b6d] uppercase block">Peça demonstrada:</span>
                  <strong className="text-sm font-black uppercase text-[#f5f1e8]">{product.name}</strong>
                  <span className="text-xs font-mono text-[#cfbea9] block font-bold">R$ {product.price.toFixed(2).replace('.', ',')} &bull; 10x sem juros</span>
                </div>

                <button
                  onClick={handleBuyThisLook}
                  className="px-6 py-3.5 bg-[#f5f1e8] hover:bg-white text-[#1d1512] font-black text-xs uppercase font-mono tracking-wider rounded-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
                >
                  <span>Comprar Agora (1-Clique)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
