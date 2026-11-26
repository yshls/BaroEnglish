import { COLORS as LIGHT_COLORS, SHADOW as LIGHT_SHADOW } from './tokens';

export { LIGHT_COLORS, LIGHT_SHADOW };

export type ThemeColors = Record<keyof typeof LIGHT_COLORS, string>;
export type ShadowStyle = {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
};
export type ThemeShadow = Record<keyof typeof LIGHT_SHADOW, ShadowStyle>;

/**
 * 다크 테마 — 푸르면서 어두운(deep navy) 계열.
 * LIGHT_COLORS와 동일한 키를 가져야 하며(Record로 강제), 컴포넌트는
 * useThemeColors()/useThemedStyles()로 이 값을 소비한다.
 */
export const DARK_COLORS: ThemeColors = {
  // Background & Surface — 딥 네이비
  background: '#0C1322',
  card: '#141E33',
  surface: '#1C2942',
  surfaceElevated: '#22304C',
  surfaceMuted: '#1A2740',

  border: '#273650',
  borderStrong: '#36496B',
  divider: '#273650',

  // Brand — 다크에서 코랄을 살짝 밝게
  primary: '#FF7A3D',
  primaryDark: '#E85F22',
  primaryLight: '#FFB184',
  primarySoft: '#2A2130',
  primaryForeground: '#E6EDF9',

  tint: '#241A26',

  // Action
  action: '#FF7A3D',
  actionForeground: '#0C1322',
  actionPressed: '#FF965C',
  actionPressedForeground: '#0C1322',
  actionSolid: '#FF7A3D',
  actionSolidForeground: '#0C1322',
  actionSolidPressed: '#E85F22',
  actionSecondary: '#22304C',
  actionSecondaryForeground: '#FFB184',
  actionSecondaryPressed: '#2B3B59',

  // Accent
  accent: '#FF7A3D',
  accentText: '#FFB184',
  accentSoft: '#2A2130',

  // Success
  success: '#3DD98A',
  successText: '#7FE9B4',
  successSoft: '#13251E',

  // Secondary Neutral (라이트의 무채색 계층 → 다크에선 밝은 뉴트럴/어두운 패널)
  teal: '#9CB0CE',
  tealText: '#C3D0E4',
  tealSoft: '#1C2942',

  gold: '#C3D0E4',
  goldText: '#9CB0CE',
  goldSoft: '#1C2942',

  purple: '#C3D0E4',
  purpleText: '#C3D0E4',
  purpleSoft: '#1C2942',

  indigo: '#C3D0E4',
  indigoText: '#C3D0E4',
  indigoSoft: '#1C2942',

  // Rose — 브랜드 코랄 통일
  rose: '#FF7A3D',
  roseText: '#FFB184',
  roseSoft: '#2A2130',

  // Error
  error: '#FF6B6B',
  errorText: '#FF9D9D',
  errorSoft: '#2A1620',

  // Warning
  warning: '#C3D0E4',
  warningText: '#E6EDF9',
  warningSoft: '#1C2942',

  // Information
  info: '#E6EDF9',
  infoText: '#E6EDF9',
  infoSoft: '#1C2942',

  // Interaction
  focus: '#FF965C',
  selected: '#241A26',
  selectedBorder: '#FF7A3D',
  selectedText: '#FFB184',
  disabled: '#1C2942',
  disabledText: '#64769A',

  // Text
  text: '#E6EDF9',
  textSecondary: '#9CB0CE',
  textMuted: '#64769A',
  textInverse: '#0C1322',

  placeholder: '#64769A',
  link: '#E6EDF9',

  // Common
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(3, 7, 15, 0.62)',
  overlayLight: 'rgba(3, 7, 15, 0.32)',
  transparent: 'transparent',
};

/** 다크용 그림자 — 검정 기반(라이트는 텍스트색 기반이라 다크에서 흰 글로우가 됨) */
export const DARK_SHADOW: ThemeShadow = {
  none: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 1,
  },
  header: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 5,
  },
  tabBar: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 3,
  },
  modal: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 10,
  },
};
