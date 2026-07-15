import { useTranslation } from 'react-i18next';
import { Alert, Modal, Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { fontFamily } from '@/constants/fonts';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import i18n, { applyLanguage } from '@/i18n';
import { reloadApp } from '@/lib/reload';
import type { Lang } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';

const OPTIONS: { lang: Lang; titleKey: 'onboarding.arabic' | 'onboarding.english'; subKey: 'onboarding.arabicAlt' | 'onboarding.englishAlt' }[] = [
  { lang: 'ar', titleKey: 'onboarding.arabic', subKey: 'onboarding.arabicAlt' },
  { lang: 'en', titleKey: 'onboarding.english', subKey: 'onboarding.englishAlt' },
];

/**
 * Language picker shown straight from the Settings row — switching language is
 * a two-tap job, not worth a page of its own.
 */
export function LanguageSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const language = useAppStore((s) => s.settings.language);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const onSelect = (lang: Lang) => {
    if (lang === language) {
      onClose();
      return;
    }
    setLanguage(lang);
    const { rtlChangePending } = applyLanguage(lang);
    onClose();
    if (rtlChangePending) {
      // The native layer must reload for I18nManager.forceRTL to take effect.
      // Use a fixed-language t so the alert speaks the language just switched
      // TO — the hook's t still holds the old language at this point.
      const tt = i18n.getFixedT(lang);
      Alert.alert(tt('manage.restartTitle'), tt('manage.restartBody'), [
        { text: tt('manage.restartNow'), onPress: () => void reloadApp() },
      ]);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      {/* Both wrappers opt out of being accessibility elements. A Pressable is
          one by default, which collapses everything inside it into a single
          node — that hid the whole sheet, cards included, and left a screen
          reader user with nothing to pick a language from. Touch dismissal is
          unaffected; a screen reader dismisses by choosing a language, which
          closes the sheet even when it is the one already selected. */}
      <Pressable style={styles.backdrop} onPress={onClose} accessible={false}>
        {/* Stop taps inside the sheet from dismissing it. */}
        <Pressable
          style={[styles.sheet, Shadows.floating, { backgroundColor: theme.background }]}
          onPress={() => {}}
          accessible={false}
          // Keep focus inside the sheet rather than wandering onto the
          // Settings rows it covers.
          accessibilityViewIsModal>
          <ThemedText type="smallBold" style={styles.title}>
            {t('onboarding.chooseLanguage')}
          </ThemedText>

          <View style={styles.row}>
            {OPTIONS.map((opt) => {
              const selected = opt.lang === language;
              return (
                <Pressable
                  key={opt.lang}
                  onPress={() => onSelect(opt.lang)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={t(opt.titleKey)}
                  style={({ pressed }) => [
                    styles.card,
                    {
                      backgroundColor: theme.surface,
                      borderColor: selected ? theme.primary : theme.border,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}>
                  {selected && (
                    <View style={[styles.check, { backgroundColor: theme.primary }]}>
                      <Icon name="check" size={16} color={theme.textOnPrimary} />
                    </View>
                  )}
                  {/* Rendered in its own script so it stays legible to someone
                      who cannot read the active language. */}
                  <ThemedText
                    style={[styles.cardTitle, { fontFamily: fontFamily(opt.lang, 'bold') }]}>
                    {t(opt.titleKey)}
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {t(opt.subKey)}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  sheet: {
    borderRadius: Radius.xl,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  title: {
    fontSize: 19,
    lineHeight: 25,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  card: {
    flex: 1,
    height: 120,
    borderRadius: Radius.lg,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  check: {
    position: 'absolute',
    top: Spacing.two,
    end: Spacing.two,
    width: 24,
    height: 24,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 24,
    lineHeight: 32,
  },
});
