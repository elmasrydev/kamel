import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { AudioSource, Lang } from '@/store/types';

interface Props {
  lang: Lang;
  langLabel: string;
  source: AudioSource;
  isRecording: boolean;
  recordDisabled: boolean;
  onPreview: () => void;
  onToggleRecord: () => void;
}

function sourceLabelKey(source: AudioSource) {
  switch (source.kind) {
    case 'bundled':
      return 'manage.preset' as const;
    case 'recording':
      return 'manage.recorded' as const;
    default:
      return 'manage.useDevice' as const;
  }
}

export function VoiceRow({
  langLabel,
  source,
  isRecording,
  recordDisabled,
  onPreview,
  onToggleRecord,
}: Props) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <View style={[styles.row, { backgroundColor: theme.backgroundElement }]}>
      <View style={styles.info}>
        <ThemedText type="smallBold">{langLabel}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {isRecording ? t('manage.recording') : t(sourceLabelKey(source))}
        </ThemedText>
      </View>

      <Pressable
        onPress={onPreview}
        disabled={isRecording}
        accessibilityRole="button"
        style={[styles.btn, { opacity: isRecording ? 0.4 : 1 }]}>
        <ThemedText style={styles.btnIcon}>▶</ThemedText>
        <ThemedText type="small">{t('manage.preview')}</ThemedText>
      </Pressable>

      <Pressable
        onPress={onToggleRecord}
        disabled={recordDisabled}
        accessibilityRole="button"
        style={[
          styles.btn,
          styles.recordBtn,
          {
            backgroundColor: isRecording ? '#EF4444' : theme.backgroundSelected,
            opacity: recordDisabled ? 0.4 : 1,
          },
        ]}>
        <ThemedText style={[styles.btnIcon, isRecording && { color: '#fff' }]}>
          {isRecording ? '■' : '●'}
        </ThemedText>
        <ThemedText type="small" style={isRecording ? { color: '#fff' } : undefined}>
          {isRecording
            ? t('manage.stop')
            : source.kind === 'recording'
              ? t('manage.rerecord')
              : t('manage.record')}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.two,
    borderRadius: Spacing.three,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one + 2,
    borderRadius: Spacing.two,
  },
  recordBtn: {
    minWidth: 92,
    justifyContent: 'center',
  },
  btnIcon: {
    fontSize: 12,
  },
});
