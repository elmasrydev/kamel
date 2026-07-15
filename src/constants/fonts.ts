import { Platform } from 'react-native';

import type { Lang } from '@/store/types';

/**
 * App typography — ported from mo-elbooklets:
 * Lexend for Latin/English, IBM Plex Sans Arabic for Arabic.
 * Both ship static weight files only, so each weight is registered as a
 * distinct family name via expo-font (custom fonts ignore numeric fontWeight
 * on Android; iOS resolves the Lexend family natively from metadata).
 */

export const ARABIC_FONT = 'IBMPlexSansArabic';
export const LATIN_FONT = 'Lexend';

// Arabic tuning knobs. Plex Arabic tracks the Latin optical size, so the
// delta starts at 0; the 1.5 line-height ratio leaves headroom for diacritics.
export const ARABIC_FONT_SIZE_DELTA = 0;
export const ARABIC_LINE_HEIGHT_RATIO = 1.5;

// require() map consumed by expo-font's useFonts in the root layout.
export const FontAssets = {
  Lexend: require('@expo-google-fonts/lexend/400Regular/Lexend_400Regular.ttf'),
  'Lexend-Regular': require('@expo-google-fonts/lexend/400Regular/Lexend_400Regular.ttf'),
  'Lexend-Medium': require('@expo-google-fonts/lexend/500Medium/Lexend_500Medium.ttf'),
  'Lexend-SemiBold': require('@expo-google-fonts/lexend/600SemiBold/Lexend_600SemiBold.ttf'),
  'Lexend-Bold': require('@expo-google-fonts/lexend/700Bold/Lexend_700Bold.ttf'),
  IBMPlexSansArabic: require('@expo-google-fonts/ibm-plex-sans-arabic/400Regular/IBMPlexSansArabic_400Regular.ttf'),
  'IBMPlexSansArabic-Regular': require('@expo-google-fonts/ibm-plex-sans-arabic/400Regular/IBMPlexSansArabic_400Regular.ttf'),
  'IBMPlexSansArabic-Medium': require('@expo-google-fonts/ibm-plex-sans-arabic/500Medium/IBMPlexSansArabic_500Medium.ttf'),
  'IBMPlexSansArabic-SemiBold': require('@expo-google-fonts/ibm-plex-sans-arabic/600SemiBold/IBMPlexSansArabic_600SemiBold.ttf'),
  'IBMPlexSansArabic-Bold': require('@expo-google-fonts/ibm-plex-sans-arabic/700Bold/IBMPlexSansArabic_700Bold.ttf'),
};

export type FontWeight = 'regular' | 'medium' | 'semibold' | 'bold';

const FAMILIES: Record<Lang, Record<FontWeight, string>> = {
  en: {
    regular: 'Lexend-Regular',
    medium: 'Lexend-Medium',
    semibold: 'Lexend-SemiBold',
    bold: 'Lexend-Bold',
  },
  ar: {
    regular: 'IBMPlexSansArabic-Regular',
    medium: 'IBMPlexSansArabic-Medium',
    semibold: 'IBMPlexSansArabic-SemiBold',
    bold: 'IBMPlexSansArabic-Bold',
  },
};

/** Resolve the font family for a script + weight bucket. */
export function fontFamily(lang: Lang, weight: FontWeight): string {
  return FAMILIES[lang][weight];
}

// ---------------------------------------------------------------------------
// Typography scale (ported from mo-elbooklets src/config/fonts.ts, minus the
// baked-in colors — Sawtak themes text color via ThemedText/useTheme).
// ---------------------------------------------------------------------------

export const fontWeights = {
  regular: 'normal' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
};

export const fontSizes = {
  xs: 12, // Label
  sm: 14, // Caption
  base: 16, // Body Small
  md: 18, // Body Regular, Button, Link
  lg: 20, // H3 Card Title, Body Large
  xl: 22, // H2 Section Header
  '2xl': 24, // H1 Screen Title, Number Medium
  '3xl': 40, // Number Large
} as const;

export const textStyles = {
  h1: { fontSize: fontSizes['2xl'], fontWeight: fontWeights.bold },
  h2: { fontSize: fontSizes.xl, fontWeight: fontWeights.semiBold },
  h3: { fontSize: fontSizes.lg, fontWeight: fontWeights.semiBold },
  bodyLarge: { fontSize: fontSizes.lg, fontWeight: fontWeights.regular },
  body: { fontSize: fontSizes.md, fontWeight: fontWeights.regular },
  bodySmall: { fontSize: fontSizes.base, fontWeight: fontWeights.regular },
  caption: { fontSize: fontSizes.sm, fontWeight: fontWeights.regular },
  label: { fontSize: fontSizes.xs, fontWeight: fontWeights.medium },
  button: { fontSize: fontSizes.md, fontWeight: fontWeights.semiBold },
  link: { fontSize: fontSizes.md, fontWeight: fontWeights.medium },
  numberLarge: { fontSize: fontSizes['3xl'], fontWeight: fontWeights.bold },
  numberMedium: { fontSize: fontSizes['2xl'], fontWeight: fontWeights.bold },
  display: { fontSize: fontSizes['3xl'], fontWeight: fontWeights.bold },
  buttonSmall: { fontSize: fontSizes.base, fontWeight: fontWeights.semiBold },
} as const;

export type TextStyleType = keyof typeof textStyles;
export type FontWeightInput = 'normal' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'black';

// Weight → static file suffix. Plex Arabic and Lexend both ship
// Regular/Medium/SemiBold/Bold, so 800/900/black clamp to Bold.
const weightSuffix = (weight: string): string => {
  switch (weight) {
    case '700':
    case '800':
    case '900':
    case 'bold':
    case 'black':
      return 'Bold';
    case '600':
      return 'SemiBold';
    case '500':
      return 'Medium';
    default:
      return 'Regular';
  }
};

/**
 * Weight → concrete font-family. Arabic always gets the weight-suffixed
 * family (static files on both platforms — Plex Arabic has no variable font).
 * Latin suffixes on Android only; iOS resolves Lexend faces natively from
 * family + fontWeight.
 */
export const resolveFontFamily = (weight: string, isArabic: boolean): string => {
  if (isArabic) return `${ARABIC_FONT}-${weightSuffix(weight)}`;
  return Platform.OS === 'android' ? `${LATIN_FONT}-${weightSuffix(weight)}` : LATIN_FONT;
};

/**
 * fontWeight to pair with resolveFontFamily's result.
 * Android: always 'normal' — the weight is encoded in the family name.
 * iOS Arabic: the numeric weight of the face the suffix picked.
 * iOS Latin: the requested weight.
 */
export const resolveFontWeight = (weight: string, isArabic: boolean) => {
  if (Platform.OS === 'android') return 'normal' as const;
  if (isArabic) {
    switch (weightSuffix(weight)) {
      case 'Bold':
        return '700' as const;
      case 'SemiBold':
        return '600' as const;
      case 'Medium':
        return '500' as const;
      default:
        return 'normal' as const;
    }
  }
  return weight === 'black' ? ('900' as const) : (weight as FontWeightInput);
};

/**
 * Returns a complete text style object (family, size, weight, line height)
 * for the given named style, adjusted for Arabic when requested.
 */
export const getTextStyle = (style: TextStyleType, isArabic: boolean = false) => {
  const baseStyle = textStyles[style] || textStyles.body;
  const weight: string = baseStyle.fontWeight || fontWeights.regular;

  const family = resolveFontFamily(weight, isArabic);
  const resolvedWeight = resolveFontWeight(weight, isArabic);

  if (isArabic) {
    const fontSize = baseStyle.fontSize + ARABIC_FONT_SIZE_DELTA;
    return {
      ...baseStyle,
      fontFamily: family,
      fontWeight: resolvedWeight,
      fontSize,
      lineHeight: Math.round(fontSize * ARABIC_LINE_HEIGHT_RATIO),
    };
  }

  return {
    ...baseStyle,
    fontFamily: family,
    fontWeight: resolvedWeight,
    lineHeight: Math.round(baseStyle.fontSize * 1.5),
  };
};
