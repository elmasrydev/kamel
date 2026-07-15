import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ButtonHeight, Radius, Shadows, Spacing } from '@/constants/theme';
import { useLanguageFont } from '@/hooks/use-language-font';
import { useTheme } from '@/hooks/use-theme';

export type AppButtonVariant = 'primary' | 'soft' | 'outline' | 'ghost' | 'danger' | 'dangerSoft';
export type AppButtonSize = 'sm' | 'md' | 'lg';

interface Props extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Rendered before the title (start side — flips with RTL). */
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const FONT_SIZE: Record<AppButtonSize, number> = { sm: 14, md: 16, lg: 18 };

/**
 * Sawtak button standard: pill shape, heights 40/48/56, semibold label in the
 * active language's face, pressed = 0.88 opacity. Primary carries the single
 * "floating" shadow; everything else sits flat.
 */
export function AppButton({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon,
  style,
  textStyle,
  ...rest
}: Props) {
  const theme = useTheme();
  const font = useLanguageFont();

  const palette: Record<AppButtonVariant, { bg: string; fg: string; borderColor?: string }> = {
    primary: { bg: theme.primary, fg: theme.textOnPrimary },
    soft: { bg: theme.primarySoft, fg: theme.primary },
    outline: { bg: 'transparent', fg: theme.primary, borderColor: theme.primary },
    ghost: { bg: 'transparent', fg: theme.primary },
    danger: { bg: theme.danger, fg: theme.textOnPrimary },
    dangerSoft: { bg: theme.dangerSoft, fg: theme.danger },
  };
  const { bg, fg, borderColor } = palette[variant];

  const blocked = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      hitSlop={size === 'sm' ? 4 : 0}
      style={({ pressed }) => [
        styles.base,
        {
          height: ButtonHeight[size],
          paddingHorizontal: size === 'sm' ? Spacing.three : Spacing.four,
          backgroundColor: bg,
          borderRadius: Radius.full,
        },
        borderColor ? { borderWidth: 1.5, borderColor } : null,
        variant === 'primary' && !blocked ? Shadows.floating : null,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        pressed && !blocked && styles.pressed,
        style,
      ]}
      {...rest}>
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.content}>
          {icon ? <View style={styles.icon}>{icon}</View> : null}
          <ThemedText
            numberOfLines={1}
            style={[
              { color: fg, fontSize: FONT_SIZE[size], fontFamily: font('semibold') },
              textStyle,
            ]}>
            {title}
          </ThemedText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginEnd: Spacing.one + 2,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.88,
  },
});
