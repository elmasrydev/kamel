import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { Icon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useRTL } from '@/hooks/use-rtl';
import { useTheme } from '@/hooks/use-theme';

type MaterialName = Parameters<typeof Icon>[0]['name'];

/** Section label above a group of rows. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <ThemedText type="smallBold" themeColor="textSecondary" style={styles.sectionLabel}>
      {children}
    </ThemedText>
  );
}

/** Muted explanatory paragraph under a control. */
export function SectionHelp({ children }: { children: ReactNode }) {
  return (
    <ThemedText type="small" themeColor="textSecondary" style={styles.help}>
      {children}
    </ThemedText>
  );
}

/** Big tappable card used on the Settings hub: tinted icon, title, subtitle, chevron. */
export function NavCard({
  icon,
  tint,
  tintSoft,
  title,
  subtitle,
  onPress,
}: {
  icon: MaterialName;
  tint: string;
  tintSoft: string;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  const { isRTL } = useRTL();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={subtitle}
      style={({ pressed }) => [
        styles.navCard,
        Shadows.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          opacity: pressed ? 0.75 : 1,
        },
      ]}>
      <View style={[styles.navIcon, { backgroundColor: tintSoft }]}>
        <Icon name={icon} size={26} color={tint} />
      </View>
      <View style={styles.navText}>
        <ThemedText type="smallBold" style={styles.navTitle} numberOfLines={1}>
          {title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
          {subtitle}
        </ThemedText>
      </View>
      <Icon
        name={isRTL ? 'chevron-left' : 'chevron-right'}
        size={24}
        color={theme.textSecondary}
      />
    </Pressable>
  );
}

/** Row with a title, help line and a switch. */
export function ToggleRow({
  title,
  help,
  value,
  onValueChange,
  isFirst = false,
}: {
  title: string;
  help: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  isFirst?: boolean;
}) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.toggleRow,
        !isFirst && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
      ]}>
      <View style={styles.toggleText}>
        <ThemedText type="smallBold" style={styles.toggleTitle}>
          {title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {help}
        </ThemedText>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        accessibilityLabel={title}
        trackColor={{ true: theme.primary }}
      />
    </View>
  );
}

/** Card wrapper that groups ToggleRows into one bordered surface. */
export function RowGroup({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <View
      style={[styles.rowGroup, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {children}
    </View>
  );
}

/**
 * One option in an exclusive picker (contrast, button size). The preview slot
 * carries whatever the choice actually looks like, so the tile shows the
 * outcome rather than describing it.
 */
export function ChoiceTile({
  label,
  selected,
  onPress,
  children,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.choiceTile,
        {
          backgroundColor: theme.surface,
          borderColor: selected ? theme.primary : theme.border,
          borderWidth: selected ? 3 : 2,
          opacity: pressed ? 0.8 : 1,
        },
        selected && Shadows.card,
      ]}>
      {children}
      <ThemedText
        type="small"
        themeColor={selected ? 'primary' : 'textSecondary'}
        style={styles.choiceLabel}
        numberOfLines={2}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontSize: 17,
    marginTop: Spacing.four,
    marginBottom: Spacing.two,
  },
  help: {
    marginTop: Spacing.two,
    lineHeight: 20,
  },
  navCard: {
    minHeight: 84,
    borderRadius: Radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four - 4,
    paddingVertical: Spacing.two,
  },
  navIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  navText: {
    flex: 1,
    gap: 2,
  },
  navTitle: {
    fontSize: 19,
    lineHeight: 25,
  },
  rowGroup: {
    borderRadius: Radius.lg,
    borderWidth: 2,
    overflow: 'hidden',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four - 6,
    paddingVertical: Spacing.three - 2,
  },
  toggleText: {
    flex: 1,
    gap: 2,
  },
  toggleTitle: {
    fontSize: 17,
    lineHeight: 23,
  },
  choiceTile: {
    flex: 1,
    borderRadius: Radius.lg - 2,
    paddingVertical: Spacing.three - 4,
    paddingHorizontal: Spacing.two,
    alignItems: 'center',
    gap: Spacing.two,
  },
  choiceLabel: {
    textAlign: 'center',
  },
});
