'use client';

import React from 'react';
import { Ruler } from 'lucide-react';

interface SizeFilterBarProps {
  selectedSize: string;
  onSelectSize: (size: string) => void;
  availableSizes?: string[];
  totalCount?: number;
}

export default function VintaMocSizeFilterBar({
  selectedSize,
  onSelectSize,
  availableSizes = ['P', 'M', 'G', 'GG', 'XG'],
  totalCount
}: SizeFilterBarProps) {
  const sizes = ['TODOS', ...availableSizes];

  const handleSizeClick = (s: string) => {
    onSelectSize(s === 'TODOS' ? 'todos' : s);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-white border border-[#ede5da] rounded-xs p-4 sm:p-5 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* Left Label */}
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-[#1d1512] text-[#f5f1e8] rounded-xs">
            <Ruler className="w-4 h-4 text-[#cfbea9]" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-[#8c7b6d] font-bold block">
              FILTRO RÁPIDO SECRET OUTLET
            </span>
            <h3 className="text-xs sm:text-sm font-black uppercase text-[#1d1512] font-mono">
              COMPRE PELO SEU TAMANHO:
            </h3>
          </div>
        </div>

        {/* Size Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap font-mono text-xs">
          {sizes.map((s) => {
            const isSelected =
              s === 'TODOS' ? selectedSize === 'todos' : selectedSize === s;

            return (
              <button
                key={s}
                onClick={() => handleSizeClick(s)}
                className={`min-w-10 h-10 px-3 rounded-xs font-bold uppercase transition-all cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? 'bg-[#1d1512] text-[#f5f1e8] shadow-sm scale-105'
                    : 'bg-[#faf8f5] text-[#1d1512] border border-[#ede5da] hover:border-[#1d1512] hover:bg-[#ede5da]/50'
                }`}
              >
                {s}
              </button>
            );
          })}

          {typeof totalCount === 'number' && (
            <span className="text-[11px] font-mono text-[#8c7b6d] pl-2 hidden md:inline">
              ({totalCount} peças prontas para envio)
            </span>
          )}
        </div>

      </div>
    </div>
  );
}