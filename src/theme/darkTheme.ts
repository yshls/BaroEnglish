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
 * 다크 테마 — 듀오링고식 다크(dark slate) + 비비드 그린/멀티 액센트.
 * LIGHT_COLORS와 동일한 키를 가지며, 컴포넌트는 useThemeColors()/
 * useThemedStyles()로 소비한다.
 */
export const DARK_COLORS: ThemeColors = {
  background: '#131F24',
  card: '#1B282D',
  surface: '#223137',
  surfaceElevated: '#26363C',
  surfaceMuted: '#1B282D',

  border: '#37464F',
  borderStrong: '#46575F',
  divider: '#37464F',

  // Brand — 비비드 그린 유지, edge는 살짝 어둡게
  primary: '#58CC02',
  primaryDark: '#4CAF00',
  primaryLight: '#89E219',
  primarySoft: '#1E2E1A',
  primaryForeground: '#FFFFFF',

  tint: '#1E2E1A',

  action: '#58CC02',
  actionForeground: '#FFFFFF',
  actionPressed: '#4CAF00',
  actionPressedForeground: '#FFFFFF',
  actionSolid: '#58CC02',
  actionSolidForeground: '#FFFFFF',
  actionSolidPressed: '#4CAF00',
  actionSecondary: '#202F45',
  actionSecondaryForeground: '#5BC0F8',
  actionSecondaryPressed: '#283952',

  accent: '#58CC02',
  accentText: '#7FD938',
  accentSoft: '#1E2E1A',

  success: '#58CC02',
  successText: '#7FD938',
  successSoft: '#17241A',

  teal: '#1CB0F6',
  tealText: '#5BC0F8',
  tealSoft: '#152A38',

  gold: '#FFC800',
  goldText: '#FFD84D',
  goldSoft: '#2A2410',

  purple: '#CE82FF',
  purpleText: '#D9A0FF',
  purpleSoft: '#241A30',

  indigo: '#1CB0F6',
  indigoText: '#5BC0F8',
  indigoSoft: '#152A38',

  rose: '#FF5B5B',
  roseText: '#FF8A8A',
  roseSoft: '#301618',

  error: '#FF5B5B',
  errorText: '#FF8A8A',
  errorSoft: '#301618',

  warning: '#FFC800',
  warningText: '#FFD84D',
  warningSoft: '#2A2410',

  info: '#5BC0F8',
  infoText: '#5BC0F8',
  infoSoft: '#152A38',

  focus: '#7FD938',
  selected: '#1E2E1A',
  selectedBorder: '#58CC02',
  selectedText: '#7FD938',
  disabled: '#223137',
  disabledText: '#5E7079',

  text: '#F0F4F6',
  textSecondary: '#A9B8BF',
  textMuted: '#6B7D85',
  textInverse: '#131F24',

  placeholder: '#6B7D85',
  link: '#5BC0F8',

  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0, 0, 0, 0.6)',
  overlayLight: 'rgba(0, 0, 0, 0.32)',
  transparent: 'transparent',
};

/** 다크용 그림자 — 검정 기반 */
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
