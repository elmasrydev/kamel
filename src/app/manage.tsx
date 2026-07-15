import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LanguageSheet } from '@/components/manage/language-sheet';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Dock } from '@/components/ui/dock';
import { NavCard } from '@/components/ui/setting-rows';
import { Dock as DockToken, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/useAppStore';

/**
 * Manage hub. Voices & recording is intentionally absent as a destination:
 * a phrase's voice is edited on the phrase itself, inside the board.
 */
export default function ManageScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const protectManage = useAppStore((s) => s.settings.protectManage);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle" style={styles.title}>
            {t('manage.settings')}
          </ThemedText>

          <View style={styles.cards}>
            <NavCard
              icon="grid-view"
              tint={theme.primary}
              tintSoft={theme.primarySoft}
              title={t('manage.boardTitle')}
              subtitle={t('manage.boardSubtitle')}
              onPress={() => router.push('/board')}
            />
            <NavCard
              icon="translate"
              tint={theme.success}
              tintSoft={theme.primarySoft}
              title={t('manage.languageTitle')}
              subtitle={t('manage.languageSubtitle')}
              // Opens the picker in place rather than pushing a page.
              onPress={() => setLangOpen(true)}
            />
            <NavCard
              icon="accessibility-new"
              tint={theme.primary}
              tintSoft={theme.primarySoft}
              title={t('manage.accessibilityTitle')}
              subtitle={t('manage.accessibilitySubtitle')}
              onPress={() => router.push('/accessibility')}
            />
            <NavCard
              icon="help"
              tint={theme.textSecondary}
              tintSoft={theme.backgroundElement}
              title={t('manage.aboutTitle')}
              subtitle={t('manage.aboutSubtitle')}
              onPress={() => router.push('/about')}
            />
          </View>
        </ScrollView>
      </SafeAreaView>

      <LanguageSheet visible={langOpen} onClose={() => setLangOpen(false)} />

      <Dock
        active="manage"
        protectManage={protectManage}
        onSpeak={() => router.replace('/')}
        onManage={() => {}}
      />
    </ThemedView>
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
    paddingBottom: DockToken.insetBottom + DockToken.height + Spacing.four,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
  },
  cards: {
    marginTop: Spacing.four,
    gap: Spacing.three - 4,
  },
});
