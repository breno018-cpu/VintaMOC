'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Plus, ArrowRight, Check, BadgePercent, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';

interface LookBundleProps {
  products: Product[];
}

export default function VintaMocLookBundleSection({ products }: LookBundleProps) {
  const router = useRouter();
  const { addToCart, buyNow } = useCart();
  const [selectedItems, setSelectedItems] = useState<number[]>([0, 1, 2]);

  // Pick 3 complementary items
  const tee = products.find(p => p.category === 'camisetas') || products[0];
  const pant = products.find(p => p.category === 'calcas') || products[1];
  const accessory = products.find(p => p.category === 'acessorios' || p.category === 'moletons') || products[2];

  const bundleItems = [tee, pant, accessory].filter(Boolean) as Product[];

  if (bundleItems.length < 2) return null;

  const toggleItem = (idx: number) => {
    setSelectedItems(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const currentBundle = bundleItems.filter((_, idx) => selectedItems.includes(idx));
  const rawTotal = currentBundle.reduce((sum, item) => sum + item.price, 0);
  const bundleDiscount = selectedItems.length >= 2 ? rawTotal * 0.10 : 0; // 10% OFF no combo
  const finalTotal = rawTotal - bundleDiscount;

  const handleBuyBundle = () => {
    if (currentBundle.length === 0) return;
    // Add all to cart and buy
    currentBundle.forEach(item => {
      addToCart(item, item.sizes[0] || 'M', item.colors[0]?.name || 'Padrão', 1);
    });
    router.push('/checkout');
  };

  return (
    <section className="w-full bg-[#EDE6DA]/40 border-y border-[#B5AA9C]/40 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1560px] mx-auto space-y-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#B5AA9C]/40 pb-4">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A89F82] font-bold block">
              CURADORIA DE CONJUNTO // COMBINE SEU DROP
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#141210]">
              MONTE O LOOK COMPLETO VINTAMOC
            </h3>
            <p className="text-xs font-mono text-[#141210]/70">
              Leve 2 ou mais peças da combinação e ganhe 10% de desconto automático no conjunto.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono bg-[#141210] px-3 py-1 rounded-xs border border-[#141210] text-[#EDE6DA] font-bold self-start sm:self-auto shadow-sm">
            <BadgePercent className="w-3.5 h-3.5 text-[#C8570F]" />
            <span>Desconto de 10% no Combo</span>
          </div>
        </div>

        {/* Bundle Visual & Pricing Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          
          {/* Items Row (8 cols) */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            {bundleItems.map((item, idx) => {
              const isSelected = selectedItems.includes(idx);
              return (
                <React.Fragment key={item.id}>
                  <div
                    onClick={() => toggleItem(idx)}
                    className={`relative w-full sm:w-1/3 bg-white border rounded-xs p-3 cursor-pointer transition-all duration-200 flex flex-col justify-between shadow-2xs ${
                      isSelected
                        ? 'border-[#141210] ring-2 ring-[#141210]'
                        : 'border-[#B5AA9C]/40 opacity-60 hover:opacity-100 hover:border-[#C8570F]'
                    }`}
                  >
                    {/* Checkbox indicator */}
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <div className={`w-5 h-5 rounded-xs flex items-center justify-center border text-[11px] font-mono font-bold ${
                        isSelected ? 'bg-[#141210] text-white border-[#141210]' : 'border-[#B5AA9C] bg-white'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#C8570F] stroke-[3]" />}
                      </div>
                    </div>

                    <div className="relative h-36 sm:h-40 w-full bg-[#EDE6DA]/30 border border-[#B5AA9C]/30 rounded-xs overflow-hidden mb-2.5">
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        className="object-contain p-3"
                        unoptimized
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase text-[#A89F82] block font-bold">
                        {item.category === 'moletons' ? '400 GSM' : item.category === 'calcas' ? '13 OZ' : '260 GSM'}
                      </span>
                      <h4 className="text-xs font-bold uppercase text-[#141210] line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="text-sm font-black font-mono text-[#141210] block">
                        R$ {item.price.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>

                  {idx < bundleItems.length - 1 && (
                    <div className="hidden sm:flex text-[#B5AA9C] flex-shrink-0">
                      <Plus className="w-5 h-5" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Pricing & Checkout Summary Box (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-[#B5AA9C]/40 rounded-xs p-6 space-y-5 shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#A89F82] block font-bold">
                TOTAL DO LOOK ({selectedItems.length} PEÇAS)
              </span>
              
              <div className="space-y-0.5 pt-1">
                {bundleDiscount > 0 && (
                  <span className="text-xs font-mono text-[#B5AA9C] line-through block">
                    De R$ {rawTotal.toFixed(2).replace('.', ',')}
                  </span>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#141210] font-mono tracking-tight">
                    R$ {finalTotal.toFixed(2).replace('.', ',')}
                  </span>
                  {bundleDiscount > 0 && (
                    <span className="text-[10px] font-mono font-bold text-[#EDE6DA] bg-[#C8570F] px-2 py-0.5 rounded-xs">
                      -10% OFF
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-[#141210]/70 block">
                  ou em até <strong>10x de R$ {(finalTotal / 10).toFixed(2).replace('.', ',')}</strong> sem juros
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono text-[#141210]/80 pt-2 border-t border-[#B5AA9C]/30">
              <div className="flex items-center gap-2 text-emerald-800 font-bold">
                <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
                <span>Frete Grátis Liberado</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
                <span>Primeira troca grátis em até 30 dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[3]" />
                <span>Envio express direto de Montes Claros</span>
              </div>
            </div>

            <button
              onClick={handleBuyBundle}
              disabled={selectedItems.length === 0}
              className="w-full py-4 bg-[#141210] hover:bg-[#C8570F] text-[#EDE6DA] font-bold text-xs uppercase font-mono tracking-wider rounded-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>Comprar Look Completo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
