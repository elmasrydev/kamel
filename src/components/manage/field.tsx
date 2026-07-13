import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useLanguageFont } from '@/hooks/use-language-font';
import { useRTL } from '@/hooks/use-rtl';
import { useTheme } from '@/hooks/use-theme';
import type { Lang } from '@/store/types';

interface Props extends TextInputProps {
  label: string;
  /** Force a specific script's font AND text direction (for the
   *  opposite-language inputs: English name field stays LTR-left even in the
   *  Arabic UI, and vice versa). Unset fields follow the UI language. */
  script?: Lang;
}

export function Field({ label, script, style, ...rest }: Props) {
  const theme = useTheme();
  const font = useLanguageFont();
  const { isRTL } = useRTL();

  // Align to the content's script, not the device layout direction.
  const contentRTL = script ? script === 'ar' : isRTL;

  return (
    <View style={styles.wrapper}>
      <ThemedText type="smallBold" themeColor="textSecondary">
        {label}
      </ThemedText>
      <TextInput
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
            color: theme.text,
            fontFamily: font('regular', script),
            textAlign: contentRTL ? 'right' : 'left',
            writingDirection: contentRTL ? 'rtl' : 'ltr',
          },
          style,
        ]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.two,
  },
  input: {
    minHeight: 48,
    borderRadius: Radius.sm,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    fontSize: 16,
  },
});
