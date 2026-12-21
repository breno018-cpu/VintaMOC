import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { isAdminRequestAuthenticated } from '@/services/adminAuthService';
import { uploadImageToSupabaseStorage } from '@/services/databaseService';

export async function POST(req: NextRequest) {
  try {
    const auth = isAdminRequestAuthenticated(req);
    if (!auth.valid) {
      return NextResponse.json(
        { success: false, error: 'Acesso negado. Faça login como administrador para enviar imagens.' },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'Nenhum arquivo de imagem enviado.' },
        { status: 400 }
      );
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Formato inválido. Use JPG, PNG, WEBP ou AVIF.' },
        { status: 400 }
      );
    }

    const maxBytes = 8 * 1024 * 1024; // 8MB
    if (file.size > maxBytes) {
      return NextResponse.json(
        { success: false, error: 'A imagem excede o limite de 8MB.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const safeBase = file.name
      .replace(/\.[^/.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 30);
    const filename = `anuncio-${safeBase}-${Date.now()}.${ext}`;

    // 1. Tenta Supabase Storage se configurado em produção
    const cloudUrl = await uploadImageToSupabaseStorage({
      filename,
      buffer,
      contentType: file.type
    });

    if (cloudUrl) {
      return NextResponse.json({
        success: true,
        storage: 'supabase',
        url: cloudUrl,
        filename
      });
    }

    // 2. Fallback local (public/uploads)
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadsDir, { recursive: true });
    await writeFile(path.join(uploadsDir, filename), buffer);

    return NextResponse.json({
      success: true,
      storage: 'local',
      url: `/uploads/${filename}`,
      filename
    });
  } catch (err) {
    console.error('[API /admin/upload]', err);
    return NextResponse.json(
      { success: false, error: 'Erro ao salvar imagem no servidor.' },
      { status: 500 }
    );
  }
}
