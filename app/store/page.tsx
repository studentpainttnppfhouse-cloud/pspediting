'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import Card from '@/components/Card';
import Btn from '@/components/Btn';
import ImgPlaceholder from '@/components/ImgPlaceholder';

const filters = {
  Category: ['All', 'LUTs', 'Presets', 'Overlays', 'Templates', 'Bundles'],
  Sort: ['Newest', 'Best Selling', 'Price: Low–High', 'Price: High–Low'],
  Price: ['All', 'Under $15', '$15–$30', '$30–$60', 'Over $60'],
};

const products = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: ['Cinematic LUT Pack', 'Portrait Presets', 'Film Grain Overlays', 'Moody Bundle', 'Wedding Workflow', 'Street Pack', 'Urban Color Grade', 'Sunset LUTs', 'Black & White Set', 'Vintage Film Pack', 'Fade & Glow', 'Teal & Orange'][i],
  category: ['LUTs', 'Presets', 'Overlays', 'Bundles', 'Presets', 'Presets', 'LUTs', 'LUTs', 'Presets', 'Overlays', 'Presets', 'LUTs'][i],
  price: ['$29', '$19', '$15', '$39', '$49', '$22', '$25', '$18', '$14', '$32', '$21', '$28'][i],
  tag: [null, 'New', null, 'Sale', 'Bestseller', 'New', null, null, null, 'Sale', null, 'Bestseller'][i],
}));

export default function StorePage() {
  const reduced = useReducedMotion();
  return (
    <div>
      {/* Header */}
      <section style={{ padding: 'var(--spacing-lg) 0', borderBottom: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
        <div className="container">
          <ViewportMotion>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Marketplace</p>
            <h1 style={{ marginBottom: '0.5rem' }}>Store</h1>
            <p style={{ color: 'var(--color-on-surface-variant)' }}>2,400+ professional editing assets</p>
          </ViewportMotion>
        </div>
      </section>

      <div className="container" style={{ padding: 'var(--spacing-lg) var(--spacing-gutter)', display: 'grid', gridTemplateColumns: '240px 1fr', gap: 'var(--spacing-lg)' }}>

        {/* Sidebar */}
        <aside>
          <ViewportMotion>
            <div style={{ position: 'sticky', top: '80px' }}>
              <input
                type="text"
                placeholder="Search assets..."
                style={{
                  width: '100%', padding: '10px 12px', border: '1px solid var(--color-outline-variant)',
                  background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: '0.875rem',
                  marginBottom: 'var(--spacing-md)', outline: 'none',
                }}
              />
              {Object.entries(filters).map(([group, options]) => (
                <div key={group} style={{ marginBottom: 'var(--spacing-md)' }}>
                  <p className="label-caps" style={{ marginBottom: '0.75rem', color: 'var(--color-on-surface-variant)', borderBottom: '1px solid var(--color-outline-variant)', paddingBottom: '0.5rem' }}>{group}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {options.map((opt, i) => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                        <input type="radio" name={group} defaultChecked={i === 0} style={{ accentColor: 'var(--color-primary)' }} />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ViewportMotion>
        </aside>

        {/* Grid */}
        <section>
          <ViewportMotion>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
              <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>Showing 12 of 2,400 results</p>
            </div>
          </ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
            {products.map((product, i) => (
              <ViewportMotion key={product.id} delay={i * 0.05}>
                <Card>
                  <ImgPlaceholder height={180} label={product.category} />
                  <div style={{ marginTop: 'var(--spacing-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <h4 style={{ fontSize: '0.875rem', fontWeight: 600 }}>{product.title}</h4>
                      {product.tag && (
                        <span className="label-caps" style={{ padding: '2px 6px', border: '1px solid var(--color-outline)', fontSize: '0.6rem', whiteSpace: 'nowrap', marginLeft: '0.25rem' }}>{product.tag}</span>
                      )}
                    </div>
                    <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.75rem', fontSize: '0.65rem' }}>{product.category}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700 }}>{product.price}</span>
                      <Link href={`/store/${product.id}`}>
                        <motion.span className="label-caps" style={{ fontSize: '0.65rem', borderBottom: '1px solid var(--color-primary)', paddingBottom: '1px' }}
                          whileHover={reduced ? undefined : { x: 3 }}>
                          View →
                        </motion.span>
                      </Link>
                    </div>
                  </div>
                </Card>
              </ViewportMotion>
            ))}
          </div>

          {/* Pagination */}
          <ViewportMotion delay={0.2}>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'var(--spacing-lg)', justifyContent: 'center' }}>
              {[1, 2, 3, '...', 20].map((p, i) => (
                <motion.button
                  key={i} type="button"
                  style={{
                    width: 40, height: 40, border: '1px solid var(--color-outline-variant)',
                    background: p === 1 ? 'var(--color-primary)' : 'transparent',
                    color: p === 1 ? 'var(--color-on-primary)' : 'var(--color-on-surface)',
                    fontFamily: 'var(--font-sans)', fontSize: '0.875rem',
                  }}
                  whileHover={reduced ? undefined : { scale: 1.05 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {p}
                </motion.button>
              ))}
            </div>
          </ViewportMotion>
        </section>
      </div>
    </div>
  );
}
