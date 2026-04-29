'use client';
import { useRef, useEffect, useState, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function ViewportMotion({ children, delay = 0, className, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  type EaseTuple = [number, number, number, number];
  const easeArr: EaseTuple = [0.25, 0.46, 0.45, 0.94];

  const variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.7, delay } },
      }
    : {
        hidden: { opacity: 0, filter: 'blur(12px)', y: 28 },
        visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.7, ease: easeArr, delay } },
      };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}
