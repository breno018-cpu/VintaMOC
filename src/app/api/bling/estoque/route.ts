import { NextRequest, NextResponse } from 'next/server';
import { getBlingStock, updateBlingStockItem, syncCatalogWithBling } from '@/services/blingService';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const skusParam = searchParams.get('skus');
    const apiKey = searchParams.get('apiKey') || undefined;

    const skus = skusParam ? skusParam.split(',').map((s) => s.trim()) : ['VM-001', 'VM-002', 'VM-003', 'VM-004'];
    const stocks = await getBlingStock(skus, apiKey);

    return NextResponse.json({
      success: true,
      items: stocks
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao consultar saldos no Bling.'
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, sku, quantity, notes, products, apiKey } = body;

    if (action === 'update') {
      if (!sku || quantity === undefined) {
        return NextResponse.json(
          { success: false, message: 'SKU e quantidade são obrigatórios.' },
          { status: 400 }
        );
      }

      const result = await updateBlingStockItem(sku, Number(quantity), notes, apiKey);
      return NextResponse.json(result);
    }

    if (action === 'sync_all') {
      if (!Array.isArray(products)) {
        return NextResponse.json(
          { success: false, message: 'Lista de produtos inválida.' },
          { status: 400 }
        );
      }

      const syncResult = await syncCatalogWithBling(products, apiKey);
      return NextResponse.json(syncResult);
    }

    return NextResponse.json(
      { success: false, message: 'Ação não suportada.' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao processar estoque no Bling.'
      },
      { status: 500 }
    );
  }
}
