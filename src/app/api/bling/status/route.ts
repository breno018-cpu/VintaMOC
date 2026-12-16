import { NextRequest, NextResponse } from 'next/server';
import { testBlingConnection } from '@/services/blingService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { apiKey } = body;

    const result = await testBlingConnection(apiKey);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        connected: false,
        message: error instanceof Error ? error.message : 'Falha interna ao testar conexão Bling.'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const result = await testBlingConnection();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        connected: false,
        message: error instanceof Error ? error.message : 'Falha interna ao verificar status.'
      },
      { status: 500 }
    );
  }
}
