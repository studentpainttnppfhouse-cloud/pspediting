'use client';
import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import ViewportMotion from '@/components/ViewportMotion';
import Btn from '@/components/Btn';
import ImgPlaceholder from '@/components/ImgPlaceholder';

const cartItems = [
  { id: 1, title: 'Cinematic LUT Pack Vol.1', category: 'LUTs', price: 29 },
  { id: 2, title: 'Portrait Lightroom Presets', category: 'Presets', price: 19 },
];

const inputStyle = {
  width: '100%', padding: '12px', border: '1px solid var(--color-outline-variant)',
  background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: '0.875rem',
  outline: 'none',
};
const labelStyle = { display: 'block', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' as const, marginBottom: '0.5rem', color: 'var(--color-on-surface-variant)' };

export default function CheckoutPage() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState<'cart' | 'payment' | 'confirm'>('cart');
  const subtotal = cartItems.reduce((s, i) => s + i.price, 0);

  return (
    <div>
      <section style={{ padding: 'var(--spacing-lg) 0', borderBottom: '1px solid var(--color-outline-variant)', background: 'var(--color-surface-container-lowest)' }}>
        <div className="container">
          <ViewportMotion>
            <h1>Checkout</h1>
          </ViewportMotion>
          {/* Steps */}
          <div style={{ display: 'flex', gap: '2rem', marginTop: 'var(--spacing-sm)' }}>
            {(['cart', 'payment', 'confirm'] as const).map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{
                  width: 24, height: 24, border: '1px solid', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                  borderColor: step === s ? 'var(--color-primary)' : 'var(--color-outline-variant)',
                  background: step === s ? 'var(--color-primary)' : 'transparent',
                  color: step === s ? 'var(--color-on-primary)' : 'var(--color-on-surface-variant)',
                }}>{i + 1}</span>
                <span className="label-caps" style={{ color: step === s ? 'var(--color-on-surface)' : 'var(--color-on-surface-variant)', fontSize: '0.7rem' }}>
                  {s === 'cart' ? 'Cart' : s === 'payment' ? 'Payment' : 'Confirm'}
                </span>
                {i < 2 && <span style={{ color: 'var(--color-outline-variant)', marginLeft: '0.5rem' }}>—</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: 'var(--spacing-xl) var(--spacing-gutter)', display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--spacing-xl)' }}>

        {/* Left */}
        <div>
          <AnimatePresence mode="wait">
            {step === 'cart' && (
              <motion.div key="cart"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, filter: 'blur(4px)', y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>Your Cart</h2>
                {cartItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: 'var(--spacing-md)', padding: 'var(--spacing-md) 0', borderBottom: '1px solid var(--color-outline-variant)', alignItems: 'center' }}>
                    <ImgPlaceholder width={80} height={80} label={item.category} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.875rem' }}>{item.title}</h4>
                      <p className="label-caps" style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.65rem' }}>{item.category}</p>
                    </div>
                    <span style={{ fontWeight: 700 }}>${item.price}</span>
                  </div>
                ))}
                <div style={{ marginTop: 'var(--spacing-md)' }}>
                  <Btn variant="primary" onClick={() => setStep('payment')}>Continue to Payment</Btn>
                </div>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div key="payment"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, filter: 'blur(4px)', y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>Payment Details</h2>
                <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                    <div><label style={labelStyle}>First Name</label><input style={inputStyle} placeholder="John" /></div>
                    <div><label style={labelStyle}>Last Name</label><input style={inputStyle} placeholder="Doe" /></div>
                  </div>
                  <div><label style={labelStyle}>Email</label><input style={inputStyle} type="email" placeholder="john@example.com" /></div>
                  <div><label style={labelStyle}>Card Number</label><input style={inputStyle} placeholder="4242 4242 4242 4242" /></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                    <div><label style={labelStyle}>Expiry</label><input style={inputStyle} placeholder="MM / YY" /></div>
                    <div><label style={labelStyle}>CVC</label><input style={inputStyle} placeholder="123" /></div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'var(--spacing-md)' }}>
                  <Btn variant="outline" onClick={() => setStep('cart')}>← Back</Btn>
                  <Btn variant="primary" onClick={() => setStep('confirm')}>Complete Purchase</Btn>
                </div>
              </motion.div>
            )}

            {step === 'confirm' && (
              <motion.div key="confirm"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ duration: 0.3 }}
                style={{ textAlign: 'center', padding: 'var(--spacing-xl) 0' }}
              >
                <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-md)' }}>✓</div>
                <h2 style={{ marginBottom: '0.75rem' }}>Order Confirmed</h2>
                <p style={{ color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-md)' }}>
                  Your downloads are ready. Check your email for the receipt.
                </p>
                <Btn variant="primary" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</Btn>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <aside>
          <ViewportMotion>
            <div style={{ border: '1px solid var(--color-outline-variant)', padding: 'var(--spacing-md)', position: 'sticky', top: '80px' }}>
              <p className="label-caps" style={{ marginBottom: 'var(--spacing-sm)', borderBottom: '1px solid var(--color-outline-variant)', paddingBottom: '0.75rem' }}>Order Summary</p>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>{item.title}</span>
                  <span>${item.price}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--color-outline-variant)', marginTop: 'var(--spacing-sm)', paddingTop: 'var(--spacing-sm)', display: 'flex', justifyContent: 'space-between' }}>
                <span className="label-caps" style={{ fontSize: '0.7rem' }}>Subtotal</span>
                <span style={{ fontWeight: 700 }}>${subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>Tax</span>
                <span style={{ fontSize: '0.875rem' }}>$0.00</span>
              </div>
              <div style={{ borderTop: '1px solid var(--color-outline-variant)', marginTop: 'var(--spacing-sm)', paddingTop: 'var(--spacing-sm)', display: 'flex', justifyContent: 'space-between' }}>
                <span className="label-caps" style={{ fontSize: '0.7rem' }}>Total</span>
                <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>${subtotal}</span>
              </div>
            </div>
          </ViewportMotion>
        </aside>
      </div>
    </div>
  );
}
