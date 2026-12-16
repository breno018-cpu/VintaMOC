'use client';

import React from 'react';
import { Truck, QrCode, CreditCard, RotateCcw, ShieldCheck } from 'lucide-react';

export default function TrustBadgeBar() {
  const badges = [
    {
      icon: Truck,
      title: 'Frete Grátis Brasil',
      desc: 'Acima de R$ 199'
    },
    {
      icon: QrCode,
      title: '5% OFF no Pix',
      desc: 'Desconto imediato'
    },
    {
      icon: CreditCard,
      title: 'Até 6x Sem Juros',
      desc: 'Ou 12x no cartão'
    },
    {
      icon: RotateCcw,
      title: 'Troca Garantida',
      desc: 'Primeira troca por nossa conta'
    },
    {
      icon: ShieldCheck,
      title: 'Mercado Líder',
      desc: 'Reputação máxima verificada'
    }
  ];

  return (
    <section className="bg-white border-b border-neutral-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0">
                  <Icon className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div>
                  <h4 className="text-[12px] font-bold text-neutral-900 uppercase tracking-tight">
                    {b.title}
                  </h4>
                  <p className="text-[11px] text-neutral-500">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
