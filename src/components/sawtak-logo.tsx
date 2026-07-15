import Svg, { Path } from 'react-native-svg';

/**
 * The Sawtak mark: a speech bubble with five sound bars, drawn on the design's
 * 120-unit grid. Vector rather than a PNG so it stays crisp from a 28pt About
 * row up to the 112pt welcome hero.
 */
const BUBBLE =
  'M22 24 C22 17 27 12 34 12 L74 12 C81 12 86 17 86 24 L86 56 C86 63 81 68 74 68 L44 68 L28 84 L28 68 C24.7 68 22 64.6 22 61 Z';
const BARS = ['M34 36 L34 44', 'M44 30 L44 50', 'M54 22 L54 58', 'M64 30 L64 50', 'M74 36 L74 44'];

export function SawtakLogo({
  size = 112,
  bubble = '#2563EB',
  bars = '#FFFFFF',
}: {
  size?: number;
  /** Fill of the speech bubble. */
  bubble?: string;
  /** Stroke of the sound bars — read as the bubble's "hole", so use the
   *  surface colour behind the mark. */
  bars?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d={BUBBLE} fill={bubble} />
      {BARS.map((d) => (
        <Path key={d} d={d} stroke={bars} strokeWidth={6} strokeLinecap="round" />
      ))}
    </Svg>
  );
}
