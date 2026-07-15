import { type FlexStyle, I18nManager } from 'react-native';

import { useAppStore } from '@/store/useAppStore';

/**
 * useRTL hook — stable hybrid implementation (ported from mo-elbooklets).
 *
 * When the native layer (I18nManager.isRTL) matches the JS language state,
 * it returns logical properties (marginStart/End, start/end) that auto-flip.
 * When they mismatch (dev mode before a native restart), it falls back to
 * physical properties so the layout still reads correctly.
 */
export const useRTL = () => {
  const language = useAppStore((s) => s.settings.language);
  const isRTL = language === 'ar';
  const nativeRTL = I18nManager.isRTL;

  // Detect if the native layer differs from our desired JS state.
  const isMismatch = isRTL !== nativeRTL;

  // Helper for conditional physical properties
  const getPhysical = <T,>(rtlVal: T, ltrVal: T): T => (isRTL ? rtlVal : ltrVal);

  return {
    isRTL,

    // DIRECTION:
    rowDirection: 'row' as FlexStyle['flexDirection'],

    // ALIGNMENT:
    alignStart: (isMismatch ? 'flex-end' : 'flex-start') as FlexStyle['alignItems'],
    alignEnd: (isMismatch ? 'flex-start' : 'flex-end') as FlexStyle['alignItems'],

    // TEXT ALIGNMENT — RN swaps 'left'/'right' whenever the NATIVE layer is
    // RTL, so the value to write depends on nativeRTL, not on isRTL alone.
    // Synced: 'left' is logical start in both directions (native swaps it for
    // Arabic). Mismatched, either way round, the answer is 'right': with
    // native LTR it means physical right (what Arabic wants), and with native
    // RTL it is swapped to physical left (what English wants).
    textAlign: (isMismatch ? 'right' : 'left') as 'left' | 'right',

    // MARGINS/PADDING
    marginStart: (val: number) =>
      isMismatch ? getPhysical({ marginRight: val }, { marginLeft: val }) : { marginStart: val },
    marginEnd: (val: number) =>
      isMismatch ? getPhysical({ marginLeft: val }, { marginRight: val }) : { marginEnd: val },

    paddingStart: (val: number) =>
      isMismatch ? getPhysical({ paddingRight: val }, { paddingLeft: val }) : { paddingStart: val },
    paddingEnd: (val: number) =>
      isMismatch ? getPhysical({ paddingLeft: val }, { paddingRight: val }) : { paddingEnd: val },

    borderStartWidth: (val: number) =>
      isMismatch
        ? getPhysical({ borderRightWidth: val }, { borderLeftWidth: val })
        : { borderStartWidth: val },
    borderEndWidth: (val: number) =>
      isMismatch
        ? getPhysical({ borderLeftWidth: val }, { borderRightWidth: val })
        : { borderEndWidth: val },

    borderStartColor: (val: string) =>
      isMismatch
        ? getPhysical({ borderRightColor: val }, { borderLeftColor: val })
        : { borderStartColor: val },
    borderEndColor: (val: string) =>
      isMismatch
        ? getPhysical({ borderLeftColor: val }, { borderRightColor: val })
        : { borderEndColor: val },

    start: (val: number) => (isRTL ? { right: val } : { left: val }),
    end: (val: number) => (isRTL ? { left: val } : { right: val }),

    // ICONS
    arrowBack: isRTL ? 'chevron-forward' : 'chevron-back',
    arrowForward: isRTL ? 'chevron-back' : 'chevron-forward',
  };
};
