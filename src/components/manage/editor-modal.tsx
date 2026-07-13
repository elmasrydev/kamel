import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface Props {
  visible: boolean;
  title: string;
  saveDisabled?: boolean;
  onCancel: () => void;
  onSave: () => void;
  children: React.ReactNode;
}

/**
 * Editor sheet. pageSheet keeps the header clear of the status bar (safe-area
 * insets are unreliable inside a fullscreen RN Modal) and reads as a modern
 * card sheet on iOS; Android falls back to a full screen with its own inset.
 */
export function EditorModal({ visible, title, saveDisabled, onCancel, onSave, children }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle={Platform.OS === 'ios' ? 'pageSheet' : 'fullScreen'}
      onRequestClose={onCancel}>
      <View style={[styles.flex, styles.sheet, { backgroundColor: theme.background }]}>
        <SafeAreaView
          style={styles.flex}
          edges={Platform.OS === 'ios' ? ['left', 'right'] : ['top', 'left', 'right']}>
          <View
            style={[
              styles.header,
              { backgroundColor: theme.background, borderBottomColor: theme.border },
            ]}>
            <View style={styles.headerSide}>
              <AppButton
                title={t('manage.cancel')}
                variant="ghost"
                size="sm"
                onPress={onCancel}
                textStyle={{ color: theme.textSecondary }}
              />
            </View>
            <ThemedText type="default" style={styles.headerTitle} numberOfLines={1}>
              {title}
            </ThemedText>
            <View style={[styles.headerSide, styles.headerEnd]}>
              <AppButton
                title={t('manage.save')}
                size="sm"
                disabled={saveDisabled}
                onPress={onSave}
              />
            </View>
          </View>

          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
              {children}
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  sheet: {
    borderTopStartRadius: Platform.OS === 'ios' ? 0 : Radius.xl,
    borderTopEndRadius: Platform.OS === 'ios' ? 0 : Radius.xl,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerSide: {
    width: 96,
    alignItems: 'flex-start',
  },
  headerEnd: {
    alignItems: 'flex-end',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.four,
    paddingBottom: Spacing.six,
  },
});
