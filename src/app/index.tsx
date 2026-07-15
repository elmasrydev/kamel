import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/speak/action-button';
import { CategoryChips } from '@/components/speak/category-chips';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Dock } from '@/components/ui/dock';
import {
  ButtonSizeSpec,
  Dock as DockToken,
  MaxContentWidth,
  Spacing,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/useAppStore';

export default function SpeakScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const language = useAppStore((s) => s.settings.language);
  const buttonSize = useAppStore((s) => s.settings.buttonSize);
  const activateOnRelease = useAppStore((s) => s.settings.activateOnRelease);
  const protectManage = useAppStore((s) => s.settings.protectManage);
  const categories = useAppStore((s) => s.categories);
  const actions = useAppStore((s) => s.actions);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.isActive).sort((a, b) => a.order - b.order),
    [categories],
  );

  const categoryById = useMemo(
    () => new Map(activeCategories.map((c) => [c.id, c])),
    [activeCategories],
  );

  const visibleActions = useMemo(
    () =>
      actions
        .filter((a) => a.isActive && categoryById.has(a.categoryId))
        .filter((a) => selectedId === null || a.categoryId === selectedId)
        .sort((a, b) => a.order - b.order),
    [actions, categoryById, selectedId],
  );

  const hasContent = activeCategories.length > 0;
  const columns = ButtonSizeSpec[buttonSize].columns;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {hasContent && (
          <CategoryChips
            categories={activeCategories}
            selectedId={selectedId}
            onSelect={(id) => {
              setSelectedId(id);
              setSpeakingId(null);
            }}
            language={language}
            allLabel={t('speak.all')}
          />
        )}

        {!hasContent ? (
          <EmptyState title={t('speak.emptyTitle')} body={t('speak.emptyBody')} />
        ) : visibleActions.length === 0 ? (
          <EmptyState body={t('speak.noActions')} />
        ) : (
          <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
            {visibleActions.map((action) => {
              const category = categoryById.get(action.categoryId);
              return (
                <View
                  key={action.id}
                  // Percentage basis rather than flexBasis on the child so the
                  // column count follows the chosen button size.
                  style={{ width: `${100 / columns}%`, padding: Spacing.two + 1 }}>
                  <ActionButton
                    action={action}
                    language={language}
                    accent={category?.color ?? theme.primary}
                    icon={category?.icon ?? 'ms:chat-bubble'}
                    size={buttonSize}
                    activateOnRelease={activateOnRelease}
                    dimmed={speakingId !== null && speakingId !== action.id}
                    onSpeakingChange={(speaking) =>
                      setSpeakingId(speaking ? action.id : null)
                    }
                  />
                </View>
              );
            })}
          </ScrollView>
        )}
      </SafeAreaView>

      <Dock
        active="speak"
        protectManage={protectManage}
        onSpeak={() => setSelectedId(null)}
        onManage={() => router.push('/manage')}
      />
    </ThemedView>
  );
}

function EmptyState({ title, body }: { title?: string; body: string }) {
  return (
    <View style={styles.empty}>
      {title && (
        <ThemedText type="subtitle" style={styles.center}>
          {title}
        </ThemedText>
      )}
      <ThemedText type="default" themeColor="textSecondary" style={styles.center}>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // Rows pack from the top even when only a few buttons are visible.
    alignContent: 'flex-start',
    paddingHorizontal: Spacing.three - 1,
    paddingTop: Spacing.two,
    // Clear the floating dock, which overlays this scroll view.
    paddingBottom: DockToken.insetBottom + DockToken.height + Spacing.four,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.four,
  },
  center: {
    textAlign: 'center',
  },
});
