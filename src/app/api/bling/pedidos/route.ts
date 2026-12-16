import { NextRequest, NextResponse } from 'next/server';
import { exportOrderToBling } from '@/services/blingService';
import { Order } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { order, apiKey } = body as { order: Order; apiKey?: string };

    if (!order || !order.id || !order.items || order.items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Dados de pedido inválidos para exportação.' },
        { status: 400 }
      );
    }

    const result = await exportOrderToBling(order, apiKey);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erro ao exportar pedido para o Bling.'
      },
      { status: 500 }
    );
  }
}
