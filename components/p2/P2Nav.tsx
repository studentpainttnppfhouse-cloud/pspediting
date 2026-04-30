'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';

const links = [
  { href: '/p2', label: 'Home' },
  { href: '/p2/store', label: 'Store' },
  { href: '/p2/memberships', label: 'Memberships' },
  { href: '/p2/dashboard', label: 'Dashboard' },
];

export default function P2Nav() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <nav className="p2-nav">
      <div className="p2-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        <Link href="/p2" className="p2-logo">Editor</Link>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{ position: 'relative', padding: '4px 0', fontFamily: 'var(--p2-font-body)', fontWeight: 600, fontSize: '0.875rem', color: active ? 'var(--p2-on-surface)' : 'var(--p2-on-surface-variant)' }}>
                {label}
                {active && (
                  <motion.span layoutId="p2-nav-indicator" style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: '2px', background: 'var(--p2-primary)', borderRadius: 2 }} />
                )}
              </Link>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <motion.button type="button" className="p2-btn-outline" style={{ padding: '8px 20px', fontSize: '0.875rem', borderWidth: '1.5px' }}
            whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}>Log In</motion.button>
          <motion.button type="button" className="p2-btn-primary" style={{ padding: '8px 20px', fontSize: '0.875rem' }}
            whileHover={reduced ? undefined : { scale: 1.05 }} whileTap={reduced ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}>Sign Up</motion.button>
        </div>
      </div>
    </nav>
  );
}
