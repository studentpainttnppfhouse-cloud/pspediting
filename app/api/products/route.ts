import { NextRequest, NextResponse } from 'next/server';
import * as db from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const featured = searchParams.get('featured');
  const category = searchParams.get('category');

  let products = status === 'all' ? db.getAll() : db.getPublished();
  if (featured === 'true') products = products.filter(p => p.featured);
  if (category && category !== 'All') products = products.filter(p => p.category === category);

  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const product = db.create({
    title: body.title ?? 'Untitled',
    category: body.category ?? 'Presets',
    price: Number(body.price) || 0,
    description: body.description ?? '',
    tags: body.tags ?? [],
    compatibility: body.compatibility ?? [],
    status: body.status ?? 'draft',
    featured: body.featured ?? false,
    thumbnail: body.thumbnail ?? null,
    downloadUrl: body.downloadUrl ?? null,
  });
  return NextResponse.json(product, { status: 201 });
}
