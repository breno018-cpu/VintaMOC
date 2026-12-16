import React from 'react';
import { notFound } from 'next/navigation';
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
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
