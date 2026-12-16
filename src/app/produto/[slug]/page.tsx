import React from 'react';
import { INITIAL_PRODUCTS } from '@/data/products';
import ProductDetailClient from './ProductDetailClient';

export const instant = false;

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((prod) => ({
    slug: prod.slug,
  }));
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
