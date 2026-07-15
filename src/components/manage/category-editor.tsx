import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppIcon, Icon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { extractEmoji } from '@/lib/emoji';
import type { Category } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';
import { EditorModal } from './editor-modal';
import { Field } from './field';

// The design's category family. Every colour the seed ships a preset in must
// appear here verbatim, or editing that preset would show no swatch selected
// and silently repaint it on save.
export const PALETTE = [
  '#EF4444', '#F97316', '#F59E0B', '#84CC16',
  '#10B981', '#14B8A6', '#0EA5E9', '#2563EB',
  '#6366F1', '#8B5CF6', '#EC4899', '#64748B',
];

/**
 * Curated emoji, ordered to mirror ICON_CHOICES row for row. Unlike the
 * Material set these keep their own colours rather than tinting to the
 * category, which is the point: some carers pick by picture, not by shape.
 */
const EMOJI_CHOICES = [
  '🍎', '🥤', '☕', '🍽️', '🍰', '🧃',
  '🛏️', '🪑', '🚶', '♿', '🛗', '🧎',
  '🩹', '💊', '🌡️', '❤️', '💉', '🚑',
  '😀', '😢', '😴', '👍', '👎', '🙏',
  '🧼', '🚿', '🚽', '🧴', '👕', '🧹',
  '📺', '🎵', '📖', '🎮', '📱', '🔌',
  '👨‍👩‍👧', '👥', '📞', '✋', '🤝', '👋',
  '☀️', '🌙', '❄️', '🪟', '🚪', '🐈',
];

/**
 * Curated Material icons — the design's vocabulary, and they tint to the
 * category colour. Anything in neither grid is reachable via the "＋" tile,
 * which accepts any emoji from the keyboard.
 */
const ICON_CHOICES = [
  'ms:restaurant', 'ms:water-drop', 'ms:local-cafe', 'ms:no-meals', 'ms:cake', 'ms:local-drink',
  'ms:bed', 'ms:chair', 'ms:airline-seat-flat', 'ms:accessible', 'ms:directions-walk', 'ms:elevator',
  'ms:healing', 'ms:medication', 'ms:thermostat', 'ms:monitor-heart', 'ms:vaccines', 'ms:emergency',
  'ms:mood', 'ms:mood-bad', 'ms:sentiment-satisfied', 'ms:bedtime', 'ms:thumb-up', 'ms:thumb-down',
  'ms:soap', 'ms:shower', 'ms:wc', 'ms:wash', 'ms:dry-cleaning', 'ms:cleaning-services',
  'ms:tv', 'ms:tv-off', 'ms:music-note', 'ms:menu-book', 'ms:sports-esports', 'ms:phone-iphone',
  'ms:family-restroom', 'ms:people', 'ms:call', 'ms:front-hand', 'ms:volunteer-activism', 'ms:waving-hand',
  'ms:light-mode', 'ms:dark-mode', 'ms:ac-unit', 'ms:window', 'ms:door-front', 'ms:pets',
];

type Tab = 'icons' | 'emoji';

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
  const [icon, setIcon] = useState(category?.icon ?? ICON_CHOICES[0]);
  const [color, setColor] = useState(category?.color ?? PALETTE[0]);
  const emojiInputRef = useRef<TextInput>(null);

  // Open on whichever grid holds the current icon, so an existing choice is
  // visible rather than one tab away.
  const [tab, setTab] = useState<Tab>(() =>
    category && !ICON_CHOICES.includes(category.icon) ? 'emoji' : 'icons',
  );

  const choices = tab === 'icons' ? ICON_CHOICES : EMOJI_CHOICES;

  // Any icon neither grid can show: an emoji typed on the keyboard, or an icon
  // saved by an older build whose choice has since been retired. Either way the
  // "+" tile stands in for it, so it stays visible and is only replaced
  // deliberately.
  const isCustomIcon =
    icon.length > 0 && !ICON_CHOICES.includes(icon) && !EMOJI_CHOICES.includes(icon);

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
          <AppIcon icon={icon} size={44} color="#FFFFFF" />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="smallBold" themeColor="textSecondary">
          {t('manage.icon')}
        </ThemedText>

        <View style={[styles.tabs, { backgroundColor: theme.primarySoft }]}>
          {(['icons', 'emoji'] as const).map((key) => {
            const active = tab === key;
            return (
              <Pressable
                key={key}
                onPress={() => setTab(key)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                style={[styles.tab, active && { backgroundColor: theme.primary }]}>
                <ThemedText
                  type="smallBold"
                  style={{ color: active ? theme.textOnPrimary : theme.primary }}>
                  {t(`manage.${key}Tab`)}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.grid}>
          {choices.map((choice) => {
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
                {/* Emoji carry their own colour; only the Material set tints. */}
                <AppIcon
                  icon={choice}
                  size={22}
                  color={tab === 'icons' ? (selected ? theme.primary : theme.textSecondary) : undefined}
                />
              </Pressable>
            );
          })}

          {/* "＋" tile: opens the keyboard via the hidden input below; picking
              any emoji applies it instantly and dismisses the keyboard. */}
          <Pressable
            onPress={() => emojiInputRef.current?.focus()}
            accessibilityRole="button"
            accessibilityLabel={t('manage.customEmoji')}
            accessibilityState={{ selected: isCustomIcon }}
            style={[
              styles.iconCell,
              styles.customCell,
              { borderColor: isCustomIcon ? theme.primary : theme.textSecondary },
              isCustomIcon && { backgroundColor: theme.primarySoft },
            ]}>
            {isCustomIcon ? (
              <AppIcon icon={icon} size={22} />
            ) : (
              <Icon name="add" size={24} color={theme.textSecondary} />
            )}
          </Pressable>
        </View>

        {/* Offscreen focus target only — the "+" tile above is the accessible
            entry point, so keep this out of the screen-reader tree entirely. */}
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
          maxLength={16}
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no"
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
  // Segmented switch between the two icon vocabularies; the track is the soft
  // brand tint so the active pill reads as filled against it.
  tabs: {
    flexDirection: 'row',
    borderRadius: Radius.full,
    padding: Spacing.one,
    gap: Spacing.one,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two - 2,
    borderRadius: Radius.full,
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
