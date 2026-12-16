/**
 * VintaMOC Native Crypto Payment Gateway Service
 * 
 * Gerencia cotações em tempo real, geração de faturas on-chain,
 * endereços multi-chain (USDT, BTC, ETH, SOL) e conciliação de pagamentos.
 */

import { CryptoCurrency, CryptoInvoice } from '@/types';

export interface CryptoNetworkInfo {
  id: CryptoCurrency;
  name: string;
  symbol: string;
  network: string;
  decimals: number;
  explorerUrl: string;
  defaultWallet: string;
  icon: string;
  discountRate: number; // 5% de desconto para pagamentos em Cripto
}

export const CRYPTO_NETWORKS: Record<CryptoCurrency, CryptoNetworkInfo> = {
  USDT: {
    id: 'USDT',
    name: 'Tether USD',
    symbol: 'USDT',
    network: 'Polygon (Taxa < R$ 0,10)',
    decimals: 2,
    explorerUrl: 'https://polygonscan.com/tx/',
    defaultWallet: process.env.CRYPTO_WALLET_USDT || '0x71C568249F5A48F965Ea3B770281F0E6a5A4B296',
    icon: 'usdt',
    discountRate: 0.05
  },
  BTC: {
    id: 'BTC',
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'Bitcoin Native SegWit',
    decimals: 8,
    explorerUrl: 'https://mempool.space/tx/',
    defaultWallet: process.env.CRYPTO_WALLET_BTC || 'bc1q9v7m0cv1ntam0cst0ckm0ntescl4r0smg92x',
    icon: 'btc',
    discountRate: 0.05
  },
  ETH: {
    id: 'ETH',
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'Ethereum / Arbitrum One',
    decimals: 6,
    explorerUrl: 'https://etherscan.io/tx/',
    defaultWallet: process.env.CRYPTO_WALLET_ETH || '0x71C568249F5A48F965Ea3B770281F0E6a5A4B296',
    icon: 'eth',
    discountRate: 0.05
  },
  SOL: {
    id: 'SOL',
    name: 'Solana',
    symbol: 'SOL',
    network: 'Solana Mainnet (Ultra-rápido)',
    decimals: 4,
    explorerUrl: 'https://solscan.io/tx/',
    defaultWallet: process.env.CRYPTO_WALLET_SOL || 'V1NTAM0C9xK4kP7pD9mGzQ2wRsE8tYuVwX1zAbCdEfGh',
    icon: 'sol',
    discountRate: 0.05
  }
};

// Cotações base de segurança (fallback caso a API externa tenha rate-limit)
const FALLBACK_PRICES_BRL: Record<CryptoCurrency, number> = {
  USDT: 5.82,
  BTC: 540000.0,
  ETH: 19500.0,
  SOL: 1120.0
};

// Cache de cotações em memória (TTL: 60 segundos)
let cachedPrices: { timestamp: number; rates: Record<CryptoCurrency, number> } = {
  timestamp: 0,
  rates: FALLBACK_PRICES_BRL
};

// In-memory invoice ledger para verificação de transações
const INVOICE_STORE: Map<string, CryptoInvoice> = new Map();

/**
 * Obtém cotações em tempo real em BRL para as moedas suportadas
 */
export async function getLiveCryptoRates(): Promise<Record<CryptoCurrency, number>> {
  const now = Date.now();
  if (now - cachedPrices.timestamp < 60_000) {
    return cachedPrices.rates;
  }

  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=tether,bitcoin,ethereum,solana&vs_currencies=brl',
      { next: { revalidate: 60 } }
    );

    if (res.ok) {
      const data = await res.json();
      const updatedRates: Record<CryptoCurrency, number> = {
        USDT: data.tether?.brl || FALLBACK_PRICES_BRL.USDT,
        BTC: data.bitcoin?.brl || FALLBACK_PRICES_BRL.BTC,
        ETH: data.ethereum?.brl || FALLBACK_PRICES_BRL.ETH,
        SOL: data.solana?.brl || FALLBACK_PRICES_BRL.SOL
      };
      cachedPrices = { timestamp: now, rates: updatedRates };
      return updatedRates;
    }
  } catch (err) {
    console.warn('[CryptoGateway] Falha ao consultar CoinGecko, usando cotações de contingência:', err);
  }

  return cachedPrices.rates;
}

/**
 * Cria uma cobrança/fatura cripto nativa para um pedido
 */
export async function createCryptoInvoice(params: {
  orderId: string;
  amountBrl: number;
  currency: CryptoCurrency;
  customWallet?: string;
}): Promise<CryptoInvoice> {
  const rates = await getLiveCryptoRates();
  const rateBrl = rates[params.currency] || FALLBACK_PRICES_BRL[params.currency];
  const network = CRYPTO_NETWORKS[params.currency];

  // Aplica o desconto de 5% de incentivo Web3
  const discountedAmountBrl = params.amountBrl * (1 - network.discountRate);

  // Calcula a quantidade de cripto com as casas decimais corretas
  let rawCrypto = discountedAmountBrl / rateBrl;
  let formattedCrypto = Number(rawCrypto.toFixed(network.decimals));
  if (formattedCrypto === 0) formattedCrypto = Number(rawCrypto.toFixed(network.decimals + 2));

  const invoiceId = `INV-CR-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const merchantWallet = params.customWallet || network.defaultWallet;

  // Monta a URI padrão de carteiras (BIP-21 / EIP-681 / Solana Pay)
  let paymentUri = '';
  switch (params.currency) {
    case 'BTC':
      paymentUri = `bitcoin:${merchantWallet}?amount=${formattedCrypto}&label=VintaMOC-${params.orderId}`;
      break;
    case 'ETH':
    case 'USDT':
      paymentUri = `ethereum:${merchantWallet}?value=${formattedCrypto}&message=VintaMOC-${params.orderId}`;
      break;
    case 'SOL':
      paymentUri = `solana:${merchantWallet}?amount=${formattedCrypto}&reference=VintaMOC-${params.orderId}`;
      break;
  }

  const invoice: CryptoInvoice = {
    invoiceId,
    orderId: params.orderId,
    currency: params.currency,
    network: network.network,
    amountBrl: discountedAmountBrl,
    amountCrypto: formattedCrypto,
    exchangeRateBrl: rateBrl,
    merchantWallet,
    paymentUri: paymentUri || merchantWallet,
    status: 'pendente',
    expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutos de cotação congelada
    createdAt: new Date().toISOString()
  };

  INVOICE_STORE.set(invoiceId, invoice);
  return invoice;
}

/**
 * Consulta o status de uma fatura de pagamento
 */
export function getCryptoInvoice(invoiceId: string): CryptoInvoice | null {
  return INVOICE_STORE.get(invoiceId) || null;
}

/**
 * Atualiza o status da fatura (chamado por webhook, indexador ou confirmação manual do cliente/admin)
 */
export function updateCryptoInvoiceStatus(
  invoiceId: string,
  update: {
    status: CryptoInvoice['status'];
    txHash?: string;
  }
): CryptoInvoice | null {
  const invoice = INVOICE_STORE.get(invoiceId);
  if (!invoice) return null;

  invoice.status = update.status;
  if (update.txHash) invoice.txHash = update.txHash;
  if (update.status === 'confirmado') {
    invoice.confirmedAt = new Date().toISOString();
  }

  INVOICE_STORE.set(invoiceId, invoice);
  return invoice;
}

/**
 * Simula verificação automática de bloco na blockchain (para ambiente de demonstração e testes ágeis)
 */
export async function simulateBlockchainVerification(invoiceId: string): Promise<{
  success: boolean;
  invoice: CryptoInvoice | null;
  message: string;
}> {
  const invoice = INVOICE_STORE.get(invoiceId);
  if (!invoice) {
    return { success: false, invoice: null, message: 'Fatura não encontrada.' };
  }

  // Gera um TxHash simulado realista de acordo com a rede
  let mockTx = '';
  if (invoice.currency === 'BTC') {
    mockTx = `f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16`;
  } else if (invoice.currency === 'SOL') {
    mockTx = `4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDUdeBQxJgMmnE23c9a4185`;
  } else {
    mockTx = `0x9fc76417374aa880d4449a1f7f31ec597f00b1f6f3dd2d66f4c9c6c445836d8b`;
  }

  invoice.status = 'confirmado';
  invoice.txHash = mockTx;
  invoice.confirmedAt = new Date().toISOString();
  INVOICE_STORE.set(invoiceId, invoice);

  return {
    success: true,
    invoice,
    message: `Transação confirmada com sucesso no bloco da rede ${invoice.network}!`
  };
}
