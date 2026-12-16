'use client';

import React, { useState } from 'react';
import { X, Ruler, Info } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: string;
}

export default function SizeGuideModal({ isOpen, onClose, defaultCategory = 'camisetas' }: SizeGuideModalProps) {
  const [activeTab, setActiveTab] = useState<'camisetas' | 'moletons' | 'calcas'>(
    defaultCategory === 'calcas' ? 'calcas' : defaultCategory === 'moletons' ? 'moletons' : 'camisetas'
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-2xl bg-white border border-[#ede5da] shadow-2xl p-6 sm:p-8 overflow-hidden rounded-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#ede5da]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#f5f1e8] text-[#1d1512] rounded-xs border border-[#cfbea9]">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-black text-[#1d1512] uppercase font-mono tracking-wider">
                Tabela de Medidas // Padrão Boxy
              </h3>
              <p className="text-xs font-mono text-[#634636]">
                Medidas em centímetros (cm) &bull; Modelagem Heavyweight VintaMOC
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8c7b6d] hover:text-[#1d1512] hover:bg-[#ede5da]/50 transition-colors cursor-pointer rounded-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 my-5 font-mono">
          <button
            onClick={() => setActiveTab('camisetas')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border rounded-xs cursor-pointer ${
              activeTab === 'camisetas'
                ? 'bg-[#1d1512] text-[#f5f1e8] border-[#1d1512]'
                : 'bg-white text-[#634636] border-[#cfbea9] hover:border-[#1d1512]'
            }`}
          >
            Camisetas 260g
          </button>
          <button
            onClick={() => setActiveTab('moletons')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border rounded-xs cursor-pointer ${
              activeTab === 'moletons'
                ? 'bg-[#1d1512] text-[#f5f1e8] border-[#1d1512]'
                : 'bg-white text-[#634636] border-[#cfbea9] hover:border-[#1d1512]'
            }`}
          >
            Moletons 400g
          </button>
          <button
            onClick={() => setActiveTab('calcas')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border rounded-xs cursor-pointer ${
              activeTab === 'calcas'
                ? 'bg-[#1d1512] text-[#f5f1e8] border-[#1d1512]'
                : 'bg-white text-[#634636] border-[#cfbea9] hover:border-[#1d1512]'
            }`}
          >
            Calças Cargo/Denim
          </button>
        </div>

        {/* Tables */}
        <div className="overflow-x-auto border border-neutral-200 my-4">
          {activeTab === 'camisetas' && (
            <table className="w-full text-left text-xs text-neutral-800">
              <thead className="bg-neutral-100 uppercase font-mono text-[11px] text-neutral-600 border-b border-neutral-200">
                <tr>
                  <th className="p-3">Tamanho</th>
                  <th className="p-3">Largura / Tórax</th>
                  <th className="p-3">Comprimento</th>
                  <th className="p-3">Manga</th>
                  <th className="p-3">Sugestão de Altura</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">P</td>
                  <td className="p-3 font-mono">54 cm</td>
                  <td className="p-3 font-mono">72 cm</td>
                  <td className="p-3 font-mono">22 cm</td>
                  <td className="p-3 text-neutral-500">1,60m a 1,72m</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">M</td>
                  <td className="p-3 font-mono">57 cm</td>
                  <td className="p-3 font-mono">75 cm</td>
                  <td className="p-3 font-mono">23 cm</td>
                  <td className="p-3 text-neutral-500">1,73m a 1,80m</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">G</td>
                  <td className="p-3 font-mono">60 cm</td>
                  <td className="p-3 font-mono">78 cm</td>
                  <td className="p-3 font-mono">24 cm</td>
                  <td className="p-3 text-neutral-500">1,81m a 1,88m</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">GG</td>
                  <td className="p-3 font-mono">63 cm</td>
                  <td className="p-3 font-mono">81 cm</td>
                  <td className="p-3 font-mono">25 cm</td>
                  <td className="p-3 text-neutral-500">1,88m+ ou corte amplo</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeTab === 'moletons' && (
            <table className="w-full text-left text-xs text-neutral-800">
              <thead className="bg-neutral-100 uppercase font-mono text-[11px] text-neutral-600 border-b border-neutral-200">
                <tr>
                  <th className="p-3">Tamanho</th>
                  <th className="p-3">Tórax</th>
                  <th className="p-3">Comprimento</th>
                  <th className="p-3">Manga c/ Punho</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">P</td>
                  <td className="p-3 font-mono">58 cm</td>
                  <td className="p-3 font-mono">68 cm</td>
                  <td className="p-3 font-mono">64 cm</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">M</td>
                  <td className="p-3 font-mono">62 cm</td>
                  <td className="p-3 font-mono">71 cm</td>
                  <td className="p-3 font-mono">66 cm</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">G</td>
                  <td className="p-3 font-mono">66 cm</td>
                  <td className="p-3 font-mono">74 cm</td>
                  <td className="p-3 font-mono">68 cm</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">GG</td>
                  <td className="p-3 font-mono">70 cm</td>
                  <td className="p-3 font-mono">77 cm</td>
                  <td className="p-3 font-mono">70 cm</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeTab === 'calcas' && (
            <table className="w-full text-left text-xs text-neutral-800">
              <thead className="bg-neutral-100 uppercase font-mono text-[11px] text-neutral-600 border-b border-neutral-200">
                <tr>
                  <th className="p-3">Tamanho</th>
                  <th className="p-3">Cintura</th>
                  <th className="p-3">Quadril</th>
                  <th className="p-3">Comprimento Total</th>
                  <th className="p-3">Numeração BR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">P</td>
                  <td className="p-3 font-mono">76 a 82 cm</td>
                  <td className="p-3 font-mono">104 cm</td>
                  <td className="p-3 font-mono">102 cm</td>
                  <td className="p-3 font-mono text-neutral-500">38 - 40</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">M</td>
                  <td className="p-3 font-mono">82 a 88 cm</td>
                  <td className="p-3 font-mono">110 cm</td>
                  <td className="p-3 font-mono">104 cm</td>
                  <td className="p-3 font-mono text-neutral-500">42</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">G</td>
                  <td className="p-3 font-mono">88 a 94 cm</td>
                  <td className="p-3 font-mono">116 cm</td>
                  <td className="p-3 font-mono">106 cm</td>
                  <td className="p-3 font-mono text-neutral-500">44</td>
                </tr>
                <tr className="hover:bg-neutral-50">
                  <td className="p-3 font-bold font-mono text-black">GG</td>
                  <td className="p-3 font-mono">94 a 102 cm</td>
                  <td className="p-3 font-mono">122 cm</td>
                  <td className="p-3 font-mono">108 cm</td>
                  <td className="p-3 font-mono text-neutral-500">46 - 48</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Tip Box */}
        <div className="flex items-start gap-2.5 p-3.5 bg-[#fbf9f5] border border-[#ede5da] text-xs text-[#634636] rounded-xs font-mono">
          <Info className="w-4 h-4 text-[#1d1512] flex-shrink-0 mt-0.5" />
          <span>
            <strong className="text-[#1d1512]">Observação de Caimento:</strong> Todas as peças VintaMOC são desenvolvidas no corte boxy amplo estruturado. Escolha seu tamanho usual para caimento streetwear perfeito.
          </span>
        </div>

        <div className="mt-5 text-right font-mono">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] font-bold text-xs uppercase tracking-wider transition-colors rounded-xs cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
