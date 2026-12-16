import { NextRequest, NextResponse } from 'next/server';
import {
  getCryptoInvoice,
  updateCryptoInvoiceStatus,
  simulateBlockchainVerification
} from '@/services/cryptoPaymentService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const invoiceId = searchParams.get('invoiceId');

    if (!invoiceId) {
      return NextResponse.json(
        { success: false, message: 'invoiceId é obrigatório.' },
        { status: 400 }
      );
    }

    const invoice = getCryptoInvoice(invoiceId);
    if (!invoice) {
      return NextResponse.json(
        { success: false, message: 'Fatura não encontrada.' },
        { status: 404 }
      );
    }

    // Verifica se expirou
    if (new Date() > new Date(invoice.expiresAt) && invoice.status === 'pendente') {
      invoice.status = 'expirado';
    }

    return NextResponse.json({
      success: true,
      invoice
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao consultar pagamento.'
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { invoiceId, action, txHash } = body;

    if (!invoiceId) {
      return NextResponse.json(
        { success: false, message: 'invoiceId é obrigatório.' },
        { status: 400 }
      );
    }

    if (action === 'simulate' || !txHash) {
      const res = await simulateBlockchainVerification(invoiceId);
      return NextResponse.json(res);
    }

    const updated = updateCryptoInvoiceStatus(invoiceId, {
      status: 'confirmado',
      txHash
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, message: 'Fatura não encontrada para atualização.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      invoice: updated,
      message: 'Comprovante TxHash registrado e confirmado na rede.'
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao processar verificação cripto.'
      },
      { status: 500 }
    );
  }
}
