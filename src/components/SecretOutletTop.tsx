'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  Heart,
  Tag,
  Phone,
  HelpCircle,
  User,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ChevronDown,
  Ruler,
  Check,
  Menu,
  X,
  Truck,
  ShieldCheck,
  CreditCard,
  MapPin,
  Barcode,
  RotateCcw,
  Layers,
  Shirt,
  Flame,
  LayoutGrid,
  BadgePercent,
  Glasses,
  Scissors
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useStore } from '@/context/StoreContext';
import MercadoLivreCuponsModal from './MercadoLivreCuponsModal';
import VintaMocFitGuideModal from './VintaMocFitGuideModal';
import ShirtColorMorphSlide from './ShirtColorMorphSlide';

interface SecretOutletTopProps {
  onSelectCategory: (cat: string) => void;
  activeCategory: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export default function SecretOutletTop({
  onSelectCategory,
  activeCategory,
  searchQuery: externalSearchQuery = '',
  onSearchChange
}: SecretOutletTopProps) {
  const router = useRouter();
  const { products, storeSettings } = useStore();
  const { itemsCount, subtotal, setIsCartOpen, buyNow } = useCart();
  const { favoritesCount, setIsFavoritesOpen } = useFavorites();

  const [searchQuery, setSearchQuery] = useState(externalSearchQuery);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [cuponsModalOpen, setCuponsModalOpen] = useState(false);
  const [fitGuideOpen, setFitGuideOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearchQuery(externalSearchQuery);
  }, [externalSearchQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchFocused(false);
    if (onSearchChange) {
      onSearchChange(searchQuery);
    }
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Secret Outlet Banner Slides (Black Free Day Special & Lookbook GIF Morph)
  const bannerSlides = [
    {
      id: 'banner-black-free-day',
      type: 'standard',
      brand: 'BLACK FREE DAY // OFICIAL',
      ribbonText: 'BLACK FREE',
      badge: 'FRETE GRÁTIS BRASIL',
      title: 'BLACK FREE DAY • ATÉ 70% OFF',
      subtitle: 'Frete 100% grátis sem valor mínimo + 1ª troca grátis. Use o cupom FREEDAY para 15% OFF extra no checkout.',
      pricePrefix: 'Camisetas a partir de',
      price: '59,90',
      oldPrice: '149,90',
      buttonText: 'Aproveitar Black Free Day',
      image: '/images/vintamoc_black_free_day_hero.jpg',
      category: 'promocoes',
      coupon: 'FREEDAY'
    },
    {
      id: 'banner-rapaz-grama-morph',
      type: 'shirt-morph',
      ribbonText: 'GIF LIVE',
      brand: 'VINTAMOC LOOKBOOK',
      category: 'camisetas'
    },
    {
      id: 'banner-outlet-secret',
      type: 'standard',
      brand: 'LIQUIDAÇÃO FINAL // OUTLET',
      ribbonText: 'LEVE 3 PG 2',
      badge: 'GRADE LIMITADA',
      title: 'OUTLET 60% • LEVE 3 PAGUE 2',
      subtitle: 'Compre 3 peças de tiragem final e a de menor valor sai de graça. Estoque final com envio imediato pelos Correios.',
      pricePrefix: 'Peças a partir de',
      price: '79,90',
      oldPrice: '199,90',
      buttonText: 'Acessar Grade Limitada',
      image: '/images/vintamoc_outlet_liquidation_banner.jpg',
      category: 'outlet'
    },
    {
      id: 'banner-moletons-400g',
      type: 'standard',
      brand: 'VINTAMOC HEAVYWEIGHT',
      ribbonText: '400G/M²',
      badge: 'ALGODÃO 3 CABOS',
      title: 'MOLETONS 400G ESTRUTURADOS',
      subtitle: 'Capuz duplo estruturado sem cordão, bolso canguru anatômico e punhos canelados 2x1 em puro algodão pesado.',
      pricePrefix: 'A partir de',
      price: '189,90',
      oldPrice: '329,90',
      buttonText: 'Garantir Moletom',
      image: '/images/vintamoc_hoodie_400g_banner.jpg',
      category: 'moletons'
    },
    {
      id: 'banner-sarja-13oz',
      type: 'standard',
      brand: 'VINTAMOC UTILITY',
      ribbonText: 'SARJA 13OZ',
      badge: 'COSTURA REFORÇADA',
      title: 'CALÇAS & BERMUDAS SARJA',
      subtitle: 'Sarja pesada 13oz pré-encolhida com tingimento reativo e cós elástico com cordão militar.',
      pricePrefix: 'A partir de',
      price: '149,90',
      oldPrice: '259,90',
      buttonText: 'Ver Modelagens',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1800&auto=format&fit=crop&q=90',
      category: 'calcas'
    }
  ];

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchCurrentX, setTouchCurrentX] = useState<number | null>(null);
  const [isMouseDragging, setIsMouseDragging] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % bannerSlides.length);
  }, [bannerSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  }, [bannerSlides.length]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 4500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX !== null) {
      setTouchCurrentX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX !== null && touchCurrentX !== null) {
      const diff = touchStartX - touchCurrentX;
      if (diff > 45) {
        nextSlide();
      } else if (diff < -45) {
        prevSlide();
      }
    }
    setTouchStartX(null);
    setTouchCurrentX(null);
    setIsPaused(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsPaused(true);
    setIsMouseDragging(true);
    setTouchStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMouseDragging && touchStartX !== null) {
      setTouchCurrentX(e.clientX);
    }
  };

  const handleMouseUp = () => {
    if (isMouseDragging && touchStartX !== null && touchCurrentX !== null) {
      const diff = touchStartX - touchCurrentX;
      if (diff > 45) {
        nextSlide();
      } else if (diff < -45) {
        prevSlide();
      }
    }
    setIsMouseDragging(false);
    setTouchStartX(null);
    setTouchCurrentX(null);
    setIsPaused(false);
  };

  const handleSlideSelect = (category: string) => {
    // If it was a substantial drag, don't trigger the click
    if (touchStartX !== null && touchCurrentX !== null && Math.abs(touchStartX - touchCurrentX) > 15) {
      return;
    }
    onSelectCategory(category);
    scrollToCatalog();
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) {
      const topOffset = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-[#EDE6DA] text-[#141210]">
      
      {/* ========================================================
          SECRET OUTLET TOP BAR & HEADER:
          Posicionada acima do carrossel normalmente
          ======================================================== */}
      <div className="w-full">
        {/* ========================================================
            1. SECRET OUTLET TOP NOTIFICATION BAR (BLACK FREE DAY)
            ======================================================== */}
        <div className="bg-[#141210] text-[#EDE6DA] text-[11px] font-sans py-2 px-4 sm:px-8 border-b border-[#B5AA9C]/30">
          <div className="max-w-[1560px] mx-auto flex items-center justify-between">
            
            <div className="text-left font-bold text-xs flex items-center gap-2">
              <span className="hidden sm:inline text-[#B5AA9C]">(38) 99874-5210</span>
              <span className="hidden sm:inline text-neutral-700">|</span>
              <button
                onClick={() => setCuponsModalOpen(true)}
                className="inline-flex items-center gap-1 text-[#C8570F] hover:underline font-mono text-[11px] cursor-pointer"
              >
                <Tag className="w-3 h-3 text-[#C8570F]" />
                <span>CUPOM: FREEDAY</span>
              </button>
            </div>

            {storeSettings?.announcementEnabled !== false && (
              <div className="text-center font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 sm:gap-2 truncate px-2">
                <span className="w-2 h-2 rounded-full bg-[#C8570F] animate-pulse inline-block shrink-0" />
                <span className="text-[#EDE6DA] truncate">
                  {storeSettings?.announcementText || 'FRETE GRÁTIS ACIMA DE R$ 299 • 5% OFF NO PIX OFICIAL'}
                </span>
              </div>
            )}

            <div className="flex items-center gap-3 sm:gap-4 text-xs font-medium shrink-0">
              <button
                onClick={() => setFitGuideOpen(true)}
                className="hidden lg:flex items-center gap-1 text-[#B5AA9C] hover:text-[#EDE6DA] transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Atendimento</span>
              </button>
              <span className="hidden lg:inline text-neutral-600">|</span>
              <Link href="/rastreio" className="text-[#B5AA9C] hover:text-[#EDE6DA] transition-colors">
                Rastrear
              </Link>
              <span className="text-neutral-600">|</span>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-[#C8570F] hover:text-[#EDE6DA] font-mono font-bold transition-colors"
                title="Abrir Painel Administrativo"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            </div>

          </div>
        </div>

        {/* ========================================================
            2. SECRET OUTLET MAIN HEADER (WHITE + ROUNDED PILL SEARCH)
            ======================================================== */}
        <header className="bg-[#EDE6DA]/95 backdrop-blur-md border-b border-[#B5AA9C]/40 transition-all shadow-xs">
          <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
            <div className="flex items-center justify-between gap-4 sm:gap-8">
              
              {/* Logo (Secret Outlet style lettering) */}
              <Link href="/" className="flex items-center gap-2 flex-shrink-0">
                <span className="text-2xl sm:text-3xl font-black tracking-[-0.04em] text-[#141210] uppercase font-sans">
                  VINTAMOC
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#A89F82] uppercase hidden sm:inline font-bold">
                  ATELIER
                </span>
              </Link>

              {/* Secret Outlet Search Bar: FULL ROUNDED PILL */}
              <div ref={searchRef} className="flex-1 max-w-2xl relative hidden md:block">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    placeholder="Olá, o que você procura? (Camisetas, Moletons, Acid Wash...)"
                    value={searchQuery}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSearchQuery(val);
                      if (onSearchChange) onSearchChange(val);
                    }}
                    onFocus={() => setIsSearchFocused(true)}
                    className="w-full bg-white border border-[#B5AA9C]/60 text-[#141210] placeholder-[#B5AA9C] text-xs py-3 pl-5 pr-12 rounded-full focus:outline-none focus:border-[#C8570F] transition-all shadow-2xs"
                  />
                  <button
                    type="submit"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C8570F] hover:text-[#D96516] cursor-pointer"
                    aria-label="Buscar"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>

                {/* Autocomplete Dropdown */}
                {isSearchFocused && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-neutral-200 rounded-xl shadow-2xl z-50 overflow-hidden divide-y divide-neutral-100">
                    <div className="p-3 bg-neutral-50 text-[10px] font-mono text-neutral-500 uppercase font-bold flex justify-between">
                      <span>Produtos recomendados</span>
                      <span className="text-black">visualizar todos os resultados</span>
                    </div>
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setIsSearchFocused(false);
                          router.push(`/produto/${product.slug}`);
                        }}
                        className="p-3 hover:bg-neutral-50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-12 bg-neutral-100 rounded-xs overflow-hidden flex-shrink-0">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-neutral-900 line-clamp-1">{product.name}</h4>
                            <span className="text-[10px] text-neutral-500 uppercase">
                              {product.category} &bull; Tam: {product.sizes.join(', ')}
                            </span>
                          </div>
                        </div>
                        <div className="text-right font-mono">
                          <span className="text-xs font-black text-black">
                            R$ {product.price.toFixed(2).replace('.', ',')}
                          </span>
                          <span className="block text-[9.5px] text-neutral-500">10x sem juros</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Icons (Minha Conta, Heart, Shopping Cart with 0) */}
              <div className="flex items-center gap-4 sm:gap-6 text-neutral-800">
                
                <Link
                  href="/rastreio"
                  className="hidden sm:flex items-center gap-1.5 text-xs font-medium hover:text-black transition-colors"
                >
                  <User className="w-5 h-5 text-neutral-800" />
                  <span>Minha conta</span>
                </Link>

                <button
                  onClick={() => setIsFavoritesOpen(true)}
                  className="relative p-1 text-neutral-800 hover:text-black transition-colors cursor-pointer"
                  aria-label="Favoritos"
                >
                  <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-black text-black' : ''}`} />
                </button>

                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-1 text-neutral-800 hover:text-black transition-colors cursor-pointer flex items-center gap-1"
                  aria-label="Carrinho"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span className="bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemsCount}
                  </span>
                </button>

              </div>

            </div>

            {/* Mobile Search Row (Pill input visible on < md) */}
            <div className="pt-2 pb-1 md:hidden">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Olá, o que você procura? (Camisetas, Moletons...)"
                  value={searchQuery}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchQuery(val);
                    if (onSearchChange) onSearchChange(val);
                  }}
                  className="w-full bg-neutral-100/90 border border-neutral-300 text-neutral-900 placeholder-neutral-400 text-xs py-2.5 pl-4 pr-10 rounded-full focus:outline-none focus:border-black transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-700 hover:text-black cursor-pointer"
                  aria-label="Buscar"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>

          {/* ========================================================
              3. SECRET OUTLET CATEGORY NAV STRIP WITH ICONS & DIVIDERS
              ======================================================== */}
          <div className="border-t border-[#B5AA9C]/30 bg-[#EDE6DA] overflow-x-auto scrollbar-none">
            <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center lg:justify-center divide-x divide-[#B5AA9C]/30 text-xs font-bold uppercase tracking-wider text-[#141210] whitespace-nowrap min-w-max py-0.5">
                
                <button
                  onClick={() => { onSelectCategory('todos'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'todos'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <LayoutGrid className={`w-4 h-4 ${activeCategory === 'todos' ? 'text-[#C8570F]' : 'text-neutral-500'}`} />
                  <span>TODAS AS PEÇAS</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('promocoes'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'promocoes'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <BadgePercent className={`w-4 h-4 ${activeCategory === 'promocoes' ? 'text-[#C8570F]' : 'text-amber-500'}`} />
                  <span>PROMOÇÃO</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('camisetas'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'camisetas'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <Shirt className={`w-4 h-4 ${activeCategory === 'camisetas' ? 'text-[#C8570F]' : 'text-neutral-600'}`} />
                  <span>CAMISETAS 260G</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('moletons'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'moletons'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <Layers className={`w-4 h-4 ${activeCategory === 'moletons' ? 'text-[#C8570F]' : 'text-neutral-600'}`} />
                  <span>MOLETONS 400G</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('calcas'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'calcas'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <Scissors className={`w-4 h-4 ${activeCategory === 'calcas' ? 'text-[#C8570F]' : 'text-neutral-600'}`} />
                  <span>CALÇAS & BERMUDAS</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('jaquetas'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'jaquetas'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <ShieldCheck className={`w-4 h-4 ${activeCategory === 'jaquetas' ? 'text-[#C8570F]' : 'text-neutral-600'}`} />
                  <span>JAQUETAS</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('acessorios'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'acessorios'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <Glasses className={`w-4 h-4 ${activeCategory === 'acessorios' ? 'text-[#C8570F]' : 'text-neutral-600'}`} />
                  <span>ACESSÓRIOS</span>
                </button>

                <button
                  onClick={() => { onSelectCategory('outlet'); scrollToCatalog(); }}
                  className={`px-4 sm:px-5 py-3 flex items-center gap-2 cursor-pointer transition-all ${
                    activeCategory === 'outlet'
                      ? 'bg-[#141210] text-[#EDE6DA] font-black shadow-xs'
                      : 'text-[#141210] hover:text-black hover:bg-[#B5AA9C]/20'
                  }`}
                >
                  <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span>OUTLET 60%</span>
                </button>

              </div>
            </div>
          </div>
        </header>
      </div>

      {/* ========================================================
          4. HERO BANNER CARROSSEL (TAMANHO EXPANDIDO & EDITORIAL)
          ======================================================== */}
      <section
        className="relative w-full bg-neutral-900 text-white overflow-hidden select-none cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => { setIsPaused(false); setIsMouseDragging(false); }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Height: Compact editorial streetwear banner height */}
        <div className="relative w-full h-[340px] sm:h-[380px] md:h-[430px] lg:h-[460px] xl:h-[500px] overflow-hidden">
          
          {/* Orange Vertical ESQUENTA Ribbon */}
          <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-20 md:w-24 bg-[#C8570F] z-20 flex items-center justify-center pointer-events-none shadow-2xl">
            <span className="transform -rotate-90 text-[#EDE6DA] font-black text-xl sm:text-4xl md:text-5xl tracking-tight uppercase whitespace-nowrap font-sans">
              {bannerSlides[currentSlideIndex].ribbonText || 'ESQUENTA'}
            </span>
          </div>

          {/* Carousel Sliding Track */}
          <div
            className="flex transition-transform duration-700 ease-in-out w-full h-full"
            style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
          >
            {bannerSlides.map((slide, idx) => {
              if (slide.type === 'shirt-morph') {
                return (
                  <div
                    key={slide.id}
                    onClick={() => handleSlideSelect(slide.category)}
                    className="w-full flex-shrink-0 relative h-full cursor-pointer overflow-hidden"
                  >
                    <ShirtColorMorphSlide
                      isActiveSlide={currentSlideIndex === idx}
                      onSelectCategory={handleSlideSelect}
                    />
                  </div>
                );
              }

              return (
                <div
                  key={slide.id}
                  onClick={() => handleSlideSelect(slide.category)}
                  className="w-full flex-shrink-0 relative h-full cursor-pointer overflow-hidden"
                >
                  {/* Background Banner Image */}
                  <Image
                    src={slide.image!}
                    alt={slide.title!}
                    fill
                    priority={idx === 0}
                    className="object-cover object-center"
                    unoptimized
                  />

                  {/* High Contrast Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/60 to-black/65" />

                  {/* Slide Content: Left Text + Right Huge Price */}
                  <div className="relative z-10 max-w-[1560px] mx-auto h-full px-4 sm:px-8 pl-16 sm:pl-28 md:pl-32 lg:pl-36 flex flex-col md:flex-row md:items-center justify-center md:justify-between gap-4 sm:gap-10 py-6 sm:py-12">
                    
                    {/* Left Side: Brand, Badge, Title, Subtitle, and Buttons */}
                    <div className="space-y-2 sm:space-y-4 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                        <span className="text-xs sm:text-sm md:text-base font-black uppercase text-white font-sans tracking-wider block">
                          {slide.brand}
                        </span>
                        {slide.badge && (
                          <span className="px-2.5 py-0.5 sm:py-1 rounded-xs bg-[#C8570F]/20 border border-[#C8570F]/40 text-[#C8570F] text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider">
                            {slide.badge}
                          </span>
                        )}
                      </div>

                      <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white font-sans leading-[0.95]">
                        {slide.title}
                      </h1>

                      <p className="text-xs sm:text-base lg:text-lg text-neutral-300 font-sans font-normal leading-relaxed max-w-xl">
                        {slide.subtitle}
                      </p>

                      <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCategory(slide.category);
                            scrollToCatalog();
                          }}
                          className="px-6 sm:px-8 py-2.5 sm:py-3.5 bg-[#C8570F] hover:bg-[#D96516] text-[#EDE6DA] font-black text-xs sm:text-sm md:text-base uppercase tracking-wider rounded-full transition-all shadow-xl flex items-center gap-2 cursor-pointer transform hover:scale-105 active:scale-95"
                        >
                          <span>{slide.buttonText || 'Garantir Peça'}</span>
                          <ArrowRight className="w-4 h-4 text-[#EDE6DA] stroke-[3]" />
                        </button>

                        {slide.coupon && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCuponsModalOpen(true);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3.5 rounded-full bg-black/60 border border-white/25 text-white hover:border-[#C8570F] hover:text-[#C8570F] transition-colors text-xs sm:text-sm font-mono font-bold cursor-pointer backdrop-blur-xs"
                          >
                            <Tag className="w-4 h-4 text-[#C8570F]" />
                            <span>Cupom: {slide.coupon}</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Right Side: Huge Price Callout */}
                    <div className="md:text-right pr-4 sm:pr-10 lg:pr-16 space-y-1 sm:space-y-2">
                      {slide.oldPrice && (
                        <div className="flex items-center md:justify-end gap-1.5 text-xs sm:text-base text-neutral-400 line-through font-mono">
                          <span>De R$ {slide.oldPrice}</span>
                        </div>
                      )}

                      <span className="text-xs sm:text-base font-bold text-neutral-300 block uppercase tracking-wider">
                        {slide.pricePrefix}
                      </span>

                      <div className="flex items-baseline md:justify-end gap-1">
                        <span className="text-2xl sm:text-4xl font-black text-[#C8570F] font-sans">
                          R$
                        </span>
                        <span className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-white font-sans tracking-tighter leading-none">
                          {slide.price!.split(',')[0]}
                        </span>
                        <span className="text-2xl sm:text-4xl font-black text-white font-sans">
                          ,{slide.price!.split(',')[1]}
                        </span>
                      </div>

                      <span className="text-[10px] sm:text-xs md:text-sm font-mono text-neutral-300 block uppercase font-bold tracking-wide">
                        ou 10x sem juros &bull; 5% no Pix
                      </span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Arrow: LEFT */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            className="absolute left-16 sm:left-24 md:left-28 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/75 hover:bg-black text-white hidden sm:flex items-center justify-center transition-all shadow-2xl hover:scale-110 cursor-pointer border border-white/20 backdrop-blur-xs"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Navigation Arrow: RIGHT */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-black/75 hover:bg-black text-white hidden sm:flex items-center justify-center transition-all shadow-2xl hover:scale-110 cursor-pointer border border-white/20 backdrop-blur-xs"
            aria-label="Próximo slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Indicator Dots */}
          <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 z-30 flex items-center justify-center">
            <div className="inline-flex items-center gap-1 sm:gap-2 bg-black/80 px-3.5 py-1.5 sm:py-2 rounded-full border border-white/25 backdrop-blur-md shadow-2xl">
              {bannerSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlideIndex(idx);
                  }}
                  className="p-1 sm:p-1.5 cursor-pointer flex items-center justify-center"
                  aria-label={`Slide ${idx + 1}`}
                >
                  <span
                    className={`block transition-all rounded-full ${
                      currentSlideIndex === idx
                        ? 'w-7 sm:w-10 h-2 sm:h-2.5 bg-[#C8570F] shadow-sm'
                        : 'w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/40 hover:bg-white'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Modals */}
      <MercadoLivreCuponsModal
        isOpen={cuponsModalOpen}
        onClose={() => setCuponsModalOpen(false)}
      />
      <VintaMocFitGuideModal
        isOpen={fitGuideOpen}
        onClose={() => setFitGuideOpen(false)}
      />

    </div>
  );
}