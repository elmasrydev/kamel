import i18n, { applyLanguage } from '@/i18n';

describe('applyLanguage', () => {
  it('switches the active i18next language', () => {
    applyLanguage('ar');
    expect(i18n.language).toBe('ar');
    applyLanguage('en');
    expect(i18n.language).toBe('en');
  });

  it('reports a pending native RTL flip when switching to Arabic', () => {
    // Test env starts LTR, so Arabic requires a native direction change.
    expect(applyLanguage('ar').rtlChangePending).toBe(true);
  });

  it('has translations for both locales', () => {
    expect(i18n.getResource('en', 'translation', 'tabs.speak')).toBeTruthy();
    expect(i18n.getResource('ar', 'translation', 'tabs.speak')).toBeTruthy();
  });
});
