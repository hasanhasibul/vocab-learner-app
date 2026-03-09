export const COLORS = {
  primary: '#58CC02',
  primaryDark: '#46A302',
  secondary: '#1CB0F6',
  accent: '#FF9600',
  background: '#FFFFFF',
  surface: '#F7F7F7',
  card: '#FFFFFF',
  text: '#3C3C3C',
  textSecondary: '#777777',
  border: '#E5E5E5',
  error: '#FF4B4B',
  success: '#58CC02',
  basic: '#1CB0F6',
  intermediate: '#FF9600',
  advanced: '#CE82FF',
  daily: '#58CC02',
  search: '#1CB0F6',
  favorites: '#FF4B4B',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
} as const;
