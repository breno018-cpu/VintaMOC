'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowUp,
  ArrowDown,
  ChevronsUp,
  Eye,
  EyeOff,
  ListOrdered,
  LayoutList
} from 'lucide-react';
import { Product, HomeSectionConfig } from '@/types';

interface AdminShelvesSectionProps {
  products: Product[];
  homeSections: HomeSectionConfig[];
  onReorderProduct: (id: string, direction: 'up' | 'down' | 'top') => void;
  onUpdateHomeSections: (sections: HomeSectionConfig[]) => void;
  onNotify: (msg: string) => void;
}

export default function AdminShelvesSection({
  products,
  homeSections,
  onReorderProduct,
  onUpdateHomeSections,
  onNotify
}: AdminShelvesSectionProps) {
  const moveSection = (index: number, direction: 'up' | 'down') => {
    const next = [...homeSections];
    if (direction === 'up' && index > 0) {
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      onUpdateHomeSections(next);
      onNotify('Ordem das esteiras da Home atualizada!');
    } else if (direction === 'down' && index < next.length - 1) {
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      onUpdateHomeSections(next);
      onNotify('Ordem das esteiras da Home atualizada!');
    }
  };

  const toggleSection = (index: number) => {
    const next = homeSections.map((s, i) =>
      i === index ? { ...s, enabled: !s.enabled } : s
    );
    onUpdateHomeSections(next);
    const target = next[index];
    onNotify(
      target.enabled
        ? `Esteira "${target.label}" ativada na loja.`
        : `Esteira "${target.label}" ocultada da loja.`
    );
  };

  return (
    <div className="space-y-6 font-mono">
      {/* BLOCO 1: ESTEIRAS / PRATELEIRAS DA HOME */}
      <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4">
        <div className="flex items-center gap-3 border-b border-[#2D2A26] pb-3.5">
          <div className="w-10 h-10 bg-[#C8570F]/20 border border-[#C8570F]/40 flex items-center justify-center rounded-xs text-[#C8570F]">
            <LayoutList className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#EDE6DA] uppercase">
              Esteiras & Seções da Página Inicial (Home)
            </h3>
            <p className="text-xs text-[#B5AA9C] font-sans">
              Reordene a sequência das esteiras ou oculte blocos inteiros da página inicial em tempo real.
            </p>
          </div>
        </div>

        <div className="space-y-2.5 text-xs">
          {homeSections.map((sec, idx) => (
            <div
              key={sec.id}
              className={`p-3.5 rounded-xs border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                sec.enabled
                  ? 'bg-[#141210] border-[#2D2A26]'
                  : 'bg-[#141210]/50 border-[#2D2A26]/60 opacity-60'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="w-6 h-6 rounded-2xs bg-[#C8570F]/20 border border-[#C8570F]/40 text-[#C8570F] font-black flex items-center justify-center shrink-0 text-[11px]">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-[#EDE6DA]">{sec.label}</p>
                  <p className="text-[11px] text-[#A89F82] font-sans">{sec.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSection(idx, 'up')}
                  className="p-2 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] rounded-2xs transition-colors cursor-pointer disabled:opacity-30"
                  title="Subir esteira"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === homeSections.length - 1}
                  onClick={() => moveSection(idx, 'down')}
                  className="p-2 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] rounded-2xs transition-colors cursor-pointer disabled:opacity-30"
                  title="Descer esteira"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSection(idx)}
                  className={`px-3 py-2 border rounded-2xs text-[10px] font-bold uppercase flex items-center gap-1.5 transition-colors cursor-pointer ${
                    sec.enabled
                      ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300 hover:bg-emerald-900'
                      : 'bg-[#1C1A18] border-[#2D2A26] text-[#B5AA9C] hover:text-[#EDE6DA]'
                  }`}
                >
                  {sec.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{sec.enabled ? 'Visível' : 'Oculta'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BLOCO 2: ORDEM DOS PRODUTOS NA VITRINE */}
      <div className="bg-[#1C1A18] border border-[#2D2A26] p-5 rounded-xs space-y-4">
        <div className="flex items-center gap-3 border-b border-[#2D2A26] pb-3.5">
          <div className="w-10 h-10 bg-[#C8570F]/20 border border-[#C8570F]/40 flex items-center justify-center rounded-xs text-[#C8570F]">
            <ListOrdered className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#EDE6DA] uppercase">
              Ordem de Exibição dos Produtos na Vitrine ({products.length})
            </h3>
            <p className="text-xs text-[#B5AA9C] font-sans">
              Defina exatamente qual peça aparece em #1 (topo/destaque), #2, #3 e assim por diante no site.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#2D2A26] border border-[#2D2A26] rounded-xs bg-[#141210] text-xs">
          {products.map((prod, idx) => (
            <div
              key={prod.id}
              className="p-3 flex items-center justify-between gap-3 hover:bg-[#1C1A18] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-7 h-7 rounded-2xs font-black flex items-center justify-center shrink-0 text-[11px] ${
                    idx === 0
                      ? 'bg-[#C8570F] text-white'
                      : 'bg-[#1C1A18] border border-[#2D2A26] text-[#A89F82]'
                  }`}
                >
                  #{idx + 1}
                </span>
                <div className="relative w-9 h-11 bg-[#1C1A18] border border-[#2D2A26] rounded-2xs overflow-hidden shrink-0">
                  <Image
                    src={prod.images[0] || '/images/products/camiseta-acid-wash-1.png'}
                    alt={prod.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[#EDE6DA] truncate">{prod.name}</p>
                  <p className="text-[10px] text-[#A89F82] uppercase">
                    {prod.category} &bull; R$ {prod.price.toFixed(2).replace('.', ',')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => {
                    onReorderProduct(prod.id, 'top');
                    onNotify(`"${prod.name}" movido para #1 na vitrine!`);
                  }}
                  className="px-2 py-1.5 bg-[#1C1A18] hover:bg-[#C8570F] hover:text-white border border-[#2D2A26] text-[#B5AA9C] rounded-2xs text-[10px] font-bold uppercase transition-colors cursor-pointer disabled:opacity-30 flex items-center gap-1"
                  title="Fixar como #1 (Topo)"
                >
                  <ChevronsUp className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Topo</span>
                </button>
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => onReorderProduct(prod.id, 'up')}
                  className="p-1.5 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] rounded-2xs transition-colors cursor-pointer disabled:opacity-30"
                  title="Subir 1 posição"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === products.length - 1}
                  onClick={() => onReorderProduct(prod.id, 'down')}
                  className="p-1.5 bg-[#1C1A18] hover:bg-[#2D2A26] border border-[#2D2A26] text-[#EDE6DA] rounded-2xs transition-colors cursor-pointer disabled:opacity-30"
                  title="Descer 1 posição"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
