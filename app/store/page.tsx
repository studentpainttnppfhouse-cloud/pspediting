'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import Card from '@/components/Card';
import Btn from '@/components/Btn';
import ImgPlaceholder from '@/components/ImgPlaceholder';
import { useProducts } from '@/hooks/useProducts';

const filterGroups = {
  Category: ['All', 'LUTs', 'Presets', 'Overlays', 'Templates', 'Bundles'],
  Sort: ['Newest', 'Best Selling', 'Price: Low–High', 'Price: High–Low'],
};

export default function StorePage() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState('All');
  const { products, loading } = useProducts({ category: category === 'All' ? undefined : category });

  return (
    <div>
      <section style={{ padding: 'var(--spacing-lg) 0', borderBottom: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
        <div className="container">
          <ViewportMotion>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Marketplace</p>
            <h1 style={{ marginBottom: '0.5rem' }}>Store</h1>
            <p style={{ color: 'var(--color-on-surface-variant)' }}>{products.length} professional editing assets</p>
          </ViewportMotion>
        </div>
      </section>

      <div className="container" style={{ padding: 'var(--spacing-lg) var(--spacing-gutter)', display: 'grid', gridTemplateColumns: '240px 1fr', gap: 'var(--spacing-lg)' }}>
        <aside>
          <ViewportMotion>
            <div style={{ position: 'sticky', top: '80px' }}>
              <input type="text" placeholder="Search assets..." style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--color-outline-variant)', background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: '0.875rem', marginBottom: 'var(--spacing-md)', outline: 'none' }} />
              {Object.entries(filterGroups).map(([group, options]) => (
                <div key={group} style={{ marginBottom: 'var(--spacing-md)' }}>
                  <p className="label-caps" style={{ marginBottom: '0.75rem', color: 'var(--color-on-surface-variant)', borderBottom: '1px solid var(--color-outline-variant)', paddingBottom: '0.5rem' }}>{group}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {options.map(opt => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                        <input type="radio" name={group} checked={group === 'Category' ? category === opt : opt === 'Newest'}
                          onChange={() => group === 'Category' && setCategory(opt)}
                          style={{ accentColor: 'var(--color-primary)' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ViewportMotion>
        </aside>

        <section>
          <ViewportMotion>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
              <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>
                {loading ? 'Loading…' : `Showing ${products.length} results`}
              </p>
            </div>
          </ViewportMotion>
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
              {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 280, background: 'var(--color-surface-container)', border: '1px solid var(--color-outline-variant)' }} />)}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
              {products.map((product, i) => (
                <ViewportMotion key={product.id} delay={i * 0.05}>
                  <Card>
                    <ImgPlaceholder height={180} label={product.category} />
                    <div style={{ marginTop: 'var(--spacing-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                        <h4 style={{ fontSize: '0.875rem', fontWeight: 600 }}>{product.title}</h4>
                        {product.featured && <span className="label-caps" style={{ padding: '2px 6px', border: '1px solid var(--color-outline)', fontSize: '0.6rem', whiteSpace: 'nowrap', marginLeft: '0.25rem' }}>Featured</span>}
                      </div>
                      <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.75rem', fontSize: '0.65rem' }}>{product.category}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 700 }}>${product.price}</span>
                        <Link href={`/store/${product.id}`}>
                          <motion.span className="label-caps" style={{ fontSize: '0.65rem', borderBottom: '1px solid var(--color-primary)', paddingBottom: '1px' }}
                            whileHover={reduced ? undefined : { x: 3 }}>View →</motion.span>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </ViewportMotion>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
