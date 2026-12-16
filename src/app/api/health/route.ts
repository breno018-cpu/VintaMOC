import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'VintaMOC E-Commerce & Payment Gateway',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    integrations: {
      blingErp: process.env.BLING_API_KEY ? 'live' : 'sandbox',
      correios: process.env.CORREIOS_TOKEN ? 'live' : 'algorithmic_matrix',
      pixToCrypto: process.env.PIX_MERCHANT_KEY ? 'configured' : 'sandbox',
      targetCrypto: process.env.PIX_CRYPTO_TARGET_CURRENCY || 'USDT',
    },
  });
}
