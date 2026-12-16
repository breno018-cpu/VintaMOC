export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'camisetas' | 'moletons' | 'calcas' | 'jaquetas' | 'acessorios';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  sizes: ('PP' | 'P' | 'M' | 'G' | 'GG' | 'XG')[];
  colors: { name: string; hex: string }[];
  description: string;
  details: string[];
  material: string;
  inStock: boolean;
  stockQuantity: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  mercadoLivreUrl?: string;
  mercadoLivreSales?: number;
  sku?: string;
  blingId?: string;
  lastBlingSync?: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
  sku?: string;
}

export type CryptoCurrency = 'USDT' | 'BTC' | 'ETH' | 'SOL';

export interface CryptoInvoice {
  invoiceId: string;
  orderId: string;
  currency: CryptoCurrency;
  network: string;
  amountBrl: number;
  amountCrypto: number;
  exchangeRateBrl: number;
  merchantWallet: string;
  paymentUri: string;
  qrCodeUrl?: string;
  status: 'pendente' | 'detectado' | 'confirmado' | 'expirado';
  txHash?: string;
  expiresAt: string;
  createdAt: string;
  confirmedAt?: string;
}

export type PixCryptoStage =
  | 'aguardando_pix'
  | 'pix_recebido'
  | 'convertendo_cripto'
  | 'enviando_carteira'
  | 'liquidado';

export interface PixCryptoSettlement {
  settlementId: string;
  orderId: string;
  amountBrl: number;
  pixBrCode: string;
  pixQrCodeUrl?: string;
  pixEndToEndId?: string;
  pixPaidAt?: string;
  targetCurrency: CryptoCurrency;
  targetNetwork: string;
  merchantWallet: string;
  exchangeRateBrl: number;
  spreadPercent: number;
  netAmountCrypto: number;
  swapOrderId?: string;
  txHash?: string;
  explorerUrl?: string;
  stage: PixCryptoStage;
  createdAt: string;
  expiresAt: string;
  settledAt?: string;
}

export interface PixCryptoTreasuryConfig {
  enabled: boolean;
  targetCurrency: CryptoCurrency;
  merchantWallet: string;
  liquidityProvider: 'binance_otc' | 'transfero' | 'mercado_bitcoin' | 'nativo_simulado';
  autoWithdrawOnChain: boolean;
  spreadPercent: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCpf: string;
  shippingAddress: {
    cep: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
  };
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  paymentMethod: 'pix' | 'credit_card' | 'mercadopago' | 'whatsapp' | 'crypto';
  status: 'pendente' | 'pago' | 'em_separacao' | 'enviado' | 'entregue';
  trackingCode?: string;
  blingOrderId?: string;
  blingSynced?: boolean;
  blingSyncedAt?: string;
  cryptoDetails?: {
    currency: CryptoCurrency;
    network: string;
    amountCrypto: number;
    amountBrl: number;
    exchangeRateBrl: number;
    walletAddress: string;
    txHash?: string;
    blockchainStatus: 'pendente' | 'detectado' | 'confirmado' | 'expirado';
    confirmedAt?: string;
    invoiceId?: string;
  };
  pixCryptoSettlement?: PixCryptoSettlement;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrderValue: number;
  active: boolean;
  usageCount: number;
  createdAt: string;
  description?: string;
}

export interface HomeSectionConfig {
  id: 'catalog_grid' | 'look_bundle' | 'benefits_bar' | 'customer_reviews';
  label: string;
  description: string;
  enabled: boolean;
}

export interface StoreSettings {
  storeName: string;
  slogan: string;
  supportEmail: string;
  whatsappNumber: string;
  instagramHandle: string;
  originCep: string;
  freeShippingThreshold: number;
  announcementEnabled: boolean;
  announcementText: string;
  pixDiscountPercent: number;
  homeSections: HomeSectionConfig[];
}
