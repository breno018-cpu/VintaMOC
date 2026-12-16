import { NextRequest, NextResponse } from 'next/server';
import QRCode from 'qrcode';
import { createCryptoInvoice } from '@/services/cryptoPaymentService';
import { CryptoCurrency } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, amountBrl, currency, customWallet } = body as {
      orderId: string;
      amountBrl: number;
      currency: CryptoCurrency;
      customWallet?: string;
    };

    if (!orderId || !amountBrl || !currency) {
      return NextResponse.json(
        { success: false, message: 'Parâmetros orderId, amountBrl e currency são obrigatórios.' },
        { status: 400 }
      );
    }

    const invoice = await createCryptoInvoice({
      orderId,
      amountBrl: Number(amountBrl),
      currency,
      customWallet
    });

    // Gera o QR Code visual para o endereço/URI de pagamento
    const qrCodeUrl = await QRCode.toDataURL(invoice.paymentUri, {
      width: 320,
      margin: 1,
      color: {
        dark: '#141210',
        light: '#EDE6DA'
      }
    });

    invoice.qrCodeUrl = qrCodeUrl;

    return NextResponse.json({
      success: true,
      invoice
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Falha ao gerar cobrança cripto.'
      },
      { status: 500 }
    );
  }
}
