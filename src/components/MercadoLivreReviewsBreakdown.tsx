'use client';

import React from 'react';
import Image from 'next/image';
import { Star, CheckCircle2, Camera, ShieldCheck } from 'lucide-react';
import { REVIEWS } from '@/data/products';

export default function MercadoLivreReviewsBreakdown() {
  const customerPhotos = [
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&auto=format&fit=crop&q=80',
  ];

  return (
    <div className="bg-[#fbf9f5] border border-[#ede5da] rounded-xs p-6 sm:p-8 shadow-sm space-y-6">
      
      <div className="flex flex-wrap items-center justify-between border-b border-[#ede5da] pb-4 gap-2">
        <div>
          <span className="text-[10px] font-mono font-bold text-[#634636] uppercase tracking-wider block">
            Feedback Comprovado
          </span>
          <h3 className="font-black text-xl text-[#1d1512] font-sans uppercase tracking-[-0.03em]">
            AVALIAÇÕES DA COMUNIDADE VINTAMOC
          </h3>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#1d1512] bg-[#f5f1e8] px-3.5 py-1.5 rounded-xs border border-[#cfbea9]">
          <ShieldCheck className="w-4 h-4 text-[#634636]" />
          <span>+3.800 Clientes Verificados</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Rating Summary (4 cols) */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-black text-[#1d1512] font-mono">4.9</span>
            <div>
              <div className="flex text-[#1d1512]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#1d1512]" />
                ))}
              </div>
              <span className="text-xs font-mono text-[#8c7b6d]">Nota máxima da comunidade</span>
            </div>
          </div>

          {/* Star Distribution Bars */}
          <div className="space-y-1.5 text-xs font-mono text-[#634636]">
            <div className="flex items-center gap-2">
              <span className="w-16 text-right">5 estrelas</span>
              <div className="flex-1 h-1.5 bg-[#ede5da] rounded-full overflow-hidden">
                <div className="h-full bg-[#1d1512] w-[91%]" />
              </div>
              <span className="w-8 text-[11px] text-[#8c7b6d]">91%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-right">4 estrelas</span>
              <div className="flex-1 h-1.5 bg-[#ede5da] rounded-full overflow-hidden">
                <div className="h-full bg-[#634636] w-[7%]" />
              </div>
              <span className="w-8 text-[11px] text-[#8c7b6d]">7%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-right">3 estrelas</span>
              <div className="flex-1 h-1.5 bg-[#ede5da] rounded-full overflow-hidden">
                <div className="h-full bg-[#9e7456] w-[2%]" />
              </div>
              <span className="w-8 text-[11px] text-[#8c7b6d]">2%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-right">2 estrelas</span>
              <div className="flex-1 h-1.5 bg-[#ede5da] rounded-full overflow-hidden">
                <div className="h-full bg-neutral-300 w-[0%]" />
              </div>
              <span className="w-8 text-[11px] text-[#8c7b6d]">0%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-right">1 estrela</span>
              <div className="flex-1 h-1.5 bg-[#ede5da] rounded-full overflow-hidden">
                <div className="h-full bg-neutral-300 w-[0%]" />
              </div>
              <span className="w-8 text-[11px] text-[#8c7b6d]">0%</span>
            </div>
          </div>

          {/* Fit Assessment */}
          <div className="pt-3 border-t border-[#ede5da] space-y-2 text-xs font-mono">
            <span className="font-bold text-[#1d1512] uppercase block">
              Caimento Boxy Reportado:
            </span>
            <div className="space-y-1 text-[#634636]">
              <div className="flex justify-between">
                <span>Corte Boxy Rígido Autêntico:</span>
                <strong className="text-[#1d1512]">98%</strong>
              </div>
              <div className="flex justify-between">
                <span>Gola Firme sem Deformação:</span>
                <strong className="text-[#1d1512]">99%</strong>
              </div>
              <div className="flex justify-between">
                <span>Densidade 260g Real:</span>
                <strong className="text-[#1d1512]">100%</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right Gallery & Selected Reviews (8 cols) */}
        <div className="md:col-span-8 space-y-5">
          {/* Photos sent by customers */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#1d1512] font-bold uppercase mb-2.5">
              <Camera className="w-3.5 h-3.5 text-[#634636]" />
              <span>Fotos da Comunidade no Instagram // @vintamoc</span>
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {customerPhotos.map((url, idx) => (
                <div
                  key={idx}
                  className="relative aspect-square rounded-xs overflow-hidden border border-[#ede5da] group cursor-pointer"
                >
                  <Image
                    src={url}
                    alt={`Foto cliente VintaMoc ${idx + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial cards */}
          <div className="space-y-3 pt-2">
            {REVIEWS.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="bg-white p-4 border border-[#ede5da] rounded-xs space-y-2 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#1d1512]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#1d1512]" />
                      ))}
                    </div>
                    <span className="font-bold text-xs text-[#1d1512]">{rev.product}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[#634636]">
                    <CheckCircle2 className="w-3 h-3 text-[#634636]" />
                    <span>Compra Verificada</span>
                  </div>
                </div>

                <p className="text-xs text-[#4a3327] leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                <div className="flex items-center justify-between text-[10px] font-mono text-[#8c7b6d] pt-1 border-t border-[#ede5da]">
                  <span>{rev.name} &bull; {rev.location}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
