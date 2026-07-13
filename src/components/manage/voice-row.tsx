import { Ionicons } from '@expo/vector-icons';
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

/**
 * Voice cell: language + current-source badge on top, then two full-width
 * labeled controls — Play, and Record/Stop with unmistakable states.
 */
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
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.header}>
        <ThemedText type="smallBold">{langLabel}</ThemedText>
        <View
          style={[
            styles.badge,
            { backgroundColor: isRecording ? theme.dangerSoft : theme.backgroundElement },
          ]}>
          {isRecording && <View style={[styles.recDot, { backgroundColor: theme.danger }]} />}
          <ThemedText
            type="small"
            style={{ color: isRecording ? theme.danger : theme.textSecondary }}>
            {isRecording ? t('manage.recording') : t(sourceLabelKey(source))}
          </ThemedText>
        </View>
      </View>

      <View style={styles.controls}>
        <AppButton
          title={t('manage.preview')}
          variant="soft"
          disabled={isRecording}
          onPress={onPreview}
          icon={<Ionicons name="play" size={18} color={theme.primary} />}
          style={styles.controlBtn}
        />
        <AppButton
          title={
            isRecording
              ? t('manage.stop')
              : source.kind === 'recording'
                ? t('manage.rerecord')
                : t('manage.record')
          }
          variant={isRecording ? 'danger' : 'dangerSoft'}
          disabled={recordDisabled}
          onPress={onToggleRecord}
          icon={
            <Ionicons
              name={isRecording ? 'stop' : 'mic'}
              size={18}
              color={isRecording ? theme.textOnPrimary : theme.danger}
            />
          }
          style={styles.controlBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
    paddingHorizontal: Spacing.two + 2,
    height: 28,
    borderRadius: Radius.full,
  },
  recDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  controls: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  controlBtn: {
    flex: 1,
  },
});
