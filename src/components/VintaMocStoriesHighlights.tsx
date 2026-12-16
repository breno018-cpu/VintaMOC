'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface StoriesHighlightsProps {
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
}

export default function VintaMocStoriesHighlights({
  onSelectCategory,
  activeCategory
}: StoriesHighlightsProps) {
  const stories = [
    {
      id: 'todos',
      label: 'Acervo Geral',
      tag: 'ALL DROPS',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&auto=format&fit=crop&q=80',
      action: 'category'
    },
    {
      id: 'camisetas',
      label: 'Camisetas 260g',
      tag: 'BOX-CUT',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&auto=format&fit=crop&q=80',
      action: 'category'
    },
    {
      id: 'moletons',
      label: 'Moletons 400g',
      tag: '3 CABOS',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300&auto=format&fit=crop&q=80',
      action: 'category'
    },
    {
      id: 'calcas',
      label: 'Calças & Sarja',
      tag: '13 OZ',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=300&auto=format&fit=crop&q=80',
      action: 'category'
    },
    {
      id: 'jaquetas',
      label: 'Jaquetas & Outer',
      tag: 'TASLAN',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&auto=format&fit=crop&q=80',
      action: 'category'
    },
    {
      id: 'acessorios',
      label: 'Bags & Bonés',
      tag: 'CANVAS',
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&auto=format&fit=crop&q=80',
      action: 'category'
    },
    {
      id: 'lookbook',
      label: 'Lookbook 2025',
      tag: 'EDITORIAL',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&auto=format&fit=crop&q=80',
      action: 'link',
      href: '/lookbook'
    },
    {
      id: 'sobre',
      label: 'Ateliê Montes Claros',
      tag: 'FÁBRICA MG',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&auto=format&fit=crop&q=80',
      action: 'link',
      href: '/sobre'
    }
  ];

  const handleClick = (story: typeof stories[0]) => {
    if (story.action === 'category') {
      onSelectCategory(story.id);
      // Smooth scroll to catalog
      const el = document.getElementById('catalogo');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#faf8f5] border-b border-[#ede5da] py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Story Strip (Secret Outlet Style) */}
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto scrollbar-none py-1 justify-start md:justify-center">
          {stories.map((story) => {
            const isActive = activeCategory === story.id;

            if (story.action === 'link') {
              return (
                <Link
                  key={story.id}
                  href={story.href!}
                  className="flex flex-col items-center gap-1.5 flex-shrink-0 group cursor-pointer"
                >
                  <div className="relative p-0.5 rounded-full ring-2 ring-[#cfbea9] group-hover:ring-[#1d1512] transition-all duration-300 transform group-hover:scale-105">
                    <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden bg-[#ede5da]">
                      <Image
                        src={story.image}
                        alt={story.label}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        unoptimized
                      />
                    </div>
                  </div>
                  <span className="text-[10.5px] font-mono font-bold text-[#1d1512] group-hover:text-[#634636] uppercase tracking-wider text-center line-clamp-1 max-w-[80px]">
                    {story.label}
                  </span>
                </Link>
              );
            }

            return (
              <button
                key={story.id}
                onClick={() => handleClick(story)}
                className="flex flex-col items-center gap-1.5 flex-shrink-0 group cursor-pointer focus:outline-none"
              >
                <div
                  className={`relative p-0.5 rounded-full transition-all duration-300 transform group-hover:scale-105 ${
                    isActive
                      ? 'ring-2.5 ring-[#1d1512] shadow-sm'
                      : 'ring-2 ring-[#ede5da] group-hover:ring-[#cfbea9]'
                  }`}
                >
                  <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden bg-[#ede5da]">
                    <Image
                      src={story.image}
                      alt={story.label}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                </div>

                <span
                  className={`text-[10.5px] font-mono uppercase tracking-wider text-center line-clamp-1 max-w-[80px] transition-colors ${
                    isActive
                      ? 'font-black text-[#1d1512]'
                      : 'font-semibold text-[#634636] group-hover:text-[#1d1512]'
                  }`}
                >
                  {story.label}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
