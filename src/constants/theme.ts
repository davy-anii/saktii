// Theme colors with gradient purple-pink palette
export const COLORS = {
  // Primary Brand Colors - Professional Blue Scheme
  primary: '#1E40AF', // Deep professional blue
  primaryDark: '#1E3A8A', // Navy blue
  primaryLight: '#3B82F6', // Bright blue
  
  // Secondary Colors - Complementary Scheme
  secondary: '#7C3AED', // Purple accent
  secondaryDark: '#5B21B6',
  secondaryLight: '#A78BFA',
  
  // Gradients
  gradientStart: '#8B5CF6',
  gradientMiddle: '#A855F7',
  gradientEnd: '#EC4899',
  
  // Status Colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444', // Emergency Red
  emergency: '#EF4444', // Emergency Red
  danger: '#DC2626',
  info: '#3B82F6',
  
  // Accent Colors
  lime: '#84CC16',
  cyan: '#06B6D4',
  
  // Neutrals
  background: '#FFFFFF',
  backgroundDark: '#F9FAFB',
  surface: '#FFFFFF',
  surfaceLight: '#F3F4F6',
  
  // Text
  text: '#111827',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  textInverse: '#FFFFFF',
  
  // Borders
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // SOS Button
  sosRed: '#DC2626',
  sosRedDark: '#B91C1C',
};

export const GRADIENTS = {
  primary: [COLORS.primary, COLORS.primaryLight], // Deep blue → Bright blue
  secondary: [COLORS.secondary, COLORS.accent], // Purple → Cyan
  success: [COLORS.success, '#10B981'], // Emerald gradient
  error: [COLORS.error, '#EF4444'], // Red gradient
  warning: [COLORS.warning, '#F59E0B'], // Orange gradient
  accent: [COLORS.accent, COLORS.accentLight], // Cyan gradient
  professional: ['#1E40AF', '#06B6D4'], // Blue → Cyan (signature gradient)
  sunset: ['#FF6B6B', '#4ECDC4'], // Coral → Teal
  ocean: ['#667eea', '#764ba2'], // Ocean waves
  corporate: ['#2C3E50', '#3498DB'], // Corporate professional
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  professional: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
};

// Animation Constants
export const ANIMATIONS = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
    extra: 800,
  },
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
  scale: {
    press: 0.95,
    hover: 1.02,
    active: 1.05,
  },
};

// Professional Layout Constants
export const LAYOUT = {
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
    extra: 24,
    round: 50,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

// Modern Component Styles
export const COMPONENTS = {
  button: {
    height: 48,
    borderRadius: LAYOUT.borderRadius.medium,
    paddingHorizontal: SPACING.lg,
  },
  card: {
    borderRadius: LAYOUT.borderRadius.large,
    padding: SPACING.lg,
    backgroundColor: '#FFFFFF',
    ...SHADOWS.medium,
  },
  input: {
    height: 52,
    borderRadius: LAYOUT.borderRadius.medium,
    paddingHorizontal: SPACING.md,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
};

export const TYPOGRAPHY = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
    light: 'System',
  },
  h1: {
    fontSize: 34,
    fontWeight: '800' as const,
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500' as const,
    lineHeight: 26,
    letterSpacing: 0.1,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  small: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};
