import type { ButtonSize, Contrast } from '@/constants/theme';

export type Lang = 'en' | 'ar';

export const LANGS: Lang[] = ['en', 'ar'];

/**
 * How a phrase produces sound for a given language.
 * - `bundled`: a preset audio file shipped in the app, looked up in the audio manifest by the action id.
 * - `recording`: a caregiver-recorded file stored on the device (uri points into app documents).
 * - `tts`: spoken live by the device text-to-speech engine from the action label.
 */
export type AudioSource =
  | { kind: 'bundled' }
  | { kind: 'recording'; uri: string }
  | { kind: 'tts' };

export interface Category {
  id: string;
  name: Record<Lang, string>;
  /**
   * Category icon, in one of three forms resolved by `<AppIcon>`:
   * `ms:<name>` a Material icon, `ion:<name>` an Ionicon, or a bare emoji.
   */
  icon: string;
  /** Accent color (hex) used for the chip and its action buttons. */
  color: string;
  isPreset: boolean;
  isActive: boolean;
  order: number;
}

export interface Action {
  id: string;
  categoryId: string;
  label: Record<Lang, string>;
  audio: Record<Lang, AudioSource>;
  isPreset: boolean;
  isActive: boolean;
  order: number;
}

export interface Settings {
  /** Active language for both UI and speech. */
  language: Lang;
  /** Explicit appearance choice — deliberately not the OS setting. */
  contrast: Contrast;
  /** Speak-grid tile scale, chosen during setup. */
  buttonSize: ButtonSize;
  /**
   * Optional name of the person using the board. Empty string means unset;
   * when present it personalises spoken phrases.
   */
  patientName: string;
  /**
   * Fire a phrase on finger-lift inside the button rather than on touch-down,
   * so sliding off cancels. Helps with tremor.
   */
  activateOnRelease: boolean;
  /** Require a 3-second hold on the Manage dock button to leave the board. */
  protectManage: boolean;
  /** False until the welcome + setup flow is finished. */
  onboarded: boolean;
}
