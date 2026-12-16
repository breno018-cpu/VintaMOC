import { NextRequest, NextResponse } from 'next/server';
import { getCorreiosTracking } from '@/services/correiosService';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const codigo = searchParams.get('codigo');

  if (!codigo) {
    return NextResponse.json(
      { error: 'Código de rastreamento é obrigatório (?codigo=).' },
      { status: 400 }
    );
  }

  const tracking = getCorreiosTracking(codigo);

  return NextResponse.json({
    success: true,
    tracking
  });
}