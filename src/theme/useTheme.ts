import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import {
  DARK_COLORS,
  DARK_SHADOW,
  LIGHT_COLORS,
  LIGHT_SHADOW,
  type ThemeColors,
  type ThemeShadow,
} from './darkTheme';

export type { ThemeColors, ThemeShadow };

/** 시스템 색상 모드(prefers-color-scheme / 기기 설정)에 따라 다크 여부 */
export function useIsDark(): boolean {
  return useColorScheme() === 'dark';
}

/** 현재 테마의 시맨틱 색상 */
export function useThemeColors(): ThemeColors {
  return useIsDark() ? DARK_COLORS : LIGHT_COLORS;
}

/** 현재 테마의 그림자 */
export function useThemeShadow(): ThemeShadow {
  return useIsDark() ? DARK_SHADOW : LIGHT_SHADOW;
}

/**
 * 테마 인지 스타일. factory는 모듈 최상위에 선언해(참조 안정) 넘긴다.
 *   const makeStyles = (c, shadow) => StyleSheet.create({ ... });
 *   const styles = useThemedStyles(makeStyles);
 */
export function useThemedStyles<T>(
  factory: (c: ThemeColors, shadow: ThemeShadow) => T
): T {
  const isDark = useIsDark();
  return useMemo(() => {
    const c = isDark ? DARK_COLORS : LIGHT_COLORS;
    const shadow = isDark ? DARK_SHADOW : LIGHT_SHADOW;
    return factory(c, shadow);
  }, [isDark, factory]);
}
