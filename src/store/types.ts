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
  /** Emoji used as the category icon — cross-platform and user-editable. */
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
}
