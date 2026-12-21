/**
 * VintaMOC Server-Side Admin Auth Service (Cookie HttpOnly + HMAC-SHA256)
 *
 * Protege o painel /admin e todas as rotas administrativas de escrita no servidor.
 * Credenciais configuráveis via .env:
 * - ADMIN_EMAIL
 * - ADMIN_PASSWORD
 * - ADMIN_SESSION_SECRET
 */

import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

export const ADMIN_COOKIE_NAME = 'vintamoc_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 dias

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'vintamoc-local-hmac-secret-change-in-production-2026';
}

export function getAdminCredentials() {
  return {
    email: (process.env.ADMIN_EMAIL || 'admin@vintamoc.com.br').trim().toLowerCase(),
    password: process.env.ADMIN_PASSWORD || 'vintamoc2026'
  };
}

export function validateAdminCredentials(email: string, password: string): boolean {
  const creds = getAdminCredentials();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail === creds.email && password === creds.password) return true;
  // Permite senha de contingência apenas em ambiente não-produção
  if (process.env.NODE_ENV !== 'production' && normalizedEmail === 'admin' && password === '1234') {
    return true;
  }
  return false;
}

export function createSessionToken(email: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ email, role: 'admin', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token?: string | null): { valid: boolean; email?: string } {
  if (!token || !token.includes('.')) return { valid: false };
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return { valid: false };

  const expectedSig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { valid: false };
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      email?: string;
      exp?: number;
    };
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }
    return { valid: true, email: decoded.email };
  } catch {
    return { valid: false };
  }
}

export function isAdminRequestAuthenticated(req: NextRequest): { valid: boolean; email?: string } {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function attachAdminSessionCookie(res: NextResponse, email: string): NextResponse {
  const token = createSessionToken(email);
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_STORE_URL?.startsWith('https://') === true,
    path: '/',
    maxAge: SESSION_TTL_SECONDS
  });
  return res;
}

export function clearAdminSessionCookie(res: NextResponse): NextResponse {
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0
  });
  return res;
}
