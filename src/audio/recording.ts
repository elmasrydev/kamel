import { useCallback } from 'react';
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { Directory, File, Paths } from 'expo-file-system';

const RECORDINGS_DIR = new Directory(Paths.document, 'recordings');

function ensureRecordingsDir() {
  if (!RECORDINGS_DIR.exists) {
    RECORDINGS_DIR.create({ intermediates: true });
  }
}

export interface VoiceRecorder {
  isRecording: boolean;
  requestPermission: () => Promise<boolean>;
  start: () => Promise<void>;
  /** Stops recording and moves the file into persistent storage. Returns its uri. */
  stopAndSave: (name: string) => Promise<string | null>;
}

/** Caregiver voice recording, persisted into the app document directory. */
export function useVoiceRecorder(): VoiceRecorder {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const state = useAudioRecorderState(recorder);

  const requestPermission = useCallback(async () => {
    const status = await AudioModule.requestRecordingPermissionsAsync();
    return status.granted;
  }, []);

  const start = useCallback(async () => {
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
  }, [recorder]);

  const stopAndSave = useCallback(
    async (name: string): Promise<string | null> => {
      await recorder.stop();
      await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
      const uri = recorder.uri;
      if (!uri) return null;

      ensureRecordingsDir();
      const source = new File(uri);
      const ext = uri.split('.').pop()?.split('?')[0] || 'm4a';
      const dest = new File(RECORDINGS_DIR, `${name}.${ext}`);
      if (dest.exists) dest.delete();
      source.move(dest);
      return dest.uri;
    },
    [recorder],
  );

  return { isRecording: state.isRecording, requestPermission, start, stopAndSave };
}

/** Delete a previously saved recording file, ignoring errors. */
export function deleteRecording(uri: string): void {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // best-effort cleanup
  }
}
