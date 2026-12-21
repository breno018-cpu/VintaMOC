'use client';

import React from 'react';
import { Truck, ShieldCheck, CreditCard, RotateCcw } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function SecretOutletBenefitsBar() {
  const { storeSettings } = useStore();
  const freeThreshold = storeSettings?.freeShippingThreshold || 299;

  const benefits = [
    {
      icon: Truck,
      title: `Frete Grátis`,
      desc: `Acima de R$ ${freeThreshold} para todo o Brasil`
    },
    {
      icon: CreditCard,
      title: '5% OFF no Pix',
      desc: 'Ou até 10x sem juros no cartão'
    },
    {
      icon: RotateCcw,
      title: '1ª Troca Grátis',
      desc: 'Até 30 dias sem burocracia'
    },
    {
      icon: ShieldCheck,
      title: 'Confecção Própria',
      desc: 'Ateliê em Montes Claros - MG'
    }
  ];

  return (
    <section className="w-full bg-white border border-[#B5AA9C]/40 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#EDE6DA]">
        {benefits.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div
              key={idx}
              className="p-4 sm:p-5 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2.5 sm:gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#EDE6DA]/70 flex items-center justify-center text-[#141210] shrink-0">
                <Icon className="w-4 h-4 stroke-[2]" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold uppercase text-[#141210] font-mono tracking-wide">
                  {b.title}
                </h4>
                <p className="text-[11px] text-[#141210]/65 font-sans leading-snug">
                  {b.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
