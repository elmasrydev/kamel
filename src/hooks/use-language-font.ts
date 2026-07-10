import { fontFamily, type FontWeight } from '@/constants/fonts';
import type { Lang } from '@/store/types';
import { useAppStore } from '@/store/useAppStore';

/**
 * Returns a resolver for the active UI language's font family. Optionally pass
 * a `script` to force a specific language's face (used for the opposite-language
 * text fields in the editors).
 */
export function useLanguageFont() {
  const language = useAppStore((s) => s.settings.language);
  return (weight: FontWeight, script?: Lang) => fontFamily(script ?? language, weight);
}
