export const colors = {
  background: '#F5F7FA',
  surface: '#FFFFFF',
  surfaceSecondary: '#F0F2F8',

  // Primary brand
  primary: '#6C63FF',
  primaryLight: '#EEF0FF',
  primaryDark: '#5549CC',

  // Text
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textOnPrimary: '#FFFFFF',

  // Status
  inStock: '#16A34A',
  inStockBg: '#DCFCE7',
  lowStock: '#D97706',
  lowStockBg: '#FEF3C7',
  outOfStock: '#DC2626',
  outOfStockBg: '#FEE2E2',

  // Priority
  highPriority: '#EF4444',
  mediumPriority: '#F59E0B',

  // UI
  border: '#E5E7EB',
  divider: '#F3F4F6',
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowMd: 'rgba(0, 0, 0, 0.12)',

  // Semantic
  success: '#22C55E',
  successBg: '#F0FDF4',
  error: '#EF4444',
  warning: '#F59E0B',

  // Tab bar
  tabActive: '#6C63FF',
  tabInactive: '#9CA3AF',
  tabBackground: '#FFFFFF',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  s40: 40,
  s48: 48,
  s56: 56,
  s64: 64,
  s72: 72,
  s80: 80,
  s88: 88,
  s96: 96,
  s100: 100,
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 999,
};

export const typography = {
  h1: { fontSize: 24, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.3 },
  h3: { fontSize: 17, fontWeight: '600' as const },
  h4: { fontSize: 15, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  bodyMedium: { fontSize: 14, fontWeight: '500' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
  captionMedium: { fontSize: 12, fontWeight: '500' as const },
};
