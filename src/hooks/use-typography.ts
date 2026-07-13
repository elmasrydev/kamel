import { useCallback, useMemo } from 'react';
import { Platform } from 'react-native';

import {
  type FontWeightInput,
  getTextStyle,
  resolveFontFamily,
  resolveFontWeight,
  type TextStyleType,
} from '@/constants/fonts';
import { useAppStore } from '@/store/useAppStore';

/**
 * Language-aware typography styles (ported from mo-elbooklets).
 *
 * `typography(style, weight?, forceArabic?)` — returns the full resolved text
 * style including fontFamily, fontSize, fontWeight and lineHeight. Pass an
 * optional weight to override the base style's weight in one atomic call.
 *
 * `fontWeight(weight, forceArabic?)` — for standalone weight-only overrides.
 */
export const useTypography = () => {
  const language = useAppStore((s) => s.settings.language);
  const isArabic = language === 'ar';

  const typography = useCallback(
    (style: TextStyleType, weight?: FontWeightInput, forceArabic?: boolean) => {
      const activeIsArabic = forceArabic !== undefined ? forceArabic : isArabic;
      const base = getTextStyle(style, activeIsArabic);
      if (!weight) return base;

      // Override family + weight atomically (family/weight pairing rules live
      // in constants/fonts.ts — static files need matched values per platform).
      return {
        ...base,
        fontFamily: resolveFontFamily(weight, activeIsArabic),
        fontWeight: resolveFontWeight(weight, activeIsArabic),
      };
    },
    [isArabic],
  );

  const fontWeight = useCallback(
    (weight: FontWeightInput, forceArabic?: boolean) => {
      const activeIsArabic = forceArabic !== undefined ? forceArabic : isArabic;
      // Android always needs the family+weight pair; so does Arabic on iOS,
      // because Plex Arabic is static-only (a bare fontWeight would make iOS
      // synthesize bold — or stay on Regular — instead of using the real face).
      if (Platform.OS === 'android' || activeIsArabic) {
        return {
          fontFamily: resolveFontFamily(weight, activeIsArabic),
          fontWeight: resolveFontWeight(weight, activeIsArabic),
        };
      }
      return { fontWeight: resolveFontWeight(weight, false) };
    },
    [isArabic],
  );

  return useMemo(
    () => ({ typography, fontWeight, isArabic, language }),
    [typography, fontWeight, isArabic, language],
  );
};
