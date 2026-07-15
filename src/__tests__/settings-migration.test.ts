import { CONTRASTS } from '@/constants/theme';
import { DEFAULT_SETTINGS } from '@/store/useAppStore';
import type { Settings } from '@/store/types';

/**
 * The store rehydrates with `{ ...DEFAULT_SETTINGS, ...persisted }`. A build
 * that predates any of these keys persists a Settings object without them; if
 * the merge is dropped, `contrast` lands as undefined and `Colors[undefined]`
 * throws on the first paint. These pin the shape that merge relies on.
 */
const merge = (persisted: Partial<Settings>): Settings => ({
  ...DEFAULT_SETTINGS,
  ...persisted,
});

describe('settings migration', () => {
  it('fills every key when an old store only persisted the language', () => {
    const migrated = merge({ language: 'ar' });

    expect(migrated.language).toBe('ar');
    expect(CONTRASTS).toContain(migrated.contrast);
    expect(migrated.buttonSize).toBeDefined();
    expect(migrated.patientName).toBe('');
    expect(typeof migrated.activateOnRelease).toBe('boolean');
    expect(typeof migrated.protectManage).toBe('boolean');
  });

  it('never resurrects onboarding for someone who already finished it', () => {
    expect(merge({ onboarded: true }).onboarded).toBe(true);
  });

  it('keeps a stored value rather than letting the default win', () => {
    const migrated = merge({ contrast: 'high', buttonSize: 'xlarge', protectManage: false });

    expect(migrated.contrast).toBe('high');
    expect(migrated.buttonSize).toBe('xlarge');
    // Guards against a merge written the wrong way round, where the default
    // (true) would silently override a user who turned the gate off.
    expect(migrated.protectManage).toBe(false);
  });

  it('defaults to a resolvable contrast and an unprotected-by-default-off gate', () => {
    expect(CONTRASTS).toContain(DEFAULT_SETTINGS.contrast);
    // The Manage gate protects a board handed to someone who taps everything,
    // so it must ship on.
    expect(DEFAULT_SETTINGS.protectManage).toBe(true);
    expect(DEFAULT_SETTINGS.onboarded).toBe(false);
  });
});
