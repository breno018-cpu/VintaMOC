'use client';

import React from 'react';
import Image from 'next/image';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '@/data/products';

export default function ReviewsSection() {
  return (
    <section className="bg-neutral-50 py-16 border-t border-neutral-200 text-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 font-bold block">
            Opinião de Compradores Reais
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-950">
            AVALIAÇÕES &bull; VINTAMOC
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600">
            Clientes que acompanharam nossa trajetória no Mercado Livre e hoje compram na loja oficial.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-neutral-200 p-6 flex flex-col justify-between hover:border-neutral-400 transition-all shadow-2xs"
            >
              <div className="space-y-3">
                {/* Stars and date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-neutral-900">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-black text-black" />
                    ))}
                  </div>
                  <span className="text-xs text-neutral-400 font-mono">{review.date}</span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed italic">
                  &ldquo;{review.comment}&rdquo;
                </p>

                {/* Product tagged */}
                <div className="text-[11px] text-neutral-500 font-mono">
                  Peça: <span className="text-neutral-900 font-medium">{review.product}</span>
                </div>
              </div>

              {/* Author footer */}
              <div className="flex items-center gap-3 pt-4 mt-4 border-t border-neutral-100">
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-neutral-200 flex-shrink-0">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                    {review.name}
                    {review.verified && (
                      <span title="Comprador Verificado">
                        <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700" />
                      </span>
                    )}
                  </h4>
                  <p className="text-[11px] text-neutral-500">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mercado Livre Seal Banner */}
        <div className="mt-12 p-6 bg-white border border-neutral-300 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center font-bold flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-950 uppercase tracking-tight">
                Garantia e Credibilidade de Vendedor Líder
              </h4>
              <p className="text-xs text-neutral-500 mt-0.5">
                Mais de 99% de qualificações positivas no Mercado Livre. Segurança comprovada em cada compra.
              </p>
            </div>
          </div>

          <a
            href="https://lista.mercadolivre.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
          >
            Ver Reputação no ML
          </a>
        </div>

      </div>
    </section>
  );
}
