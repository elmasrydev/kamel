import Constants from 'expo-constants';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/app-icon';
import { SawtakLogo } from '@/components/sawtak-logo';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ScreenHeader } from '@/components/ui/screen-header';
import { fontFamily } from '@/constants/fonts';
import { MaxContentWidth, Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// Read from the manifest rather than hardcoded, so it cannot drift from
// app.json when the version is bumped for a release.
const VERSION = Constants.expoConfig?.version ?? '1.0.0';

export default function AboutScreen() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ScreenHeader title={t('about.title')} />

          <View style={styles.hero}>
            <SawtakLogo size={84} bubble={theme.primary} bars={theme.background} />
            <ThemedText type="subtitle" style={styles.name}>
              {t('app.name')}
            </ThemedText>
            <ThemedText
              type="default"
              themeColor="primary"
              style={{ fontFamily: fontFamily('ar', 'semibold') }}>
              {t('app.nameAlt')}
            </ThemedText>
            <View style={[styles.versionPill, { backgroundColor: theme.backgroundElement }]}>
              <ThemedText type="small" themeColor="textSecondary">
                {t('about.version', { version: VERSION })}
              </ThemedText>
            </View>
          </View>

          <Section icon="chat-bubble" title={t('about.whatTitle')} body={t('about.whatBody')} />
          <Section icon="favorite" title={t('about.helpTitle')} body={t('about.helpBody')} />
          <Section icon="lock" title={t('about.privacyTitle')} body={t('about.privacyBody')} />

          <View style={[styles.tip, { backgroundColor: theme.primarySoft }]}>
            <Icon name="lightbulb" size={22} color={theme.primary} />
            <ThemedText type="small" themeColor="primary" style={styles.tipText}>
              {t('about.manageHint')}
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function Section({
  icon,
  title,
  body,
}: {
  icon: Parameters<typeof Icon>[0]['name'];
  title: string;
  body: string;
}) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.card,
        Shadows.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}>
      <View style={styles.cardHead}>
        <View style={[styles.cardIcon, { backgroundColor: theme.primarySoft }]}>
          <Icon name={icon} size={22} color={theme.primary} />
        </View>
        <ThemedText type="smallBold" style={styles.cardTitle}>
          {title}
        </ThemedText>
      </View>
      <ThemedText type="small" themeColor="textSecondary" style={styles.cardBody}>
        {body}
      </ThemedText>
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
  hero: {
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.four,
  },
  name: {
    marginTop: Spacing.two,
    fontSize: 28,
    lineHeight: 36,
  },
  versionPill: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 2,
    borderRadius: Radius.full,
  },
  card: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.three + 2,
    marginBottom: Spacing.three - 4,
    gap: Spacing.two,
  },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
  },
  cardIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.sm - 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    flex: 1,
    fontSize: 18,
    lineHeight: 24,
  },
  cardBody: {
    lineHeight: 22,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two + 2,
    borderRadius: Radius.md,
    padding: Spacing.three,
    marginTop: Spacing.two,
  },
  tipText: {
    flex: 1,
    lineHeight: 20,
  },
});
