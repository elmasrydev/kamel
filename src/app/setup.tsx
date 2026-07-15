import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon, Icon } from '@/components/app-icon';
import { Field } from '@/components/manage/field';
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
 * Second onboarding step: who the board is for, and how big its buttons are.
 * Voice is deliberately not asked here — every phrase already speaks, and a
 * carer can replace any one of them with a recording later.
 */
export default function SetupScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useAppStore((s) => s.settings.language);
  const storedName = useAppStore((s) => s.settings.patientName);
  const buttonSize = useAppStore((s) => s.settings.buttonSize);
  const setPatientName = useAppStore((s) => s.setPatientName);
  const setButtonSize = useAppStore((s) => s.setButtonSize);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);

  const [name, setName] = useState(storedName);
  const trimmed = name.trim();

  const onStart = () => {
    setPatientName(trimmed);
    completeOnboarding();
    router.replace('/');
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <Badge />

            <ThemedText type="subtitle" style={styles.title}>
              {t('onboarding.setupTitle')}
            </ThemedText>

            <View style={styles.section}>
              <Field
                label={`${t('onboarding.nameLabel')} ${t('onboarding.nameOptional')}`}
                script={language}
                value={name}
                onChangeText={setName}
                placeholder={t('onboarding.namePlaceholder')}
              />
              <SectionHelp>
                {trimmed
                  ? t('onboarding.nameHelp', { name: trimmed })
                  : t('onboarding.nameHelpEmpty')}
              </SectionHelp>
            </View>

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
        </KeyboardAvoidingView>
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
  flex: { flex: 1 },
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
  section: {
    marginTop: Spacing.four,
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
