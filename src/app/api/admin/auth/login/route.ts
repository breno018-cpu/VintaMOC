import { NextRequest, NextResponse } from 'next/server';
import {
  validateAdminCredentials,
  attachAdminSessionCookie
} from '@/services/adminAuthService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || '').trim();
    const password = String(body.password || '');

    if (!validateAdminCredentials(email, password)) {
      return NextResponse.json(
        { success: false, error: 'E-mail ou senha administrativa inválidos.' },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      success: true,
      authenticated: true,
      email
    });

    return attachAdminSessionCookie(res, email);
  } catch (err) {
    console.error('[API /admin/auth/login]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao processar login administrativo.' },
      { status: 500 }
    );
  }
}
