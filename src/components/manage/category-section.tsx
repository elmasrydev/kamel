import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, Switch, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Action, Category, Lang } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';

interface Props {
  category: Category;
  actions: Action[];
  language: Lang;
  onEditCategory: (category: Category) => void;
  onAddAction: (categoryId: string) => void;
  onEditAction: (action: Action) => void;
}

export function CategorySection({
  category,
  actions,
  language,
  onEditCategory,
  onAddAction,
  onEditAction,
}: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const toggleCategoryActive = useAppStore((s) => s.toggleCategoryActive);
  const toggleActionActive = useAppStore((s) => s.toggleActionActive);
  const deleteCategory = useAppStore((s) => s.deleteCategory);
  const deleteAction = useAppStore((s) => s.deleteAction);

  const confirmDeleteCategory = () => {
    Alert.alert(category.name[language], t('manage.deleteCategoryConfirm'), [
      { text: t('manage.cancel'), style: 'cancel' },
      { text: t('manage.delete'), style: 'destructive', onPress: () => deleteCategory(category.id) },
    ]);
  };

  const confirmDeleteAction = (action: Action) => {
    Alert.alert(action.label[language], t('manage.deleteActionConfirm'), [
      { text: t('manage.cancel'), style: 'cancel' },
      { text: t('manage.delete'), style: 'destructive', onPress: () => deleteAction(action.id) },
    ]);
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: category.color }]}>
          <ThemedText style={styles.icon}>{category.icon}</ThemedText>
        </View>
        <View style={styles.headerText}>
          <ThemedText type="smallBold" numberOfLines={1}>
            {category.name[language]}
          </ThemedText>
          {category.isPreset && (
            <ThemedText type="small" themeColor="textSecondary">
              {t('manage.presetBadge')}
            </ThemedText>
          )}
        </View>
        <Switch
          value={category.isActive}
          onValueChange={() => toggleCategoryActive(category.id)}
          trackColor={{ true: category.color }}
        />
      </View>

      <View style={styles.tools}>
        <TextButton label={t('manage.editCategory')} onPress={() => onEditCategory(category)} />
        {!category.isPreset && (
          <TextButton label={t('manage.delete')} destructive onPress={confirmDeleteCategory} />
        )}
      </View>

      <View style={styles.actions}>
        {actions.map((action) => (
          <View key={action.id} style={[styles.actionRow, { borderTopColor: theme.background }]}>
            <Pressable style={styles.actionLabel} onPress={() => onEditAction(action)}>
              <ThemedText numberOfLines={1}>{action.label[language]}</ThemedText>
            </Pressable>
            {!action.isPreset && (
              <Pressable onPress={() => confirmDeleteAction(action)} hitSlop={8}>
                <ThemedText type="small" themeColor="textSecondary">
                  ✕
                </ThemedText>
              </Pressable>
            )}
            <Switch
              value={action.isActive}
              onValueChange={() => toggleActionActive(action.id)}
              trackColor={{ true: category.color }}
            />
          </View>
        ))}
      </View>

      <Pressable
        onPress={() => onAddAction(category.id)}
        style={[styles.addAction, { borderColor: theme.backgroundSelected }]}
        accessibilityRole="button">
        <ThemedText type="smallBold" themeColor="textSecondary">
          + {t('manage.addAction')}
        </ThemedText>
      </Pressable>
    </View>
  );
}

function TextButton({
  label,
  onPress,
  destructive,
}: {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}) {
  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <ThemedText type="smallBold" style={destructive ? { color: '#EF4444' } : { color: '#3c87f7' }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  headerText: {
    flex: 1,
  },
  tools: {
    flexDirection: 'row',
    gap: Spacing.four,
    paddingLeft: Spacing.half,
  },
  actions: {
    marginTop: Spacing.one,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionLabel: {
    flex: 1,
  },
  addAction: {
    marginTop: Spacing.one,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
});
