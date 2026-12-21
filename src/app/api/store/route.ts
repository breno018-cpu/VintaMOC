import { NextRequest, NextResponse } from 'next/server';
import {
  readStoreSnapshot,
  saveStorePatch,
  appendOrderToDb
} from '@/services/databaseService';
import { isAdminRequestAuthenticated } from '@/services/adminAuthService';
import { Order } from '@/types';

export async function GET() {
  try {
    const { snapshot, backend } = await readStoreSnapshot();
    return NextResponse.json({
      success: true,
      backend,
      ...snapshot
    });
  } catch (err) {
    console.error('[API /store GET]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao carregar dados da loja.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Fluxo público: cliente finalizando pedido no checkout sem login
    if (body.action === 'create_order' && body.order) {
      const order = body.order as Order;
      if (!order.id || !order.customerName || !Array.isArray(order.items)) {
        return NextResponse.json(
          { success: false, error: 'Dados do pedido inválidos.' },
          { status: 400 }
        );
      }
      const { orders, backend } = await appendOrderToDb(order);
      return NextResponse.json({
        success: true,
        backend,
        orderId: order.id,
        ordersCount: orders.length
      });
    }

    // Mutações administrativas (produtos, cupons, configurações, status de pedidos): exigem sessão HttpOnly
    const auth = isAdminRequestAuthenticated(req);
    if (!auth.valid) {
      return NextResponse.json(
        { success: false, error: 'Não autorizado. Faça login no painel administrativo.' },
        { status: 401 }
      );
    }

    const { snapshot, backend } = await saveStorePatch({
      products: Array.isArray(body.products) ? body.products : undefined,
      orders: Array.isArray(body.orders) ? body.orders : undefined,
      coupons: Array.isArray(body.coupons) ? body.coupons : undefined,
      storeSettings: body.storeSettings ? body.storeSettings : undefined
    });

    return NextResponse.json({
      success: true,
      backend,
      updatedAt: snapshot.updatedAt
    });
  } catch (err) {
    console.error('[API /store POST]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao salvar dados no servidor.' },
      { status: 500 }
    );
  }
}
