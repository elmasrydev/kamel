import i18n from 'i18next';
import { I18nManager } from 'react-native';
import { initReactI18next } from 'react-i18next';

import type { Lang } from '@/store/types';
import ar from './ar';
import en from './en';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    returnNull: false,
  });
}

/** Sync the i18next active language. Returns whether a native RTL flip is pending. */
export function applyLanguage(language: Lang): { rtlChangePending: boolean } {
  if (i18n.language !== language) {
    i18n.changeLanguage(language);
  }
  const shouldBeRTL = language === 'ar';
  const rtlChangePending = I18nManager.isRTL !== shouldBeRTL;
  if (rtlChangePending) {
    I18nManager.allowRTL(shouldBeRTL);
    I18nManager.forceRTL(shouldBeRTL);
  }
  return { rtlChangePending };
}

export default i18n;
