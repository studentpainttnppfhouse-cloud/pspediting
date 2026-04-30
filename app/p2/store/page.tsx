'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useProducts } from '@/hooks/useProducts';
import ViewportMotion from '@/components/ViewportMotion';

const categories = ['All', 'LUTs', 'Presets', 'Overlays', 'Templates', 'Bundles'];

function P2ImgPlaceholder({ height = 200, label }: { height?: number; label?: string }) {
  return (
    <div className="p2-img-placeholder" style={{ height, width: '100%', borderRadius: 'var(--p2-radius-lg)', flexShrink: 0 }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1="0" y1="0" x2="100" y2="100" stroke="var(--p2-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="var(--p2-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {label && <span className="p2-label" style={{ position: 'relative', fontSize: '0.6rem', color: 'var(--p2-on-surface-variant)' }}>{label}</span>}
    </div>
  );
}

export default function P2StorePage() {
  const reduced = useReducedMotion();
  const [cat, setCat] = useState('All');
  const { products, loading } = useProducts({ category: cat === 'All' ? undefined : cat });

  return (
    <div>
      {/* Header */}
      <section style={{ padding: 'var(--p2-space-xl) 0', borderBottom: '1px solid var(--p2-outline-variant)', background: 'var(--p2-surface-lowest)' }}>
        <div className="p2-container">
          <ViewportMotion>
            <span className="p2-tag" style={{ marginBottom: '0.75rem' }}>Marketplace</span>
            <h1 className="p2-headline-lg" style={{ marginTop: '0.75rem', marginBottom: '0.5rem' }}>Store</h1>
            <p style={{ color: 'var(--p2-on-surface-variant)' }}>{products.length} professional assets</p>
          </ViewportMotion>
        </div>
      </section>

      {/* Category pills */}
      <section style={{ padding: 'var(--p2-space-lg) 0', background: 'var(--p2-surface-container)', borderBottom: '1px solid var(--p2-outline-variant)', position: 'sticky', top: '68px', zIndex: 10 }}>
        <div className="p2-container">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map(c => (
              <motion.button key={c} type="button"
                onClick={() => setCat(c)}
                style={{ padding: '8px 20px', borderRadius: 'var(--p2-radius-full)', border: '1.5px solid', borderColor: cat === c ? 'var(--p2-primary)' : 'var(--p2-outline-variant)', background: cat === c ? 'var(--p2-primary)' : 'transparent', color: cat === c ? 'white' : 'var(--p2-on-surface-variant)', fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.8125rem', cursor: 'pointer' }}
                whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                {c}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section style={{ padding: 'var(--p2-space-xl) 0' }}>
        <div className="p2-container">
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--p2-space-lg)' }}>
              {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 320, borderRadius: 'var(--p2-radius-xl)', background: 'var(--p2-surface-container)' }} />)}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--p2-space-lg)' }}>
              {products.map((product, i) => (
                <ViewportMotion key={product.id} delay={i * 0.06}>
                  <motion.div className="p2-card"
                    whileHover={reduced ? undefined : { y: -7, scale: 1.018 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                    <P2ImgPlaceholder height={190} label={product.category} />
                    <div style={{ padding: 'var(--p2-space-lg)' }}>
                      <h4 style={{ fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.9375rem', marginBottom: '0.5rem' }}>{product.title}</h4>
                      <span className="p2-tag" style={{ fontSize: '0.6rem' }}>{product.category}</span>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--p2-space-md)' }}>
                        <span style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.375rem', fontWeight: 600 }}>${product.price}</span>
                        <Link href={`/p2/store/${product.id}`} className="p2-btn-primary" style={{ padding: '6px 16px', fontSize: '0.8125rem' }}>View →</Link>
                      </div>
                    </div>
                  </motion.div>
                </ViewportMotion>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
