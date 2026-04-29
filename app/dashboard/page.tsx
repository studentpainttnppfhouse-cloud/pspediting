'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import ImgPlaceholder from '@/components/ImgPlaceholder';
import Btn from '@/components/Btn';
import StatCounter from '@/components/StatCounter';

const purchases = [
  { id: 1, title: 'Cinematic LUT Pack Vol.1', category: 'LUTs', date: 'Apr 28, 2026', price: '$29' },
  { id: 2, title: 'Portrait Lightroom Presets', category: 'Presets', date: 'Apr 20, 2026', price: '$19' },
  { id: 3, title: 'Film Grain Overlays', category: 'Overlays', date: 'Mar 15, 2026', price: '$15' },
  { id: 4, title: 'Moody Color Grade Bundle', category: 'Bundles', date: 'Feb 10, 2026', price: '$39' },
];

const nav = ['Overview', 'Downloads', 'Orders', 'Settings'];

export default function DashboardPage() {
  const reduced = useReducedMotion();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: 'calc(100vh - 64px)' }}>
      {/* Sidebar */}
      <aside style={{ borderRight: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-lg) 0', background: 'var(--color-surface-container-low)' }}>
        <div style={{ padding: '0 var(--spacing-md)' }}>
          <div style={{ marginBottom: 'var(--spacing-lg)' }}>
            <ImgPlaceholder width={56} height={56} label="Avatar" style={{ marginBottom: '0.75rem' }} />
            <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>John Doe</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>Pro Member</p>
          </div>
          <nav>
            {nav.map((item, i) => (
              <motion.div
                key={item}
                style={{
                  padding: '10px 12px', marginBottom: '2px', cursor: 'pointer',
                  background: i === 0 ? 'var(--color-surface-container-highest)' : 'transparent',
                  borderLeft: i === 0 ? '2px solid var(--color-primary)' : '2px solid transparent',
                  fontSize: '0.875rem', fontWeight: i === 0 ? 600 : 400,
                }}
                whileHover={reduced ? undefined : { x: 3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                {item}
              </motion.div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main */}
      <div style={{ padding: 'var(--spacing-lg) var(--spacing-xl)' }}>
        <ViewportMotion>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Dashboard</h1>
          <p style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-lg)' }}>Welcome back, John.</p>
        </ViewportMotion>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
          {[
            { label: 'Total Purchases', value: 14, suffix: '' },
            { label: 'Downloads', value: 14, suffix: '' },
            { label: 'Amount Spent', value: 187, prefix: '$', suffix: '' },
            { label: 'Member Since', value: 2024, suffix: '' },
          ].map((stat, i) => (
            <ViewportMotion key={stat.label} delay={i * 0.09}>
              <div style={{ border: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-md)', background: 'var(--color-surface-container-lowest)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.1, marginBottom: '0.5rem' }}>
                  <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <p className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>{stat.label}</p>
              </div>
            </ViewportMotion>
          ))}
        </div>

        {/* Recent Purchases */}
        <ViewportMotion>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--spacing-md)' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Recent Purchases</h2>
            <motion.span className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)', cursor: 'pointer' }}
              whileHover={reduced ? undefined : { x: 3 }}>
              View All →
            </motion.span>
          </div>
        </ViewportMotion>

        <div style={{ border: '1px solid var(--color-outline-variant)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 'var(--spacing-md)', padding: '10px var(--spacing-md)', background: 'var(--color-surface-container)', borderBottom: '1px solid var(--color-outline-variant)' }}>
            <span className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>Product</span>
            <span className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>Date</span>
            <span className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>Price</span>
            <span className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>Action</span>
          </div>
          {purchases.map((item, i) => (
            <ViewportMotion key={item.id} delay={i * 0.05}>
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr auto auto auto',
                gap: 'var(--spacing-md)', padding: 'var(--spacing-sm) var(--spacing-md)',
                alignItems: 'center',
                borderBottom: i < purchases.length - 1 ? '1px solid var(--color-outline-variant)' : undefined,
                background: 'var(--color-surface-container-lowest)',
              }}>
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.875rem' }}>{item.title}</p>
                  <p className="label-caps" style={{ fontSize: '0.6rem', color: 'var(--color-on-surface-variant)' }}>{item.category}</p>
                </div>
                <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', whiteSpace: 'nowrap' }}>{item.date}</span>
                <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>{item.price}</span>
                <motion.button
                  type="button"
                  style={{
                    padding: '6px 14px', border: '1px solid var(--color-outline-variant)',
                    background: 'transparent', fontSize: '0.65rem', fontWeight: 600,
                    letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-sans)',
                    cursor: 'pointer',
                  }}
                  whileHover={reduced ? undefined : { scale: 1.05 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  Download
                </motion.button>
              </div>
            </ViewportMotion>
          ))}
        </div>
      </div>
    </div>
  );
}
