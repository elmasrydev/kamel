import { ScrollView, StyleSheet, Pressable } from 'react-native';

import { CategoryIcon } from '@/components/category-icon';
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
        icon="⭐"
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
      style={[
        styles.chip,
        active
          ? { backgroundColor: accent, borderColor: 'transparent' }
          : { backgroundColor: theme.surface, borderColor: theme.border },
      ]}>
      <CategoryIcon icon={icon} size={17} color={active ? '#ffffff' : theme.textSecondary} />
      <ThemedText
        type="smallBold"
        style={{ color: active ? '#ffffff' : theme.text }}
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
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    alignItems: 'center',
  },
  // 48pt chips: comfortable touch target for motor-impaired users.
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
    height: 48,
    paddingHorizontal: Spacing.three + 2,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  chipIcon: {
    fontSize: 18,
  },
});
