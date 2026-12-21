'use client';

import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

export default function VintaMocCustomerReviews() {
  const reviews = [
    {
      name: 'Gabriel Monteiro',
      city: 'São Paulo, SP',
      item: 'Camiseta Boxy 260g Acid Wash (G)',
      rating: 5,
      date: 'Há 2 dias',
      comment:
        'A gola de 3cm não deforma depois de lavar e a malha é pesada de verdade. Caimento reto exatamente como eu procurava.'
    },
    {
      name: 'Lucas Peixoto',
      city: 'Belo Horizonte, MG',
      item: 'Moletom Boxy Cut 400g (M)',
      rating: 5,
      date: 'Há 5 dias',
      comment:
        'O moletom de 400g tem uma estrutura ótima, o capuz fica armado sem precisar de cordão fino e os punhos são bem firmes.'
    },
    {
      name: 'Matheus Silveira',
      city: 'Montes Claros, MG',
      item: 'Calça Cargo Sarja Pesada (42)',
      rating: 5,
      date: 'Há 1 semana',
      comment:
        'Acabamento excelente e sarja bem encorpada. A modelagem wide leg cai muito bem com tênis mais largo.'
    },
    {
      name: 'Thiago Castilho',
      city: 'Curitiba, PR',
      item: 'Camiseta Mockneck 280g (GG)',
      rating: 5,
      date: 'Há 1 semana',
      comment:
        'Segui a tabela de medidas e vestiu certinho. Tecido zero transparente e a cor off-white cru pessoalmente é ainda melhor.'
    }
  ];

  return (
    <section className="w-full space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A89F82] font-bold block mb-1">
            Avaliações de Clientes
          </span>
          <h3 className="text-xl sm:text-2xl font-black uppercase text-[#141210] font-sans tracking-tight">
            Quem veste VintaMOC
          </h3>
        </div>

        <div className="inline-flex items-center gap-2.5 bg-white border border-[#B5AA9C]/40 px-3.5 py-2 rounded-lg self-start sm:self-auto font-mono">
          <span className="text-lg font-black text-[#141210]">4.9</span>
          <div className="flex gap-0.5 text-[#C8570F]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#C8570F] text-[#C8570F]" />
            ))}
          </div>
          <span className="text-[10px] text-[#141210]/60">(+1.400 avaliações)</span>
        </div>
      </div>

      {/* Mobile horizontal swipe carousel / Desktop 4-col grid */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-3 px-3 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible scrollbar-none">
        {reviews.map((r, idx) => (
          <div
            key={idx}
            className="min-w-[260px] sm:min-w-0 snap-start bg-white border border-[#B5AA9C]/40 p-4 sm:p-5 rounded-xl space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-[#C8570F]">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#C8570F] text-[#C8570F]" />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-[#141210]/50">{r.date}</span>
              </div>

              <p className="text-xs sm:text-[13px] text-[#141210]/85 font-sans leading-relaxed">
                &ldquo;{r.comment}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-[#EDE6DA] text-[11px] font-mono">
              <div className="flex items-center gap-1 font-bold text-[#141210]">
                <span>{r.name}</span>
                <CheckCircle2 className="w-3 h-3 text-[#C8570F]" />
              </div>
              <span className="text-[10px] text-[#141210]/55 block">{r.city}</span>
              <span className="text-[10px] text-[#141210]/65 block truncate font-sans mt-0.5">
                {r.item}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
