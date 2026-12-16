'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Camera, ShoppingBag, Eye, ShieldCheck, Zap, SlidersHorizontal, ArrowUpRight, Crosshair, MapPin } from 'lucide-react';
import VintaMocHeader from '@/components/VintaMocHeader';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import CartDrawer from '@/components/CartDrawer';
import MercadoLivreProductModal from '@/components/MercadoLivreProductModal';
import VintaMocWhatsAppFloat from '@/components/VintaMocWhatsAppFloat';
import VintaMocRecentSalesToast from '@/components/VintaMocRecentSalesToast';
import { useStore } from '@/context/StoreContext';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';

interface LookItem {
  id: string;
  title: string;
  category: 'tees' | 'moletons' | 'utility';
  model: string;
  location: string;
  lens: string;
  image: string;
  productId: string;
  desc: string;
  hotspot: { x: number; y: number }; // Percentage position
}

export default function LookbookPage() {
  const { products } = useStore();
  const { buyNow, addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'tees' | 'moletons' | 'utility'>('all');
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const lookbookItems: LookItem[] = [
    {
      id: 'look-1',
      title: 'LOOK 01 // ACID WASH BOXY',
      category: 'tees',
      model: '1,84m • 78kg • Tamanho G',
      location: 'Montes Claros // Distrito Industrial',
      lens: '35mm • ISO 200 • f/2.0',
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&auto=format&fit=crop&q=85',
      productId: 'vm-001',
      desc: 'Camiseta Heavyweight 260g Boxy Cut em Grafite Mineral com lavagem estonada.',
      hotspot: { x: 50, y: 44 }
    },
    {
      id: 'look-2',
      title: 'LOOK 02 // COLD SEASON 400G',
      category: 'moletons',
      model: '1,78m • 72kg • Tamanho M',
      location: 'São Paulo // Viaduto Santa Ifigênia',
      lens: '50mm • ISO 400 • f/1.8',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop&q=85',
      productId: 'vm-002',
      desc: 'Moletom Boxy Cut 400g Felpado Industrial com capuz arquitetural duplo.',
      hotspot: { x: 52, y: 38 }
    },
    {
      id: 'look-3',
      title: 'LOOK 03 // SKATE CARGO UTILITY',
      category: 'utility',
      model: '1,81m • 75kg • Tamanho G',
      location: 'Belo Horizonte // Praça da Estação',
      lens: '28mm • ISO 160 • f/2.8',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&auto=format&fit=crop&q=85',
      productId: 'vm-003',
      desc: 'Calça Cargo Skate Relaxed Fit Sarja Pesada na cor Verde Eucalipto Pastel.',
      hotspot: { x: 48, y: 65 }
    },
    {
      id: 'look-4',
      title: 'LOOK 04 // MOCKNECK EDITORIAL',
      category: 'tees',
      model: '1,75m • 68kg • Tamanho M',
      location: 'Curitiba // Centro Cívico',
      lens: '85mm • ISO 100 • f/1.4',
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&auto=format&fit=crop&q=85',
      productId: 'vm-010',
      desc: 'Camiseta Heavyweight Mockneck Gola Alta 280g em Off-White Cru.',
      hotspot: { x: 50, y: 32 }
    },
    {
      id: 'look-5',
      title: 'LOOK 05 // RETRO RACING BOMBER',
      category: 'utility',
      model: '1,86m • 82kg • Tamanho GG',
      location: 'Montes Claros // Galpão VintaMOC',
      lens: '35mm • ISO 320 • f/2.2',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&auto=format&fit=crop&q=85',
      productId: 'vm-005',
      desc: 'Jaqueta Retro Racing Bomber Matelassê em Grafite & Manteiga.',
      hotspot: { x: 51, y: 40 }
    },
    {
      id: 'look-6',
      title: 'LOOK 06 // TOKYO PASTEL DROP',
      category: 'tees',
      model: '1,72m • 63kg • Tamanho P',
      location: 'Rio de Janeiro // Lapa Urbana',
      lens: '50mm • ISO 250 • f/2.0',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&auto=format&fit=crop&q=85',
      productId: 'vm-004',
      desc: 'Camiseta Heavyweight Tokyo Pastel Washed com toque aveludado mineral.',
      hotspot: { x: 49, y: 46 }
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? lookbookItems 
    : lookbookItems.filter((i) => i.category === activeCategory);

  const handleOpenProduct = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      setSelectedProduct(prod);
      setIsModalOpen(true);
    }
  };

  const handleQuickBuy = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    buyNow(product, product.sizes[1] || product.sizes[0] || 'M', product.colors[0]?.name || 'Padrão', 1);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1d1512] flex flex-col justify-between font-sans selection:bg-[#1d1512] selection:text-[#f5f1e8]">
      <VintaMocHeader />

      <main className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Breadcrumb */}
        <div className="text-[11px] font-mono text-[#634636] flex items-center gap-1.5 uppercase">
          <Link href="/" className="hover:text-[#1d1512] font-bold text-[#1d1512]">VintaMOC</Link>
          <span>/</span>
          <strong className="text-[#1d1512]">Lookbook Editorial // Earth & Bone</strong>
        </div>

        {/* Hero Editorial Statement */}
        <div className="relative bg-white border border-[#ede5da] p-6 sm:p-12 rounded-xs shadow-2xs overflow-hidden space-y-4">
          <div className="absolute top-0 right-0 p-8 opacity-5 text-right font-mono font-black text-8xl leading-none select-none pointer-events-none hidden md:block">
            DROP 01
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1d1512] text-[#f5f1e8] text-[10px] font-mono font-bold uppercase tracking-wider rounded-xs">
              <Camera className="w-3.5 h-3.5 text-[#cfbea9]" />
              Lookbook Editorial &bull; Coleção 2026
            </span>
            <span className="text-[11px] font-mono text-[#8c7b6d] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#1d1512]" />
              Montes Claros - MG &bull; Atelier Central
            </span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black text-[#1d1512] uppercase tracking-[-0.05em] leading-[0.95]">
            LOOKBOOK EDITORIAL // CORTE BOXY & PESO 260G
          </h1>

          <p className="text-xs sm:text-sm text-[#634636] max-w-3xl leading-relaxed font-sans">
            Uma imersão visual no universo do streetwear brasileiro estruturado. Silhuetas amplas com caimento reto, malhas pesadas de até 400g/m² e tingimento reativo mineral. 
            Passe o mouse ou toque nos pontos luminosos <span className="inline-block w-2 h-2 rounded-full bg-[#1d1512] border border-[#cfbea9] mx-1 animate-pulse"></span> para inspecionar e comprar a peça com 1 clique direto ao checkout.
          </p>

          {/* Category Filter Tabs */}
          <div className="pt-4 border-t border-[#ede5da] flex flex-wrap items-center gap-2 text-xs font-mono">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 uppercase font-bold rounded-xs transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] hover:bg-[#ede5da] border border-[#ede5da]'
              }`}
            >
              Todos os Looks ({lookbookItems.length})
            </button>
            <button
              onClick={() => setActiveCategory('tees')}
              className={`px-3.5 py-1.5 uppercase font-bold rounded-xs transition-colors cursor-pointer ${
                activeCategory === 'tees'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] hover:bg-[#ede5da] border border-[#ede5da]'
              }`}
            >
              Boxy Heavy Tees (260g)
            </button>
            <button
              onClick={() => setActiveCategory('moletons')}
              className={`px-3.5 py-1.5 uppercase font-bold rounded-xs transition-colors cursor-pointer ${
                activeCategory === 'moletons'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] hover:bg-[#ede5da] border border-[#ede5da]'
              }`}
            >
              Moletons 400g Felpados
            </button>
            <button
              onClick={() => setActiveCategory('utility')}
              className={`px-3.5 py-1.5 uppercase font-bold rounded-xs transition-colors cursor-pointer ${
                activeCategory === 'utility'
                  ? 'bg-[#1d1512] text-[#f5f1e8]'
                  : 'bg-[#faf8f5] text-[#634636] hover:bg-[#ede5da] border border-[#ede5da]'
              }`}
            >
              Alfaiataria & Utility
            </button>
          </div>
        </div>

        {/* Grid Editorial Looks with Shop the Look Hotspots */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            const isHotspotActive = activeHotspotId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white border border-[#ede5da] rounded-xs overflow-hidden group shadow-2xs flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                {/* Photo Container with Hotspots */}
                <div
                  className="relative aspect-[3/4] w-full bg-[#f5f1e8] overflow-hidden cursor-pointer"
                  onClick={() => handleOpenProduct(item.productId)}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-103 transition-transform duration-700"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                  {/* Camera Metadata Ribbon */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-[#ede5da]/80 tracking-wider">
                    <span className="bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-xs">
                      {item.lens}
                    </span>
                    <span className="bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-xs uppercase">
                      Atelier MOC
                    </span>
                  </div>

                  {/* Interactive Hotspot Node (Aramis / Secret Outlet style) */}
                  <div
                    style={{ left: `${item.hotspot.x}%`, top: `${item.hotspot.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group/pin"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveHotspotId(isHotspotActive ? null : item.id);
                    }}
                  >
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-8 h-8 rounded-full bg-[#cfbea9]/40 animate-ping" />
                      <button
                        type="button"
                        aria-label="Shop the Look Hotspot"
                        className="relative w-6 h-6 rounded-full bg-[#1d1512] border-2 border-[#f5f1e8] shadow-lg flex items-center justify-center text-[#f5f1e8] hover:scale-125 transition-transform"
                      >
                        <Crosshair className="w-3.5 h-3.5 text-[#cfbea9]" />
                      </button>
                    </div>

                    {/* Floating Hotspot Tooltip */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 bg-[#1d1512] text-[#f5f1e8] p-2.5 rounded-xs shadow-xl opacity-0 group-hover/pin:opacity-100 transition-opacity pointer-events-none z-30 border border-[#cfbea9]/30">
                      <span className="text-[9px] font-mono uppercase text-[#cfbea9] block">Shop the Look:</span>
                      <strong className="text-[11px] font-bold block truncate">{product?.name}</strong>
                      <span className="text-[10px] font-mono text-[#f5f1e8]">R$ {product?.price.toFixed(2).replace('.', ',')}</span>
                    </div>
                  </div>

                  {/* Bottom Info Bar over Photo */}
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1 z-10">
                    <span className="text-[10px] font-mono text-[#cfbea9] font-bold block uppercase tracking-wider">
                      {item.location}
                    </span>
                    <h3 className="text-base sm:text-lg font-black uppercase tracking-tight leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#ede5da] font-mono">
                      {item.model}
                    </p>
                  </div>
                </div>

                {/* Footer of Card with Direct 1-Click Purchase */}
                <div className="p-4 bg-white border-t border-[#ede5da] space-y-3">
                  <div className="text-xs">
                    <span className="text-[10px] text-[#8c7b6d] font-mono uppercase block">Peça em Destaque:</span>
                    <strong className="text-[#1d1512] line-clamp-1 text-xs block">
                      {product?.name || 'Peça VintaMOC'}
                    </strong>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="font-mono text-sm text-[#1d1512] font-black">
                        R$ {product?.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="font-mono text-[10px] text-[#634636]">
                        10x de R$ {((product?.price || 0) / 10).toFixed(2).replace('.', ',')} s/ juros
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => handleOpenProduct(item.productId)}
                      className="px-3 py-2 bg-[#faf8f5] hover:bg-[#ede5da] text-[#1d1512] border border-[#ede5da] text-[11px] font-mono font-bold uppercase rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#634636]" />
                      <span>Detalhes</span>
                    </button>

                    {product && (
                      <button
                        onClick={(e) => handleQuickBuy(product, e)}
                        className="px-3 py-2 bg-[#1d1512] hover:bg-[#34241e] text-[#f5f1e8] text-[11px] font-mono font-bold uppercase rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Zap className="w-3.5 h-3.5 text-[#cfbea9]" />
                        <span>Comprar</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial Architecture Manifesto Card */}
        <div className="bg-[#1d1512] text-[#f5f1e8] p-8 sm:p-12 rounded-xs border border-[#34241e] space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#cfbea9] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Guia de Produção Independente &bull; Montes Claros</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight font-sans">
            O FIM DAS ROUPAS DESCARTÁVEIS DO FAST FASHION
          </h2>
          <p className="text-xs sm:text-sm text-[#ede5da] leading-relaxed max-w-3xl">
            Cada look acima foi fotografado exatamente como veste no corpo real — sem grampos nas costas, sem tecidos finos inflados com ar. Se você busca peças que mantêm a gola intacta e a silhueta estruturada após dezenas de lavagens, a VintaMOC é a sua marca.
          </p>
          <div className="pt-2">
            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#f5f1e8] text-[#1d1512] font-mono font-bold text-xs uppercase tracking-wider rounded-xs hover:bg-white transition-colors"
            >
              <span>Explorar Catálogo Completo</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </main>

      <TacoBottomFooter />

      <MercadoLivreProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <CartDrawer />
      <VintaMocWhatsAppFloat />
      <VintaMocRecentSalesToast />
    </div>
  );
}