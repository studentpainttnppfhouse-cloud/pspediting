'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  variant?: 'primary' | 'outline';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  style?: React.CSSProperties;
  disabled?: boolean;
}

export default function Btn({ children, variant = 'outline', type = 'button', onClick, style, disabled }: Props) {
  const reduced = useReducedMotion();
  const isPrimary = variant === 'primary';
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        padding: '12px 28px',
        border: '1px solid var(--color-primary)',
        background: isPrimary ? 'var(--color-primary)' : 'transparent',
        color: isPrimary ? 'var(--color-on-primary)' : 'var(--color-primary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontFamily: 'var(--font-sans)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
      whileHover={reduced || disabled ? undefined : { scale: 1.05 }}
      whileTap={reduced || disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {children}
    </motion.button>
  );
}
