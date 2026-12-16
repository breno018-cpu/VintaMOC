import { NextRequest, NextResponse } from 'next/server';
import { processPixPaymentAndAutoConvert } from '@/services/pixToCryptoService';

/**
 * Webhook Oficial de Recebimento PIX (PSP -> Auto-Swap Cripto -> Carteira da Empresa)
 *
 * Compatível com payloads de PSPs brasileiros:
 * - Banco Central / Efí (Gerencianet): { pix: [{ endToEndId, txid, valor }] }
 * - OpenPix / Woovi: { charge: { correlationID, value }, pix: { endToEndId } }
 * - Mercado Pago / Asaas / Genérico: { orderId, settlementId, amountBrl, endToEndId }
 */
export async function POST(req: NextRequest) {
  try {
    const webhookSecret = process.env.PIX_PSP_WEBHOOK_SECRET;
    if (webhookSecret) {
      const providedSecret =
        req.headers.get('x-webhook-secret') ||
        req.headers.get('authorization')?.replace('Bearer ', '');
      if (providedSecret !== webhookSecret) {
        return NextResponse.json({ success: false, error: 'Unauthorized webhook' }, { status: 401 });
      }
    }

    const body = await req.json();

    // Extrai identificadores nos formatos dos principais PSPs brasileiros
    let orderId: string | undefined = body.orderId || body.charge?.correlationID;
    let settlementId: string | undefined = body.settlementId;
    let amountBrl: number | undefined = body.amountBrl ? Number(body.amountBrl) : undefined;
    let pixEndToEndId: string | undefined = body.endToEndId || body.pix?.endToEndId;

    // Formato BACEN / Efí (array pix)
    if (Array.isArray(body.pix) && body.pix.length > 0) {
      const firstPix = body.pix[0];
      orderId = orderId || firstPix.txid;
      pixEndToEndId = pixEndToEndId || firstPix.endToEndId;
      amountBrl = amountBrl || (firstPix.valor ? Number(firstPix.valor) : undefined);
    }

    if (!settlementId && !orderId) {
      return NextResponse.json(
        { success: false, error: 'Payload PSP sem txid/orderId ou settlementId.' },
        { status: 400 }
      );
    }

    const settled = await processPixPaymentAndAutoConvert({
      settlementId,
      orderId,
      amountBrl,
      pixEndToEndId
    });

    if (!settled) {
      return NextResponse.json(
        { success: false, error: 'Pedido/Cobrança não encontrado para liquidação automática.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      event: 'pix_converted_and_settled_to_company_wallet',
      settlement: {
        settlementId: settled.settlementId,
        orderId: settled.orderId,
        amountBrl: settled.amountBrl,
        pixEndToEndId: settled.pixEndToEndId,
        targetCurrency: settled.targetCurrency,
        netAmountCrypto: settled.netAmountCrypto,
        merchantWallet: settled.merchantWallet,
        txHash: settled.txHash,
        stage: settled.stage
      }
    });
  } catch (err) {
    console.error('[API /pix-crypto/webhook-psp]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao processar webhook PIX do PSP.' },
      { status: 500 }
    );
  }
}
