import * as Haptics from 'expo-haptics';
import { useCallback, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, View } from 'react-native';

import { speakAction } from '@/audio/playback';
import { AppIcon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { ButtonSizeSpec, Radius, Shadows, Spacing, type ButtonSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Action, Lang } from '@/store/types';

interface Props {
  action: Action;
  language: Lang;
  accent: string;
  /** Icon inherited from the action's category. */
  icon: string;
  size: ButtonSize;
  /** Fire on finger-lift inside the button instead of on touch-down. */
  activateOnRelease: boolean;
  /** Another button is speaking, so this one steps back visually. */
  dimmed: boolean;
  onSpeakingChange: (speaking: boolean) => void;
}

export function ActionButton({
  action,
  language,
  accent,
  icon,
  size,
  activateOnRelease,
  dimmed,
  onSpeakingChange,
}: Props) {
  const theme = useTheme();
  const [speaking, setSpeaking] = useState(false);
  // Lazy state instead of a ref: the React Compiler forbids reading refs
  // during render, and the Animated node must be stable across renders.
  const [scale] = useState(() => new Animated.Value(1));
  const spec = ButtonSizeSpec[size];

  const speak = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
    setSpeaking(true);
    onSpeakingChange(true);
    speakAction(action, language).finally(() => {
      // Brief visual confirmation regardless of how short the audio was.
      setTimeout(() => {
        setSpeaking(false);
        onSpeakingChange(false);
      }, 700);
    });
  }, [action, language, onSpeakingChange]);

  const animateTo = (to: number) =>
    Animated.spring(scale, { toValue: to, useNativeDriver: true, speed: 40 }).start();

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <Pressable
        // Tapping speaks immediately — there is no separate play step.
        // With activateOnRelease the press only counts if the finger lifts
        // inside the button, so a tremor that slides off cancels it.
        onPress={activateOnRelease ? speak : undefined}
        onPressIn={() => {
          animateTo(0.96);
          if (!activateOnRelease) speak();
        }}
        onPressOut={() => animateTo(1)}
        accessibilityRole="button"
        accessibilityLabel={action.label[language]}
        accessibilityState={{ busy: speaking }}
        style={[
          styles.button,
          Shadows.card,
          {
            minHeight: spec.height,
            backgroundColor: speaking ? accent : theme.surface,
            borderColor: accent,
            borderWidth: theme.tileBorderWidth,
            opacity: dimmed ? 0.4 : 1,
          },
        ]}>
        <View style={styles.icon}>
          <AppIcon icon={icon} size={spec.icon} color={speaking ? theme.textOnPrimary : accent} />
        </View>
        <ThemedText
          type="smallBold"
          style={[
            styles.label,
            { fontSize: spec.label, lineHeight: Math.round(spec.label * 1.2) },
            speaking && { color: theme.textOnPrimary },
          ]}
          numberOfLines={3}>
          {action.label[language]}
        </ThemedText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
  },
  button: {
    flex: 1,
    borderRadius: Radius.xl - 4,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
});
