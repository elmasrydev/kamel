import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, Switch, View } from 'react-native';

import { CategoryIcon } from '@/components/category-icon';
import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useRTL } from '@/hooks/use-rtl';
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
  const { isRTL } = useRTL();
  // Explicit horizontal alignment: Arabic labels hug the start (right) edge
  // even when a row mixes scripts or native RTL isn't synced yet (dev mode).
  const textAlign = isRTL ? ('right' as const) : ('left' as const);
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
    <View style={[styles.card, Shadows.card, { backgroundColor: theme.surface }]}>
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: category.color }]}>
          <CategoryIcon icon={category.icon} size={22} color="#FFFFFF" />
        </View>
        <View style={styles.headerText}>
          <ThemedText type="smallBold" numberOfLines={1} style={{ textAlign }}>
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
          <View key={action.id} style={[styles.actionRow, { borderTopColor: theme.border }]}>
            <Pressable style={styles.actionLabel} onPress={() => onEditAction(action)}>
              <ThemedText numberOfLines={1} style={{ textAlign }}>
                {action.label[language]}
              </ThemedText>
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

      <AppButton
        title={`+ ${t('manage.addAction')}`}
        variant="soft"
        size="sm"
        fullWidth
        style={styles.addAction}
        onPress={() => onAddAction(category.id)}
      />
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
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <ThemedText
        type="smallBold"
        style={{ color: destructive ? theme.danger : theme.primary }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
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
    minHeight: 60,
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionLabel: {
    flex: 1,
  },
  addAction: {
    marginTop: Spacing.one,
  },
});
