import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import type { FontWeight } from '@/constants/fonts';
import { Fonts, ThemeColor } from '@/constants/theme';
import { useLanguageFont } from '@/hooks/use-language-font';
import { useRTL } from '@/hooks/use-rtl';
import { useTheme } from '@/hooks/use-theme';

type TextType =
  | 'default'
  | 'title'
  | 'small'
  | 'smallBold'
  | 'subtitle'
  | 'link'
  | 'linkPrimary'
  | 'code';

export type ThemedTextProps = TextProps & {
  type?: TextType;
  themeColor?: ThemeColor;
};

const WEIGHT_BUCKET: Record<TextType, FontWeight> = {
  default: 'semibold',
  small: 'semibold',
  smallBold: 'bold',
  subtitle: 'bold',
  title: 'bold',
  link: 'semibold',
  linkPrimary: 'semibold',
  code: 'regular',
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const font = useLanguageFont();
  const { textAlign } = useRTL();

  return (
    <Text
      style={[
        // Default to logical start alignment: stretched Text otherwise renders
        // physical-left even for Arabic in RTL. Callers override via `style`.
        { color: theme[themeColor ?? 'text'], textAlign },
        type === 'default' && styles.default,
        type === 'title' && styles.title,
        type === 'small' && styles.small,
        type === 'smallBold' && styles.smallBold,
        type === 'subtitle' && styles.subtitle,
        type === 'link' && styles.link,
        type === 'linkPrimary' && [styles.linkPrimary, { color: theme.primary }],
        type === 'code' && styles.code,
        // Custom fonts render as distinct families per weight, so drive the
        // family from the type's weight bucket (code keeps its mono face).
        type !== 'code' && { fontFamily: font(WEIGHT_BUCKET[type]) },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
    lineHeight: 20,
  },
  smallBold: {
    fontSize: 14,
    lineHeight: 20,
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  title: {
    fontSize: 44,
    lineHeight: 52,
  },
  subtitle: {
    fontSize: 30,
    lineHeight: 42,
  },
  link: {
    lineHeight: 30,
    fontSize: 14,
  },
  linkPrimary: {
    lineHeight: 30,
    fontSize: 14,
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 12,
  },
});
