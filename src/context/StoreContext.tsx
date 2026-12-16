'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Order, Coupon, StoreSettings } from '@/types';
import { INITIAL_PRODUCTS } from '@/data/products';

interface StoreContextType {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  storeSettings: StoreSettings;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  reorderProduct: (id: string, direction: 'up' | 'down' | 'top') => void;
  syncBatchStock: (updates: { id: string; stockQuantity: number; lastBlingSync?: string }[]) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateOrder: (orderId: string, updated: Partial<Order>) => void;
  importFromMercadoLivre: (urlOrTitle: string, price: number, category: Product['category']) => void;
  addCoupon: (coupon: Omit<Coupon, 'id' | 'usageCount' | 'createdAt'>) => void;
  toggleCoupon: (id: string) => void;
  deleteCoupon: (id: string) => void;
  updateStoreSettings: (updated: Partial<StoreSettings>) => void;
}

const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'cp-1',
    code: 'VINTA10',
    type: 'percent',
    value: 10,
    minOrderValue: 100,
    active: true,
    usageCount: 14,
    createdAt: '2026-11-01T12:00:00.000Z',
    description: '10% OFF para primeira compra na loja'
  },
  {
    id: 'cp-2',
    code: 'DROP25',
    type: 'fixed',
    value: 25,
    minOrderValue: 200,
    active: true,
    usageCount: 6,
    createdAt: '2026-11-05T15:00:00.000Z',
    description: 'R$ 25 de desconto em pedidos acima de R$ 200'
  }
];

const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: 'VintaMOC',
  slogan: 'Streetwear Autoral & Heavyweight Craftsmanship',
  supportEmail: 'atendimento@vintamoc.com.br',
  whatsappNumber: '5538998745210',
  instagramHandle: '@vintamoc',
  originCep: '39400-000',
  freeShippingThreshold: 299,
  announcementEnabled: true,
  announcementText: 'FRETE GRÁTIS ACIMA DE R$ 299 • 5% OFF NO PIX OFICIAL',
  pixDiscountPercent: 5,
  homeSections: [
    {
      id: 'catalog_grid',
      label: 'Esteira Principal: Catálogo & Destaque Editorial',
      description: 'Filtros por categoria/tamanho, peça flagship em destaque e grade completa de produtos.',
      enabled: true
    },
    {
      id: 'look_bundle',
      label: 'Esteira Combo: Monte o Look Completo (10% OFF)',
      description: 'Vitrine de combinação de peças com desconto automático no conjunto.',
      enabled: true
    },
    {
      id: 'benefits_bar',
      label: 'Faixa de Benefícios & Frete Expresso',
      description: 'Ícones de confiança, envio rápido, parcelamento sem juros e desconto Pix.',
      enabled: true
    },
    {
      id: 'customer_reviews',
      label: 'Esteira de Avaliações Verificadas (4.9/5)',
      description: 'Depoimentos reais e prova social de clientes da VintaMOC.',
      enabled: true
    }
  ]
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_ORDERS: Order[] = [
  {
    id: 'VMC-8491',
    createdAt: '2026-11-04T16:00:00.000Z',
    customerName: 'Gabriel Siqueira',
    customerEmail: 'gabriel.siqueira@email.com',
    customerPhone: '(11) 98765-4321',
    customerCpf: '123.456.789-00',
    shippingAddress: {
      cep: '01310-100',
      street: 'Avenida Paulista',
      number: '1000',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP'
    },
    items: [
      {
        productId: 'vm-001',
        productName: 'Camiseta Heavyweight Oversized Acid Wash',
        price: 119.90,
        quantity: 2,
        size: 'G',
        color: 'Grafite Estonado',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 239.80,
    shippingCost: 0,
    discount: 11.99,
    total: 227.81,
    paymentMethod: 'pix',
    status: 'em_separacao'
  },
  {
    id: 'VMC-8488',
    createdAt: '2026-11-04T10:00:00.000Z',
    customerName: 'Beatriz Vasconcelos',
    customerEmail: 'bia.vasc@email.com',
    customerPhone: '(31) 99876-1234',
    customerCpf: '234.567.890-11',
    shippingAddress: {
      cep: '30130-110',
      street: 'Rua da Bahia',
      number: '1240',
      neighborhood: 'Lourdes',
      city: 'Belo Horizonte',
      state: 'MG'
    },
    items: [
      {
        productId: 'vm-002',
        productName: 'Moletom Canguru Heavyweight Boxy Cut',
        price: 249.90,
        quantity: 1,
        size: 'M',
        color: 'All Black',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 249.90,
    shippingCost: 0,
    discount: 0,
    total: 249.90,
    paymentMethod: 'credit_card',
    status: 'enviado'
  }
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(DEFAULT_STORE_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('vintamoc_products_v4');
      if (savedProducts) {
        const parsed: Product[] = JSON.parse(savedProducts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Preserva exatamente a ordem personalizada salva pelo Admin
          const initialMap = new Map<string, Product>(INITIAL_PRODUCTS.map((p) => [p.id, p]));
          const ordered: Product[] = parsed.map((p) => ({
            ...(initialMap.get(p.id) || ({} as Product)),
            ...p
          }));
          setProducts(ordered);
        } else {
          setProducts(INITIAL_PRODUCTS);
        }
      } else {
        setProducts(INITIAL_PRODUCTS);
        localStorage.setItem('vintamoc_products_v4', JSON.stringify(INITIAL_PRODUCTS));
      }
      const savedOrders = localStorage.getItem('vintamoc_orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      }
      const savedCoupons = localStorage.getItem('vintamoc_coupons');
      if (savedCoupons) {
        setCoupons(JSON.parse(savedCoupons));
      }
      const savedSettings = localStorage.getItem('vintamoc_store_settings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setStoreSettings({
          ...DEFAULT_STORE_SETTINGS,
          ...parsedSettings,
          homeSections:
            Array.isArray(parsedSettings.homeSections) && parsedSettings.homeSections.length > 0
              ? parsedSettings.homeSections
              : DEFAULT_STORE_SETTINGS.homeSections
        });
      }
    } catch {
      setProducts(INITIAL_PRODUCTS);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('vintamoc_products_v4', JSON.stringify(products));
      } catch (err) {
        console.error(err);
      }
    }
  }, [products, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('vintamoc_orders', JSON.stringify(orders));
      } catch (err) {
        console.error(err);
      }
    }
  }, [orders, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('vintamoc_coupons', JSON.stringify(coupons));
      } catch (err) {
        console.error(err);
      }
    }
  }, [coupons, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('vintamoc_store_settings', JSON.stringify(storeSettings));
      } catch (err) {
        console.error(err);
      }
    }
  }, [storeSettings, isLoaded]);

  const addProduct = (newProd: Omit<Product, 'id'>) => {
    const id = `vm-${Date.now().toString().slice(-4)}`;
    const product: Product = { ...newProd, id };
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const reorderProduct = (id: string, direction: 'up' | 'down' | 'top') => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx === -1) return prev;
      const next = [...prev];
      if (direction === 'top') {
        if (idx === 0) return prev;
        const [item] = next.splice(idx, 1);
        return [item, ...next];
      }
      if (direction === 'up' && idx > 0) {
        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
        return next;
      }
      if (direction === 'down' && idx < next.length - 1) {
        [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
        return next;
      }
      return prev;
    });
  };

  const syncBatchStock = (updates: { id: string; stockQuantity: number; lastBlingSync?: string }[]) => {
    const updateMap = new Map(updates.map(u => [u.id, u]));
    setProducts((prev) =>
      prev.map((item) => {
        const match = updateMap.get(item.id);
        if (match) {
          return {
            ...item,
            stockQuantity: match.stockQuantity,
            inStock: match.stockQuantity > 0,
            lastBlingSync: match.lastBlingSync || new Date().toISOString()
          };
        }
        return item;
      })
    );
  };

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
  };

  const updateOrder = (orderId: string, updated: Partial<Order>) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, ...updated } : ord))
    );
  };

  const importFromMercadoLivre = (
    urlOrTitle: string,
    price: number,
    category: Product['category']
  ) => {
    const slug = urlOrTitle
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const newProd: Product = {
      id: `vm-ml-${Date.now().toString().slice(-4)}`,
      slug: slug || `anuncio-ml-${Date.now()}`,
      name: urlOrTitle.length > 5 ? urlOrTitle : 'Peça Vintage Importada Mercado Livre',
      category: category || 'camisetas',
      price: price > 0 ? price : 119.9,
      originalPrice: (price > 0 ? price : 119.9) * 1.25,
      rating: 5.0,
      reviewsCount: 42,
      images: [
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80'
      ],
      sizes: ['P', 'M', 'G', 'GG'],
      colors: [{ name: 'Preto Clássico', hex: '#161616' }],
      description: 'Item importado diretamente do catálogo da loja VintaMOC no Mercado Livre. Alta durabilidade, conforto e modelagem exclusiva.',
      details: [
        'Sincronizado do catálogo Mercado Livre',
        'Garantia oficial VintaMOC',
        'Envio rápido e rastreado'
      ],
      material: '100% Algodão Streetwear',
      inStock: true,
      stockQuantity: 25,
      isNew: true,
      isBestSeller: false,
      mercadoLivreUrl: 'https://www.mercadolivre.com.br',
      mercadoLivreSales: 150
    };

    setProducts((prev) => [newProd, ...prev]);
  };

  const addCoupon = (newCoupon: Omit<Coupon, 'id' | 'usageCount' | 'createdAt'>) => {
    const coupon: Coupon = {
      ...newCoupon,
      id: `cp-${Date.now().toString(36)}`,
      code: newCoupon.code.toUpperCase().replace(/\s+/g, ''),
      usageCount: 0,
      createdAt: new Date().toISOString()
    };
    setCoupons((prev) => [coupon, ...prev]);
  };

  const toggleCoupon = (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const updateStoreSettings = (updated: Partial<StoreSettings>) => {
    setStoreSettings((prev) => ({ ...prev, ...updated }));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        coupons,
        storeSettings,
        addProduct,
        updateProduct,
        deleteProduct,
        reorderProduct,
        syncBatchStock,
        addOrder,
        updateOrderStatus,
        updateOrder,
        importFromMercadoLivre,
        addCoupon,
        toggleCoupon,
        deleteCoupon,
        updateStoreSettings
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
