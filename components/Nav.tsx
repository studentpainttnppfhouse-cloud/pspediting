'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';

const links = [
  { href: '/', label: 'Home' },
  { href: '/store', label: 'Store' },
  { href: '/memberships', label: 'Memberships' },
  { href: '/dashboard', label: 'Dashboard' },
];

export default function Nav() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 'var(--z-nav)' as unknown as number,
      background: 'var(--color-surface-container-lowest)',
      borderBottom: '1px solid var(--color-outline-variant)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        <Link href="/" style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.01em' }}>
          PSP EDITING
        </Link>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{ position: 'relative', padding: '4px 0' }}>
                <motion.span
                  className="label-caps"
                  style={{ color: active ? 'var(--color-on-surface)' : 'var(--color-on-surface-variant)' }}
                  whileHover={reduced ? undefined : { color: 'var(--color-on-surface)' }}
                >
                  {label}
                </motion.span>
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0,
                      height: '1px', background: 'var(--color-primary)',
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <motion.button
            type="button"
            style={{
              padding: '8px 20px', border: '1px solid var(--color-outline)',
              background: 'transparent', fontSize: '0.75rem', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase',
            }}
            whileHover={reduced ? undefined : { scale: 1.05 }}
            whileTap={reduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            Log In
          </motion.button>
          <motion.button
            type="button"
            style={{
              padding: '8px 20px', border: '1px solid var(--color-primary)',
              background: 'var(--color-primary)', color: 'var(--color-on-primary)',
              fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}
            whileHover={reduced ? undefined : { scale: 1.05 }}
            whileTap={reduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            Sign Up
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
