'use client';

import React, { useState } from 'react';
import SecretOutletTop from '@/components/SecretOutletTop';
import AramisCatalogSection from '@/components/AramisCatalogSection';
import SecretOutletBenefitsBar from '@/components/SecretOutletBenefitsBar';
import VintaMocLookBundleSection from '@/components/VintaMocLookBundleSection';
import VintaMocCustomerReviews from '@/components/VintaMocCustomerReviews';
import TacoBottomFooter from '@/components/TacoBottomFooter';
import MercadoLivreProductModal from '@/components/MercadoLivreProductModal';
import CartDrawer from '@/components/CartDrawer';
import FavoritesDrawer from '@/components/FavoritesDrawer';
import VintaMocWhatsAppFloat from '@/components/VintaMocWhatsAppFloat';
import VintaMocRecentSalesToast from '@/components/VintaMocRecentSalesToast';
import VintaMocMobileBottomNav from '@/components/VintaMocMobileBottomNav';
import { useStore } from '@/context/StoreContext';
import { Product } from '@/types';

export default function HomePage() {
  const { products, storeSettings } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedSize, setSelectedSize] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    // Se o tamanho atual não existir na nova categoria, reseta o tamanho para 'todos'
    if (selectedSize !== 'todos') {
      const hasSizeInNewCat = products.some((p) => {
        const matchesCategory =
          cat === 'todos' ||
          (cat === 'promocoes'
            ? p.originalPrice && p.originalPrice > p.price
            : cat === 'outlet'
            ? p.originalPrice && (p.originalPrice - p.price) / p.originalPrice >= 0.2
            : p.category === cat);
        return matchesCategory && p.sizes.includes(selectedSize as any);
      });
      if (!hasSizeInNewCat) {
        setSelectedSize('todos');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#EDE6DA] bg-grain text-[#141210] flex flex-col justify-between font-sans selection:bg-[#C8570F] selection:text-[#EDE6DA]">
      
      {/* ========================================================
          1. PARTE DE CIMA COMPLETA: SECRET OUTLET
          (Topbar preta, Header com busca em tempo real e pill rounded,
          Menu de categorias com separadores e ícones, Carrossel de Banners
          com ribbon verde neon ESQUENTA)
          ======================================================== */}
      <SecretOutletTop
        onSelectCategory={handleSelectCategory}
        activeCategory={selectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* ========================================================
          2. CATÁLOGO & VITRINE: ARAMIS
          (DIRETAMENTE ABAIXO DO CARROSSEL! Sem abas separadas,
          com tabs wf-vitrine, filtro de tamanho Secret Outlet,
          cards amplos e encorpados, proporção equilibrada,
          troca de foto no hover, flag VINTAMOC, badge de desconto,
          10x sem juros, desconto Pix 5% e compra rápida)
          ======================================================== */}
      <main className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-12">
        {(storeSettings.homeSections || []).map((section) => {
          if (!section.enabled) return null;

          if (section.id === 'catalog_grid') {
            return (
              <AramisCatalogSection
                key="catalog_grid"
                products={products}
                onQuickView={handleQuickView}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
              />
            );
          }

          if (section.id === 'look_bundle') {
            return <VintaMocLookBundleSection key="look_bundle" products={products} />;
          }

          if (section.id === 'benefits_bar') {
            return <SecretOutletBenefitsBar key="benefits_bar" />;
          }

          if (section.id === 'customer_reviews') {
            return <VintaMocCustomerReviews key="customer_reviews" />;
          }

          return null;
        })}
      </main>

      {/* ========================================================
          3. PARTE DE BAIXO & RODAPÉ: TACO
          (Barra de benefícios pre-footer, newsletter minimalista,
          download do app com QR code, colunas institucionais, lettering gigante)
          ======================================================== */}
      <TacoBottomFooter />

      {/* Drawers e Widgets Globais */}
      <CartDrawer />
      <FavoritesDrawer />
      <VintaMocWhatsAppFloat />
      <VintaMocRecentSalesToast />
      <VintaMocMobileBottomNav />

      {/* Modal Técnico do Produto */}
      <MercadoLivreProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}