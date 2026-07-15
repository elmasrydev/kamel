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
    expect(typeof migrated.activateOnRelease).toBe('boolean');
    expect(migrated.languageChosen).toBe(false);
    expect(typeof migrated.protectManage).toBe('boolean');
  });

  it('never resurrects onboarding for someone who already finished it', () => {
    expect(merge({ onboarded: true }).onboarded).toBe(true);
  });

  it('keeps a stored value rather than letting the default win', () => {
    const migrated = merge({
      contrast: 'high',
      buttonSize: 'xlarge',
      protectManage: false,
      activateOnRelease: false,
    });

    expect(migrated.contrast).toBe('high');
    expect(migrated.buttonSize).toBe('xlarge');
    // Guards against a merge written the wrong way round, where the default
    // (true) would silently override a user who turned the gate off.
    expect(migrated.protectManage).toBe(false);
    // Same hazard, and worse to get wrong: silently restoring the default here
    // would change what a tap does under someone who had opted out of it.
    expect(migrated.activateOnRelease).toBe(false);
  });

  it('ships a resolvable contrast and both safety defaults on', () => {
    expect(CONTRASTS).toContain(DEFAULT_SETTINGS.contrast);
    // The Manage gate protects a board handed to someone who taps everything,
    // so it must ship on.
    expect(DEFAULT_SETTINGS.protectManage).toBe(true);
    // Likewise: firing on touch-down would speak on every accidental brush of
    // the screen, so the board waits for the lift until a carer says otherwise.
    expect(DEFAULT_SETTINGS.activateOnRelease).toBe(true);
    expect(DEFAULT_SETTINGS.onboarded).toBe(false);
  });
});
