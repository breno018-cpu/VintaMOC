'use client';

import React from 'react';
import {
  Truck,
  ShieldCheck,
  CreditCard,
  MapPin,
  Barcode,
  RotateCcw
} from 'lucide-react';

export default function SecretOutletBenefitsBar() {
  const secretBenefits = [
    {
      icon: Truck,
      title: 'FRETE GRÁTIS',
      desc: 'Para todo o Brasil'
    },
    {
      icon: ShieldCheck,
      title: 'CONFECÇÃO PRÓPRIA',
      desc: 'Montes Claros - MG'
    },
    {
      icon: CreditCard,
      title: 'ATÉ 10X SEM JUROS',
      desc: 'parcela mínima de R$30'
    },
    {
      icon: MapPin,
      title: 'DESDE 2023',
      desc: 'Streetwear Nacional'
    },
    {
      icon: Barcode,
      title: 'DESCONTO DE 5%',
      desc: 'Pagamento via Pix'
    },
    {
      icon: RotateCcw,
      title: '1ª TROCA GRÁTIS*',
      desc: 'Não deu certo? Troca fácil'
    }
  ];

  return (
    <div className="w-full space-y-0 my-10 rounded-xs overflow-hidden border border-neutral-200 shadow-xs">
      {/* 1. 6-Icon Benefits Grid */}
      <div className="w-full bg-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1560px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {secretBenefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div key={idx} className="flex flex-col items-center justify-center space-y-1.5">
                <Icon className="w-7 h-7 text-black stroke-[1.75]" />
                <h4 className="text-xs font-black uppercase text-black font-sans tracking-wide">
                  {b.title}
                </h4>
                <p className="text-[11px] text-neutral-500 font-sans leading-tight">
                  {b.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Regional Shipping Strip Montes Claros */}
      <div className="w-full bg-[#141210] text-[#EDE6DA] py-3.5 px-4 sm:px-6 lg:px-8 border-t border-[#B5AA9C]/30">
        <div className="max-w-[1560px] mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-center md:text-left font-sans">
          <div>
            <span>PARA MONTES CLAROS E REGIÃO: </span>
            <span className="text-[#C8570F]">SEM MÍNIMO DE COMPRA</span>
          </div>

          <div className="text-base font-black text-[#C8570F] tracking-widest">
            FRETE GRÁTIS EXPRESSO
          </div>

          <div className="text-[#B5AA9C] text-[11px]">
            SUL E SUDESTE - a partir de <strong className="text-[#C8570F]">R$ 199</strong> &bull; DEMAIS REGIÕES R$ 299
          </div>
        </div>
      </div>
    </div>
  );
}
