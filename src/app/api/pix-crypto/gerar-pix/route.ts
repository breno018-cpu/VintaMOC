import { NextRequest, NextResponse } from 'next/server';
import QRCode from 'qrcode';
import { createPixToCryptoCharge } from '@/services/pixToCryptoService';
import { CryptoCurrency } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, amountBrl, targetCurrency, merchantWallet } = body;

    if (!orderId || !amountBrl || Number(amountBrl) <= 0) {
      return NextResponse.json(
        { success: false, error: 'orderId e amountBrl (> 0) são obrigatórios.' },
        { status: 400 }
      );
    }

    const settlement = await createPixToCryptoCharge({
      orderId: String(orderId),
      amountBrl: Number(amountBrl),
      targetCurrency: targetCurrency as CryptoCurrency | undefined,
      merchantWallet: merchantWallet ? String(merchantWallet) : undefined
    });

    // Gera QR Code visual do PIX EMV (escaneável por qualquer banco brasileiro)
    const pixQrCodeUrl = await QRCode.toDataURL(settlement.pixBrCode, {
      width: 260,
      margin: 2,
      color: {
        dark: '#141210',
        light: '#FFFFFF'
      }
    });

    settlement.pixQrCodeUrl = pixQrCodeUrl;

    return NextResponse.json({
      success: true,
      settlement
    });
  } catch (err) {
    console.error('[API /pix-crypto/gerar-pix]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao gerar cobrança PIX com conversão automática para Cripto.' },
      { status: 500 }
    );
  }
}
