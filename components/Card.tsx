'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export default function Card({ children, className, style, onClick }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={{
        border: '1px solid var(--color-outline-variant)',
        background: 'var(--color-surface-container-lowest)',
        padding: 'var(--spacing-md)',
        cursor: onClick ? 'pointer' : undefined,
        ...style,
      }}
      whileHover={reduced ? undefined : { y: -7, scale: 1.018 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
