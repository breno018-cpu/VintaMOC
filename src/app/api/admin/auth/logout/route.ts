import { NextResponse } from 'next/server';
import { clearAdminSessionCookie } from '@/services/adminAuthService';

export async function POST() {
  const res = NextResponse.json({ success: true, authenticated: false });
  return clearAdminSessionCookie(res);
}
