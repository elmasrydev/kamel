import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Icon } from '@/components/app-icon';
import { ThemedText } from '@/components/themed-text';
import { Dock as DockToken, MANAGE_HOLD_MS, Radius, Shadows, Spacing } from '@/constants/theme';
import { useScreenReader } from '@/hooks/use-screen-reader';
import { useTheme } from '@/hooks/use-theme';

const RING = 52;
const STROKE = 4;
const R = (RING - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * R;
const TICK_MS = 40;

/**
 * Progress ring around the Manage icon. The design draws this with a CSS
 * conic-gradient, which RN has no equivalent for; a stroked circle with an
 * animated dash offset produces the same sweep.
 */
function HoldRing({ progress, color, track }: { progress: number; color: string; track: string }) {
  return (
    <Svg width={RING} height={RING} style={styles.ring}>
      <Circle cx={RING / 2} cy={RING / 2} r={R} stroke={track} strokeWidth={STROKE} fill="none" />
      <Circle
        cx={RING / 2}
        cy={RING / 2}
        r={R}
        stroke={color}
        strokeWidth={STROKE}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        // Start the sweep at 12 o'clock instead of 3 o'clock.
        transform={`rotate(-90 ${RING / 2} ${RING / 2})`}
      />
    </Svg>
  );
}

/**
 * The floating pill above Speak and Manage.
 *
 * Manage is gated behind a deliberate 3-second hold when `protectManage` is
 * on: the board is handed to someone who may tap anything, and slipping into
 * Manage takes their voice away until a carer notices.
 */
export function Dock({
  active,
  protectManage: protectManageSetting,
  onSpeak,
  onManage,
}: {
  active: 'speak' | 'manage';
  /** When false, Manage opens on a plain tap. */
  protectManage: boolean;
  onSpeak: () => void;
  onManage: () => void;
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const screenReader = useScreenReader();
  const manageIsActive = active === 'manage';
  // Two cases drop the gate:
  //  - already on Manage: there is nothing to guard, and holding would spin a
  //    3-second ring only to arrive where we already are.
  //  - a screen reader is driving: it can only synthesise a discrete
  //    activation, never a hold, so honouring the gate would lock those users
  //    out of Manage entirely. The gate still guards direct touch.
  const protectManage = protectManageSetting && !screenReader && !manageIsActive;
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  // onManage fires from inside an interval; hold the latest one in a ref so a
  // new callback identity does not restart a hold in progress. Assigned in an
  // effect, never during render (the React Compiler forbids the latter).
  const onManageRef = useRef(onManage);
  useEffect(() => {
    onManageRef.current = onManage;
  }, [onManage]);

  const clear = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
    setHolding(false);
    setProgress(0);
  }, []);

  // A hold interrupted by unmount (or by navigating away) must not leave a
  // live interval that later fires onManage on a dead screen.
  useEffect(() => clear, [clear]);

  const startHold = useCallback(() => {
    if (!protectManage) return;
    clear();
    setHolding(true);
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    const startedAt = Date.now();
    timer.current = setInterval(() => {
      // Drive from wall-clock rather than counting ticks: a dropped frame or a
      // busy JS thread would otherwise stretch the hold past 3 seconds.
      const pct = Math.min(1, (Date.now() - startedAt) / MANAGE_HOLD_MS);
      setProgress(pct);
      if (pct >= 1) {
        clear();
        if (Platform.OS !== 'web') {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        }
        onManageRef.current();
      }
    }, TICK_MS);
  }, [protectManage, clear]);

  return (
    <>
      {holding && (
        <View style={styles.tooltipWrap} pointerEvents="none">
          <View style={[styles.tooltip, { backgroundColor: theme.text }]}>
            <Icon name="lock" size={18} color={theme.background} />
            <ThemedText type="small" style={[styles.tooltipText, { color: theme.background }]}>
              {t('speak.holdToManage')}
            </ThemedText>
          </View>
        </View>
      )}

      <View
        style={[
          styles.dock,
          Shadows.floating,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}>
        <Pressable
          onPress={onSpeak}
          accessibilityRole="button"
          accessibilityState={{ selected: active === 'speak' }}
          accessibilityLabel={t('tabs.speak')}
          style={[
            styles.slot,
            active === 'speak' && { backgroundColor: theme.primary },
          ]}>
          <Icon
            name="home"
            size={28}
            color={active === 'speak' ? theme.textOnPrimary : theme.textSecondary}
          />
          <ThemedText
            type="smallBold"
            style={[
              styles.slotLabel,
              { color: active === 'speak' ? theme.textOnPrimary : theme.textSecondary },
            ]}>
            {t('tabs.speak')}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={protectManage ? undefined : onManage}
          onPressIn={startHold}
          onPressOut={clear}
          accessibilityRole="button"
          accessibilityState={{ selected: manageIsActive }}
          accessibilityLabel={t('tabs.manage')}
          accessibilityHint={protectManage ? t('speak.holdToManage') : undefined}
          style={[styles.slot, manageIsActive && { backgroundColor: theme.primary }]}>
          <View style={styles.manageIcon}>
            {holding && (
              <HoldRing progress={progress} color={theme.primary} track={theme.backgroundElement} />
            )}
            <Icon
              name="settings"
              size={28}
              color={manageIsActive ? theme.textOnPrimary : theme.textSecondary}
            />
          </View>
          <View style={styles.manageText}>
            <ThemedText
              type="smallBold"
              style={[
                styles.slotLabel,
                { color: manageIsActive ? theme.textOnPrimary : theme.textSecondary },
              ]}>
              {t('tabs.manage')}
            </ThemedText>
            {protectManage && !manageIsActive && (
              <ThemedText type="small" themeColor="primary" style={styles.holdHint}>
                {t('speak.holdHint')}
              </ThemedText>
            )}
          </View>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  dock: {
    position: 'absolute',
    start: DockToken.insetX,
    end: DockToken.insetX,
    bottom: DockToken.insetBottom,
    height: DockToken.height,
    borderRadius: Radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.one + 2,
    gap: Spacing.one + 2,
  },
  slot: {
    flex: 1,
    height: DockToken.inner,
    borderRadius: Radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  slotLabel: {
    fontSize: 18,
    lineHeight: 22,
  },
  manageIcon: {
    width: RING,
    height: RING,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  manageText: {
    alignItems: 'flex-start',
  },
  holdHint: {
    fontSize: 12,
    lineHeight: 14,
  },
  tooltipWrap: {
    position: 'absolute',
    end: 36,
    bottom: DockToken.insetBottom + DockToken.height + Spacing.three,
    zIndex: 6,
    alignItems: 'center',
  },
  tooltip: {
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.three + 2,
    paddingVertical: Spacing.three - 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  tooltipText: {
    fontSize: 15,
  },
});
