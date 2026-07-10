import type { Lang } from '@/store/types';

/**
 * App typography: Nunito for Latin/English, Cairo for Arabic — both are
 * rounded, highly legible faces suited to an assistive-communication UI.
 * Each weight is a distinct family name (custom fonts ignore numeric
 * fontWeight on Android), so we map a coarse weight bucket to a family.
 */

// require() map consumed by expo-font's useFonts in the root layout.
export const FontAssets = {
  Nunito_400Regular: require('@expo-google-fonts/nunito/400Regular/Nunito_400Regular.ttf'),
  Nunito_600SemiBold: require('@expo-google-fonts/nunito/600SemiBold/Nunito_600SemiBold.ttf'),
  Nunito_700Bold: require('@expo-google-fonts/nunito/700Bold/Nunito_700Bold.ttf'),
  Cairo_400Regular: require('@expo-google-fonts/cairo/400Regular/Cairo_400Regular.ttf'),
  Cairo_600SemiBold: require('@expo-google-fonts/cairo/600SemiBold/Cairo_600SemiBold.ttf'),
  Cairo_700Bold: require('@expo-google-fonts/cairo/700Bold/Cairo_700Bold.ttf'),
};

export type FontWeight = 'regular' | 'semibold' | 'bold';

const FAMILIES: Record<Lang, Record<FontWeight, string>> = {
  en: {
    regular: 'Nunito_400Regular',
    semibold: 'Nunito_600SemiBold',
    bold: 'Nunito_700Bold',
  },
  ar: {
    regular: 'Cairo_400Regular',
    semibold: 'Cairo_600SemiBold',
    bold: 'Cairo_700Bold',
  },
};

/** Resolve the font family for a script + weight bucket. */
export function fontFamily(lang: Lang, weight: FontWeight): string {
  return FAMILIES[lang][weight];
}
