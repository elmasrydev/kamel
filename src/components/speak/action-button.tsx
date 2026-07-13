import * as Haptics from 'expo-haptics';
import { useCallback, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { speakAction } from '@/audio/playback';
import type { Action, Lang } from '@/store/types';

interface Props {
  action: Action;
  language: Lang;
  accent: string;
}

export function ActionButton({ action, language, accent }: Props) {
  const [speaking, setSpeaking] = useState(false);
  // Lazy state instead of a ref: the React Compiler forbids reading refs
  // during render, and the Animated node must be stable across renders.
  const [scale] = useState(() => new Animated.Value(1));

  const onPress = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setSpeaking(true);
    speakAction(action, language).finally(() => {
      // brief visual confirmation regardless of source length
      setTimeout(() => setSpeaking(false), 700);
    });
  }, [action, language]);

  const animateTo = (to: number) =>
    Animated.spring(scale, { toValue: to, useNativeDriver: true, speed: 40 }).start();

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animateTo(0.96)}
        onPressOut={() => animateTo(1)}
        accessibilityRole="button"
        accessibilityLabel={action.label[language]}
        style={[
          styles.button,
          { backgroundColor: accent, opacity: speaking ? 0.75 : 1 },
        ]}>
        <ThemedText type="smallBold" style={styles.label} numberOfLines={3}>
          {action.label[language]}
        </ThemedText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    flexBasis: '46%',
  },
  button: {
    minHeight: 120,
    borderRadius: Spacing.four,
    padding: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#ffffff',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
});
