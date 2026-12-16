'use client';

import React from 'react';
import Image from 'next/image';
import { useProductTransition } from '@/context/ProductTransitionContext';

export default function VintaMocTransitionLoader() {
  const { isTransitioning, transitionStage, targetProduct } = useProductTransition();

  if (!isTransitioning) return null;

  const isStreaks = transitionStage === 'streaks';
  const isImpact = transitionStage === 'impact';
  const isRevealed = transitionStage === 'revealed';
  const isExit = transitionStage === 'exit';
  const showStreaks = isStreaks || isImpact;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carregando catálogo da peça VintaMoc"
      className={`fixed inset-0 z-[99999] bg-[#0c0a09] text-white flex flex-col items-center justify-center overflow-hidden transition-opacity duration-400 select-none ${
        isExit ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* ========================================================
          1. AMBIENT BACKGROUND & GRAIN TEXTURE
          ======================================================== */}
      <div className="absolute inset-0 bg-radial from-[#1e1713]/80 via-[#0d0b0a] to-[#050404] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#C8570F_1px,transparent_1px)] [background-size:32px_32px] opacity-5 pointer-events-none" />

      {/* Top & Bottom Cinematic Letterbox Borders */}
      <div className="absolute top-0 inset-x-0 h-10 sm:h-14 bg-black/90 border-b border-neutral-800/80 flex items-center justify-between px-6 font-mono text-[10px] tracking-widest text-neutral-500 uppercase z-20">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-ping" />
          VINTAMOC STUDIO // PLATAFORMA OFICIAL
        </span>
        <span className="hidden sm:inline">MONTES CLAROS &bull; MG &bull; BRASIL</span>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-10 sm:h-14 bg-black/90 border-t border-neutral-800/80 flex items-center justify-between px-6 font-mono text-[10px] tracking-widest text-neutral-500 uppercase z-20">
        <span>HEAVYWEIGHT 260G // ALFAIATARIA STREETWEAR</span>
        <span className="text-[#C8570F]">CATÁLOGO ESPECÍFICO DA PEÇA</span>
      </div>

      {/* ========================================================
          2. TRAÇOS LARANJAS, BRANCOS E MARRONS CONVERGINDO AO CENTRO
          (Streaks sweeping horizontally from both edges to the middle)
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        
        {/* === LEFT TO CENTER STREAKS === */}
        {/* Streak L1: Vibrant Orange */}
        <div
          className={`absolute left-0 top-[20%] h-[3px] rounded-r-full bg-gradient-to-r from-transparent via-[#C8570F] to-[#C8570F] shadow-[0_0_15px_#C8570F] transition-all duration-300 ease-out ${
            showStreaks
              ? 'w-[52%] translate-x-0 opacity-100'
              : 'w-0 -translate-x-full opacity-0'
          }`}
        />
        {/* Streak L2: Crisp White */}
        <div
          className={`absolute left-0 top-[35%] h-[2.5px] rounded-r-full bg-gradient-to-r from-transparent via-white to-white shadow-[0_0_12px_#ffffff] transition-all duration-350 ease-out delay-50 ${
            showStreaks
              ? 'w-[50%] translate-x-0 opacity-100'
              : 'w-0 -translate-x-full opacity-0'
          }`}
        />
        {/* Streak L3: Warm Mocha Brown */}
        <div
          className={`absolute left-0 top-[48%] h-[5px] rounded-r-full bg-gradient-to-r from-transparent via-[#8c6239] to-[#cfbea9] shadow-[0_0_15px_rgba(140,98,57,0.8)] transition-all duration-300 ease-out delay-25 ${
            showStreaks
              ? 'w-[54%] translate-x-0 opacity-100'
              : 'w-0 -translate-x-full opacity-0'
          }`}
        />
        {/* Streak L4: Orange thin */}
        <div
          className={`absolute left-0 top-[60%] h-[2px] rounded-r-full bg-gradient-to-r from-transparent via-[#C8570F] to-white shadow-[0_0_10px_#C8570F] transition-all duration-350 ease-out delay-50 ${
            showStreaks
              ? 'w-[50%] translate-x-0 opacity-90'
              : 'w-0 -translate-x-full opacity-0'
          }`}
        />
        {/* Streak L5: Deep Espresso */}
        <div
          className={`absolute left-0 top-[75%] h-[4px] rounded-r-full bg-gradient-to-r from-transparent via-[#543826] to-[#C8570F] shadow-[0_0_12px_rgba(84,56,38,0.7)] transition-all duration-300 ease-out delay-75 ${
            showStreaks
              ? 'w-[52%] translate-x-0 opacity-95'
              : 'w-0 -translate-x-full opacity-0'
          }`}
        />

        {/* === RIGHT TO CENTER STREAKS === */}
        {/* Streak R1: Crisp White */}
        <div
          className={`absolute right-0 top-[26%] h-[2.5px] rounded-l-full bg-gradient-to-l from-transparent via-white to-white shadow-[0_0_12px_#ffffff] transition-all duration-300 ease-out ${
            showStreaks
              ? 'w-[52%] translate-x-0 opacity-100'
              : 'w-0 translate-x-full opacity-0'
          }`}
        />
        {/* Streak R2: Vibrant Orange Bold */}
        <div
          className={`absolute right-0 top-[42%] h-[4px] rounded-l-full bg-gradient-to-l from-transparent via-[#C8570F] to-[#C8570F] shadow-[0_0_20px_#C8570F] transition-all duration-350 ease-out delay-25 ${
            showStreaks
              ? 'w-[54%] translate-x-0 opacity-100'
              : 'w-0 translate-x-full opacity-0'
          }`}
        />
        {/* Streak R3: Warm Mocha Brown */}
        <div
          className={`absolute right-0 top-[52%] h-[4.5px] rounded-l-full bg-gradient-to-l from-transparent via-[#8c6239] to-white shadow-[0_0_15px_rgba(140,98,57,0.8)] transition-all duration-300 ease-out delay-50 ${
            showStreaks
              ? 'w-[50%] translate-x-0 opacity-100'
              : 'w-0 translate-x-full opacity-0'
          }`}
        />
        {/* Streak R4: White thin */}
        <div
          className={`absolute right-0 top-[65%] h-[2px] rounded-l-full bg-gradient-to-l from-transparent via-white to-[#C8570F] shadow-[0_0_10px_#ffffff] transition-all duration-350 ease-out delay-75 ${
            showStreaks
              ? 'w-[52%] translate-x-0 opacity-90'
              : 'w-0 translate-x-full opacity-0'
          }`}
        />
        {/* Streak R5: Orange & Mocha */}
        <div
          className={`absolute right-0 top-[82%] h-[3.5px] rounded-l-full bg-gradient-to-l from-transparent via-[#C8570F] to-[#8c6239] shadow-[0_0_14px_#C8570F] transition-all duration-300 ease-out delay-100 ${
            showStreaks
              ? 'w-[50%] translate-x-0 opacity-95'
              : 'w-0 translate-x-full opacity-0'
          }`}
        />

        {/* Center Flash Impact Shockwave when lines collide */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-all duration-400 ${
            isImpact || isRevealed
              ? 'w-[450px] h-[450px] bg-gradient-to-r from-[#C8570F]/25 via-white/40 to-[#8c6239]/25 blur-3xl opacity-80 scale-125'
              : 'w-10 h-10 bg-white opacity-0 scale-50'
          }`}
        />

        {/* Center Horizontal Collision Beam */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#C8570F] to-transparent transition-all duration-500 ${
            isImpact || isRevealed ? 'w-full opacity-70' : 'w-0 opacity-0'
          }`}
        />
      </div>

      {/* ========================================================
          3. CENTRO REVELADO: NOME VINTAMOC & SÍMBOLO EXCLUSIVO
          ======================================================== */}
      <div
        className={`relative z-30 flex flex-col items-center justify-center text-center px-4 max-w-xl transition-all duration-600 ${
          isRevealed || isImpact
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-90 translate-y-6'
        }`}
      >
        {/* ========================================================
            IDENTIDADE VISUAL LIMPA: MONOGRAMA VINTAMOC
            ======================================================== */}
        <div className="mb-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-neutral-700/80 flex items-center justify-center shadow-lg">
            <span className="text-xl font-black text-[#EDE6DA] font-mono tracking-tighter">VM</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8570F] animate-pulse" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#A89F82] uppercase font-bold">
              VINTAMOC STUDIO
            </span>
          </div>
        </div>

        {/* Linha de Progresso Minimalista */}
        <div className="w-full max-w-xs h-1 bg-neutral-800 rounded-full overflow-hidden my-2">
          <div className="h-full bg-gradient-to-r from-[#A89F82] via-[#C8570F] to-[#E27227] w-full animate-[pulse_1s_infinite] rounded-full" />
        </div>

        {/* Dynamic Target Garment Name */}
        {targetProduct && (
          <div className="mt-3 w-full max-w-sm bg-neutral-900/90 backdrop-blur-md rounded-2xl border border-neutral-800 p-3.5 flex items-center gap-3 text-left shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-300">
            {targetProduct.image && (
              <div className="relative w-12 h-14 rounded-xl overflow-hidden bg-neutral-800 shrink-0 border border-neutral-700 shadow-sm">
                <Image
                  src={targetProduct.image}
                  alt={targetProduct.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}
            <div className="min-w-0 flex-1 font-mono">
              <span className="text-[9px] text-[#C8570F] uppercase font-bold tracking-wider block">
                SINTONIZANDO PEÇA DO DROP
              </span>
              <h3 className="text-xs font-bold text-[#EDE6DA] truncate font-sans">
                {targetProduct.name}
              </h3>
              <span className="text-[10px] text-[#B5AA9C]">
                Carregando fotos em alta resolução & frete Correios...
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
