import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { CategoryIcon } from '@/components/category-icon';
import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';
import { EditorModal } from './editor-modal';
import { Field } from './field';

// 12 swatches, hues spaced ~30° apart at weights that keep white button
// text readable — every neighbor pair reads clearly different.
const PALETTE = [
  '#DC2626', '#EA580C', '#D97706', '#65A30D',
  '#16A34A', '#0D9488', '#0891B2', '#2563EB',
  '#4F46E5', '#7C3AED', '#DB2777', '#475569',
];

/** Curated picks: emoji for expressiveness, ion: glyphs for a crisp tinted look. */
const ICON_CHOICES = [
  '🍽️', '🥤', '🛏️', '📺', '🚿', '💊',
  '🤕', '😊', '👥', '🧍', '📖', '🎵',
  '🚽', '🧼', '🛁', '🌡️', '☕', '🧃',
  '📱', '🎮', '🙏', '✋', '😴', '🍞',
  'ion:restaurant', 'ion:water', 'ion:bed', 'ion:tv', 'ion:medkit', 'ion:heart',
  'ion:people', 'ion:happy', 'ion:book', 'ion:musical-notes', 'ion:sunny', 'ion:call',
  'ion:moon', 'ion:walk', 'ion:home', 'ion:chatbubbles', 'ion:game-controller',
];

/**
 * Keep only emoji from typed input (last complete emoji sequence wins).
 * Letters/digits/punctuation produce no match, so the field ignores them.
 */
function extractEmoji(text: string): string {
  try {
    // ‍ = zero-width joiner, ️ = emoji variation selector.
    const emojiRe =
      /\p{Extended_Pictographic}(?:[‍️]|\p{Extended_Pictographic}|\p{Emoji_Modifier})*/gu;
    const matches = text.match(emojiRe);
    return matches ? matches[matches.length - 1] : '';
  } catch {
    // Engine without property-escape support: accept nothing rather than text.
    return '';
  }
}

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
  const resetCategory = useAppStore((s) => s.resetCategory);

  // State initializes from the edited category; the parent remounts this
  // editor (via key) every time it opens, so no reset effect is needed.
  const [nameEn, setNameEn] = useState(category?.name.en ?? '');
  const [nameAr, setNameAr] = useState(category?.name.ar ?? '');
  const [icon, setIcon] = useState(category?.icon ?? '⭐');
  const [color, setColor] = useState(category?.color ?? PALETTE[0]);
  const emojiInputRef = useRef<TextInput>(null);

  // An emoji picked via the keyboard rather than the curated grid.
  const isCustomEmoji = !icon.startsWith('ion:') && !ICON_CHOICES.includes(icon);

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

  const onReset = () => {
    if (!category) return;
    Alert.alert(t('manage.resetDefault'), t('manage.resetConfirm'), [
      { text: t('manage.cancel'), style: 'cancel' },
      {
        text: t('manage.resetDefault'),
        style: 'destructive',
        onPress: () => {
          resetCategory(category.id);
          onClose();
        },
      },
    ]);
  };

  return (
    <EditorModal
      visible={visible}
      title={category ? t('manage.editCategory') : t('manage.addCategory')}
      saveDisabled={!canSave}
      onCancel={onClose}
      onSave={onSave}>
      {/* Avatar-style preview: the category exactly as it will appear. */}
      <View style={styles.previewWrap}>
        <View style={[styles.preview, { backgroundColor: color }]}>
          <CategoryIcon icon={icon} size={44} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="smallBold" themeColor="textSecondary">
          {t('manage.icon')}
        </ThemedText>
        <View style={styles.grid}>
          {ICON_CHOICES.map((choice) => {
            const selected = choice === icon;
            return (
              <Pressable
                key={choice}
                onPress={() => setIcon(choice)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[
                  styles.iconCell,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  selected && { borderColor: theme.primary, backgroundColor: theme.primarySoft },
                ]}>
                <CategoryIcon icon={choice} size={22} color={selected ? theme.primary : theme.textSecondary} />
              </Pressable>
            );
          })}

          {/* "＋" tile: opens the keyboard via the hidden input below; picking
              any emoji applies it instantly and dismisses the keyboard. */}
          <Pressable
            onPress={() => emojiInputRef.current?.focus()}
            accessibilityRole="button"
            accessibilityLabel={t('manage.customEmoji')}
            accessibilityState={{ selected: isCustomEmoji }}
            style={[
              styles.iconCell,
              styles.customCell,
              { borderColor: isCustomEmoji ? theme.primary : theme.textSecondary },
              isCustomEmoji && { backgroundColor: theme.primarySoft },
            ]}>
            {isCustomEmoji ? (
              <CategoryIcon icon={icon} size={22} />
            ) : (
              <Ionicons name="add" size={24} color={theme.textSecondary} />
            )}
          </Pressable>
        </View>

        <TextInput
          ref={emojiInputRef}
          value=""
          onChangeText={(text) => {
            const emoji = extractEmoji(text);
            if (emoji) {
              setIcon(emoji);
              emojiInputRef.current?.blur();
            }
          }}
          autoCorrect={false}
          caretHidden
          style={styles.hiddenInput}
        />
      </View>

      <Field label={t('manage.nameEn')} script="en" value={nameEn} onChangeText={setNameEn} />
      <Field label={t('manage.nameAr')} script="ar" value={nameAr} onChangeText={setNameAr} />

      <View style={styles.section}>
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

      {category?.isPreset && (
        <AppButton
          title={t('manage.resetDefault')}
          variant="outline"
          fullWidth
          onPress={onReset}
        />
      )}
    </EditorModal>
  );
}

const styles = StyleSheet.create({
  previewWrap: {
    alignItems: 'center',
  },
  preview: {
    width: 96,
    height: 96,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    gap: Spacing.two,
  },
  // 6-column icon grid; cells share the input look (surface + hairline).
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.two,
  },
  iconCell: {
    width: '15%',
    aspectRatio: 1,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customCell: {
    borderStyle: 'dashed',
    backgroundColor: 'transparent',
  },
  // Focus target for the emoji keyboard — never visible.
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  // Even grid; the selected swatch gets a brand-color ring with an air gap
  // (cell border + inner padding), which reads in both themes.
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
