import fs from 'fs';
import path from 'path';

export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  tags: string[];
  compatibility: string[];
  status: 'published' | 'draft';
  featured: boolean;
  thumbnail: string | null;
  downloadUrl: string | null;
  salesCount: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

const DB_PATH = path.join(process.cwd(), 'data', 'products.json');

function read(): Product[] {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw) as Product[];
}

function write(products: Product[]): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
}

export function getAll(): Product[] {
  return read();
}

export function getPublished(): Product[] {
  return read().filter(p => p.status === 'published');
}

export function getFeatured(): Product[] {
  return read().filter(p => p.status === 'published' && p.featured);
}

export function getById(id: string): Product | null {
  return read().find(p => p.id === id) ?? null;
}

export function create(data: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'salesCount' | 'rating' | 'reviewCount'>): Product {
  const products = read();
  const product: Product = {
    ...data,
    id: `prod-${Date.now()}`,
    salesCount: 0,
    rating: 0,
    reviewCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  products.push(product);
  write(products);
  return product;
}

export function update(id: string, data: Partial<Omit<Product, 'id' | 'createdAt'>>): Product | null {
  const products = read();
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...data, updatedAt: new Date().toISOString() };
  write(products);
  return products[idx];
}

export function remove(id: string): boolean {
  const products = read();
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return false;
  products.splice(idx, 1);
  write(products);
  return true;
}
