import { Colors } from '@/constants/theme';
import { useAppStore } from '@/store/useAppStore';

/**
 * Resolve the active palette from the user's explicit contrast choice.
 *
 * This deliberately ignores the OS colour scheme: Sawtak is set up once by a
 * carer for someone who cannot re-adjust it, so an automatic dark-mode
 * schedule repainting the board at sunset would be a hazard, not a feature.
 */
export function useTheme() {
  const contrast = useAppStore((s) => s.settings.contrast);
  return Colors[contrast];
}
