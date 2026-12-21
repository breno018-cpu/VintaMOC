import { NextRequest, NextResponse } from 'next/server';
import { sendOrderEmail, EmailEventType } from '@/services/emailService';
import { Order } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const event = body.event as EmailEventType;
    const order = body.order as Order;

    if (!event || !order || !order.customerEmail) {
      return NextResponse.json(
        { success: false, error: 'event e order.customerEmail são obrigatórios.' },
        { status: 400 }
      );
    }

    const result = await sendOrderEmail(event, order);
    return NextResponse.json(result);
  } catch (err) {
    console.error('[API /notifications/email]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao processar envio de e-mail transacional.' },
      { status: 500 }
    );
  }
}
