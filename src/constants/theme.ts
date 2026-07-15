/**
 * Sawtak design tokens — "calm, clear, caring".
 * One brand blue + soft tint, quiet neutral surfaces, and loud content
 * (category colors live on the speak grid, not in the chrome).
 */

import '@/global.css';

import { Platform } from 'react-native';

/**
 * Appearance is an explicit user choice, not the OS setting: carers set the
 * device up once for someone who cannot re-adjust it themselves, so a system
 * dark-mode schedule flipping the board at sunset would be a hazard.
 */
export type Contrast = 'standard' | 'high' | 'dark';

export const CONTRASTS: Contrast[] = ['standard', 'high', 'dark'];

export const Colors = {
  standard: {
    text: '#0F172A',
    textSecondary: '#64748B',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    backgroundElement: '#F1F5F9',
    backgroundSelected: '#EFF6FF',
    primary: '#2563EB',
    primarySoft: '#EFF6FF',
    textOnPrimary: '#FFFFFF',
    danger: '#EF4444',
    dangerSoft: '#FEF2F2',
    success: '#10B981',
    border: '#E2E8F0',
    /** Outline drawn around content tiles (category color in standard). */
    tileBorderWidth: 3,
  },
  /**
   * High contrast is not "darker grey": every neutral collapses to pure
   * black/white so text sits at 21:1, and the brand blue darkens until it
   * clears WCAG AAA on white (#2563EB is 5.17:1 — passes AA, fails AAA;
   * #0040B0 is 8.90:1). Every token in this block is >=7:1.
   */
  high: {
    text: '#000000',
    textSecondary: '#1A1A1A',
    background: '#FFFFFF',
    surface: '#FFFFFF',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E5EDFF',
    primary: '#0040B0',
    primarySoft: '#E5EDFF',
    textOnPrimary: '#FFFFFF',
    danger: '#B00000',
    dangerSoft: '#FFE5E5',
    success: '#006400',
    border: '#000000',
    tileBorderWidth: 4,
  },
  dark: {
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    background: '#0B1220',
    surface: '#171F2E',
    backgroundElement: '#1E293B',
    backgroundSelected: '#1E3A5F',
    primary: '#60A5FA',
    primarySoft: '#172A47',
    textOnPrimary: '#0B1220',
    danger: '#F87171',
    dangerSoft: '#3B1D1D',
    success: '#34D399',
    border: '#334155',
    tileBorderWidth: 3,
  },
} as const;

export type ThemeColor = Exclude<keyof typeof Colors.standard, 'tileBorderWidth'>;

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

/**
 * Speak-grid sizing, chosen once during setup. `columns` drops to 1 at extra
 * large so the tile keeps a usable label size on a phone rather than
 * shrink-wrapping the text.
 */
export type ButtonSize = 'small' | 'large' | 'xlarge';

export const BUTTON_SIZES: ButtonSize[] = ['small', 'large', 'xlarge'];

export const ButtonSizeSpec = {
  small: { height: 120, icon: 40, label: 16, columns: 3 },
  large: { height: 160, icon: 64, label: 22, columns: 2 },
  xlarge: { height: 200, icon: 84, label: 28, columns: 1 },
} as const;

/** Floating dock: a pill that hovers above content on Speak and Manage. */
export const Dock = {
  height: 76,
  inner: 64,
  insetX: 32,
  insetBottom: 44,
} as const;

/** Milliseconds the Manage button must be held when the gate is enabled. */
export const MANAGE_HOLD_MS = 3000;
