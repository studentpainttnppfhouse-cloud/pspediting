export const colors = {
  primary: '#000000',
  onPrimary: '#ffffff',
  primaryContainer: '#1b1b1b',
  onPrimaryContainer: '#848484',
  secondary: '#5e5e5e',
  onSecondary: '#ffffff',
  secondaryContainer: '#e1dfdf',
  onSecondaryContainer: '#626262',
  background: '#f9f9f9',
  onBackground: '#1a1c1c',
  surface: '#f9f9f9',
  surfaceDim: '#dadada',
  surfaceBright: '#f9f9f9',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f3f3f3',
  surfaceContainer: '#eeeeee',
  surfaceContainerHigh: '#e8e8e8',
  surfaceContainerHighest: '#e2e2e2',
  onSurface: '#1a1c1c',
  onSurfaceVariant: '#4c4546',
  inverseSurface: '#2f3131',
  inverseOnSurface: '#f1f1f1',
  outline: '#7e7576',
  outlineVariant: '#cfc4c5',
  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',
  onErrorContainer: '#93000a',
} as const;

export const typography = {
  h1: { fontFamily: 'Inter, sans-serif', fontSize: '3rem', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' },
  h2: { fontFamily: 'Inter, sans-serif', fontSize: '2.25rem', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em' },
  h3: { fontFamily: 'Inter, sans-serif', fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.4, letterSpacing: '0' },
  bodyLg: { fontFamily: 'Inter, sans-serif', fontSize: '1.125rem', fontWeight: 400, lineHeight: 1.6 },
  bodyMd: { fontFamily: 'Inter, sans-serif', fontSize: '1rem', fontWeight: 400, lineHeight: 1.6 },
  labelCaps: { fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '0.1em', textTransform: 'uppercase' as const },
  caption: { fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.4 },
} as const;

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.75rem',   // 12px
  md: '1.5rem',    // 24px
  lg: '3rem',      // 48px
  xl: '5rem',      // 80px
  gutter: '1.5rem',
  containerMax: '1280px',
} as const;

export const borderRadius = '0px';

export const shadows = {
  none: 'none',
} as const;

export const zIndex = {
  base: 0,
  overlay: 10,
  modal: 20,
  nav: 30,
} as const;

export const easing = {
  standard: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  spring: { type: 'spring' as const, stiffness: 300, damping: 22 },
  buttonSpring: { type: 'spring' as const, stiffness: 400, damping: 20 },
};

export const blurSlideUp = {
  initial: { opacity: 0, filter: 'blur(12px)', y: 28 },
  animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
  transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
};
