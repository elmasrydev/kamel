import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';
import { EditorModal } from './editor-modal';
import { Field } from './field';

const PALETTE = [
  '#F59E0B', '#10B981', '#6366F1', '#0EA5E9',
  '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6',
];

interface Props {
  visible: boolean;
  category: Category | null;
  onClose: () => void;
}

export function CategoryEditor({ visible, category, onClose }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();
  const addCategory = useAppStore((s) => s.addCategory);
  const updateCategory = useAppStore((s) => s.updateCategory);

  // State initializes from the edited category; the parent remounts this
  // editor (via key) every time it opens, so no reset effect is needed.
  const [nameEn, setNameEn] = useState(category?.name.en ?? '');
  const [nameAr, setNameAr] = useState(category?.name.ar ?? '');
  const [icon, setIcon] = useState(category?.icon ?? '⭐');
  const [color, setColor] = useState(category?.color ?? PALETTE[0]);

  const canSave = nameEn.trim().length > 0 && nameAr.trim().length > 0 && icon.trim().length > 0;

  const onSave = () => {
    const payload = {
      name: { en: nameEn.trim(), ar: nameAr.trim() },
      icon: icon.trim(),
      color,
    };
    if (category) {
      updateCategory(category.id, payload);
    } else {
      addCategory(payload);
    }
    onClose();
  };

  return (
    <EditorModal
      visible={visible}
      title={category ? t('manage.editCategory') : t('manage.addCategory')}
      saveDisabled={!canSave}
      onCancel={onClose}
      onSave={onSave}>
      <Field label={t('manage.icon')} value={icon} onChangeText={setIcon} maxLength={4} />
      <Field label={t('manage.nameEn')} script="en" value={nameEn} onChangeText={setNameEn} />
      <Field label={t('manage.nameAr')} script="ar" value={nameAr} onChangeText={setNameAr} />

      <View style={styles.paletteWrap}>
        <ThemedText type="smallBold" themeColor="textSecondary">
          {t('manage.color')}
        </ThemedText>
        <View style={styles.palette}>
          {PALETTE.map((c) => (
            <Pressable
              key={c}
              onPress={() => setColor(c)}
              accessibilityRole="button"
              accessibilityState={{ selected: c === color }}
              style={[styles.swatchCell, c === color && { borderColor: theme.primary }]}>
              <View style={[styles.swatchFill, { backgroundColor: c }]} />
            </Pressable>
          ))}
        </View>
      </View>
    </EditorModal>
  );
}

const styles = StyleSheet.create({
  paletteWrap: {
    gap: Spacing.two,
  },
  // Even 4-column grid; the selected swatch gets a brand-color ring with an
  // air gap (cell border + inner padding), which reads in both themes.
  palette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.two,
  },
  swatchCell: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: 'transparent',
    padding: Spacing.one,
  },
  swatchFill: {
    flex: 1,
    borderRadius: 999,
  },
});
