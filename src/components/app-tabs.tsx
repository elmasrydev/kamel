import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

const { Label, Icon } = NativeTabs.Trigger;

export default function AppTabs() {
  const { t } = useTranslation();
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      tintColor={colors.text}>
      {/* renderingMode="template" is required: with tintColor set, expo-router
          otherwise parses the selected icon as 'template' and the normal one as
          'image', and RNScreens throws "icon and selectedIcon must be same type". */}
      <NativeTabs.Trigger name="index">
        <Label>{t('tabs.speak')}</Label>
        <Icon src={require('@/assets/images/tabIcons/home.png')} renderingMode="template" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="manage">
        <Label>{t('tabs.manage')}</Label>
        <Icon src={require('@/assets/images/tabIcons/explore.png')} renderingMode="template" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
