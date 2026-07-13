import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { Radius, Spacing } from '@/constants/theme';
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
    <View style={[styles.row, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.info}>
        <ThemedText type="smallBold">{langLabel}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {isRecording ? t('manage.recording') : t(sourceLabelKey(source))}
        </ThemedText>
      </View>

      <AppButton
        title={`▶ ${t('manage.preview')}`}
        variant="soft"
        size="sm"
        disabled={isRecording}
        onPress={onPreview}
      />

      <AppButton
        title={
          isRecording
            ? `■ ${t('manage.stop')}`
            : source.kind === 'recording'
              ? `● ${t('manage.rerecord')}`
              : `● ${t('manage.record')}`
        }
        variant={isRecording ? 'danger' : 'dangerSoft'}
        size="sm"
        disabled={recordDisabled}
        onPress={onToggleRecord}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.two + 2,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  info: {
    flex: 1,
    gap: 2,
  },
});
