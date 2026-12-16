import { NextRequest, NextResponse } from 'next/server';
import { processPixPaymentAndAutoConvert } from '@/services/pixToCryptoService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { settlementId, orderId, amountBrl, pixEndToEndId } = body;

    if (!settlementId && !orderId) {
      return NextResponse.json(
        { success: false, error: 'Informe settlementId ou orderId para liquidar o PIX.' },
        { status: 400 }
      );
    }

    const settled = await processPixPaymentAndAutoConvert({
      settlementId,
      orderId,
      amountBrl: amountBrl ? Number(amountBrl) : undefined,
      pixEndToEndId
    });

    if (!settled) {
      return NextResponse.json(
        { success: false, error: 'Cobrança PIX não localizada.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `PIX de R$ ${settled.amountBrl.toFixed(2).replace('.', ',')} confirmado! Convertido automaticamente em ${settled.netAmountCrypto} ${settled.targetCurrency} e enviado para a carteira da empresa.`,
      settlement: settled
    });
  } catch (err) {
    console.error('[API /pix-crypto/liquidar]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao executar liquidação automática Pix -> Cripto.' },
      { status: 500 }
    );
  }
}
