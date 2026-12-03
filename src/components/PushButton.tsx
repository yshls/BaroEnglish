import { type ReactNode, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { RADIUS } from '../theme/tokens';
import { useThemeColors } from '../theme/useTheme';
import { triggerLightHaptic } from '../utils/haptics';

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

/** #RRGGBB를 amt 비율만큼 어둡게 — 3D 아래 엣지 색 계산 */
function darken(hex: string, amt = 0.16): string {
  const m = hex.replace('#', '');
  if (m.length !== 6) return hex;
  const n = parseInt(m, 16);
  if (Number.isNaN(n)) return hex;
  const r = Math.max(0, Math.round(((n >> 16) & 255) * (1 - amt)));
  const g = Math.max(0, Math.round(((n >> 8) & 255) * (1 - amt)));
  const b = Math.max(0, Math.round((n & 255) * (1 - amt)));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

const SIZE = {
  sm: { edge: 3, padV: 9, padH: 14, radius: RADIUS.md, font: 14 },
  md: { edge: 4, padV: 12, padH: 18, radius: RADIUS.lg, font: 16 },
  lg: { edge: 5, padV: 15, padH: 22, radius: RADIUS.lg, font: 17 },
} as const;

type PushButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  label?: string;
  children?: ReactNode;
  /** 버튼 면 색 (기본 테마 primary 그린) */
  color?: string;
  /** 3D 아래 엣지 색 (기본 color를 어둡게) */
  edgeColor?: string;
  /** 라벨/아이콘 색 (기본 흰색) */
  textColor?: string;
  size?: keyof typeof SIZE;
  haptic?: boolean;
  fill?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * 듀오링고식 3D 푸시 버튼 — 색 있는 아래 엣지 + 누르면 쑥 눌리는 모션.
 * 내장 Animated만 사용(의존성 0). 여백은 타이트.
 */
export function PushButton({
  label,
  children,
  color,
  edgeColor,
  textColor = '#FFFFFF',
  size = 'md',
  haptic = true,
  fill = true,
  disabled,
  onPressIn,
  onPressOut,
  style,
  ...rest
}: PushButtonProps) {
  const c = useThemeColors();
  const s = SIZE[size];
  const faceColor = disabled ? c.disabled : (color ?? c.primary);
  const edge = disabled
    ? darken(c.disabled, 0.1)
    : (edgeColor ?? (color ? darken(color) : c.primaryDark));
  const labelColor = disabled ? c.disabledText : textColor;

  const [translateY] = useState(() => new Animated.Value(0));
  const animate = (to: number) =>
    Animated.spring(translateY, {
      toValue: to,
      useNativeDriver: USE_NATIVE_DRIVER,
      stiffness: 600,
      damping: 32,
      mass: 0.6,
    }).start();

  return (
    <Pressable
      disabled={disabled}
      onPressIn={(e: GestureResponderEvent) => {
        if (!disabled) {
          if (haptic) triggerLightHaptic();
          animate(s.edge);
        }
        onPressIn?.(e);
      }}
      onPressOut={(e: GestureResponderEvent) => {
        animate(0);
        onPressOut?.(e);
      }}
      style={[
        styles.base,
        {
          backgroundColor: edge,
          borderRadius: s.radius,
          paddingBottom: s.edge,
        },
        fill ? styles.fill : styles.hug,
        style,
      ]}
      {...rest}
    >
      <Animated.View
        style={[
          styles.face,
          {
            backgroundColor: faceColor,
            borderRadius: s.radius,
            paddingVertical: s.padV,
            paddingHorizontal: s.padH,
            transform: [{ translateY }],
          },
        ]}
      >
        {label != null ? (
          <Text
            style={[styles.label, { color: labelColor, fontSize: s.font }]}
            numberOfLines={1}
            maxFontSizeMultiplier={1.25}
          >
            {label}
          </Text>
        ) : (
          children
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'stretch',
  },
  fill: {
    alignSelf: 'stretch',
  },
  hug: {
    alignSelf: 'flex-start',
  },
  face: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});
