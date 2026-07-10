import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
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
  const addCategory = useAppStore((s) => s.addCategory);
  const updateCategory = useAppStore((s) => s.updateCategory);

  const [nameEn, setNameEn] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [icon, setIcon] = useState('⭐');
  const [color, setColor] = useState(PALETTE[0]);

  useEffect(() => {
    if (visible) {
      setNameEn(category?.name.en ?? '');
      setNameAr(category?.name.ar ?? '');
      setIcon(category?.icon ?? '⭐');
      setColor(category?.color ?? PALETTE[0]);
    }
  }, [visible, category]);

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
              style={[
                styles.swatch,
                { backgroundColor: c },
                c === color && styles.swatchSelected,
              ]}
            />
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
  palette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  swatchSelected: {
    borderWidth: 3,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },
});
