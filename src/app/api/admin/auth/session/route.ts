import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequestAuthenticated } from '@/services/adminAuthService';

export async function GET(req: NextRequest) {
  const auth = isAdminRequestAuthenticated(req);
  return NextResponse.json({
    authenticated: auth.valid,
    email: auth.email || null
  });
}
