'use client';
import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import { useProducts } from '@/hooks/useProducts';

const input: React.CSSProperties = { width: '100%', padding: '12px 16px', border: '1.5px solid var(--p2-outline-variant)', borderRadius: 'var(--p2-radius)', background: 'transparent', fontFamily: 'var(--p2-font-body)', fontSize: '0.9375rem', outline: 'none' };
const lbl: React.CSSProperties = { display: 'block', fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.4rem', color: 'var(--p2-on-surface-variant)' };

const cartItems = [
  { id: 'prod-001', title: 'Cinematic LUT Pack Vol.1', category: 'LUTs', price: 29 },
  { id: 'prod-002', title: 'Portrait Lightroom Presets', category: 'Presets', price: 19 },
];

export default function P2CheckoutPage() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState<'cart' | 'payment' | 'done'>('cart');
  const subtotal = cartItems.reduce((s, i) => s + i.price, 0);

  return (
    <div>
      <section style={{ padding: 'var(--p2-space-xl) 0', borderBottom: '1px solid var(--p2-outline-variant)', background: 'var(--p2-surface-lowest)' }}>
        <div className="p2-container">
          <ViewportMotion>
            <span className="p2-tag" style={{ marginBottom: '0.75rem' }}>Secure Checkout</span>
            <h1 className="p2-headline-lg" style={{ marginTop: '0.75rem' }}>Checkout</h1>
          </ViewportMotion>
          <div style={{ display: 'flex', gap: '2rem', marginTop: 'var(--p2-space-lg)' }}>
            {(['cart', 'payment', 'done'] as const).map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: 28, height: 28, borderRadius: 'var(--p2-radius-full)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8125rem', fontWeight: 700, fontFamily: 'var(--p2-font-body)', background: step === s ? 'var(--p2-primary)' : 'var(--p2-surface-container)', color: step === s ? 'white' : 'var(--p2-on-surface-variant)' }}>{i + 1}</span>
                <span className="p2-label" style={{ fontSize: '0.7rem', color: step === s ? 'var(--p2-on-surface)' : 'var(--p2-on-surface-variant)' }}>{s === 'cart' ? 'Cart' : s === 'payment' ? 'Payment' : 'Done'}</span>
                {i < 2 && <span style={{ color: 'var(--p2-outline-variant)', marginLeft: '0.5rem' }}>→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="p2-container" style={{ padding: 'var(--p2-space-2xl) var(--p2-space-page)', display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--p2-space-2xl)' }}>
        <div>
          <AnimatePresence mode="wait">
            {step === 'cart' && (
              <motion.div key="cart" initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -6 }} transition={{ duration: 0.3 }}>
                <h2 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--p2-space-lg)' }}>Your Cart</h2>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: 'var(--p2-space-lg)', padding: 'var(--p2-space-lg) 0', borderBottom: '1px solid var(--p2-outline-variant)', alignItems: 'center' }}>
                    <div style={{ width: 80, height: 80, borderRadius: 'var(--p2-radius)', background: 'var(--p2-surface-container)', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontFamily: 'var(--p2-font-body)', fontWeight: 700, fontSize: '0.9375rem' }}>{item.title}</h4>
                      <span className="p2-tag" style={{ fontSize: '0.6rem', marginTop: '0.25rem' }}>{item.category}</span>
                    </div>
                    <span style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.375rem', fontWeight: 600 }}>${item.price}</span>
                  </div>
                ))}
                <div style={{ marginTop: 'var(--p2-space-lg)' }}>
                  <button type="button" className="p2-btn-primary" onClick={() => setStep('payment')}>Continue to Payment</button>
                </div>
              </motion.div>
            )}
            {step === 'payment' && (
              <motion.div key="payment" initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -6 }} transition={{ duration: 0.3 }}>
                <h2 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--p2-space-lg)' }}>Payment Details</h2>
                <div style={{ display: 'grid', gap: 'var(--p2-space-md)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--p2-space-md)' }}>
                    <div><label style={lbl}>First Name</label><input style={input} placeholder="Jane" /></div>
                    <div><label style={lbl}>Last Name</label><input style={input} placeholder="Doe" /></div>
                  </div>
                  <div><label style={lbl}>Email</label><input style={input} type="email" placeholder="jane@example.com" /></div>
                  <div><label style={lbl}>Card Number</label><input style={input} placeholder="4242 4242 4242 4242" /></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--p2-space-md)' }}>
                    <div><label style={lbl}>Expiry</label><input style={input} placeholder="MM / YY" /></div>
                    <div><label style={lbl}>CVC</label><input style={input} placeholder="123" /></div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'var(--p2-space-lg)' }}>
                  <button type="button" className="p2-btn-outline" style={{ fontSize: '0.875rem', padding: '10px 20px' }} onClick={() => setStep('cart')}>← Back</button>
                  <button type="button" className="p2-btn-primary" onClick={() => setStep('done')}>Complete Purchase</button>
                </div>
              </motion.div>
            )}
            {step === 'done' && (
              <motion.div key="done" initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }} transition={{ duration: 0.3 }}
                style={{ textAlign: 'center', padding: 'var(--p2-space-2xl) 0' }}>
                <div style={{ width: 72, height: 72, borderRadius: 'var(--p2-radius-full)', background: 'var(--p2-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--p2-space-lg)' }}>
                  <span style={{ fontSize: '2rem', color: 'white' }}>✓</span>
                </div>
                <h2 style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '2rem', marginBottom: '0.75rem' }}>Order Confirmed!</h2>
                <p style={{ fontFamily: 'var(--p2-font-body)', color: 'var(--p2-on-surface-variant)', marginBottom: 'var(--p2-space-lg)' }}>Your downloads are ready. Check your email for the receipt.</p>
                <button type="button" className="p2-btn-primary" onClick={() => window.location.href = '/p2/dashboard'}>Go to Dashboard</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <ViewportMotion>
          <div style={{ background: 'var(--p2-surface-lowest)', borderRadius: 'var(--p2-radius-xl)', padding: 'var(--p2-space-xl)', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', position: 'sticky', top: '80px' }}>
            <p className="p2-label" style={{ fontSize: '0.7rem', marginBottom: 'var(--p2-space-lg)', color: 'var(--p2-on-surface-variant)' }}>Order Summary</p>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontFamily: 'var(--p2-font-body)', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--p2-on-surface-variant)' }}>{item.title}</span>
                <span>${item.price}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--p2-outline-variant)', marginTop: 'var(--p2-space-md)', paddingTop: 'var(--p2-space-md)', display: 'flex', justifyContent: 'space-between' }}>
              <p className="p2-label" style={{ fontSize: '0.65rem' }}>Total</p>
              <span style={{ fontFamily: 'var(--p2-font-headline)', fontSize: '1.75rem', fontWeight: 600, color: 'var(--p2-primary)' }}>${subtotal}</span>
            </div>
          </div>
        </ViewportMotion>
      </div>
    </div>
  );
}
