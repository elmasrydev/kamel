import { DevSettings } from 'react-native';
import * as Updates from 'expo-updates';

/**
 * Reload the native app layer (ported from mo-elbooklets' RTL flow).
 * Needed after I18nManager.forceRTL so the new layout direction applies.
 * Dev builds use DevSettings.reload (expo-updates is disabled in dev);
 * production uses Updates.reloadAsync.
 */
export async function reloadApp(): Promise<void> {
  if (__DEV__) {
    DevSettings.reload();
    return;
  }
  try {
    await Updates.reloadAsync();
  } catch {
    // Updates module unavailable (e.g. bare debug build) — fall back.
    DevSettings.reload();
  }
}
