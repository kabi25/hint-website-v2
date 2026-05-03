export const colors = {
  background: '#131313',
  surface: '#131313',
  surfaceContainer: '#20201f',
  onSurface: '#e5e2e1',
  onSurfaceVariant: '#d5c4ab',
  outline: '#9e8f78',
  outlineVariant: '#514532',
  primaryContainer: '#ffb800',
  primaryFixedDim: '#ffba20',
  onPrimaryFixed: '#271900',
  success: '#10b981',
  trueBlack: '#000000',
} as const

export const easing = {
  standard: [0.25, 0.46, 0.45, 0.94] as const,
  spring: { type: 'spring', stiffness: 300, damping: 22 },
  springFast: { type: 'spring', stiffness: 400, damping: 20 },
  lineReveal: [0.76, 0, 0.24, 1] as const,
  imageSnap: [0.34, 1.56, 0.64, 1] as const,
} as const
