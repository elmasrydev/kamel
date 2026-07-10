import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import * as Speech from 'expo-speech';

import type { Action, AudioSource, Lang } from '@/store/types';
import { getPresetAudio } from './manifest';

let audioModeReady = false;
async function ensureAudioMode() {
  if (audioModeReady) return;
  // Play even when the device is on silent — critical for an AAC device.
  await setAudioModeAsync({ playsInSilentMode: true });
  audioModeReady = true;
}

let currentPlayer: ReturnType<typeof createAudioPlayer> | null = null;

function disposeCurrent() {
  if (currentPlayer) {
    try {
      currentPlayer.remove();
    } catch {
      // player may already be released
    }
    currentPlayer = null;
  }
}

function playSource(source: number | { uri: string }) {
  disposeCurrent();
  const player = createAudioPlayer(source);
  currentPlayer = player;
  const sub = player.addListener('playbackStatusUpdate', (status) => {
    if (status.didJustFinish) {
      sub.remove();
      if (currentPlayer === player) disposeCurrent();
    }
  });
  player.play();
}

function ttsLanguage(lang: Lang): string {
  return lang === 'ar' ? 'ar-SA' : 'en-US';
}

/** Speak a phrase using its per-language audio source, with TTS as fallback. */
export async function speakAction(action: Action, lang: Lang): Promise<void> {
  Speech.stop();
  const source: AudioSource = action.audio[lang];

  if (source.kind === 'bundled') {
    const asset = getPresetAudio(action.id, lang);
    if (asset != null) {
      await ensureAudioMode();
      playSource(asset);
      return;
    }
  } else if (source.kind === 'recording') {
    await ensureAudioMode();
    playSource({ uri: source.uri });
    return;
  }

  // kind === 'tts', or a bundled/recording source that could not be resolved.
  Speech.speak(action.label[lang], { language: ttsLanguage(lang) });
}

/** Preview arbitrary text via device TTS (used in the editor). */
export function previewTts(text: string, lang: Lang): void {
  Speech.stop();
  Speech.speak(text, { language: ttsLanguage(lang) });
}

/** Play a standalone audio file uri (used to preview a fresh recording). */
export async function playUri(uri: string): Promise<void> {
  Speech.stop();
  await ensureAudioMode();
  playSource({ uri });
}
