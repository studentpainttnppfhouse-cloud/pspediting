'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useProduct, useProducts } from '@/hooks/useProducts';
import ViewportMotion from '@/components/ViewportMotion';

function Placeholder({ h, label }: { h: number; label?: string }) {
  return (
    <div className="p2-img-placeholder" style={{ height: h, width: '100%', borderRadius: 'var(--p2-radius-lg)' }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1="0" y1="0" x2="100" y2="100" stroke="var(--p2-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="var(--p2-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {label && <span className="p2-label" style={{ position: 'relative', fontSize: '0.6rem', color: 'var(--p2-on-surface-variant)' }}>{label}</span>}
    </div>
  );
}

export default function P2ProductPage() {
  const reduced = useReducedMotion();
  const { id } = useParams() as { id: string };
  const { product, loading } = useProduct(id);
  const { products } = useProducts({});
  const related = products.filter(p => p.id !== id && p.category === product?.category).slice(0, 3);

  if (loading) return <div className="p2-container" style={{ padding: 'var(--p2-space-2xl) var(--p2-space-page)' }}><Placeholder h={500} /></div>;
  if (!product) return <div className="p2-container" style={{ padding: 'var(--p2-space-2xl) var(--p2-space-page)', textAlign: 'center' }}><h2 className="p2-headline-md">Not found</h2></div>;

  return (
    <div>
      <div style={{ background: 'var(--p2-surface-container)', padding: '12px 0', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container">
          <p style={{ fontSize: '0.875rem', color: 'var(--p2-on-surface-variant)', fontFamily: 'var(--p2-font-body)' }}>
            <Link href="/p2">Home</Link> / <Link href="/p2/store">Store</Link> / {product.title}
          </p>
        </div>
      </div>

      <div className="p2-container" style={{ padding: 'var(--p2-space-2xl) var(--p2-space-page)', display: 'grid', gridTemplateColumns: '1fr 420px', gap: 'var(--p2-space-2xl)' }}>
        {/* Images */}
        <div>
          <ViewportMotion><Placeholder h={480} label="Hero" /></ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--p2-space-sm)', marginTop: 'var(--p2-space-sm)' }}>
            {[1,2,3,4].map(n => <ViewportMotion key={n} delay={n * 0.05}><Placeholder h={90} /></ViewportMotion>)}
          </div>
        </div>

        {/* Details */}
        <ViewportMotion>
          <div style={{ position: 'sticky', top: '80px' }}>
            <span className="p2-tag" style={{ marginBottom: '0.75rem' }}>{product.category}</span>
            <h1 className="p2-headline-md" style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}>{product.title}</h1>
            {product.reviewCount > 0 && (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: 'var(--p2-space-md)', color: 'var(--p2-on-surface-variant)', fontSize: '0.875rem', fontFamily: 'var(--p2-font-body)' }}>
                <span style={{ fontWeight: 700, color: 'var(--p2-primary)' }}>{product.rating} ★</span>
                <span>({product.reviewCount} reviews)</span>
              </div>
            )}
            <div style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '2.5rem', fontWeight: 600, color: 'var(--p2-primary)', marginBottom: 'var(--p2-space-lg)', lineHeight: 1 }}>${product.price}</div>
            <p style={{ fontFamily: 'var(--p2-font-body)', color: 'var(--p2-on-surface-variant)', lineHeight: 1.7, marginBottom: 'var(--p2-space-lg)', borderBottom: '1px solid var(--p2-outline-variant)', paddingBottom: 'var(--p2-space-lg)' }}>{product.description}</p>

            {product.compatibility.length > 0 && (
              <div style={{ background: 'var(--p2-surface-container)', borderRadius: 'var(--p2-radius-lg)', padding: 'var(--p2-space-lg)', marginBottom: 'var(--p2-space-lg)' }}>
                <p className="p2-label" style={{ fontSize: '0.7rem', color: 'var(--p2-on-surface-variant)', marginBottom: '0.75rem' }}>Compatible with</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {product.compatibility.map(c => (
                    <span key={c} style={{ background: 'var(--p2-surface-lowest)', border: '1px solid var(--p2-outline-variant)', padding: '4px 12px', borderRadius: 'var(--p2-radius-full)', fontSize: '0.8125rem', fontFamily: 'var(--p2-font-body)' }}>{c}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link href="/p2/checkout" className="p2-btn-primary" style={{ textAlign: 'center' }}>Buy Now — ${product.price}</Link>
              <motion.button type="button" className="p2-btn-outline" style={{ textAlign: 'center' }}
                whileHover={reduced ? undefined : { scale: 1.03 }} whileTap={reduced ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}>Add to Cart</motion.button>
            </div>

            {product.tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'var(--p2-space-lg)' }}>
                {product.tags.map(t => <span key={t} className="p2-tag" style={{ fontSize: '0.6rem' }}>{t}</span>)}
              </div>
            )}
          </div>
        </ViewportMotion>
      </div>

      {related.length > 0 && (
        <section style={{ padding: 'var(--p2-space-2xl) 0', background: 'var(--p2-surface-container)', borderTop: '1px solid var(--p2-outline-variant)' }}>
          <div className="p2-container">
            <ViewportMotion><h2 className="p2-headline-md" style={{ marginBottom: 'var(--p2-space-xl)' }}>Related Assets</h2></ViewportMotion>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--p2-space-lg)' }}>
              {related.map((item, i) => (
                <ViewportMotion key={item.id} delay={i * 0.09}>
                  <motion.div className="p2-card"
                    whileHover={reduced ? undefined : { y: -7, scale: 1.018 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                    <Placeholder h={160} />
                    <div style={{ padding: 'var(--p2-space-md)' }}>
                      <h4 style={{ fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--p2-space-sm)' }}>
                        <span style={{ fontFamily: 'var(--p2-font-headline)', fontWeight: 600 }}>${item.price}</span>
                        <Link href={`/p2/store/${item.id}`} className="p2-btn-primary" style={{ padding: '5px 14px', fontSize: '0.75rem' }}>View</Link>
                      </div>
                    </div>
                  </motion.div>
                </ViewportMotion>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
