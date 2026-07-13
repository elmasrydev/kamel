import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionEditor } from '@/components/manage/action-editor';
import { CategoryEditor } from '@/components/manage/category-editor';
import { CategorySection } from '@/components/manage/category-section';
import { LanguageToggle } from '@/components/manage/language-toggle';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import type { Action, Category } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';

type CategoryEditorState = { open: boolean; category: Category | null };
type ActionEditorState = { open: boolean; categoryId: string; action: Action | null };

export default function ManageScreen() {
  const { t } = useTranslation();
  const language = useAppStore((s) => s.settings.language);
  const categories = useAppStore((s) => s.categories);
  const actions = useAppStore((s) => s.actions);

  const [catEditor, setCatEditor] = useState<CategoryEditorState>({ open: false, category: null });
  const [actEditor, setActEditor] = useState<ActionEditorState>({
    open: false,
    categoryId: '',
    action: null,
  });

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.order - b.order),
    [categories],
  );

  const actionsByCategory = useMemo(() => {
    const map = new Map<string, Action[]>();
    actions
      .slice()
      .sort((a, b) => a.order - b.order)
      .forEach((a) => {
        const list = map.get(a.categoryId) ?? [];
        list.push(a);
        map.set(a.categoryId, list);
      });
    return map;
  }, [actions]);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <ThemedText type="subtitle">{t('manage.title')}</ThemedText>

          <LanguageToggle />

          <View style={styles.sectionHeader}>
            <ThemedText type="smallBold" themeColor="textSecondary">
              {t('manage.categories')}
            </ThemedText>
            <Pressable
              onPress={() => setCatEditor({ open: true, category: null })}
              accessibilityRole="button">
              <ThemedText type="smallBold" style={{ color: '#3c87f7' }}>
                + {t('manage.addCategory')}
              </ThemedText>
            </Pressable>
          </View>

          {sortedCategories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              actions={actionsByCategory.get(category.id) ?? []}
              language={language}
              onEditCategory={(c) => setCatEditor({ open: true, category: c })}
              onAddAction={(categoryId) => setActEditor({ open: true, categoryId, action: null })}
              onEditAction={(action) =>
                setActEditor({ open: true, categoryId: action.categoryId, action })
              }
            />
          ))}

          <View style={{ height: BottomTabInset }} />
        </ScrollView>
      </SafeAreaView>

      {/* key remounts each editor per open so its state re-initializes from props */}
      <CategoryEditor
        key={catEditor.open ? `cat-${catEditor.category?.id ?? 'new'}` : 'cat-closed'}
        visible={catEditor.open}
        category={catEditor.category}
        onClose={() => setCatEditor({ open: false, category: null })}
      />
      <ActionEditor
        key={
          actEditor.open
            ? `act-${actEditor.categoryId}-${actEditor.action?.id ?? 'new'}`
            : 'act-closed'
        }
        visible={actEditor.open}
        categoryId={actEditor.categoryId}
        action={actEditor.action}
        onClose={() => setActEditor({ open: false, categoryId: '', action: null })}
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
    padding: Spacing.three,
    gap: Spacing.three,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
});
