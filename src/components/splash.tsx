import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, Easing, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { Icon } from '@/components/app-icon';
import { SawtakLogo, Wordmark } from '@/components/sawtak-logo';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

/** Brand blues for the splash plate — the one place the gradient is used. */
const GRADIENT = { from: '#2A6FE0', mid: '#2563EB', to: '#1D4ED8' } as const;
const ARABIC_BLUE = '#BFDBFE';
/** The one warm accent in the app: the middle wave bar. */
const ACCENT = '#FBBF24';

const BAR_COUNT = 5;
const WAVE_MS = 1000;
const STAGGER_MS = 150;

/** How long the splash holds before it starts handing over to the app. */
const SPLASH_MS = 3000;
const BRAND_IN_MS = 900;
const FADE_OUT_MS = 350;

/**
 * Backdrop: the 160° gradient, a fine dot grid, and two vignettes — all in one
 * SVG. Doing it here rather than with expo-linear-gradient keeps the splash
 * from pulling in another native dependency, since react-native-svg is already
 * required for the mark itself.
 */
function Backdrop({ width, height }: { width: number; height: number }) {
  return (
    <Svg style={StyleSheet.absoluteFill} width={width} height={height}>
      <Defs>
        {/* CSS `160deg` measures clockwise from "to top", which is the vector
            (sin160°, -cos160°) ≈ (0.34, 0.94) in objectBoundingBox space. */}
        <LinearGradient id="plate" x1="0" y1="0" x2="0.34" y2="0.94">
          <Stop offset="0" stopColor={GRADIENT.from} />
          <Stop offset="0.48" stopColor={GRADIENT.mid} />
          <Stop offset="1" stopColor={GRADIENT.to} />
        </LinearGradient>

        <Pattern id="dots" width={18} height={18} patternUnits="userSpaceOnUse">
          <Circle cx={1.5} cy={1.5} r={1.4} fill="rgba(255,255,255,0.16)" />
        </Pattern>

        <RadialGradient id="glow" cx="82%" cy="6%" rx="120%" ry="70%">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.16} />
          <Stop offset="0.55" stopColor="#FFFFFF" stopOpacity={0} />
        </RadialGradient>

        <RadialGradient id="shade" cx="8%" cy="96%" rx="100%" ry="70%">
          <Stop offset="0" stopColor="#0D205A" stopOpacity={0.4} />
          <Stop offset="0.6" stopColor="#0D205A" stopOpacity={0} />
        </RadialGradient>
      </Defs>

      <Rect x={0} y={0} width={width} height={height} fill="url(#plate)" />
      <Rect x={0} y={0} width={width} height={height} fill="url(#dots)" opacity={0.6} />
      <Rect x={0} y={0} width={width} height={height} fill="url(#glow)" />
      <Rect x={0} y={0} width={width} height={height} fill="url(#shade)" />
    </Svg>
  );
}

/**
 * Faint communication glyphs scattered behind the mark. Positions are
 * percentages so they spread the same way on any screen.
 */
const MOTIFS: {
  name: Parameters<typeof Icon>[0]['name'];
  size: number;
  top?: string;
  bottom?: string;
  start?: string;
  end?: string;
  rotate: string;
}[] = [
  { name: 'chat', size: 50, top: '8%', start: '8%', rotate: '-12deg' },
  { name: 'mic', size: 44, top: '6%', end: '9%', rotate: '14deg' },
  { name: 'volume-up', size: 46, top: '24%', start: '14%', rotate: '6deg' },
  { name: 'graphic-eq', size: 42, top: '20%', end: '13%', rotate: '-8deg' },
  { name: 'chat-bubble-outline', size: 34, top: '44%', start: '6%', rotate: '10deg' },
  { name: 'mic-none', size: 32, top: '46%', end: '7%', rotate: '-14deg' },
  { name: 'graphic-eq', size: 40, bottom: '20%', start: '10%', rotate: '-6deg' },
  { name: 'volume-up', size: 46, bottom: '16%', end: '11%', rotate: '10deg' },
  { name: 'chat', size: 40, bottom: '8%', start: '22%', rotate: '-10deg' },
  { name: 'mic', size: 36, bottom: '7%', end: '24%', rotate: '16deg' },
];

function Motifs() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {MOTIFS.map((m, i) => (
        <View
          key={`${m.name}-${i}`}
          style={{
            position: 'absolute',
            top: m.top as `${number}%` | undefined,
            bottom: m.bottom as `${number}%` | undefined,
            start: m.start as `${number}%` | undefined,
            end: m.end as `${number}%` | undefined,
            transform: [{ rotate: m.rotate }],
            opacity: 0.17,
          }}>
          <Icon name={m.name} size={m.size} color="#FFFFFF" />
        </View>
      ))}
    </View>
  );
}

/** One bar of the wave loader. */
function WaveBar({ index }: { index: number }) {
  // Lazy state, not a ref: the React Compiler forbids reading refs during
  // render, and the Animated node must stay stable across renders.
  const [scale] = useState(() => new Animated.Value(0.4));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1,
          duration: WAVE_MS / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.4,
          duration: WAVE_MS / 2,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    // Stagger so the bars read as a travelling wave rather than a pulse.
    const timer = setTimeout(() => loop.start(), index * STAGGER_MS);
    return () => {
      clearTimeout(timer);
      loop.stop();
    };
  }, [scale, index]);

  const isAccent = index === Math.floor(BAR_COUNT / 2);

  return (
    <Animated.View
      style={[
        styles.bar,
        {
          backgroundColor: isAccent ? ACCENT : 'rgba(255,255,255,0.95)',
          transform: [{ scaleY: scale }],
        },
      ]}
    />
  );
}

/**
 * Animated splash shown over the app while it settles.
 *
 * It continues the native splash (same blue, same mark) rather than replacing
 * it, so the handover is invisible: the static native image lands, this
 * mounts on top already matching it, then the whole plate fades out to reveal
 * the app that has been mounted underneath the whole time.
 */
export function AnimatedSplash({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const { width, height } = useWindowDimensions();
  const [brand] = useState(() => new Animated.Value(0));
  const [plate] = useState(() => new Animated.Value(1));
  // onDone unmounts this component; keep it out of the effect's deps so a new
  // callback identity cannot restart the timer mid-splash.
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const brandIn = Animated.timing(brand, {
      toValue: 1,
      duration: BRAND_IN_MS,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    });
    brandIn.start();

    // Hold the full SPLASH_MS, then dissolve. The fade runs after the hold, so
    // the splash is fully visible for the whole 3 seconds rather than starting
    // to disappear at 3s minus the fade.
    const timer = setTimeout(() => {
      Animated.timing(plate, {
        toValue: 0,
        duration: FADE_OUT_MS,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) onDoneRef.current();
      });
    }, SPLASH_MS);

    return () => {
      clearTimeout(timer);
      brandIn.stop();
    };
  }, [brand, plate]);

  return (
    <Animated.View style={[styles.root, { opacity: plate }]} pointerEvents="none">
      <Backdrop width={width} height={height} />
      <Motifs />

      <Animated.View
        style={[
          styles.brand,
          {
            opacity: brand,
            transform: [
              {
                translateY: brand.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }),
              },
            ],
          },
        ]}>
        <SawtakLogo size={164} bubble="#FFFFFF" bars={GRADIENT.mid} arcs="#FFFFFF" />
        <View style={styles.lockup}>
          <Wordmark size={56} color="#FFFFFF" altColor={ARABIC_BLUE} />
        </View>
        <ThemedText style={styles.tagline}>{t('app.splashTagline')}</ThemedText>
      </Animated.View>

      <View style={styles.wave} accessible accessibilityLabel={t('app.loading')}>
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <WaveBar key={i} index={i} />
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.four + 2,
    backgroundColor: GRADIENT.mid,
  },
  brand: {
    alignItems: 'center',
    zIndex: 1,
  },
  lockup: {
    marginTop: Spacing.five - 2,
  },
  tagline: {
    marginTop: Spacing.three + 2,
    fontSize: 20,
    lineHeight: 26,
    color: 'rgba(255,255,255,0.88)',
    textAlign: 'center',
  },
  wave: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.two,
    height: 36,
    zIndex: 1,
  },
  bar: {
    width: 8,
    height: 36,
    borderRadius: 999,
    // Scale from the base so the bars grow upward like a level meter.
    transformOrigin: 'bottom',
  },
});
