'use client';

import React from 'react';
import { Truck, CreditCard, ShieldCheck, RotateCcw } from 'lucide-react';

export default function VintaMocBenefitsBar() {
  const benefits = [
    {
      icon: Truck,
      title: 'FRETE GRÁTIS BRASIL',
      subtitle: 'Em compras acima de R$ 199 com envio FULL'
    },
    {
      icon: CreditCard,
      title: 'ATÉ 10X SEM JUROS',
      subtitle: 'Ou 5% de desconto imediato no Pix à vista'
    },
    {
      icon: ShieldCheck,
      title: 'ALGODÃO BCI 260G NOBRE',
      subtitle: 'Modelagem boxy estruturada e gola 3cm 2x1'
    },
    {
      icon: RotateCcw,
      title: 'PRIMEIRA TROCA GRÁTIS',
      subtitle: 'Até 30 dias após receber, sem complicação'
    }
  ];

  return (
    <section className="w-full bg-[#f8f5ee] border-y border-[#ede5da] py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {benefits.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3.5 p-3 bg-white/60 border border-[#ede5da] rounded-xs transition-colors hover:bg-white"
            >
              <div className="w-10 h-10 rounded-full bg-[#1d1512] text-[#f5f1e8] flex items-center justify-center flex-shrink-0 shadow-2xs">
                <Icon className="w-5 h-5 text-[#cfbea9]" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-mono font-black uppercase text-[#1d1512] tracking-wider">
                  {b.title}
                </h4>
                <p className="text-[11px] text-[#634636] font-sans">
                  {b.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}