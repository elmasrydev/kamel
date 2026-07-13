/**
 * Galta design tokens — "calm, clear, caring".
 * One brand blue + soft tint, quiet neutral surfaces, and loud content
 * (category colors live on the speak grid, not in the chrome).
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0F172A',
    textSecondary: '#5C6675',
    background: '#F6F8FB',
    surface: '#FFFFFF',
    backgroundElement: '#EFF2F7',
    backgroundSelected: '#E2E7EF',
    primary: '#0A6CDB',
    primarySoft: '#E8F2FD',
    textOnPrimary: '#FFFFFF',
    danger: '#E5484D',
    dangerSoft: '#FDECEC',
    success: '#18A957',
    border: 'rgba(15, 23, 42, 0.08)',
  },
  dark: {
    text: '#F2F5F8',
    textSecondary: '#9AA6B4',
    background: '#0C1117',
    surface: '#161D26',
    backgroundElement: '#1E2732',
    backgroundSelected: '#2A3542',
    primary: '#4A97EA',
    primarySoft: '#12293F',
    textOnPrimary: '#FFFFFF',
    danger: '#F2555A',
    dangerSoft: '#3A1D1F',
    success: '#2BC46D',
    border: 'rgba(255, 255, 255, 0.10)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Corner radii: inputs 12, rows 16, cards 20, sheets 28, pills full. */
export const Radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  full: 999,
} as const;

/** Button standard: pill shape, ≥44pt effective touch target. */
export const ButtonHeight = {
  sm: 40,
  md: 48,
  lg: 56,
} as const;

/** Exactly two elevation levels — chrome stays quiet. */
export const Shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.07,
      shadowRadius: 3,
    },
    android: { elevation: 2 },
    default: {},
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#0F172A',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.14,
      shadowRadius: 16,
    },
    android: { elevation: 8 },
    default: {},
  }),
} as const;

// The JS tab bar reserves its own space, so scroll content only needs a
// small breathing gap above it (was 50/80 for the translucent native tabs).
export const BottomTabInset = 8;
export const MaxContentWidth = 800;
