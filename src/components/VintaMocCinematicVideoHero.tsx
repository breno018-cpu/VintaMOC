'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { Play, Pause, Volume2, VolumeX, ArrowRight, SlidersHorizontal, Check } from 'lucide-react';

interface CinematicVideoHeroProps {
  onSelectCategory: (cat: string) => void;
}

export default function VintaMocCinematicVideoHero({ onSelectCategory }: CinematicVideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  // High-fashion urban streetwear editorial video (H.264 streaming loop)
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-young-man-wearing-a-hoodie-in-a-skatepark-42413-large.mp4";
  const posterUrl = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1600&auto=format&fit=crop&q=85";

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative w-full h-[75vh] min-h-[560px] max-h-[820px] bg-[#120e0c] text-[#f5f1e8] overflow-hidden border-b border-[#34241e] flex items-center justify-center">
      
      {/* Background Video Element (Aramis style) */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        poster={posterUrl}
        className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.55] contrast-[1.1] scale-105 transition-transform duration-1000 ease-out"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      {/* Atmospheric Texture & Vignette Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#120e0c] via-black/40 to-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />

      {/* Video Sensory Controls (Bottom Right) */}
      <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-30 flex items-center gap-2">
        <button
          onClick={togglePlay}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-[#f5f1e8] border border-white/20 transition-all cursor-pointer"
          title={isPlaying ? "Pausar vídeo" : "Reproduzir vídeo"}
          aria-label="Controle de vídeo"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={toggleMute}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-[#f5f1e8] border border-white/20 transition-all cursor-pointer"
          title={isMuted ? "Ativar som" : "Desativar som"}
          aria-label="Controle de som"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Monumental Editorial Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 flex flex-col justify-between h-full">
        
        {/* Top Ticker Bar (Heritage & Craft) */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono uppercase tracking-[0.3em] text-[#cfbea9]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#f5f1e8] animate-ping" />
            <span className="font-bold text-[#f5f1e8]">DROP 2025 // CINEMATIC LOOKBOOK</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[#cfbea9]">
            <span>MONTES CLAROS &bull; MG</span>
            <span>&bull;</span>
            <span>260G E 400G HEAVYWEIGHT</span>
          </div>
        </div>

        {/* Center Giant Typographic Statement */}
        <div className="space-y-4 max-w-3xl my-auto pt-6">
          <span className="inline-block px-3 py-1 bg-[#1d1512]/90 backdrop-blur-md text-[#cfbea9] text-[10px] font-mono font-bold uppercase tracking-[0.25em] rounded-xs border border-[#34241e]">
            COLEÇÃO PERMANENTE &bull; EARTH & BONE
          </span>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[-0.06em] text-[#f5f1e8] leading-[0.92]">
            ALFAIATARIA URBANA EM DENSIDADE PESADA
          </h1>

          <p className="text-xs sm:text-sm text-[#ede5da] font-mono leading-relaxed max-w-xl">
            A união entre modelagem boxy anos 90, algodão penteado 260g a 400g pré-encolhido e tingimento mineral exclusivo. Construído para durar uma década.
          </p>

          {/* Quick Action Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 font-mono">
            <a
              href="#catalogo"
              className="px-6 py-3.5 bg-[#f5f1e8] hover:bg-white text-[#1d1512] font-black text-xs uppercase tracking-widest rounded-xs transition-all shadow-xl flex items-center gap-2 cursor-pointer"
            >
              <span>Ver Catálogo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => onSelectCategory('camisetas')}
              className="px-5 py-3.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-[#f5f1e8] border border-white/20 text-xs font-bold uppercase tracking-widest rounded-xs transition-all cursor-pointer"
            >
              Camisetas 260g
            </button>

            <button
              onClick={() => onSelectCategory('moletons')}
              className="px-5 py-3.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-[#f5f1e8] border border-white/20 text-xs font-bold uppercase tracking-widest rounded-xs transition-all cursor-pointer"
            >
              Moletons 400g
            </button>
          </div>
        </div>

        {/* Bottom Feature Pill: Benefits Guarantee (Taco & Secret Outlet parameters) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 text-xs font-mono text-[#ede5da]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cfbea9]" />
            <span className="text-[11px] font-bold">1ª Troca Grátis em 30 Dias</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cfbea9]" />
            <span className="text-[11px] font-bold">Frete Grátis Acima de R$ 199</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cfbea9]" />
            <span className="text-[11px] font-bold">Pix 5% OFF à Vista</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#cfbea9]" />
            <span className="text-[11px] font-bold">Até 10x Sem Juros Mercado Pago</span>
          </div>
        </div>

      </div>

    </section>
  );
}
