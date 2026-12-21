import { NextRequest, NextResponse } from 'next/server';
import {
  getTreasuryConfig,
  updateTreasuryConfig,
  listSettlements
} from '@/services/pixToCryptoService';
import { getLiveCryptoRates, CRYPTO_NETWORKS } from '@/services/cryptoPaymentService';
import { isAdminRequestAuthenticated } from '@/services/adminAuthService';
import { CryptoCurrency } from '@/types';

export async function GET() {
  try {
    const config = getTreasuryConfig();
    const rates = await getLiveCryptoRates();
    const settlements = listSettlements();

    return NextResponse.json({
      success: true,
      config,
      rates,
      networks: CRYPTO_NETWORKS,
      settlements
    });
  } catch (err) {
    console.error('[API /pix-crypto/config GET]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao carregar configuração de tesouraria Pix -> Cripto.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = isAdminRequestAuthenticated(req);
    if (!auth.valid) {
      return NextResponse.json(
        { success: false, error: 'Não autorizado. Faça login como administrador.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validCurrencies: CryptoCurrency[] = ['USDT', 'BTC', 'ETH', 'SOL'];

    if (body.targetCurrency && !validCurrencies.includes(body.targetCurrency)) {
      return NextResponse.json(
        { success: false, error: 'Moeda de destino inválida. Use USDT, BTC, ETH ou SOL.' },
        { status: 400 }
      );
    }

    const updated = updateTreasuryConfig({
      enabled: typeof body.enabled === 'boolean' ? body.enabled : undefined,
      targetCurrency: body.targetCurrency,
      merchantWallet: typeof body.merchantWallet === 'string' && body.merchantWallet.trim()
        ? body.merchantWallet.trim()
        : undefined,
      liquidityProvider: body.liquidityProvider,
      autoWithdrawOnChain:
        typeof body.autoWithdrawOnChain === 'boolean' ? body.autoWithdrawOnChain : undefined,
      spreadPercent: typeof body.spreadPercent === 'number' ? body.spreadPercent : undefined
    });

    return NextResponse.json({
      success: true,
      message: 'Configuração de liquidação Pix -> Cripto atualizada com sucesso!',
      config: updated
    });
  } catch (err) {
    console.error('[API /pix-crypto/config POST]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao salvar configuração de tesouraria.' },
      { status: 500 }
    );
  }
}
