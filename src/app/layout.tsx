import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { CartProvider } from '@/context/CartContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { ProductTransitionProvider } from '@/context/ProductTransitionContext';
import VintaMocTransitionLoader from '@/components/VintaMocTransitionLoader';

const geistSans = { variable: '--font-geist-sans' };
const geistMono = { variable: '--font-geist-mono' };

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#141210',
};

export const metadata: Metadata = {
  title: 'VintaMOC | Streetwear Nacional & Vintage Autêntico',
  description:
    'Loja Oficial VintaMOC. Camisetas heavyweight 260g/m², moletons boxy e calças cargo. Antes só no Mercado Livre, agora no site oficial com descontos exclusivos e envio para todo o Brasil.',
  keywords: [
    'vintamoc',
    'streetwear brasil',
    'camisetas oversized',
    'camisetas heavyweight',
    'moletom boxy',
    'mercado livre vintamoc',
    'moda urbana',
    'roupas vintage'
  ],
  authors: [{ name: 'VintaMOC' }],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'VintaMOC | Streetwear Nacional & Vintage Autêntico',
    description: 'Do Mercado Livre para o Brasil. Roupas streetwear com gramatura pesada e caimento retrô autêntico.',
    url: 'https://vintamoc.com.br',
    siteName: 'VintaMOC',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-[#1d1512]">
        <StoreProvider>
          <CartProvider>
            <FavoritesProvider>
              <ProductTransitionProvider>
                {children}
                <VintaMocTransitionLoader />
              </ProductTransitionProvider>
            </FavoritesProvider>
          </CartProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
