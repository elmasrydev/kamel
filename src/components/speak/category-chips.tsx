import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AppIcon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category, Lang } from '@/store/types';

interface Props {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  language: Lang;
  allLabel: string;
}

export function CategoryChips({ categories, selectedId, onSelect, language, allLabel }: Props) {
  const theme = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      // flexGrow: 0 pins the bar to its content height — otherwise the
      // horizontal ScrollView expands into leftover vertical space and the
      // chips appear to float mid-bar when the grid below is short.
      style={styles.bar}
      contentContainerStyle={styles.row}>
      <Chip
        label={allLabel}
        icon="ms:apps"
        active={selectedId === null}
        accent={theme.primary}
        onPress={() => onSelect(null)}
      />
      {categories.map((cat) => (
        <Chip
          key={cat.id}
          label={cat.name[language]}
          icon={cat.icon}
          active={selectedId === cat.id}
          accent={cat.color}
          onPress={() => onSelect(cat.id)}
        />
      ))}
    </ScrollView>
  );
}

function Chip({
  label,
  icon,
  active,
  accent,
  onPress,
}: {
  label: string;
  icon: string;
  active: boolean;
  accent: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.chip,
        {
          // The accent ring is always drawn, so an unselected chip still says
          // which colour its buttons will be.
          borderColor: accent,
          backgroundColor: active ? accent : theme.surface,
          opacity: pressed ? 0.8 : 1,
        },
      ]}>
      <AppIcon icon={icon} size={24} color={active ? theme.textOnPrimary : accent} />
      <ThemedText
        type="smallBold"
        style={[styles.label, { color: active ? theme.textOnPrimary : theme.text }]}
        numberOfLines={1}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexGrow: 0,
  },
  row: {
    gap: Spacing.three - 4,
    paddingHorizontal: Spacing.four - 4,
    paddingVertical: Spacing.two,
    alignItems: 'center',
  },
  // 56pt chips: a comfortable target for motor-impaired users.
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    height: 56,
    paddingHorizontal: Spacing.four - 2,
    borderRadius: Radius.full,
    borderWidth: 2.5,
  },
  label: {
    fontSize: 19,
    lineHeight: 24,
  },
});
