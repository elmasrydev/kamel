import { Ionicons } from '@expo/vector-icons';
import { Text, type ColorValue } from 'react-native';

/**
 * Renders a category icon string: either a plain emoji, or an Ionicons glyph
 * encoded as "ion:<name>" (e.g. "ion:restaurant"). Vector icons tint with
 * `color`; emoji ignore it.
 */
export function CategoryIcon({
  icon,
  size = 20,
  color = '#FFFFFF',
}: {
  icon: string;
  size?: number;
  color?: ColorValue;
}) {
  if (icon.startsWith('ion:')) {
    return (
      <Ionicons
        name={icon.slice(4) as keyof typeof Ionicons.glyphMap}
        size={size}
        color={color}
      />
    );
  }
  return <Text style={{ fontSize: size, lineHeight: Math.round(size * 1.3) }}>{icon}</Text>;
}
