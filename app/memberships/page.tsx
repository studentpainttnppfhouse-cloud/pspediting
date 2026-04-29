'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import Btn from '@/components/Btn';
import StatCounter from '@/components/StatCounter';

const plans = [
  {
    name: 'Starter',
    price: '$9',
    period: '/mo',
    description: 'Perfect for hobbyists and beginners.',
    features: ['50 downloads/month', 'Access to Presets & LUTs', 'Community access', 'Email support'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/mo',
    description: 'For working professionals who need more.',
    features: ['Unlimited downloads', 'Full library access', 'New releases early access', 'Priority support', 'Commercial license'],
    cta: 'Go Pro',
    highlight: true,
  },
  {
    name: 'Studio',
    price: '$49',
    period: '/mo',
    description: 'For studios and agencies.',
    features: ['Everything in Pro', 'Team seats (up to 5)', 'Custom LUT requests', 'Dedicated account manager', 'Invoice billing'],
    cta: 'Contact Us',
    highlight: false,
  },
];

const faqs = [
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel anytime from your dashboard. No lock-ins, no cancellation fees.' },
  { q: 'Do downloads expire?', a: 'No. Once downloaded, assets are yours forever regardless of membership status.' },
  { q: 'Is there a free trial?', a: 'We offer a 7-day money-back guarantee on all plans — no questions asked.' },
  { q: 'What formats are included?', a: 'Assets are compatible with Lightroom, Photoshop, Premiere Pro, DaVinci Resolve, and Final Cut Pro.' },
];

export default function MembershipsPage() {
  const reduced = useReducedMotion();

  return (
    <div>
      {/* Header */}
      <section style={{ padding: 'var(--spacing-xl) 0', borderBottom: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <ViewportMotion>
            <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '0.75rem' }}>Membership Plans</p>
            <h1 style={{ marginBottom: 'var(--spacing-sm)' }}>Unlimited Access to Everything</h1>
            <p style={{ fontSize: '1.125rem', color: 'var(--color-on-surface-variant)', maxWidth: '520px', margin: '0 auto' }}>
              One subscription. The entire library. New assets every week.
            </p>
          </ViewportMotion>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: 'var(--spacing-md) 0', background: 'var(--color-surface-container-low)', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-xl)' }}>
            {[
              { value: 2400, suffix: '+', label: 'Assets' },
              { value: 18000, suffix: '+', label: 'Members' },
              { value: 50, suffix: '+', label: 'New/Week' },
            ].map((s, i) => (
              <ViewportMotion key={s.label} delay={i * 0.09}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 700 }}><StatCounter value={s.value} suffix={s.suffix} /></div>
                  <p className="label-caps" style={{ fontSize: '0.65rem', color: 'var(--color-on-surface-variant)' }}>{s.label}</p>
                </div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section style={{ padding: 'var(--spacing-xl) 0', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
            {plans.map((plan, i) => (
              <ViewportMotion key={plan.name} delay={i * 0.09}>
                <motion.div
                  style={{
                    border: plan.highlight ? '2px solid var(--color-primary)' : '1px solid var(--color-outline-variant)',
                    background: plan.highlight ? 'var(--color-primary)' : 'var(--color-surface-container-lowest)',
                    padding: 'var(--spacing-lg)',
                    color: plan.highlight ? 'var(--color-on-primary)' : 'var(--color-on-surface)',
                    position: 'relative',
                  }}
                  whileHover={reduced ? undefined : { y: -7, scale: 1.018 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  {plan.highlight && (
                    <span className="label-caps" style={{
                      position: 'absolute', top: '-1px', right: 'var(--spacing-md)',
                      background: 'var(--color-surface-container-lowest)', color: 'var(--color-primary)',
                      padding: '4px 12px', border: '1px solid var(--color-primary)', fontSize: '0.65rem',
                    }}>Most Popular</span>
                  )}
                  <p className="label-caps" style={{ marginBottom: '0.5rem', color: plan.highlight ? 'rgba(255,255,255,0.7)' : 'var(--color-on-surface-variant)', fontSize: '0.7rem' }}>{plan.name}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1 }}>{plan.price}</span>
                    <span style={{ color: plan.highlight ? 'rgba(255,255,255,0.7)' : 'var(--color-on-surface-variant)' }}>{plan.period}</span>
                  </div>
                  <p style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-md)', color: plan.highlight ? 'rgba(255,255,255,0.8)' : 'var(--color-on-surface-variant)' }}>{plan.description}</p>
                  <motion.div style={{ height: '1px', background: plan.highlight ? 'rgba(255,255,255,0.3)' : 'var(--color-outline-variant)', marginBottom: 'var(--spacing-md)', transformOrigin: 'left' }}
                    initial={reduced ? {} : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.9, delay: i * 0.15, ease: [0.76, 0, 0.24, 1] }}
                  />
                  <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display: 'flex', gap: '0.5rem', padding: '5px 0', fontSize: '0.875rem', color: plan.highlight ? 'rgba(255,255,255,0.9)' : 'var(--color-on-surface-variant)', alignItems: 'flex-start' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.65rem', marginTop: '2px' }}>✓</span> {f}
                      </div>
                    ))}
                  </div>
                  <Btn
                    variant={plan.highlight ? 'outline' : 'primary'}
                    style={{
                      width: '100%', justifyContent: 'center',
                      ...(plan.highlight ? { borderColor: 'white', color: 'white' } : {}),
                    }}
                  >
                    {plan.cta}
                  </Btn>
                </motion.div>
              </ViewportMotion>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--color-surface-container-low)', borderBottom: '1px solid var(--color-outline-variant)' }}>
        <div className="container" style={{ maxWidth: '720px', margin: '0 auto', padding: '0 var(--spacing-gutter)' }}>
          <ViewportMotion>
            <h2 style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center' }}>Frequently Asked Questions</h2>
          </ViewportMotion>
          {faqs.map((faq, i) => (
            <ViewportMotion key={faq.q} delay={i * 0.09}>
              <div style={{ borderBottom: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-md) 0' }}>
                <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>{faq.q}</h4>
                <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>{faq.a}</p>
              </div>
            </ViewportMotion>
          ))}
        </div>
      </section>
    </div>
  );
}
