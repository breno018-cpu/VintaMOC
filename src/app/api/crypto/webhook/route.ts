import { NextRequest, NextResponse } from 'next/server';
import { updateCryptoInvoiceStatus, getCryptoInvoice } from '@/services/cryptoPaymentService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Exemplo de payload webhook: { invoiceId, txHash, confirmations, status: 'confirmed' }
    const { invoiceId, txHash, status } = body;

    if (!invoiceId) {
      return NextResponse.json(
        { success: false, message: 'invoiceId ausente no payload do webhook.' },
        { status: 400 }
      );
    }

    const current = getCryptoInvoice(invoiceId);
    if (!current) {
      return NextResponse.json(
        { success: false, message: 'Fatura não encontrada.' },
        { status: 404 }
      );
    }

    const updated = updateCryptoInvoiceStatus(invoiceId, {
      status: status === 'confirmed' || status === 'confirmado' ? 'confirmado' : 'detectado',
      txHash
    });

    return NextResponse.json({
      success: true,
      message: 'Webhook blockchain processado com sucesso.',
      invoice: updated
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao processar webhook cripto.'
      },
      { status: 500 }
    );
  }
}
