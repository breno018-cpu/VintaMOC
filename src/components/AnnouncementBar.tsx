'use client';

import React from 'react';

export default function AnnouncementBar() {
  return (
    <div className="bg-black text-white text-[11px] py-2 px-4 tracking-widest uppercase font-medium text-center border-b border-neutral-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="hidden md:inline-block text-neutral-400 font-normal">
          Origem Mercado Líder &bull; Vendas para todo o Brasil
        </span>
        <span className="mx-auto md:mx-0 font-medium tracking-widest">
          Frete grátis acima de R$ 199 &bull; Use o cupom <span className="font-bold underline underline-offset-2">VINTA10</span> para 10% OFF
        </span>
        <span className="hidden md:inline-block text-neutral-400 font-normal">
          5% OFF no Pix
        </span>
      </div>
    </div>
  );
}
