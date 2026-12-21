/**
 * VintaMOC Production Database Service (Dual-Mode)
 *
 * - Modo Nuvem (Produção): Quando SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY estão definidos,
 *   lê e grava diretamente no PostgreSQL do Supabase via REST API (PostgREST).
 * - Modo Servidor Local (Fallback): Persiste em disco no servidor (data/vintamoc-db.json),
 *   garantindo que edições feitas no /admin reflitam para todos os dispositivos conectados.
 */

import { readFile, writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { Product, Order, Coupon, StoreSettings } from '@/types';
import { INITIAL_PRODUCTS } from '@/data/products';

export interface StoreSnapshot {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  storeSettings: StoreSettings;
  updatedAt: string;
}

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'vintamoc-db.json');

export const DEFAULT_COUPONS: Coupon[] = [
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

export const DEFAULT_SETTINGS: StoreSettings = {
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
      description: 'Filtros por categoria/tamanho, peça destaque e grade completa de produtos.',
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

export const DEFAULT_ORDERS: Order[] = [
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
        price: 119.9,
        quantity: 2,
        size: 'G',
        color: 'Grafite Estonado',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 239.8,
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
        price: 249.9,
        quantity: 1,
        size: 'M',
        color: 'All Black',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
      }
    ],
    subtotal: 249.9,
    shippingCost: 0,
    discount: 0,
    total: 249.9,
    paymentMethod: 'credit_card',
    status: 'enviado'
  }
];

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function supabaseHeaders(): HeadersInit {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
    Prefer: 'resolution=merge-duplicates,return=minimal'
  };
}

function getDefaultSnapshot(): StoreSnapshot {
  return {
    products: INITIAL_PRODUCTS,
    orders: DEFAULT_ORDERS,
    coupons: DEFAULT_COUPONS,
    storeSettings: DEFAULT_SETTINGS,
    updatedAt: new Date().toISOString()
  };
}

async function readLocalDb(): Promise<StoreSnapshot> {
  try {
    const raw = await readFile(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreSnapshot>;
    return {
      products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : INITIAL_PRODUCTS,
      orders: Array.isArray(parsed.orders) ? parsed.orders : DEFAULT_ORDERS,
      coupons: Array.isArray(parsed.coupons) ? parsed.coupons : DEFAULT_COUPONS,
      storeSettings: parsed.storeSettings
        ? {
            ...DEFAULT_SETTINGS,
            ...parsed.storeSettings,
            homeSections:
              Array.isArray(parsed.storeSettings.homeSections) && parsed.storeSettings.homeSections.length > 0
                ? parsed.storeSettings.homeSections
                : DEFAULT_SETTINGS.homeSections
          }
        : DEFAULT_SETTINGS,
      updatedAt: parsed.updatedAt || new Date().toISOString()
    };
  } catch {
    const initial = getDefaultSnapshot();
    await writeLocalDb(initial);
    return initial;
  }
}

async function writeLocalDb(snapshot: StoreSnapshot): Promise<void> {
  try {
    await mkdir(DB_DIR, { recursive: true });
    await writeFile(DB_FILE, JSON.stringify(snapshot, null, 2), 'utf8');
  } catch (err) {
    console.warn('[DatabaseService] Aviso ao gravar arquivo local (ambiente read-only?):', err);
  }
}

/**
 * Lê o snapshot completo da loja (Supabase se configurado, senão banco local JSON)
 */
export async function readStoreSnapshot(): Promise<{ snapshot: StoreSnapshot; backend: 'supabase' | 'local_json' }> {
  if (isSupabaseConfigured()) {
    try {
      const base = process.env.SUPABASE_URL!.replace(/\/$/, '');
      const headers = supabaseHeaders();

      const res = await fetch(`${base}/rest/v1/store_settings?id=eq.snapshot&select=data,updated_at`, {
        headers,
        cache: 'no-store'
      });

      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0 && rows[0]?.data) {
          const data = rows[0].data as Partial<StoreSnapshot>;
          return {
            backend: 'supabase',
            snapshot: {
              products: Array.isArray(data.products) && data.products.length > 0 ? data.products : INITIAL_PRODUCTS,
              orders: Array.isArray(data.orders) ? data.orders : DEFAULT_ORDERS,
              coupons: Array.isArray(data.coupons) ? data.coupons : DEFAULT_COUPONS,
              storeSettings: data.storeSettings
                ? { ...DEFAULT_SETTINGS, ...data.storeSettings }
                : DEFAULT_SETTINGS,
              updatedAt: rows[0].updated_at || new Date().toISOString()
            }
          };
        }
      }
    } catch (err) {
      console.warn('[DatabaseService] Falha ao consultar Supabase, usando fallback local:', err);
    }
  }

  const local = await readLocalDb();
  return { snapshot: local, backend: isSupabaseConfigured() ? 'supabase' : 'local_json' };
}

/**
 * Salva atualizações parciais ou completas no banco (Supabase ou JSON local)
 */
export async function saveStorePatch(patch: Partial<StoreSnapshot>): Promise<{
  snapshot: StoreSnapshot;
  backend: 'supabase' | 'local_json';
}> {
  const { snapshot: current } = await readStoreSnapshot();
  const next: StoreSnapshot = {
    products: patch.products ?? current.products,
    orders: patch.orders ?? current.orders,
    coupons: patch.coupons ?? current.coupons,
    storeSettings: patch.storeSettings ?? current.storeSettings,
    updatedAt: new Date().toISOString()
  };

  if (isSupabaseConfigured()) {
    try {
      const base = process.env.SUPABASE_URL!.replace(/\/$/, '');
      const res = await fetch(`${base}/rest/v1/store_settings`, {
        method: 'POST',
        headers: supabaseHeaders(),
        body: JSON.stringify({
          id: 'snapshot',
          data: next,
          updated_at: next.updatedAt
        })
      });

      if (res.ok) {
        return { snapshot: next, backend: 'supabase' };
      }
    } catch (err) {
      console.warn('[DatabaseService] Falha ao gravar no Supabase, usando fallback local:', err);
    }
  }

  await writeLocalDb(next);
  return { snapshot: next, backend: 'local_json' };
}

/**
 * Adiciona um pedido novo (usado pelo checkout público sem exigir login admin)
 */
export async function appendOrderToDb(order: Order): Promise<{
  orders: Order[];
  backend: 'supabase' | 'local_json';
}> {
  const { snapshot } = await readStoreSnapshot();
  const exists = snapshot.orders.some((o) => o.id === order.id);
  const nextOrders = exists
    ? snapshot.orders.map((o) => (o.id === order.id ? { ...o, ...order } : o))
    : [order, ...snapshot.orders];

  const saved = await saveStorePatch({ orders: nextOrders });
  return { orders: saved.snapshot.orders, backend: saved.backend };
}

/**
 * Faz upload de imagem para o Supabase Storage quando configurado
 */
export async function uploadImageToSupabaseStorage(params: {
  filename: string;
  buffer: Buffer;
  contentType: string;
}): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const base = process.env.SUPABASE_URL!.replace(/\/$/, '');
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'product-images';
    const uploadUrl = `${base}/storage/v1/object/${bucket}/${params.filename}`;

    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': params.contentType,
        'x-upsert': 'true'
      },
      body: new Uint8Array(params.buffer)
    });

    if (!res.ok) return null;

    return `${base}/storage/v1/object/public/${bucket}/${params.filename}`;
  } catch (err) {
    console.warn('[DatabaseService] Erro no upload Supabase Storage:', err);
    return null;
  }
}
