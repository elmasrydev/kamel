import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { applyLanguage } from '@/i18n';
import { reloadApp } from '@/lib/reload';
import type { Lang } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';

const OPTIONS: { lang: Lang; labelKey: 'manage.english' | 'manage.arabic' }[] = [
  { lang: 'en', labelKey: 'manage.english' },
  { lang: 'ar', labelKey: 'manage.arabic' },
];

export function LanguageToggle() {
  const { t } = useTranslation();
  const theme = useTheme();
  const language = useAppStore((s) => s.settings.language);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const onSelect = (lang: Lang) => {
    if (lang === language) return;
    setLanguage(lang);
    const { rtlChangePending } = applyLanguage(lang);
    if (rtlChangePending) {
      // Same flow as mo-elbooklets: the native layer must reload for
      // I18nManager.forceRTL to take effect.
      Alert.alert(t('manage.restartTitle'), t('manage.restartBody'), [
        { text: t('manage.restartNow'), onPress: () => void reloadApp() },
      ]);
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText type="smallBold" themeColor="textSecondary">
        {t('manage.language')}
      </ThemedText>
      <View style={[styles.group, { backgroundColor: theme.backgroundElement }]}>
        {OPTIONS.map((opt) => {
          const active = opt.lang === language;
          return (
            <Pressable
              key={opt.lang}
              onPress={() => onSelect(opt.lang)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[
                styles.segment,
                active && { backgroundColor: theme.background },
              ]}>
              <ThemedText type="smallBold" themeColor={active ? 'text' : 'textSecondary'}>
                {t(opt.labelKey)}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  group: {
    flexDirection: 'row',
    borderRadius: Spacing.three,
    padding: Spacing.half,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two + 2,
  },
});
