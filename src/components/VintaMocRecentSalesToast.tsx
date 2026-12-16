'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { CheckCircle2, X, ShoppingBag } from 'lucide-react';

export default function VintaMocRecentSalesToast() {
  const [visible, setVisible] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  const notifications = [
    {
      name: 'Lucas Almeida',
      city: 'Montes Claros, MG',
      product: 'Camiseta Heavyweight 260g Bone White',
      time: 'Há 3 minutos',
      size: 'Tam G',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200&auto=format&fit=crop&q=80'
    },
    {
      name: 'Matheus Costa',
      city: 'São Paulo, SP',
      product: 'Moletom 400g Felpado Boxy Espresso',
      time: 'Há 7 minutos',
      size: 'Tam M',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=200&auto=format&fit=crop&q=80'
    },
    {
      name: 'Rodrigo Guimarães',
      city: 'Belo Horizonte, MG',
      product: 'Calça Carpenter 13oz Sarja Sand',
      time: 'Há 12 minutos',
      size: 'Tam 42',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=200&auto=format&fit=crop&q=80'
    },
    {
      name: 'Gabriel Ribeiro',
      city: 'Curitiba, PR',
      product: 'Camiseta 260g Heavyweight Mocha Washed',
      time: 'Há 18 minutos',
      size: 'Tam GG',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=200&auto=format&fit=crop&q=80'
    }
  ];

  useEffect(() => {
    // Show first toast after 4s
    const firstTimer = setTimeout(() => {
      setVisible(true);
    }, 4000);

    // Interval to cycle every 14s
    const cycleInterval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIdx((prev) => (prev + 1) % notifications.length);
        setVisible(true);
      }, 800);
    }, 14000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(cycleInterval);
    };
  }, [notifications.length]);

  if (!visible) return null;

  const item = notifications[currentIdx];

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-xs sm:max-w-sm bg-white/95 backdrop-blur-md border border-[#B5AA9C]/40 shadow-xl rounded-xs p-3 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300 font-sans">
      
      {/* Thumbnail */}
      <div className="relative w-12 h-14 bg-[#EDE6DA]/40 border border-[#B5AA9C]/30 rounded-xs overflow-hidden flex-shrink-0">
        <Image
          src={item.image}
          alt={item.product}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 pr-2">
        <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-[#141210]/70">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8570F] animate-ping" />
          <span className="font-bold text-[#141210]">{item.name}</span>
          <span>&bull;</span>
          <span className="text-[#A89F82]">{item.city}</span>
        </div>

        <h4 className="text-[11px] font-bold text-[#141210] line-clamp-1 uppercase tracking-tight mt-0.5">
          {item.product}
        </h4>

        <div className="flex items-center gap-2 text-[9.5px] font-mono text-[#A89F82] mt-0.5">
          <span className="font-bold text-[#141210] bg-[#EDE6DA] px-1 py-0.2 rounded-xs border border-[#B5AA9C]/50">
            {item.size}
          </span>
          <span>&bull;</span>
          <span>{item.time}</span>
        </div>
      </div>

      {/* Close button */}
      <button
        onClick={() => setVisible(false)}
        className="text-[#A89F82] hover:text-[#141210] p-1 cursor-pointer self-start"
        title="Fechar notificação"
      >
        <X className="w-3.5 h-3.5" />
      </button>

    </div>
  );
}
