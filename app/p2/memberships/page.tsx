'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import StatCounter from '@/components/StatCounter';

const plans = [
  { name: 'Starter', price: 9, period: '/mo', description: 'Perfect for hobbyists and beginners.', features: ['50 downloads/month', 'Presets & LUTs access', 'Community forum', 'Email support'], primary: false },
  { name: 'Pro', price: 19, period: '/mo', description: 'For working professionals who need more.', features: ['Unlimited downloads', 'Full library access', 'Early access to new drops', 'Priority support', 'Commercial license'], primary: true },
  { name: 'Studio', price: 49, period: '/mo', description: 'For studios and agencies at scale.', features: ['Everything in Pro', 'Team seats (up to 5)', 'Custom requests', 'Dedicated manager', 'Invoice billing'], primary: false },
];

const faqs = [
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel from your dashboard with one click. No lock-ins or fees.' },
  { q: 'Do downloads expire?', a: 'Never. Assets downloaded remain yours regardless of membership status.' },
  { q: 'Is there a free trial?', a: '7-day money-back guarantee on all plans, no questions asked.' },
  { q: 'What formats are included?', a: 'Compatible with Lightroom, Photoshop, Premiere Pro, DaVinci Resolve, Final Cut Pro, and Capture One.' },
];

export default function P2MembershipsPage() {
  const reduced = useReducedMotion();

  return (
    <div>
      {/* Header */}
      <section className="p2-grid-bg" style={{ padding: 'var(--p2-space-2xl) 0', borderBottom: '1px solid var(--p2-outline-variant)', textAlign: 'center' }}>
        <div className="p2-container">
          <ViewportMotion>
            <span className="p2-tag" style={{ marginBottom: '0.75rem' }}>Membership Plans</span>
            <h1 className="p2-headline-lg" style={{ marginTop: '0.75rem', marginBottom: '0.75rem' }}>Unlimited Access to Everything</h1>
            <p style={{ fontFamily: 'var(--p2-font-body)', fontSize: '1.125rem', color: 'var(--p2-on-surface-variant)', maxWidth: 520, margin: '0 auto' }}>One subscription. The entire library. New assets every week.</p>
          </ViewportMotion>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: 'var(--p2-space-lg) 0', background: 'var(--p2-surface-container)', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container" style={{ display: 'flex', justifyContent: 'center', gap: 'var(--p2-space-2xl)' }}>
          {[{ v: 2400, s: '+', l: 'Assets' }, { v: 18000, s: '+', l: 'Members' }, { v: 50, s: '+', l: 'New/Week' }].map((s, i) => (
            <ViewportMotion key={s.l} delay={i * 0.09}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '2rem', fontWeight: 600, color: 'var(--p2-primary)' }}><StatCounter value={s.v} suffix={s.s} /></div>
                <p className="p2-label" style={{ fontSize: '0.65rem', color: 'var(--p2-on-surface-variant)' }}>{s.l}</p>
              </div>
            </ViewportMotion>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section style={{ padding: 'var(--p2-space-2xl) 0', borderBottom: '1px solid var(--p2-outline-variant)' }}>
        <div className="p2-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--p2-space-lg)' }}>
            {plans.map((plan, i) => (
              <ViewportMotion key={plan.name} delay={i * 0.09}>
                <motion.div
                  style={{ background: plan.primary ? 'var(--p2-primary)' : 'var(--p2-surface-lowest)', borderRadius: 'var(--p2-radius-xl)', padding: 'var(--p2-space-2xl)', boxShadow: plan.primary ? 'none' : '0 4px 20px rgba(0,0,0,0.05)', color: plan.primary ? 'white' : 'var(--p2-on-surface)', position: 'relative', overflow: 'hidden' }}
                  whileHover={reduced ? undefined : { y: -7, scale: 1.018 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  {plan.primary && (
                    <span style={{ position: 'absolute', top: 'var(--p2-space-md)', right: 'var(--p2-space-md)', background: 'rgba(255,255,255,0.2)', color: 'white', padding: '4px 12px', borderRadius: 'var(--p2-radius-full)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Most Popular</span>
                  )}
                  <p className="p2-label" style={{ fontSize: '0.7rem', color: plan.primary ? 'rgba(255,255,255,0.7)' : 'var(--p2-on-surface-variant)', marginBottom: '0.5rem' }}>{plan.name}</p>
                  <div style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '3.5rem', fontWeight: 600, lineHeight: 1, marginBottom: '0.25rem' }}>${plan.price}<span style={{ fontSize: '1rem', fontFamily: 'var(--p2-font-body)', fontWeight: 400, opacity: 0.7 }}>{plan.period}</span></div>
                  <p style={{ fontFamily: 'var(--p2-font-body)', fontSize: '0.9375rem', marginBottom: 'var(--p2-space-lg)', opacity: 0.8 }}>{plan.description}</p>
                  <div style={{ height: '1px', background: plan.primary ? 'rgba(255,255,255,0.25)' : 'var(--p2-outline-variant)', marginBottom: 'var(--p2-space-lg)' }} />
                  <div style={{ marginBottom: 'var(--p2-space-xl)' }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display: 'flex', gap: '0.5rem', padding: '5px 0', fontSize: '0.9375rem', fontFamily: 'var(--p2-font-body)', opacity: 0.9 }}>
                        <span style={{ fontWeight: 700, color: plan.primary ? 'rgba(255,255,255,0.8)' : 'var(--p2-primary)', marginTop: 2 }}>✓</span>{f}
                      </div>
                    ))}
                  </div>
                  <button type="button"
                    style={{ width: '100%', padding: '14px', borderRadius: 'var(--p2-radius-full)', border: plan.primary ? '2px solid rgba(255,255,255,0.8)' : '2px solid var(--p2-primary)', background: plan.primary ? 'transparent' : 'var(--p2-primary)', color: plan.primary ? 'white' : 'white', fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
                    Get {plan.name}
                  </button>
                </motion.div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: 'var(--p2-space-2xl) 0' }}>
        <div className="p2-container" style={{ maxWidth: 720, margin: '0 auto', padding: '0 var(--p2-space-page)' }}>
          <ViewportMotion><h2 className="p2-headline-md" style={{ textAlign: 'center', marginBottom: 'var(--p2-space-2xl)' }}>Frequently Asked Questions</h2></ViewportMotion>
          {faqs.map((faq, i) => (
            <ViewportMotion key={faq.q} delay={i * 0.09}>
              <div style={{ background: 'var(--p2-surface-lowest)', borderRadius: 'var(--p2-radius-lg)', padding: 'var(--p2-space-lg)', marginBottom: 'var(--p2-space-sm)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h4 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.125rem', fontWeight: 500, marginBottom: '0.5rem' }}>{faq.q}</h4>
                <p style={{ fontFamily: 'var(--p2-font-body)', color: 'var(--p2-on-surface-variant)', fontSize: '0.9375rem', lineHeight: 1.6 }}>{faq.a}</p>
              </div>
            </ViewportMotion>
          ))}
        </div>
      </section>
    </div>
  );
}
