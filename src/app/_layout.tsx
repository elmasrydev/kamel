import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { FontAssets } from '@/constants/fonts';
import i18n, { applyLanguage } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const hydrated = useAppStore((s) => s.hydrated);
  const language = useAppStore((s) => s.settings.language);
  const [fontsLoaded] = useFonts(FontAssets);

  // Keep i18next + RTL in sync with the persisted language once the store loads.
  useEffect(() => {
    if (hydrated) {
      applyLanguage(language);
    }
  }, [hydrated, language]);

  if (!hydrated || !fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs key={i18n.language} />
    </ThemeProvider>
  );
}
