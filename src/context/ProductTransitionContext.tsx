'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';

export interface TransitionProductInfo {
  name: string;
  slug: string;
  category?: string;
  image?: string;
}

interface ProductTransitionContextType {
  isTransitioning: boolean;
  transitionStage: 'idle' | 'streaks' | 'impact' | 'revealed' | 'exit';
  targetProduct: TransitionProductInfo | null;
  navigateToProduct: (product: Product | TransitionProductInfo) => void;
  triggerDemoAnimation: (customProduct?: Partial<TransitionProductInfo>) => void;
  closeTransition: () => void;
}

const ProductTransitionContext = createContext<ProductTransitionContextType | undefined>(undefined);

export function ProductTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'streaks' | 'impact' | 'revealed' | 'exit'>('idle');
  const [targetProduct, setTargetProduct] = useState<TransitionProductInfo | null>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const closeTransition = useCallback(() => {
    clearAllTimers();
    setIsTransitioning(false);
    setTransitionStage('idle');
    setTargetProduct(null);
  }, []);

  const navigateToProduct = useCallback((product: Product | TransitionProductInfo) => {
    clearAllTimers();
    const info: TransitionProductInfo = {
      name: product.name,
      slug: product.slug,
      category: product.category,
      image: 'images' in product && Array.isArray(product.images) ? product.images[0] : (product as any).image
    };

    setTargetProduct(info);
    setIsTransitioning(true);
    setTransitionStage('streaks');

    // Stage 1: Lines converge to center (0 - 260ms)
    const t1 = setTimeout(() => {
      setTransitionStage('impact');
    }, 260);

    // Stage 2: Logo + Loading Symbol revealed at center (380 - 950ms)
    const t2 = setTimeout(() => {
      setTransitionStage('revealed');
    }, 380);

    // Stage 3: Initiate router navigation to dedicated product page
    const t3 = setTimeout(() => {
      router.push(`/produto/${info.slug}`);
    }, 950);

    // Stage 4: Exit curtain smoothly
    const t4 = setTimeout(() => {
      setTransitionStage('exit');
    }, 1300);

    // Stage 5: Finish & reset
    const t5 = setTimeout(() => {
      setIsTransitioning(false);
      setTransitionStage('idle');
      setTargetProduct(null);
    }, 1600);

    timersRef.current = [t1, t2, t3, t4, t5];
  }, [router]);

  const triggerDemoAnimation = useCallback((customProduct?: Partial<TransitionProductInfo>) => {
    const fallback: TransitionProductInfo = {
      name: customProduct?.name || 'Camiseta Heavyweight 260g Acid Wash',
      slug: customProduct?.slug || 'camiseta-oversized-acid-wash-vintage',
      category: customProduct?.category || 'camisetas',
      image: customProduct?.image || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
    };
    navigateToProduct(fallback);
  }, [navigateToProduct]);

  return (
    <ProductTransitionContext.Provider
      value={{
        isTransitioning,
        transitionStage,
        targetProduct,
        navigateToProduct,
        triggerDemoAnimation,
        closeTransition
      }}
    >
      {children}
    </ProductTransitionContext.Provider>
  );
}

export function useProductTransition() {
  const context = useContext(ProductTransitionContext);
  if (!context) {
    throw new Error('useProductTransition must be used within a ProductTransitionProvider');
  }
  return context;
}
