import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon, Icon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { AppButton } from '@/components/ui/app-button';
import { ChoiceTile, SectionHelp, SectionLabel } from '@/components/ui/setting-rows';
import {
  BUTTON_SIZES,
  ButtonSizeSpec,
  MaxContentWidth,
  Radius,
  Spacing,
  type ButtonSize,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/useAppStore';

/**
 * Second onboarding step: how big the board's buttons are.
 * Voice is deliberately not asked here — every phrase already speaks, and a
 * carer can replace any one of them with a recording later.
 */
export default function SetupScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const buttonSize = useAppStore((s) => s.settings.buttonSize);
  const setButtonSize = useAppStore((s) => s.setButtonSize);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);

  const onStart = () => {
    completeOnboarding();
    router.replace('/');
  };

  return (
    <ThemedView style={styles.container}>
      {/* 'bottom' included because Start is pinned to the footer: without the
          inset it lands under the Android navigation bar / home indicator. The
          screens that leave it out either scroll or let the floating dock carry
          its own inset. */}
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content}>
          <Badge />

          <ThemedText type="subtitle" style={styles.title}>
            {t('onboarding.setupTitle')}
          </ThemedText>

          <SectionLabel>{t('onboarding.buttonSize')}</SectionLabel>
          <View style={styles.sizes}>
            {BUTTON_SIZES.map((size) => (
              <ChoiceTile
                key={size}
                label={t(`onboarding.${size}`)}
                selected={buttonSize === size}
                onPress={() => setButtonSize(size)}>
                <SizePreview size={size} />
              </ChoiceTile>
            ))}
          </View>
          <SectionHelp>{t('onboarding.sizeHelp')}</SectionHelp>
        </ScrollView>

        <View style={styles.footer}>
          <AppButton title={t('onboarding.start')} size="lg" fullWidth onPress={onStart} />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

function Badge() {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: theme.primarySoft }]}>
      <Icon name="schedule" size={18} color={theme.primary} />
      <ThemedText type="small" themeColor="primary">
        {t('onboarding.setupBadge')}
      </ThemedText>
    </View>
  );
}

/**
 * A miniature speak-button at each scale, so the choice shows its own outcome.
 * The box is derived from the real tile height rather than hand-picked, so the
 * preview cannot drift away from what the board actually renders.
 */
function SizePreview({ size }: { size: ButtonSize }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const box = ButtonSizeSpec[size].height * 0.42;

  return (
    <View
      style={[
        styles.preview,
        {
          width: box,
          height: box,
          borderColor: theme.primary,
          backgroundColor: theme.surface,
        },
      ]}>
      <AppIcon icon="ms:water-drop" size={box * 0.32} color={theme.primary} />
      <ThemedText
        type="smallBold"
        style={{ fontSize: box * 0.11, lineHeight: box * 0.14 }}
        numberOfLines={2}>
        {t('onboarding.samplePhrase')}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center' },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.four,
  },
  badge: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radius.full,
  },
  title: {
    marginTop: Spacing.three,
    fontSize: 30,
    lineHeight: 38,
  },
  sizes: {
    flexDirection: 'row',
    gap: Spacing.three - 4,
  },
  preview: {
    borderRadius: Radius.sm + 2,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  footer: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three - 2,
    paddingBottom: Spacing.four,
  },
});
