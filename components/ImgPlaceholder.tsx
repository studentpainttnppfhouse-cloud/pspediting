'use client';
import { motion, useReducedMotion } from 'framer-motion';

interface Props {
  width?: string | number;
  height?: string | number;
  label?: string;
  style?: React.CSSProperties;
}

export default function ImgPlaceholder({ width = '100%', height = 240, label, style }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      style={{
        width, height,
        background: 'var(--color-surface-container)',
        border: '1px solid var(--color-outline-variant)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
      initial={reduced ? { opacity: 0 } : { scale: 0.92, opacity: 0, filter: 'blur(10px)' }}
      animate={reduced ? { opacity: 1 } : { scale: 1, opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="var(--color-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="var(--color-outline-variant)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {label && (
        <span className="label-caps" style={{ position: 'relative', color: 'var(--color-on-surface-variant)', fontSize: '0.7rem' }}>
          {label}
        </span>
      )}
    </motion.div>
  );
}
