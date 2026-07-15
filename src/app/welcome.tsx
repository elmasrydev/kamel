import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/app-icon';
import { SawtakLogo, Wordmark } from '@/components/sawtak-logo';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { AppButton } from '@/components/ui/app-button';
import { fontFamily } from '@/constants/fonts';
import { MaxContentWidth, Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import i18n, { applyLanguage } from '@/i18n';
import { reloadApp } from '@/lib/reload';
import type { Lang } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';

/**
 * First run: pick the language before anything else, because every later
 * screen — including the setup form — is written in it.
 */
export default function WelcomeScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const language = useAppStore((s) => s.settings.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const markLanguageChosen = useAppStore((s) => s.markLanguageChosen);

  // Picking a language whose direction differs from the native layer's has to
  // reload before onboarding continues: I18nManager.forceRTL only takes effect
  // on restart, so without this the setup form and the board that follow would
  // be laid out in the previous direction. Record the choice first — the reload
  // lands back in onboarding, and the flag is what sends it on to setup rather
  // than asking for the language again.
  const onSelect = (lang: Lang) => {
    setLanguage(lang);
    const { rtlChangePending } = applyLanguage(lang);
    if (!rtlChangePending) return;
    markLanguageChosen();
    // A fixed-language t: the hook's t still holds the language being left.
    const tt = i18n.getFixedT(lang);
    Alert.alert(tt('manage.restartTitle'), tt('manage.restartBody'), [
      { text: tt('manage.restartNow'), onPress: () => void reloadApp() },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
        <View style={styles.hero}>
          <SawtakLogo size={112} bubble={theme.primary} bars={theme.surface} />
          <View style={styles.lockup}>
            <Wordmark size={36} color={theme.text} altColor={theme.primary} />
          </View>
          <ThemedText type="default" themeColor="textSecondary" style={styles.tagline}>
            {t('app.tagline')}
          </ThemedText>
        </View>

        <View style={styles.picker}>
          <LanguageCard
            lang="ar"
            title={t('onboarding.arabic')}
            subtitle={t('onboarding.arabicAlt')}
            selected={language === 'ar'}
            onPress={() => onSelect('ar')}
          />
          <LanguageCard
            lang="en"
            title={t('onboarding.english')}
            subtitle={t('onboarding.englishAlt')}
            selected={language === 'en'}
            onPress={() => onSelect('en')}
          />
        </View>

        <AppButton
          title={t('onboarding.continue')}
          size="lg"
          fullWidth
          style={styles.cta}
          onPress={() => router.push('/setup')}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

function LanguageCard({
  lang,
  title,
  subtitle,
  selected,
  onPress,
}: {
  lang: Lang;
  title: string;
  subtitle: string;
  selected: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.langCard,
        selected ? Shadows.floating : Shadows.card,
        {
          backgroundColor: theme.surface,
          borderColor: selected ? theme.primary : theme.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      {selected && (
        <View style={[styles.check, { backgroundColor: theme.primary }]}>
          <Icon name="check" size={18} color={theme.textOnPrimary} />
        </View>
      )}
      {/* Each option is rendered in its own script, so it is legible to
          someone who cannot read the currently-active language. */}
      <ThemedText style={[styles.langTitle, { fontFamily: fontFamily(lang, 'bold') }]}>
        {title}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {subtitle}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  lockup: {
    marginTop: Spacing.three,
  },
  tagline: {
    marginTop: Spacing.three,
    textAlign: 'center',
    maxWidth: 300,
  },
  picker: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  langCard: {
    flex: 1,
    height: 160,
    borderRadius: Radius.xl - 4,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  check: {
    position: 'absolute',
    top: Spacing.three - 4,
    end: Spacing.three - 4,
    width: 28,
    height: 28,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langTitle: {
    fontSize: 30,
    lineHeight: 40,
  },
  cta: {
    marginTop: Spacing.four,
  },
});
