import { NextResponse } from 'next/server';
import { isSupabaseConfigured } from '@/services/databaseService';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'VintaMOC E-Commerce & Payment Gateway',
    version: '1.1.0',
    timestamp: new Date().toISOString(),
    integrations: {
      database: isSupabaseConfigured() ? 'supabase_postgres' : 'local_json_server',
      imageStorage: isSupabaseConfigured() ? 'supabase_storage' : 'local_uploads',
      adminAuth: 'cookie_httponly_hmac',
      email: process.env.RESEND_API_KEY ? 'resend_live' : 'sandbox',
      blingErp: process.env.BLING_API_KEY ? 'live' : 'sandbox',
      correios: process.env.CORREIOS_TOKEN ? 'live' : 'algorithmic_matrix',
      pixToCrypto: process.env.PIX_MERCHANT_KEY ? 'configured' : 'sandbox',
      targetCrypto: process.env.PIX_CRYPTO_TARGET_CURRENCY || 'USDT',
    },
  });
}
