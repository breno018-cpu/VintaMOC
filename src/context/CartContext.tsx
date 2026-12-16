'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product, CartItem } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number, openDrawer?: boolean) => void;
  buyNow: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  coupon: string;
  discountRate: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  subtotal: number;
  shippingCost: number;
  customShippingCost: number | null;
  setCustomShippingCost: (cost: number | null) => void;
  selectedShippingService: 'pac' | 'sedex' | 'express_local';
  setSelectedShippingService: (service: 'pac' | 'sedex' | 'express_local') => void;
  discountAmount: number;
  total: number;
  itemsCount: number;
  estimatedWeightKg: number;
  freeShippingProgress: number;
  amountNeededForFreeShipping: number;
  appliedCep: string;
  setAppliedCep: (cep: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 199.0;
const STANDARD_SHIPPING_FLAT = 24.9;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [coupon, setCoupon] = useState<string>('');
  const [discountRate, setDiscountRate] = useState<number>(0);
  const [appliedCep, setAppliedCep] = useState<string>('');
  const [customShippingCost, setCustomShippingCost] = useState<number | null>(null);
  const [selectedShippingService, setSelectedShippingService] = useState<'pac' | 'sedex' | 'express_local'>('pac');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('vintamoc_cart');
      if (stored) {
        setItems(JSON.parse(stored));
      }
      const savedCoupon = localStorage.getItem('vintamoc_coupon');
      if (savedCoupon) {
        const parsed = JSON.parse(savedCoupon);
        setCoupon(parsed.code);
        setDiscountRate(parsed.rate);
      }
      const savedCep = localStorage.getItem('vintamoc_cep');
      if (savedCep) {
        setAppliedCep(savedCep);
      }
    } catch {
      // ignore
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('vintamoc_cart', JSON.stringify(items));
      } catch (err) {
        console.error(err);
      }
    }
  }, [items, isLoaded]);

  const addToCart = (product: Product, size: string, color: string, quantity = 1, openDrawer = true) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity
        };
        return next;
      }

      return [...prev, { product, selectedSize: size, selectedColor: color, quantity }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const buyNow = (product: Product, size: string, color: string, quantity = 1) => {
    setIsCartOpen(false);
    addToCart(product, size, color, quantity, false);
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.product.id === productId && i.selectedSize === size && i.selectedColor === color)
      )
    );
  };

  const updateQuantity = (productId: string, size: string, color: string, delta: number) => {
    setItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size && item.selectedColor === color) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setItems([]);
    setCustomShippingCost(null);
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const currentSubtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    // 1. Verifica primeiro os cupons dinâmicos criados no Painel Admin (/admin)
    try {
      const savedAdminCoupons = localStorage.getItem('vintamoc_coupons');
      if (savedAdminCoupons) {
        const list = JSON.parse(savedAdminCoupons) as {
          code: string;
          type: 'percent' | 'fixed';
          value: number;
          minOrderValue: number;
          active: boolean;
        }[];
        const match = list.find((c) => c.code.toUpperCase() === clean && c.active);
        if (match) {
          if (currentSubtotal < match.minOrderValue) {
            return {
              success: false,
              message: `Pedido mínimo de R$ ${match.minOrderValue.toFixed(2).replace('.', ',')} para usar o cupom ${match.code}.`
            };
          }
          const rate =
            match.type === 'percent'
              ? Math.min(0.9, match.value / 100)
              : currentSubtotal > 0
              ? Math.min(0.9, match.value / currentSubtotal)
              : 0;
          setCoupon(match.code);
          setDiscountRate(rate);
          localStorage.setItem('vintamoc_coupon', JSON.stringify({ code: match.code, rate }));
          return {
            success: true,
            message:
              match.type === 'percent'
                ? `Cupom ${match.code}: ${match.value}% OFF aplicado com sucesso!`
                : `Cupom ${match.code}: R$ ${match.value.toFixed(2).replace('.', ',')} OFF aplicado!`
          };
        }
      }
    } catch {
      // fallback para cupons padrão
    }

    if (clean === 'FREEDAY' || clean === 'BLACKFREE' || clean === 'BLACKFREEDAY') {
      setCoupon(clean);
      setDiscountRate(0.15);
      localStorage.setItem('vintamoc_coupon', JSON.stringify({ code: clean, rate: 0.15 }));
      return { success: true, message: 'Cupom BLACK FREE DAY: 15% OFF EXTRA + FRETE GRÁTIS ativado!' };
    }
    if (clean === 'VINTA10' || clean === 'PRIMEIRACOMPRA') {
      setCoupon(clean);
      setDiscountRate(0.1);
      localStorage.setItem('vintamoc_coupon', JSON.stringify({ code: clean, rate: 0.1 }));
      return { success: true, message: 'Cupom de 10% OFF aplicado com sucesso!' };
    }
    if (clean === 'VINTA15' || clean === 'APP15') {
      setCoupon(clean);
      setDiscountRate(0.15);
      localStorage.setItem('vintamoc_coupon', JSON.stringify({ code: clean, rate: 0.15 }));
      return { success: true, message: 'Cupom de 15% OFF VIP aplicado!' };
    }
    return { success: false, message: 'Cupom inválido ou expirado.' };
  };

  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [items]);

  const itemsCount = useMemo(() => {
    return items.reduce((acc, item) => acc + item.quantity, 0);
  }, [items]);

  const estimatedWeightKg = useMemo(() => {
    let weight = 0.1; // box weight
    items.forEach((item) => {
      const cat = item.product.category?.toLowerCase() || '';
      if (cat.includes('moletom')) weight += 0.65 * item.quantity;
      else if (cat.includes('calca')) weight += 0.5 * item.quantity;
      else if (cat.includes('jaqueta')) weight += 0.8 * item.quantity;
      else if (cat.includes('acessorio')) weight += 0.15 * item.quantity;
      else weight += 0.32 * item.quantity;
    });
    return Math.max(0.35, Math.round(weight * 100) / 100);
  }, [items]);

  const shippingCost = useMemo(() => {
    if (items.length === 0) return 0;
    // Coupon gives free shipping
    if (coupon === 'FREEDAY' || coupon === 'BLACKFREE' || coupon === 'BLACKFREEDAY') return 0;
    
    // Explicit selection overrides flat
    if (customShippingCost !== null) {
      return customShippingCost;
    }

    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
    return STANDARD_SHIPPING_FLAT;
  }, [subtotal, items, coupon, customShippingCost]);

  const discountAmount = useMemo(() => {
    return subtotal * discountRate;
  }, [subtotal, discountRate]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + shippingCost);
  }, [subtotal, discountAmount, shippingCost]);

  const freeShippingProgress = useMemo(() => {
    return Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  }, [subtotal]);

  const amountNeededForFreeShipping = useMemo(() => {
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  }, [subtotal]);

  const handleSetAppliedCep = (cep: string) => {
    setAppliedCep(cep);
    try {
      localStorage.setItem('vintamoc_cep', cep);
    } catch {
      // ignore
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        buyNow,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        coupon,
        discountRate,
        applyCoupon,
        subtotal,
        shippingCost,
        customShippingCost,
        setCustomShippingCost,
        selectedShippingService,
        setSelectedShippingService,
        discountAmount,
        total,
        itemsCount,
        estimatedWeightKg,
        freeShippingProgress,
        amountNeededForFreeShipping,
        appliedCep,
        setAppliedCep: handleSetAppliedCep
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
