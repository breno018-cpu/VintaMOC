'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Ruler, Check, Info, ArrowRight } from 'lucide-react';

interface FitGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory?: (cat: string) => void;
}

export default function VintaMocFitGuideModal({
  isOpen,
  onClose,
  onSelectCategory
}: FitGuideModalProps) {
  const [activeFit, setActiveFit] = useState<'boxy-tee' | 'boxy-hoodie' | 'carpenter-pant'>('boxy-tee');

  if (!isOpen) return null;

  const fits = [
    {
      id: 'boxy-tee',
      name: 'BOXY TEE (260 GSM)',
      category: 'camisetas',
      tag: 'CAMISETA PESADA',
      title: 'Modelagem Boxy Cut Anos 90',
      description: 'Ombros propositalmente rebaixados (4,5 cm), tórax amplo e reto, manga na linha do cotovelo e comprimento final alinhado exatamente ao cós da calça.',
      measurements: [
        { size: 'P', chest: '54 cm', length: '72 cm', sleeve: '22 cm', height: '1,65m a 1,74m', weight: '55kg a 70kg' },
        { size: 'M', chest: '57 cm', length: '74 cm', sleeve: '23 cm', height: '1,72m a 1,80m', weight: '70kg a 82kg' },
        { size: 'G', chest: '60 cm', length: '76 cm', sleeve: '24 cm', height: '1,78m a 1,86m', weight: '80kg a 92kg' },
        { size: 'GG', chest: '63 cm', length: '78 cm', sleeve: '25 cm', height: '1,84m a 1,94m', weight: '90kg a 105kg' },
      ],
      tips: 'Se você busca o caimento streetwear moderno com ombros caídos, escolha o seu tamanho habitual. Se prefere um ajuste mais justo ao corpo, compre um tamanho menor.',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'boxy-hoodie',
      name: 'BOXY HOODIE (400 GSM)',
      category: 'moletons',
      tag: 'MOLETOM 3 CABOS',
      title: 'Silhueta Boxy Felpada 3 Cabos',
      description: 'Construção pesada sem cordões no capuz (gola transpassada anatômica). Ombros caídos e bolso canguru estruturado que não estufa.',
      measurements: [
        { size: 'P', chest: '58 cm', length: '68 cm', sleeve: '62 cm', height: '1,65m a 1,74m', weight: '55kg a 70kg' },
        { size: 'M', chest: '61 cm', length: '70 cm', sleeve: '63 cm', height: '1,72m a 1,80m', weight: '70kg a 82kg' },
        { size: 'G', chest: '64 cm', length: '72 cm', sleeve: '64 cm', height: '1,78m a 1,86m', weight: '80kg a 92kg' },
        { size: 'GG', chest: '67 cm', length: '74 cm', sleeve: '65 cm', height: '1,84m a 1,94m', weight: '90kg a 105kg' },
      ],
      tips: 'Gramatura 400 GSM mantém a estrutura mesmo em temperaturas baixas. Recomendamos seu tamanho de costume.',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'carpenter-pant',
      name: 'CARPENTER & CARGO (13 OZ)',
      category: 'calcas',
      tag: 'SARJA & DENIM',
      title: 'Corte Reto Amplo Utilitário',
      description: 'Cintura média tradicional com pernas retas sem afunilamento. Bolsos utilitários embutidos e costuras triplas reforçadas.',
      measurements: [
        { size: '38 (P)', chest: '80 cm', length: '104 cm', sleeve: '42 cm (Barra)', height: '1,65m a 1,74m', weight: '55kg a 70kg' },
        { size: '40 (M)', chest: '84 cm', length: '106 cm', sleeve: '44 cm (Barra)', height: '1,72m a 1,80m', weight: '70kg a 82kg' },
        { size: '42 (G)', chest: '88 cm', length: '108 cm', sleeve: '46 cm (Barra)', height: '1,78m a 1,86m', weight: '80kg a 92kg' },
        { size: '44 (GG)', chest: '94 cm', length: '110 cm', sleeve: '48 cm (Barra)', height: '1,84m a 1,94m', weight: '90kg a 105kg' },
      ],
      tips: 'Denim e sarja pré-lavados que não encolhem na cintura. O comprimento é desenhado para empilhar suavemente sobre o tênis.',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80'
    }
  ];

  const current = fits.find(f => f.id === activeFit) || fits[0];

  const handleFilterCategory = () => {
    onSelectCategory?.(current.category);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-white border border-[#ede5da] shadow-2xl rounded-xs overflow-hidden max-h-[92vh] flex flex-col font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (Levi's Inspired Fit Guide) */}
        <div className="p-5 sm:p-6 bg-[#1d1512] text-[#f5f1e8] flex items-center justify-between border-b border-[#34241e]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#241a15] rounded-xs text-[#cfbea9] border border-[#34241e]">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#cfbea9] block font-bold">
                GUIA DE MODELAGEM & FIT VISUAL
              </span>
              <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-[#f5f1e8]">
                COMO NOSSAS PEÇAS VESTEM NO CORPO
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#cfbea9] hover:text-white transition-colors cursor-pointer rounded-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fit Selector Tabs */}
        <div className="flex items-center gap-2 p-4 bg-[#fbf9f5] border-b border-[#ede5da] overflow-x-auto scrollbar-none font-mono text-xs">
          {fits.map((fit) => (
            <button
              key={fit.id}
              onClick={() => setActiveFit(fit.id as any)}
              className={`px-4 py-2 rounded-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeFit === fit.id
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-white text-[#634636] border border-[#ede5da] hover:border-[#1d1512]'
              }`}
            >
              {fit.name}
            </button>
          ))}
        </div>

        {/* Modal Main Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Visual Silhouette (5 cols) */}
            <div className="md:col-span-5 relative aspect-[3/4] bg-[#f5f1e8] border border-[#ede5da] rounded-xs overflow-hidden">
              <Image
                src={current.image}
                alt={current.name}
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d1512]/80 via-transparent to-transparent flex flex-col justify-end p-4 text-white font-mono">
                <span className="text-[10px] text-[#cfbea9] uppercase font-bold">{current.tag}</span>
                <strong className="text-sm uppercase font-black">{current.title}</strong>
              </div>
            </div>

            {/* Right Column: Measurements Table & Fitting Tips (7 cols) */}
            <div className="md:col-span-7 space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xl font-black uppercase text-[#1d1512]">
                  {current.title}
                </h3>
                <p className="text-xs text-[#634636] leading-relaxed font-sans">
                  {current.description}
                </p>
              </div>

              {/* Table */}
              <div className="border border-[#ede5da] rounded-xs overflow-x-auto">
                <table className="w-full text-left text-xs font-mono divide-y divide-[#ede5da]">
                  <thead className="bg-[#f5f1e8] text-[#1d1512] uppercase text-[10px]">
                    <tr>
                      <th className="p-2.5">Tam.</th>
                      <th className="p-2.5">Largura</th>
                      <th className="p-2.5">Comprimento</th>
                      <th className="p-2.5">Altura Sugerida</th>
                      <th className="p-2.5">Peso Médio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ede5da] text-[#1d1512]">
                    {current.measurements.map((m) => (
                      <tr key={m.size} className="hover:bg-[#fbf9f5]">
                        <td className="p-2.5 font-bold bg-[#fbf9f5]">{m.size}</td>
                        <td className="p-2.5">{m.chest}</td>
                        <td className="p-2.5">{m.length}</td>
                        <td className="p-2.5 text-[#634636]">{m.height}</td>
                        <td className="p-2.5 text-[#634636]">{m.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Tip Box */}
              <div className="p-3.5 bg-[#fbf9f5] border border-[#ede5da] rounded-xs text-xs text-[#4a3327] flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#1d1512] flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed font-sans">
                  <strong className="text-[#1d1512]">Dica do Especialista:</strong> {current.tips}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={handleFilterCategory}
                  className="px-5 py-2.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs font-mono uppercase tracking-wider rounded-xs flex items-center gap-2 cursor-pointer transition-colors shadow-xs"
                >
                  <span>Ver Coleção {current.name.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={onClose}
                  className="text-xs font-mono text-[#8c7b6d] hover:text-[#1d1512] uppercase underline cursor-pointer"
                >
                  Fechar
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
