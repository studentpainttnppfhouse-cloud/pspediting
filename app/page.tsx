'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import WordReveal from '@/components/WordReveal';
import ViewportMotion from '@/components/ViewportMotion';
import Card from '@/components/Card';
import Btn from '@/components/Btn';
import ImgPlaceholder from '@/components/ImgPlaceholder';
import StatCounter from '@/components/StatCounter';

const featuredProducts = [
  { id: 1, title: 'Cinematic LUT Pack Vol.1', category: 'LUTs', price: '$29', tag: 'Bestseller' },
  { id: 2, title: 'Portrait Lightroom Presets', category: 'Presets', price: '$19', tag: 'New' },
  { id: 3, title: 'Film Grain Overlays', category: 'Overlays', price: '$15', tag: null },
  { id: 4, title: 'Moody Color Grade Bundle', category: 'LUTs', price: '$39', tag: 'Sale' },
  { id: 5, title: 'Wedding Edit Workflow', category: 'Presets', price: '$49', tag: null },
  { id: 6, title: 'Street Photography Pack', category: 'Presets', price: '$22', tag: 'New' },
];

const categories = ['All', 'LUTs', 'Presets', 'Overlays', 'Templates', 'Bundles'];

const stats = [
  { label: 'Creative Assets', value: 2400, suffix: '+' },
  { label: 'Active Creators', value: 18000, suffix: '+' },
  { label: 'Downloads', value: 340000, suffix: '+' },
  { label: 'Avg. Rating', value: 4, suffix: '.9' },
];

const steps = [
  { num: '01', title: 'Browse the Store', body: 'Explore thousands of professional-grade editing assets across all categories.' },
  { num: '02', title: 'Instant Download', body: 'Purchase and download instantly. No waiting, no subscriptions required.' },
  { num: '03', title: 'Elevate Your Work', body: 'Apply professional-grade tools to your workflow and deliver faster.' },
];

export default function HomePage() {
  const reduced = useReducedMotion();

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.09 } },
  };

  return (
    <div>
      {/* Hero */}
      <section style={{
        borderBottom: '1px solid var(--color-outline-variant)',
        padding: 'var(--spacing-xl) 0',
        background: 'var(--color-surface-container-lowest)',
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px' }}>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-sm)' }}>
              Creative Hub & Marketplace
            </p>
            <h1 style={{ marginBottom: 'var(--spacing-md)' }}>
              <WordReveal text="Professional Editing Assets for Serious Creators" />
            </h1>
            <ViewportMotion delay={0.4}>
              <p style={{ fontSize: '1.125rem', color: 'var(--color-on-surface-variant)', maxWidth: '560px', marginBottom: 'var(--spacing-md)' }}>
                LUTs, presets, overlays, and editing workflows crafted by professionals. Download once, use forever.
              </p>
              <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                <Link href="/store"><Btn variant="primary">Browse Store</Btn></Link>
                <Link href="/memberships"><Btn variant="outline">View Memberships</Btn></Link>
              </div>
            </ViewportMotion>
          </div>
        </div>
      </section>

      {/* Divider */}
      <ViewportMotion>
        <motion.div style={{ height: '1px', background: 'var(--color-outline-variant)', transformOrigin: 'left' }}
          initial={reduced ? {} : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        />
      </ViewportMotion>

      {/* Stats */}
      <section style={{ padding: 'var(--spacing-lg) 0', background: 'var(--color-surface-container-low)', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-md)' }}>
            {stats.map((s, i) => (
              <ViewportMotion key={s.label} delay={i * 0.09}>
                <div style={{ textAlign: 'center', padding: 'var(--spacing-md)', borderRight: i < 3 ? '1px solid var(--color-outline-variant)' : undefined }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.1 }}>
                    <StatCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginTop: '0.5rem' }}>{s.label}</p>
                </div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: 'var(--spacing-xl) 0', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container">
          <ViewportMotion>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--spacing-md)' }}>
              <h2>Featured Assets</h2>
              <Link href="/store">
                <motion.span className="label-caps" style={{ color: 'var(--color-on-surface-variant)' }}
                  whileHover={reduced ? undefined : { x: 3 }}>
                  View All →
                </motion.span>
              </Link>
            </div>
          </ViewportMotion>

          {/* Category filter */}
          <ViewportMotion delay={0.1}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: 'var(--spacing-md)', flexWrap: 'wrap' }}>
              {categories.map((cat, i) => (
                <motion.button
                  key={cat}
                  type="button"
                  style={{
                    padding: '6px 16px', border: '1px solid var(--color-outline-variant)',
                    background: i === 0 ? 'var(--color-primary)' : 'transparent',
                    color: i === 0 ? 'var(--color-on-primary)' : 'var(--color-on-surface-variant)',
                    fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans)',
                  }}
                  whileHover={reduced ? undefined : { scale: 1.05 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </ViewportMotion>

          <motion.div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {featuredProducts.map((product, i) => (
              <ViewportMotion key={product.id} delay={i * 0.09}>
                <Card>
                  <ImgPlaceholder height={200} label={product.category} />
                  <div style={{ marginTop: 'var(--spacing-sm)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h4 style={{ fontSize: '0.875rem', fontWeight: 600 }}>{product.title}</h4>
                      {product.tag && (
                        <span className="label-caps" style={{
                          padding: '2px 8px', border: '1px solid var(--color-outline)',
                          fontSize: '0.65rem', whiteSpace: 'nowrap', marginLeft: '0.5rem',
                        }}>{product.tag}</span>
                      )}
                    </div>
                    <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.75rem' }}>{product.category}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700 }}>{product.price}</span>
                      <Link href={`/store/${product.id}`}>
                        <Btn variant="outline" style={{ padding: '6px 16px', fontSize: '0.65rem' }}>Add to Cart</Btn>
                      </Link>
                    </div>
                  </div>
                </Card>
              </ViewportMotion>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--color-surface-container-low)', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container">
          <ViewportMotion>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-sm)' }}>Process</p>
            <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>How It Works</h2>
          </ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
            {steps.map((step, i) => (
              <ViewportMotion key={step.num} delay={i * 0.09}>
                <div style={{ padding: 'var(--spacing-md)', border: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
                  <div className="label-caps" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)', color: 'var(--color-outline-variant)' }}>
                    {step.num}
                  </div>
                  <motion.div style={{ height: '1px', background: 'var(--color-outline-variant)', transformOrigin: 'left', marginBottom: 'var(--spacing-sm)' }}
                    initial={reduced ? {} : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.9, delay: i * 0.15, ease: [0.76, 0, 0.24, 1] }}
                  />
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{step.title}</h3>
                  <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>{step.body}</p>
                </div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Banner */}
      <section style={{ padding: 'var(--spacing-xl) 0', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container">
          <ViewportMotion>
            <div style={{
              border: '1px solid var(--color-outline)', padding: 'var(--spacing-xl)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: 'var(--spacing-md)',
            }}>
              <div>
                <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Unlimited Access</p>
                <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>Get a Membership</h2>
                <p style={{ color: 'var(--color-on-surface-variant)', maxWidth: '480px' }}>
                  Unlock the full library with one flat subscription. New assets added every week.
                </p>
              </div>
              <Link href="/memberships"><Btn variant="primary" style={{ whiteSpace: 'nowrap' }}>View Plans</Btn></Link>
            </div>
          </ViewportMotion>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-lg) 0', background: 'var(--color-surface-container-low)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700 }}>PSP EDITING</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
              © 2026 PSP Editing. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
