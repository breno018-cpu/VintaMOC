import { NextResponse } from 'next/server';
import { getLiveCryptoRates, CRYPTO_NETWORKS } from '@/services/cryptoPaymentService';

export async function GET() {
  try {
    const rates = await getLiveCryptoRates();
    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      rates,
      networks: CRYPTO_NETWORKS
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao obter cotações cripto.'
      },
      { status: 500 }
    );
  }
}
