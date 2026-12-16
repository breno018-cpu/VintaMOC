import React from 'react';
import type { Metadata } from 'next';
import { INITIAL_PRODUCTS } from '@/data/products';
import ProductDetailClient from './ProductDetailClient';

export const instant = false;

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((prod) => ({
    slug: prod.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prod = INITIAL_PRODUCTS.find((p) => p.slug === slug);

  if (!prod) {
    return {
      title: 'Peça Autoral | VintaMOC',
      description: 'Streetwear autoral heavyweight produzido no ateliê VintaMOC.',
    };
  }

  const priceFormatted = `R$ ${prod.price.toFixed(2).replace('.', ',')}`;
  return {
    title: `${prod.name} (${priceFormatted}) | VintaMOC`,
    description: prod.description,
    openGraph: {
      title: `${prod.name} — ${priceFormatted} | VintaMOC`,
      description: prod.description,
      type: 'website',
      images: prod.images?.[0] ? [{ url: prod.images[0], alt: prod.name }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${prod.name} — ${priceFormatted}`,
      description: prod.description,
      images: prod.images?.[0] ? [prod.images[0]] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialProduct = INITIAL_PRODUCTS.find((p) => p.slug === slug) || null;

  return <ProductDetailClient slug={slug} initialProduct={initialProduct} />;
}
