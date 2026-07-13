import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { playUri, previewTts, speakAction } from '@/audio/playback';
import { deleteRecording, useVoiceRecorder } from '@/audio/recording';
import { LANGS, type Action, type AudioSource, type Lang } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';
import { EditorModal } from './editor-modal';
import { Field } from './field';
import { VoiceRow } from './voice-row';

interface Props {
  visible: boolean;
  categoryId: string;
  action: Action | null;
  onClose: () => void;
}

const emptyAudio: Record<Lang, AudioSource> = {
  en: { kind: 'tts' },
  ar: { kind: 'tts' },
};

// Module-level so the React Compiler doesn't see an impure call in render scope.
const newRecordingId = (lang: Lang) => `rec-${lang}-${Date.now()}`;

export function ActionEditor({ visible, categoryId, action, onClose }: Props) {
  const { t } = useTranslation();
  const addAction = useAppStore((s) => s.addAction);
  const updateAction = useAppStore((s) => s.updateAction);
  const setActionAudio = useAppStore((s) => s.setActionAudio);
  const resetAction = useAppStore((s) => s.resetAction);
  const recorder = useVoiceRecorder();

  // State initializes from the edited action; the parent remounts this editor
  // (via key) every time it opens, so no reset effect is needed.
  const [labelEn, setLabelEn] = useState(action?.label.en ?? '');
  const [labelAr, setLabelAr] = useState(action?.label.ar ?? '');
  const [audio, setAudio] = useState<Record<Lang, AudioSource>>(() =>
    action ? { ...action.audio } : emptyAudio,
  );
  const [recordingLang, setRecordingLang] = useState<Lang | null>(null);
  const [pendingUris, setPendingUris] = useState<string[]>([]);

  const langLabel = (lang: Lang) => (lang === 'en' ? t('manage.english') : t('manage.arabic'));
  const draftLabel = (lang: Lang) => (lang === 'en' ? labelEn : labelAr).trim();

  const preview = (lang: Lang) => {
    const src = audio[lang];
    if (src.kind === 'recording') {
      playUri(src.uri);
    } else if (src.kind === 'bundled' && action) {
      speakAction(action, lang);
    } else {
      previewTts(draftLabel(lang) || langLabel(lang), lang);
    }
  };

  const toggleRecord = async (lang: Lang) => {
    if (recordingLang === lang) {
      const uri = await recorder.stopAndSave(newRecordingId(lang));
      setRecordingLang(null);
      if (uri) {
        // drop any earlier uncommitted take for this language
        const previous = audio[lang];
        if (previous.kind === 'recording' && pendingUris.includes(previous.uri)) {
          deleteRecording(previous.uri);
          setPendingUris((p) => p.filter((u) => u !== previous.uri));
        }
        setAudio((a) => ({ ...a, [lang]: { kind: 'recording', uri } }));
        setPendingUris((p) => [...p, uri]);
      }
      return;
    }
    if (recordingLang !== null) return;
    const granted = await recorder.requestPermission();
    if (!granted) {
      Alert.alert(t('manage.micDenied'));
      return;
    }
    await recorder.start();
    setRecordingLang(lang);
  };

  const canSave =
    labelEn.trim().length > 0 && labelAr.trim().length > 0 && recordingLang === null;

  const onSave = () => {
    const label = { en: labelEn.trim(), ar: labelAr.trim() };
    if (action) {
      updateAction(action.id, { label });
      LANGS.forEach((lang) => {
        const original = action.audio[lang];
        const next = audio[lang];
        if (original.kind === next.kind && original.kind !== 'recording') return;
        if (
          original.kind === 'recording' &&
          next.kind === 'recording' &&
          original.uri === next.uri
        ) {
          return;
        }
        if (original.kind === 'recording' && original.uri !== (next as { uri?: string }).uri) {
          deleteRecording(original.uri);
        }
        setActionAudio(action.id, lang, next);
      });
    } else {
      const created = addAction({ categoryId, label });
      LANGS.forEach((lang) => {
        if (audio[lang].kind !== 'tts') {
          setActionAudio(created.id, lang, audio[lang]);
        }
      });
    }
    setPendingUris([]); // committed — keep files on disk
    onClose();
  };

  const onCancel = async () => {
    if (recordingLang !== null) {
      const uri = await recorder.stopAndSave(`discard-${Date.now()}`);
      if (uri) deleteRecording(uri);
      setRecordingLang(null);
    }
    pendingUris.forEach(deleteRecording);
    setPendingUris([]);
    onClose();
  };

  const onReset = () => {
    if (!action) return;
    Alert.alert(t('manage.resetDefault'), t('manage.resetConfirm'), [
      { text: t('manage.cancel'), style: 'cancel' },
      {
        text: t('manage.resetDefault'),
        style: 'destructive',
        onPress: () => {
          // Free this session's takes plus any previously saved recordings —
          // the action goes back to its bundled preset voice.
          pendingUris.forEach(deleteRecording);
          setPendingUris([]);
          LANGS.forEach((lang) => {
            const src = action.audio[lang];
            if (src.kind === 'recording' && !pendingUris.includes(src.uri)) {
              deleteRecording(src.uri);
            }
          });
          resetAction(action.id);
          onClose();
        },
      },
    ]);
  };

  return (
    <EditorModal
      visible={visible}
      title={action ? t('manage.editAction') : t('manage.addAction')}
      saveDisabled={!canSave}
      onCancel={onCancel}
      onSave={onSave}>
      <Field label={t('manage.phraseEn')} script="en" value={labelEn} onChangeText={setLabelEn} />
      <Field label={t('manage.phraseAr')} script="ar" value={labelAr} onChangeText={setLabelAr} />

      {LANGS.map((lang) => (
        <VoiceRow
          key={lang}
          lang={lang}
          langLabel={langLabel(lang)}
          source={audio[lang]}
          isRecording={recordingLang === lang}
          recordDisabled={recordingLang !== null && recordingLang !== lang}
          onPreview={() => preview(lang)}
          onToggleRecord={() => toggleRecord(lang)}
        />
      ))}

      {action?.isPreset && (
        <AppButton
          title={t('manage.resetDefault')}
          variant="outline"
          fullWidth
          onPress={onReset}
        />
      )}
    </EditorModal>
  );
}
