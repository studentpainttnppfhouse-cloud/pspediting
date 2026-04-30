'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useProducts } from '@/hooks/useProducts';
import ViewportMotion from '@/components/ViewportMotion';
import StatCounter from '@/components/StatCounter';

function P2ImgPlaceholder({ height = 240, label }: { height?: number; label?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="p2-img-placeholder"
      style={{ height, width: '100%' }}
      initial={reduced ? { opacity: 0 } : { scale: 0.92, opacity: 0, filter: 'blur(10px)' }}
      animate={reduced ? { opacity: 1 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1="0" y1="0" x2="100" y2="100" stroke="var(--p2-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="var(--p2-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {label && <span className="p2-label" style={{ position: 'relative', fontSize: '0.65rem', color: 'var(--p2-on-surface-variant)' }}>{label}</span>}
    </motion.div>
  );
}

const steps = [
  { num: '01', title: 'Discover', body: 'Browse thousands of curated assets from professional editors worldwide.' },
  { num: '02', title: 'Purchase', body: 'Secure checkout. Instant download. No subscriptions needed.' },
  { num: '03', title: 'Create', body: 'Import into your workflow and deliver breathtaking work, faster.' },
];

export default function P2HomePage() {
  const reduced = useReducedMotion();
  const { products: featured } = useProducts({ featured: true });

  return (
    <div>
      {/* Hero — grid bg */}
      <section className="p2-grid-bg" style={{ padding: 'var(--p2-space-2xl) 0', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container">
          <ViewportMotion>
            <span className="p2-tag" style={{ marginBottom: 'var(--p2-space-lg)' }}>Creative Marketplace</span>
          </ViewportMotion>
          <motion.h1
            className="p2-headline-xl"
            style={{ maxWidth: 820, marginBottom: 'var(--p2-space-lg)', marginTop: 'var(--p2-space-md)' }}
            initial="hidden" animate="visible"
          >
            {['Your', 'editing', 'workflow,', 'elevated.'].map((word, i) => (
              <motion.span key={i} style={{ display: 'inline-block', marginRight: '0.3em' }}
                variants={{
                  hidden: { filter: 'blur(10px)', opacity: 0, y: 40 },
                  visible: { filter: 'blur(0px)', opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] } }
                }}>
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <ViewportMotion delay={0.5}>
            <p style={{ fontFamily: 'var(--p2-font-body)', fontSize: '1.125rem', color: 'var(--p2-on-surface-variant)', maxWidth: 560, marginBottom: 'var(--p2-space-xl)', lineHeight: 1.7 }}>
              LUTs, presets, overlays and complete workflows from the world&apos;s best editors. Professional quality, instant download.
            </p>
            <div style={{ display: 'flex', gap: 'var(--p2-space-md)', flexWrap: 'wrap' }}>
              <Link href="/p2/store" className="p2-btn-primary">Shop Now</Link>
              <Link href="/p2/memberships" className="p2-btn-outline">Get Unlimited Access</Link>
            </div>
          </ViewportMotion>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: 'var(--p2-space-xl) 0', background: 'var(--p2-surface-container)', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--p2-space-lg)' }}>
            {[
              { value: 2400, suffix: '+', label: 'Creative Assets' },
              { value: 18000, suffix: '+', label: 'Active Members' },
              { value: 340000, suffix: '+', label: 'Downloads' },
              { value: 4, suffix: '.9', label: 'Avg. Rating' },
            ].map((s, i) => (
              <ViewportMotion key={s.label} delay={i * 0.09}>
                <div style={{ textAlign: 'center', padding: 'var(--p2-space-lg)', borderRight: i < 3 ? '1px solid var(--p2-outline-variant)' : undefined }}>
                  <div style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '2.5rem', fontWeight: 600, color: 'var(--p2-primary)', lineHeight: 1 }}>
                    <StatCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <p className="p2-label" style={{ fontSize: '0.7rem', color: 'var(--p2-on-surface-variant)', marginTop: '0.5rem' }}>{s.label}</p>
                </div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: 'var(--p2-space-2xl) 0', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container">
          <ViewportMotion>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--p2-space-xl)' }}>
              <div>
                <span className="p2-tag" style={{ marginBottom: '0.75rem' }}>Handpicked</span>
                <h2 className="p2-headline-md" style={{ marginTop: '0.75rem' }}>Featured Assets</h2>
              </div>
              <Link href="/p2/store" className="p2-btn-outline" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>View All</Link>
            </div>
          </ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--p2-space-lg)' }}>
            {featured.slice(0, 6).map((product, i) => (
              <ViewportMotion key={product.id} delay={i * 0.09}>
                <motion.div className="p2-card"
                  whileHover={reduced ? undefined : { y: -7, scale: 1.018 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                  <P2ImgPlaceholder height={200} label={product.category} />
                  <div style={{ padding: 'var(--p2-space-lg)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h4 style={{ fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.9375rem', flex: 1 }}>{product.title}</h4>
                    </div>
                    <span className="p2-tag" style={{ fontSize: '0.6rem', marginBottom: 'var(--p2-space-md)' }}>{product.category}</span>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--p2-space-md)' }}>
                      <span style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.5rem', fontWeight: 600 }}>${product.price}</span>
                      <Link href={`/p2/store/${product.id}`} className="p2-btn-primary" style={{ padding: '8px 18px', fontSize: '0.8125rem' }}>View</Link>
                    </div>
                  </div>
                </motion.div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: 'var(--p2-space-2xl) 0', background: 'var(--p2-surface-container)', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container">
          <ViewportMotion>
            <span className="p2-tag" style={{ marginBottom: 'var(--p2-space-md)' }}>Simple Process</span>
            <h2 className="p2-headline-md" style={{ marginTop: '0.75rem', marginBottom: 'var(--p2-space-xl)' }}>How it works</h2>
          </ViewportMotion>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--p2-space-lg)' }}>
            {steps.map((step, i) => (
              <ViewportMotion key={step.num} delay={i * 0.09}>
                <div style={{ padding: 'var(--p2-space-xl)', background: 'var(--p2-surface-lowest)', borderRadius: 'var(--p2-radius-xl)', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
                  <div style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '3rem', fontWeight: 600, color: 'var(--p2-primary-container)', lineHeight: 1, marginBottom: 'var(--p2-space-md)' }}>{step.num}</div>
                  <h3 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.25rem', fontWeight: 500, marginBottom: '0.5rem' }}>{step.title}</h3>
                  <p style={{ color: 'var(--p2-on-surface-variant)', fontSize: '0.9375rem', lineHeight: 1.6 }}>{step.body}</p>
                </div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'var(--p2-space-2xl) 0' }}>
        <div className="p2-container">
          <ViewportMotion>
            <div style={{ background: 'var(--p2-primary)', borderRadius: 'var(--p2-radius-xl)', padding: 'var(--p2-space-2xl)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--p2-space-xl)', flexWrap: 'wrap' }}>
              <div>
                <span className="p2-tag" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginBottom: '0.75rem' }}>Membership</span>
                <h2 className="p2-headline-md" style={{ color: 'white', marginTop: '0.75rem', marginBottom: '0.75rem' }}>Unlimited Everything</h2>
                <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: 480, lineHeight: 1.6 }}>One subscription. The full library. New drops every week. Cancel anytime.</p>
              </div>
              <Link href="/p2/memberships" className="p2-btn-primary" style={{ background: 'white', color: 'var(--p2-primary)', whiteSpace: 'nowrap', flexShrink: 0 }}>View Plans</Link>
            </div>
          </ViewportMotion>
        </div>
      </section>
    </div>
  );
}
