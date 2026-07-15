import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { Text, type ColorValue } from 'react-native';

type MaterialName = keyof typeof MaterialIcons.glyphMap;
type IonName = keyof typeof Ionicons.glyphMap;

/**
 * Icon strings are stored in one of three forms so a category can use a
 * designed glyph or anything the caregiver can type:
 *
 *   `ms:water-drop`   a Material icon — the design's vocabulary, tintable
 *   `ion:restaurant`  an Ionicon — kept so icons saved by older builds resolve
 *   `🍎`              a bare emoji — always available, ignores `color`
 *
 * The design names icons with underscores (`water_drop`); `@expo/vector-icons`
 * spells the same glyphs with hyphens, so accept either.
 */
export function AppIcon({
  icon,
  size = 24,
  color = '#FFFFFF',
}: {
  icon: string;
  size?: number;
  color?: ColorValue;
}) {
  if (icon.startsWith('ms:')) {
    const name = icon.slice(3).replace(/_/g, '-') as MaterialName;
    return <MaterialIcons name={name} size={size} color={color} />;
  }
  if (icon.startsWith('ion:')) {
    return <Ionicons name={icon.slice(4) as IonName} size={size} color={color} />;
  }
  // Emoji need the extra line height or tall glyphs clip on Android.
  return <Text style={{ fontSize: size, lineHeight: Math.round(size * 1.3) }}>{icon}</Text>;
}

/** Convenience for chrome icons, which are always Material and always named. */
export function Icon({
  name,
  size = 24,
  color,
}: {
  name: MaterialName;
  size?: number;
  color: ColorValue;
}) {
  return <MaterialIcons name={name} size={size} color={color} />;
}
