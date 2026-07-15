import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ScreenHeader } from '@/components/ui/screen-header';
import {
  ChoiceTile,
  RowGroup,
  SectionHelp,
  SectionLabel,
  ToggleRow,
} from '@/components/ui/setting-rows';
import {
  BUTTON_SIZES,
  ButtonSizeSpec,
  Colors,
  CONTRASTS,
  MaxContentWidth,
  Radius,
  Spacing,
  type ButtonSize,
  type Contrast,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/useAppStore';

export default function AccessibilityScreen() {
  const { t } = useTranslation();
  const contrast = useAppStore((s) => s.settings.contrast);
  const buttonSize = useAppStore((s) => s.settings.buttonSize);
  const activateOnRelease = useAppStore((s) => s.settings.activateOnRelease);
  const protectManage = useAppStore((s) => s.settings.protectManage);
  const setContrast = useAppStore((s) => s.setContrast);
  const setButtonSize = useAppStore((s) => s.setButtonSize);
  const setActivateOnRelease = useAppStore((s) => s.setActivateOnRelease);
  const setProtectManage = useAppStore((s) => s.setProtectManage);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title={t('a11y.title')} />

          <SectionLabel>{t('a11y.contrast')}</SectionLabel>
          <View style={styles.row}>
            {CONTRASTS.map((c) => (
              <ChoiceTile
                key={c}
                label={t(`a11y.${c}`)}
                selected={contrast === c}
                onPress={() => setContrast(c)}>
                <ContrastSwatch contrast={c} />
              </ChoiceTile>
            ))}
          </View>
          <SectionHelp>{t('a11y.contrastHelp')}</SectionHelp>

          <SectionLabel>{t('a11y.buttonSize')}</SectionLabel>
          <View style={styles.row}>
            {BUTTON_SIZES.map((size) => (
              <ChoiceTile
                key={size}
                label={t(`onboarding.${size}`)}
                selected={buttonSize === size}
                onPress={() => setButtonSize(size)}>
                <SizeSwatch size={size} />
              </ChoiceTile>
            ))}
          </View>
          <SectionHelp>{t('onboarding.sizeHelp')}</SectionHelp>

          <SectionLabel>{t('a11y.tapBehavior')}</SectionLabel>
          <RowGroup>
            <ToggleRow
              isFirst
              title={t('a11y.activateOnRelease')}
              help={t('a11y.activateOnReleaseHelp')}
              value={activateOnRelease}
              onValueChange={setActivateOnRelease}
            />
            <ToggleRow
              title={t('a11y.protectManage')}
              help={t('a11y.protectManageHelp')}
              value={protectManage}
              onValueChange={setProtectManage}
            />
          </RowGroup>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

/**
 * Each swatch paints itself from the palette it selects, so the tile is a real
 * sample of the choice rather than a description of it.
 */
function ContrastSwatch({ contrast }: { contrast: Contrast }) {
  const { t } = useTranslation();
  const palette = Colors[contrast];

  return (
    <View
      style={[
        styles.swatch,
        {
          backgroundColor: palette.background,
          borderColor: palette.border,
          borderWidth: contrast === 'high' ? 2 : 1,
        },
      ]}>
      <ThemedText
        type="smallBold"
        style={[styles.swatchText, { color: palette.text }]}>
        {t('a11y.sample')}
      </ThemedText>
    </View>
  );
}

function SizeSwatch({ size }: { size: ButtonSize }) {
  const theme = useTheme();
  const box = ButtonSizeSpec[size].height * 0.28;

  return (
    <View style={styles.sizeSwatch}>
      <View
        style={{
          width: box,
          height: box,
          borderRadius: Radius.sm - 4,
          borderWidth: 2,
          borderColor: theme.primary,
          backgroundColor: theme.surface,
        }}
      />
    </View>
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
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.five,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three - 4,
  },
  swatch: {
    width: '100%',
    height: 40,
    borderRadius: Radius.sm - 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchText: {
    fontSize: 13,
  },
  sizeSwatch: {
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
