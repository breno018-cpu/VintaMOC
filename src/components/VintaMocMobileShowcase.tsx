'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  QrCode,
  Copy,
  Check,
  ShoppingBag,
  Apple,
  Smartphone
} from 'lucide-react';
import { useProductTransition } from '@/context/ProductTransitionContext';

export default function VintaMocMobileShowcase() {
  const [copied, setCopied] = useState(false);
  const { navigateToProduct } = useProductTransition();

  const handleCopy = () => {
    navigator.clipboard?.writeText('VINTA15');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full my-8 sm:my-12 rounded-[28px] sm:rounded-[36px] overflow-hidden bg-gradient-to-br from-[#EDE6DA] via-[#ded6c9] to-[#EDE6DA] border border-[#B5AA9C]/60 shadow-[0_15px_45px_rgba(0,0,0,0.06)] p-6 sm:p-10 relative">
      
      {/* Background Subtle Ambient Circles */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#C8570F]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        
        {/* ========================================================
            LEFT (COLS 1-4): TYPOGRAPHY, 15% OFF & COUPON
            ======================================================== */}
        <div className="lg:col-span-4 text-center lg:text-left space-y-4">
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900/5 border border-neutral-900/10 text-neutral-700 text-[11px] font-mono font-bold uppercase tracking-wider">
            <Smartphone className="w-3.5 h-3.5 text-neutral-800" />
            <span>NOVO WEB APP VINTAMOC</span>
          </div>

          <div className="space-y-1">
            <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-900 font-sans leading-none">
              GANHE <span className="text-black">15% OFF</span>
            </h3>
            <p className="text-xs sm:text-sm font-black text-neutral-700 uppercase tracking-widest font-sans">
              NA SUA PRIMEIRA COMPRA
            </p>
          </div>

          {/* Coupon Pill Box with 1-Click Copy */}
          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5">
            <span className="text-xs font-mono font-bold text-neutral-600 uppercase">
              USE O CUPOM:
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 bg-[#141210] border-2 border-[#141210] text-[#EDE6DA] font-mono font-black text-sm uppercase rounded-xl hover:bg-[#C8570F] hover:border-[#C8570F] transition-all shadow-xs flex items-center gap-2 cursor-pointer group active:scale-95"
              title="Clique para copiar cupom"
            >
              <span className="tracking-widest">VINTA15</span>
              {copied ? (
                <Check className="w-4 h-4 text-[#EDE6DA]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#B5AA9C] group-hover:text-white" />
              )}
            </button>
          </div>

          <p className="text-[10px] text-neutral-500 font-sans">
            *Válido para primeira compra por CPF. Não cumulativo com outras promoções.
          </p>

        </div>

        {/* ========================================================
            CENTER (COLS 5-9):
            SMARTPHONE DEITADO COM CARDS DE ROUPAS FLUTUANDO (ESTILO TACO)
            ======================================================== */}
        <div className="lg:col-span-5 relative flex items-center justify-center py-6 sm:py-8">
          
          {/* Main Horizontal Metallic Phone Chassis */}
          <div className="relative w-full max-w-[420px] aspect-[16/7] rounded-[36px] p-[6px] bg-gradient-to-b from-[#e5e5ea] via-[#8e8e93] to-[#2c2c2e] shadow-[0_20px_40px_rgba(0,0,0,0.18)] border border-[#a2a2a7] flex items-center justify-center">
            
            {/* Inner Phone Screen */}
            <div className="w-full h-full rounded-[30px] bg-neutral-900 overflow-hidden relative border border-black/40">
              <Image
                src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80"
                alt="App Background"
                fill
                className="object-cover opacity-40 blur-[1px]"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/70 flex items-center justify-between px-6">
                <span className="text-[11px] font-mono text-white/80 font-bold uppercase tracking-widest">
                  vintamoc.com.br
                </span>
                <span className="text-[10px] font-mono text-[#C8570F] font-bold">
                  120Hz Nativo
                </span>
              </div>
            </div>

            {/* 3 FLOATING PRODUCT CARDS (TACO APP SIGNATURE EFFECT) */}
            <div className="absolute -top-10 sm:-top-14 inset-x-4 flex items-center justify-center gap-2.5 sm:gap-4 pointer-events-none">
              
              {/* Card 1: Camiseta Heavy 260g */}
              <div
                onClick={() => navigateToProduct({
                  name: 'Camiseta Heavyweight 260g Boxy Cut Acid Wash',
                  slug: 'camiseta-oversized-acid-wash-vintage',
                  category: 'camisetas',
                  image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&auto=format&fit=crop&q=80'
                })}
                className="w-24 sm:w-28 bg-white rounded-2xl p-2 shadow-[0_15px_30px_rgba(0,0,0,0.16)] border border-neutral-200/80 transform -rotate-3 hover:rotate-0 transition-all cursor-pointer pointer-events-auto hover:scale-105 active:scale-95"
              >
                <div className="relative aspect-[3/3.8] rounded-xl overflow-hidden bg-[#f5f5f7]">
                  <Image
                    src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&auto=format&fit=crop&q=80"
                    alt="Camiseta 260g"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-black/80 flex items-center justify-center">
                    <ShoppingBag className="w-2.5 h-2.5 text-[#C8570F]" />
                  </div>
                </div>
                <div className="pt-1.5 text-center">
                  <span className="text-[9px] font-black uppercase text-neutral-900 block truncate">T-Shirt 260g</span>
                  <span className="text-[8.5px] font-mono text-neutral-500 font-bold">R$ 119,90</span>
                </div>
              </div>

              {/* Card 2: Moletom 400g (Center, elevated higher) */}
              <div
                onClick={() => navigateToProduct({
                  name: 'Moletom Heavyweight 400g Boxy Cut Vintage Espresso',
                  slug: 'moletom-boxy-cut-vintage-espresso',
                  category: 'moletons',
                  image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300&auto=format&fit=crop&q=80'
                })}
                className="w-26 sm:w-32 bg-white rounded-2xl p-2 sm:p-2.5 shadow-[0_20px_40px_rgba(0,0,0,0.22)] border border-neutral-200/80 transform -translate-y-2 hover:translate-y-0 transition-all z-10 cursor-pointer pointer-events-auto hover:scale-105 active:scale-95"
              >
                <div className="relative aspect-[3/3.8] rounded-xl overflow-hidden bg-[#f5f5f7]">
                  <Image
                    src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300&auto=format&fit=crop&q=80"
                    alt="Moletom 400g"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-[#C8570F] text-[#EDE6DA] text-[7.5px] font-black uppercase rounded-full">
                    DROP 02
                  </div>
                  <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-black/80 flex items-center justify-center">
                    <ShoppingBag className="w-2.5 h-2.5 text-[#C8570F]" />
                  </div>
                </div>
                <div className="pt-1.5 text-center">
                  <span className="text-[10px] font-black uppercase text-neutral-900 block truncate">Moletom 400g</span>
                  <span className="text-[9px] font-mono text-black font-bold">R$ 229,90</span>
                </div>
              </div>

              {/* Card 3: Calça Sarja 13oz */}
              <div
                onClick={() => navigateToProduct({
                  name: 'Calça Sarja Heavy 13oz Wide Leg Carpenter',
                  slug: 'calca-sarja-heavy-carpenter-vintage',
                  category: 'calcas',
                  image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&auto=format&fit=crop&q=80'
                })}
                className="w-24 sm:w-28 bg-white rounded-2xl p-2 shadow-[0_15px_30px_rgba(0,0,0,0.16)] border border-neutral-200/80 transform rotate-3 hover:rotate-0 transition-all cursor-pointer pointer-events-auto hover:scale-105 active:scale-95"
              >
                <div className="relative aspect-[3/3.8] rounded-xl overflow-hidden bg-[#f5f5f7]">
                  <Image
                    src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&auto=format&fit=crop&q=80"
                    alt="Calça Sarja 13oz"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-black/80 flex items-center justify-center">
                    <ShoppingBag className="w-2.5 h-2.5 text-[#C8570F]" />
                  </div>
                </div>
                <div className="pt-1.5 text-center">
                  <span className="text-[9px] font-black uppercase text-neutral-900 block truncate">Sarja 13oz</span>
                  <span className="text-[8.5px] font-mono text-neutral-500 font-bold">R$ 189,90</span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* ========================================================
            RIGHT (COLS 10-12): QR CODE & STORE ACCESS BADGES
            ======================================================== */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center gap-3 text-center lg:text-right">
          
          {/* QR Code in Clean White Container */}
          <div className="bg-white p-3 rounded-2xl border border-neutral-300 shadow-md flex items-center justify-center">
            <QrCode className="w-20 h-20 sm:w-24 sm:h-24 text-black stroke-[1.8]" />
          </div>

          <div className="space-y-0.5">
            <span className="text-xs font-black uppercase tracking-wider text-neutral-900 block">
              Aponte a Câmera
            </span>
            <span className="text-[10px] font-mono text-neutral-500 block">
              Compre direto no smartphone
            </span>
          </div>

          {/* Store Compatibility Pills */}
          <div className="flex flex-col gap-1.5 pt-1 w-full max-w-[180px]">
            <div className="px-3 py-1.5 rounded-xl bg-white border border-neutral-300 shadow-2xs flex items-center justify-center gap-2 text-[10px] font-bold text-neutral-800">
              <Apple className="w-3.5 h-3.5" />
              <span>Apple Safari Ready</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white border border-neutral-300 shadow-2xs flex items-center justify-center gap-2 text-[10px] font-bold text-neutral-800">
              <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Android Chrome Ready</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}