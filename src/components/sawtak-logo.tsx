import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { fontFamily } from '@/constants/fonts';

/**
 * The Sawtak mark: a speech bubble with five sound bars, drawn on the design's
 * 120-unit grid. Vector rather than a PNG so it stays crisp from a 28pt About
 * row up to the 164pt splash hero.
 */
const BUBBLE =
  'M22 24 C22 17 27 12 34 12 L74 12 C81 12 86 17 86 24 L86 56 C86 63 81 68 74 68 L44 68 L28 84 L28 68 C24.7 68 22 64.6 22 61 Z';
const BARS = ['M34 36 L34 44', 'M44 30 L44 50', 'M54 22 L54 58', 'M64 30 L64 50', 'M74 36 L74 44'];

// Two arcs radiating off the bubble, like sound leaving it. Drawn outside the
// bubble's box, so the viewBox stays 120 wide to keep them in frame.
const ARCS: { d: string; opacity: number }[] = [
  { d: 'M96 30 C102 37 102 51 96 58', opacity: 0.6 },
  { d: 'M104 22 C114 33 114 55 104 66', opacity: 0.35 },
];

export function SawtakLogo({
  size = 112,
  bubble = '#2563EB',
  bars = '#FFFFFF',
  arcs,
}: {
  size?: number;
  /** Fill of the speech bubble. */
  bubble?: string;
  /** Stroke of the sound bars — read as the bubble's "hole", so use the
   *  surface colour behind the mark. */
  bars?: string;
  /** Colour of the two radiating arcs. Omit to draw the mark without them. */
  arcs?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d={BUBBLE} fill={bubble} />
      {BARS.map((d) => (
        <Path key={d} d={d} stroke={bars} strokeWidth={6} strokeLinecap="round" />
      ))}
      {arcs &&
        ARCS.map((arc) => (
          <Path
            key={arc.d}
            d={arc.d}
            stroke={arcs}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
            opacity={arc.opacity}
          />
        ))}
    </Svg>
  );
}

/**
 * The name lockup: "Sawtak" over "صوتك".
 *
 * Both lines are always shown, each pinned to its own script's face. This is a
 * logo, not UI copy — running it through the active language would print the
 * Latin name in the Arabic face (and vice versa) whenever the UI is Arabic.
 */
export function Wordmark({
  size = 36,
  color,
  altColor,
}: {
  /** Font size of the Latin line; the Arabic line scales from it. */
  size?: number;
  color: string;
  altColor: string;
}) {
  return (
    <View style={styles.wordmark}>
      <ThemedText
        style={{
          fontFamily: fontFamily('en', 'bold'),
          fontSize: size,
          lineHeight: size * 1.1,
          color,
          textAlign: 'center',
        }}>
        Sawtak
      </ThemedText>
      <ThemedText
        style={{
          fontFamily: fontFamily('ar', 'semibold'),
          fontSize: size * 0.5,
          lineHeight: size * 0.7,
          color: altColor,
          textAlign: 'center',
        }}>
        صوتك
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  wordmark: {
    alignItems: 'center',
  },
});
