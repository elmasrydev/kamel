import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import i18n, { applyLanguage } from '@/i18n';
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
      // I18nManager.forceRTL to take effect. Use a fixed-language t so the
      // alert speaks the language the user just switched TO (the hook's t
      // still holds the old language at this point).
      const tt = i18n.getFixedT(lang);
      Alert.alert(tt('manage.restartTitle'), tt('manage.restartBody'), [
        { text: tt('manage.restartNow'), onPress: () => void reloadApp() },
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
                active && [{ backgroundColor: theme.surface }, Shadows.card],
              ]}>
              <ThemedText
                type="smallBold"
                style={{ color: active ? theme.primary : theme.textSecondary }}>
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
    borderRadius: Radius.full,
    padding: Spacing.half + 1,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    borderRadius: Radius.full,
  },
});
