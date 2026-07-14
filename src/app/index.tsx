import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/speak/action-button';
import { CategoryChips } from '@/components/speak/category-chips';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/useAppStore';

export default function SpeakScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const language = useAppStore((s) => s.settings.language);
  const categories = useAppStore((s) => s.categories);
  const actions = useAppStore((s) => s.actions);

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.isActive).sort((a, b) => a.order - b.order),
    [categories],
  );

  const activeCategoryIds = useMemo(
    () => new Set(activeCategories.map((c) => c.id)),
    [activeCategories],
  );

  const visibleActions = useMemo(() => {
    return actions
      .filter((a) => a.isActive && activeCategoryIds.has(a.categoryId))
      .filter((a) => selectedId === null || a.categoryId === selectedId)
      .sort((a, b) => a.order - b.order);
  }, [actions, activeCategoryIds, selectedId]);

  const accentFor = (categoryId: string) =>
    activeCategories.find((c) => c.id === categoryId)?.color ?? theme.text;

  const hasContent = activeCategories.length > 0;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {hasContent && (
          <CategoryChips
            categories={activeCategories}
            selectedId={selectedId}
            onSelect={setSelectedId}
            language={language}
            allLabel={t('speak.all')}
          />
        )}

        {!hasContent ? (
          <EmptyState title={t('speak.emptyTitle')} body={t('speak.emptyBody')} />
        ) : visibleActions.length === 0 ? (
          <EmptyState body={t('speak.noActions')} />
        ) : (
          <ScrollView
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={false}>
            {visibleActions.map((action) => (
              <ActionButton
                key={action.id}
                action={action}
                language={language}
                accent={accentFor(action.categoryId)}
              />
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

function EmptyState({ title, body }: { title?: string; body: string }) {
  return (
    <View style={styles.empty}>
      {title && (
        <ThemedText type="subtitle" style={styles.emptyTitle}>
          {title}
        </ThemedText>
      )}
      <ThemedText type="default" themeColor="textSecondary" style={styles.emptyBody}>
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
    gap: Spacing.three,
    padding: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.four,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyBody: {
    textAlign: 'center',
  },
});
