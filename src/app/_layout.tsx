import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';

import { AnimatedSplash } from '@/components/splash';
import { Colors } from '@/constants/theme';
import { FontAssets } from '@/constants/fonts';
import i18n, { applyLanguage } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const hydrated = useAppStore((s) => s.hydrated);
  const language = useAppStore((s) => s.settings.language);
  const contrast = useAppStore((s) => s.settings.contrast);
  const languageChosen = useAppStore((s) => s.settings.languageChosen);
  const onboarded = useAppStore((s) => s.settings.onboarded);
  const [fontsLoaded] = useFonts(FontAssets);
  const [splashDone, setSplashDone] = useState(false);
  const ready = hydrated && fontsLoaded;
  const onSplashDone = useCallback(() => setSplashDone(true), []);

  // Keep i18next + RTL in sync with the persisted language once the store loads.
  useEffect(() => {
    if (hydrated) applyLanguage(language);
  }, [hydrated, language]);

  // Hold the native splash until the store and fonts are in, so the first
  // frame is already in the right language, direction and contrast. The
  // animated splash mounts in the same commit and matches the native image, so
  // the handover reads as one continuous screen.
  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  const theme = Colors[contrast];
  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: theme.background,
      card: theme.surface,
      text: theme.text,
      border: theme.border,
      primary: theme.primary,
    },
  };

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar style={contrast === 'dark' ? 'light' : 'dark'} />
      <Stack
        // Remount the navigator when the language flips so every screen
        // re-reads the layout direction.
        key={i18n.language}
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.background } }}>
        <Stack.Protected guard={onboarded}>
          <Stack.Screen name="index" />
          <Stack.Screen name="manage" />
          <Stack.Screen name="board" />
          <Stack.Screen name="accessibility" />
          <Stack.Screen name="about" />
        </Stack.Protected>

        {/* Welcome drops out of the stack once the language is settled, so the
            reload it triggers resumes at setup instead of re-asking. */}
        <Stack.Protected guard={!onboarded && !languageChosen}>
          <Stack.Screen name="welcome" />
        </Stack.Protected>

        <Stack.Protected guard={!onboarded}>
          <Stack.Screen name="setup" />
        </Stack.Protected>
      </Stack>

      {/* Rendered last so it covers the app, which mounts underneath while the
          splash plays and is therefore settled by the time it fades. */}
      {!splashDone && <AnimatedSplash onDone={onSplashDone} />}
    </ThemeProvider>
  );
}
