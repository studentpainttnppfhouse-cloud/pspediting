'use client';
import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/lib/db';

export function useProducts(params?: { status?: 'all' | 'published'; featured?: boolean; category?: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch_ = useCallback(async () => {
    setLoading(true);
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.featured) qs.set('featured', 'true');
    if (params?.category) qs.set('category', params.category);
    const res = await fetch(`/api/products?${qs}`);
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  }, [params?.status, params?.featured, params?.category]);

  useEffect(() => { fetch_(); }, [fetch_]);

  return { products, loading, refetch: fetch_ };
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { setProduct(d); setLoading(false); });
  }, [id]);

  return { product, loading };
}

export async function createProduct(data: Partial<Product>): Promise<Product> {
  const res = await fetch('/api/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  return res.json();
}

export async function updateProduct(id: string, data: Partial<Product>): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  return res.json();
}

export async function deleteProduct(id: string): Promise<void> {
  await fetch(`/api/products/${id}`, { method: 'DELETE' });
}
