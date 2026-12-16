import { NextRequest, NextResponse } from 'next/server';
import {
  calculateCorreiosRates,
  lookupCepAddress,
  estimateCartPackage,
  ORIGIN_CEP
} from '@/services/correiosService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cepDestino, valorTotal = 0, pesoKg, items = [] } = body;

    if (!cepDestino || typeof cepDestino !== 'string') {
      return NextResponse.json(
        { error: 'CEP de destino é obrigatório.' },
        { status: 400 }
      );
    }

    const cleanCep = cepDestino.replace(/\D/g, '');
    if (cleanCep.length !== 8) {
      return NextResponse.json(
        { error: 'CEP inválido. Deve conter 8 dígitos numéricos.' },
        { status: 400 }
      );
    }

    // Estimate package dimensions and weight from actual items if provided
    const packageInfo = estimateCartPackage(items);
    const finalWeightKg = Number(pesoKg) || packageInfo.weightKg;

    // Resolve address in parallel with rates
    const [address, options] = await Promise.all([
      lookupCepAddress(cleanCep),
      Promise.resolve(calculateCorreiosRates(cleanCep, Number(valorTotal), finalWeightKg))
    ]);

    return NextResponse.json({
      success: true,
      originCep: ORIGIN_CEP,
      destinationCep: cleanCep,
      address: address || undefined,
      options,
      packageInfo: {
        ...packageInfo,
        weightKg: finalWeightKg
      }
    });
  } catch (error) {
    console.error('Erro na API dos Correios (calcular-frete):', error);
    return NextResponse.json(
      { error: 'Falha ao processar cálculo de frete dos Correios.' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cep = searchParams.get('cep');
  const total = Number(searchParams.get('total') || 0);
  const weight = Number(searchParams.get('peso') || 0.5);

  if (!cep) {
    return NextResponse.json({ error: 'Parâmetro ?cep= é obrigatório.' }, { status: 400 });
  }

  const cleanCep = cep.replace(/\D/g, '');
  if (cleanCep.length !== 8) {
    return NextResponse.json({ error: 'CEP inválido.' }, { status: 400 });
  }

  const address = await lookupCepAddress(cleanCep);
  const options = calculateCorreiosRates(cleanCep, total, weight);

  return NextResponse.json({
    success: true,
    originCep: ORIGIN_CEP,
    destinationCep: cleanCep,
    address: address || undefined,
    options
  });
}
