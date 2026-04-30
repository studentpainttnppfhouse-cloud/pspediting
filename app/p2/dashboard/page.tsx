'use client';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import StatCounter from '@/components/StatCounter';

const purchases = [
  { id: 'prod-001', title: 'Cinematic LUT Pack Vol.1', category: 'LUTs', date: 'Apr 28, 2026', price: '$29' },
  { id: 'prod-002', title: 'Portrait Lightroom Presets', category: 'Presets', date: 'Apr 20, 2026', price: '$19' },
  { id: 'prod-004', title: 'Moody Color Grade Bundle', category: 'Bundles', date: 'Mar 15, 2026', price: '$39' },
];

const navItems = ['Overview', 'Downloads', 'Orders', 'Settings'];

export default function P2DashboardPage() {
  const reduced = useReducedMotion();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: 'calc(100vh - 68px)' }}>
      {/* Sidebar */}
      <aside style={{ background: 'var(--p2-surface-container)', borderRight: '1px solid var(--p2-outline-variant)', padding: 'var(--p2-space-xl) 0' }}>
        <div style={{ padding: '0 var(--p2-space-lg)' }}>
          <div style={{ marginBottom: 'var(--p2-space-xl)' }}>
            <div style={{ width: 56, height: 56, borderRadius: 'var(--p2-radius-full)', background: 'var(--p2-primary-container)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--p2-primary)' }}>J</span>
            </div>
            <p style={{ fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.9375rem' }}>Jane Doe</p>
            <p style={{ fontFamily: 'var(--p2-font-body)', fontSize: '0.8125rem', color: 'var(--p2-on-surface-variant)' }}>Pro Member</p>
          </div>
          <nav>
            {navItems.map((item, i) => (
              <motion.div key={item}
                style={{ padding: '10px 14px', marginBottom: '4px', cursor: 'pointer', background: i === 0 ? 'var(--p2-primary-container)' : 'transparent', borderRadius: 'var(--p2-radius)', fontFamily: 'var(--p2-font-body)', fontWeight: i === 0 ? 700 : 500, fontSize: '0.9375rem', color: i === 0 ? 'var(--p2-on-primary-container)' : 'var(--p2-on-surface-variant)' }}
                whileHover={reduced ? undefined : { x: i === 0 ? 0 : 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >{item}</motion.div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main */}
      <div style={{ padding: 'var(--p2-space-xl) var(--p2-space-2xl)' }}>
        <ViewportMotion>
          <h1 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '2rem', fontWeight: 500, marginBottom: '0.25rem' }}>Dashboard</h1>
          <p style={{ fontFamily: 'var(--p2-font-body)', color: 'var(--p2-on-surface-variant)', marginBottom: 'var(--p2-space-xl)' }}>Welcome back, Jane.</p>
        </ViewportMotion>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--p2-space-lg)', marginBottom: 'var(--p2-space-2xl)' }}>
          {[
            { l: 'Purchases', v: 14, s: '' },
            { l: 'Downloads', v: 14, s: '' },
            { l: 'Spent', v: 187, p: '$', s: '' },
            { l: 'Member Since', v: 2024, s: '' },
          ].map((stat, i) => (
            <ViewportMotion key={stat.l} delay={i * 0.09}>
              <div style={{ background: 'var(--p2-surface-lowest)', borderRadius: 'var(--p2-radius-xl)', padding: 'var(--p2-space-lg)', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
                <div style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '2rem', fontWeight: 600, color: 'var(--p2-primary)', lineHeight: 1, marginBottom: '0.25rem' }}>
                  <StatCounter value={stat.v} prefix={stat.p} suffix={stat.s} />
                </div>
                <p className="p2-label" style={{ fontSize: '0.65rem', color: 'var(--p2-on-surface-variant)' }}>{stat.l}</p>
              </div>
            </ViewportMotion>
          ))}
        </div>

        {/* Purchases */}
        <ViewportMotion>
          <h2 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--p2-space-lg)' }}>Recent Purchases</h2>
        </ViewportMotion>
        <div style={{ background: 'var(--p2-surface-lowest)', borderRadius: 'var(--p2-radius-xl)', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 'var(--p2-space-lg)', padding: '12px var(--p2-space-lg)', background: 'var(--p2-surface-container)' }}>
            {['Product', 'Date', 'Price', 'Action'].map(h => <span key={h} className="p2-label" style={{ fontSize: '0.65rem', color: 'var(--p2-on-surface-variant)' }}>{h}</span>)}
          </div>
          {purchases.map((item, i) => (
            <ViewportMotion key={item.id} delay={i * 0.06}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 'var(--p2-space-lg)', padding: 'var(--p2-space-md) var(--p2-space-lg)', alignItems: 'center', borderBottom: i < purchases.length - 1 ? '1px solid var(--p2-outline-variant)' : undefined }}>
                <div>
                  <p style={{ fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.875rem' }}>{item.title}</p>
                  <span className="p2-tag" style={{ fontSize: '0.6rem', marginTop: '0.25rem' }}>{item.category}</span>
                </div>
                <span style={{ fontFamily: 'var(--p2-font-body)', fontSize: '0.875rem', color: 'var(--p2-on-surface-variant)', whiteSpace: 'nowrap' }}>{item.date}</span>
                <span style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.125rem', fontWeight: 600, color: 'var(--p2-primary)' }}>{item.price}</span>
                <motion.button type="button" className="p2-btn-primary" style={{ padding: '6px 16px', fontSize: '0.8125rem' }}
                  whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}>Download</motion.button>
              </div>
            </ViewportMotion>
          ))}
        </div>
      </div>
    </div>
  );
}
