import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface Props {
  visible: boolean;
  title: string;
  saveDisabled?: boolean;
  onCancel: () => void;
  onSave: () => void;
  children: React.ReactNode;
}

export function EditorModal({ visible, title, saveDisabled, onCancel, onSave, children }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onCancel}>
      <ThemedView style={styles.flex}>
        <SafeAreaView style={styles.flex} edges={['top', 'left', 'right']}>
          <View style={[styles.header, { borderBottomColor: theme.backgroundElement }]}>
            <Pressable onPress={onCancel} hitSlop={12}>
              <ThemedText type="link" themeColor="textSecondary">
                {t('manage.cancel')}
              </ThemedText>
            </Pressable>
            <ThemedText type="smallBold">{title}</ThemedText>
            <Pressable onPress={onSave} disabled={saveDisabled} hitSlop={12}>
              <ThemedText type="link" style={{ opacity: saveDisabled ? 0.4 : 1 }}>
                {t('manage.save')}
              </ThemedText>
            </Pressable>
          </View>

          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
              contentContainerStyle={styles.body}
              keyboardShouldPersistTaps="handled">
              {children}
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
});
