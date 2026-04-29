export const blurSlideUp = {
  initial: { opacity: 0, filter: 'blur(12px)', y: 28 },
  animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
  transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
};

export const blurSlideUpReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.7 },
};

export const imageEntrance = {
  initial: { scale: 0.92, opacity: 0, filter: 'blur(10px)' },
  animate: { scale: 1, opacity: 1, filter: 'blur(0px)' },
  transition: { duration: 0.65, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] },
};

export const conditionalEnter = {
  initial: { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 },
  transition: { duration: 0.3 },
};

export const conditionalExit = {
  exit: { opacity: 0, scale: 0.95, filter: 'blur(4px)', y: -6 },
  transition: { duration: 0.2 },
};

export const lineReveal = {
  initial: { scaleX: 0, transformOrigin: 'left' as const },
  animate: { scaleX: 1 },
  transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] },
};

export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.09 } },
};

export const cardHover = {
  whileHover: { y: -7, scale: 1.018 },
  transition: { type: 'spring' as const, stiffness: 300, damping: 22 },
};

export const buttonHover = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring' as const, stiffness: 400, damping: 20 },
};
