import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useLanguageFont } from '@/hooks/use-language-font';
import { useTheme } from '@/hooks/use-theme';
import type { Lang } from '@/store/types';

interface Props extends TextInputProps {
  label: string;
  /** Force a specific script's font (for opposite-language inputs). */
  script?: Lang;
}

export function Field({ label, script, style, ...rest }: Props) {
  const theme = useTheme();
  const font = useLanguageFont();
  return (
    <View style={styles.wrapper}>
      <ThemedText type="smallBold" themeColor="textSecondary">
        {label}
      </ThemedText>
      <TextInput
        placeholderTextColor={theme.textSecondary}
        style={[
          styles.input,
          { backgroundColor: theme.backgroundElement, color: theme.text, fontFamily: font('regular', script) },
          style,
        ]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.one,
  },
  input: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    fontSize: 16,
  },
});
