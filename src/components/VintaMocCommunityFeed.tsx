'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, ArrowUpRight } from 'lucide-react';

export default function VintaMocCommunityFeed() {
  const posts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80',
      handle: '@vintamoc.street',
      tag: 'Tee Acid Wash 260g'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80',
      handle: '@mateus.moc',
      tag: 'Hoodie Boxy 400g'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80',
      handle: '@lucas.skate',
      tag: 'Cargo Sarja Sand'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80',
      handle: '@artur.curitiba',
      tag: 'Mockneck 280g Cru'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
      handle: '@felipe.sp',
      tag: 'Racing Bomber'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80',
      handle: '@clara.urban',
      tag: 'Tokyo Pastel Washed'
    }
  ];

  return (
    <section className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#ede5da] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#1d1512]" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#8c7b6d] font-bold">
              COMUNIDADE &bull; USE #VINTAMOC NO INSTAGRAM
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black uppercase text-[#1d1512] font-sans tracking-tight">
            PELAS RUAS DO BRASIL
          </h3>
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#1d1512] hover:text-[#634636] transition-colors self-start sm:self-auto"
        >
          <span>Siga @vintamoc</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {posts.map((p) => (
          <div
            key={p.id}
            className="group relative aspect-square bg-[#f5f1e8] rounded-xs overflow-hidden border border-[#ede5da] cursor-pointer"
          >
            <Image
              src={p.image}
              alt={p.tag}
              fill
              className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
              unoptimized
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white font-mono text-[10px]">
              <span className="font-bold">{p.handle}</span>
              <span className="text-[#cfbea9]">{p.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}