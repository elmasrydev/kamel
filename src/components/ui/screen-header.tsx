import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useRTL } from '@/hooks/use-rtl';
import { useTheme } from '@/hooks/use-theme';

/**
 * Circular back button + title, shared by every sub-page of Manage.
 * The chevron mirrors with the layout direction.
 */
export function ScreenHeader({ title }: { title: string }) {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useTranslation();
  const { isRTL } = useRTL();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => router.back()}
        accessibilityRole="button"
        accessibilityLabel={t('manage.cancel')}
        hitSlop={8}
        style={({ pressed }) => [
          styles.back,
          Shadows.card,
          { backgroundColor: theme.surface, opacity: pressed ? 0.7 : 1 },
        ]}>
        <Icon name={isRTL ? 'arrow-forward' : 'arrow-back'} size={26} color={theme.text} />
      </Pressable>
      <ThemedText type="subtitle" style={styles.title} numberOfLines={1}>
        {title}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three - 2,
  },
  back: {
    width: 48,
    height: 48,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  title: {
    flex: 1,
    fontSize: 28,
    lineHeight: 36,
  },
});
