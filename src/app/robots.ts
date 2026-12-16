import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_STORE_URL || 'https://vintamoc.com.br';
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/produto/', '/lookbook', '/sobre', '/duvidas', '/rastreio'],
        disallow: ['/admin', '/api/', '/checkout'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
