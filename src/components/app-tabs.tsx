import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { useLanguageFont } from '@/hooks/use-language-font';
import { useTheme } from '@/hooks/use-theme';

const ICONS = {
  index: require('@/assets/images/tabIcons/home.png'),
  manage: require('@/assets/images/tabIcons/explore.png'),
} as const;

function TabIcon({ route, color }: { route: keyof typeof ICONS; color: ColorValue }) {
  return (
    <Image source={ICONS[route]} style={{ width: 26, height: 26, tintColor: color }} resizeMode="contain" />
  );
}

/**
 * mo-elbooklets-style tab bar: full-width surface, hairline top edge,
 * tinted icons with always-visible labels in the active language's face.
 */
export default function AppTabs() {
  const { t } = useTranslation();
  const theme = useTheme();
  const font = useLanguageFont();
  const insets = useSafeAreaInsets();

  // Reserve real space below the labels: devices with button navigation
  // report a zero bottom inset, which otherwise clips the label baseline.
  const bottomPad = Math.max(insets.bottom, Spacing.two + 2);
  const tabBarHeight = 56 + bottomPad;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopWidth: 1,
          borderTopColor: theme.border,
          height: tabBarHeight,
          paddingTop: Spacing.one + 2,
          paddingBottom: bottomPad,
        },
        tabBarLabelStyle: {
          fontFamily: font('semibold'),
          fontSize: 12,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.speak'),
          tabBarIcon: ({ color }) => <TabIcon route="index" color={color} />,
        }}
      />
      <Tabs.Screen
        name="manage"
        options={{
          title: t('tabs.manage'),
          tabBarIcon: ({ color }) => <TabIcon route="manage" color={color} />,
        }}
      />
    </Tabs>
  );
}
