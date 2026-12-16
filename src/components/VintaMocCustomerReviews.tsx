'use client';

import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function VintaMocCustomerReviews() {
  const reviews = [
    {
      name: 'Gabriel S. Monteiro',
      city: 'São Paulo, SP',
      item: 'Camiseta Boxy 260g Acid Wash (G)',
      rating: 5,
      date: 'Há 2 dias',
      comment:
        'A melhor camiseta que já comprei no Brasil. A gola de 3cm não deforma de jeito nenhum após lavar e a malha é pesada de verdade, com caimento reto idêntico aos streetwear gringos.'
    },
    {
      name: 'Lucas V. Peixoto',
      city: 'Belo Horizonte, MG',
      item: 'Moletom Boxy Cut 400g Felpado (M)',
      rating: 5,
      date: 'Há 5 dias',
      comment:
        'O moletom de 400g é uma armadura. Capuz estruturado que para em pé sem cordão fino e o acabamento dos punhos é absurdo de reforçado. Envio FULL chegou em 24h.'
    },
    {
      name: 'Matheus R. Silveira',
      city: 'Montes Claros, MG',
      item: 'Calça Cargo Sarja Pesada (42)',
      rating: 5,
      date: 'Há 1 semana',
      comment:
        'Orgulho de ver uma marca de Montes Claros entregando esse nível de alfaiataria urbana. O corte wide leg da cargo veste perfeitamente com tênis chunky.'
    },
    {
      name: 'Thiago F. Castilho',
      city: 'Curitiba, PR',
      item: 'Camiseta Heavyweight Mockneck (GG)',
      rating: 5,
      date: 'Há 1 semana',
      comment:
        'Comprei pelo provador e o guia de caimento foi certeiro. Tecido encorpado, zero transparência no sol e o tom bone white cru é lindo demais.'
    }
  ];

  return (
    <section className="w-full bg-[#EDE6DA]/40 border border-[#B5AA9C]/40 rounded-xs p-6 sm:p-10 shadow-2xs space-y-8">
      
      {/* Header with overall rating */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#B5AA9C]/40 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C8570F]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A89F82] font-bold">
              LOJA CONFIÁVEL &bull; AVALIAÇÕES VERIFICADAS
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#141210] font-sans tracking-tight">
            QUEM USA VINTAMOC APROVA O PESO
          </h3>
          <p className="text-xs text-[#141210]/70 font-mono">
            Mais de 1.400 clientes satisfeitos em todo o Brasil &bull; Nota média 4.9/5
          </p>
        </div>

        {/* Big Star Badge */}
        <div className="flex items-center gap-3 bg-white border border-[#B5AA9C]/40 px-4 py-3 rounded-xs shadow-2xs self-start sm:self-auto font-mono">
          <div className="text-right">
            <span className="text-2xl font-black text-[#141210] leading-none">4.9</span>
            <span className="text-[10px] text-[#A89F82] block">de 5.0 estrelas</span>
          </div>
          <div className="flex gap-0.5 text-[#C8570F]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#C8570F] text-[#C8570F]" />
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Verified Customer Reviews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reviews.map((r, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#B5AA9C]/40 p-5 rounded-xs space-y-3 flex flex-col justify-between shadow-2xs hover:border-[#C8570F] transition-colors"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-[#C8570F]">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#C8570F] text-[#C8570F]" />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-[#A89F82]">{r.date}</span>
              </div>

              <p className="text-xs text-[#141210] font-sans leading-relaxed italic">
                &ldquo;{r.comment}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-[#B5AA9C]/30 text-[11px] font-mono">
              <div className="flex items-center gap-1 font-bold text-[#141210]">
                <span>{r.name}</span>
                <CheckCircle2 className="w-3 h-3 text-[#C8570F]" />
              </div>
              <span className="text-[10px] text-[#A89F82] block">{r.city}</span>
              <span className="text-[10px] text-[#141210]/60 block truncate font-sans">
                Comprou: {r.item}
              </span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
