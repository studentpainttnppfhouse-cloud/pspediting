'use client';
import { motion, useReducedMotion } from 'framer-motion';

interface Props {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function WordReveal({ text, className, style }: Props) {
  const reduced = useReducedMotion();
  const words = text.split(' ');

  if (reduced) {
    return <span className={className} style={style}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      style={{ display: 'flex', flexWrap: 'wrap', rowGap: '0.1em', ...style }}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
          variants={{
            hidden: { filter: 'blur(10px)', opacity: 0, y: 40 },
            visible: {
              filter: 'blur(0px)', opacity: 1, y: 0,
              transition: { duration: 0.7, delay: (i * 100) / 1000, ease: [0.25, 0.46, 0.45, 0.94] },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
