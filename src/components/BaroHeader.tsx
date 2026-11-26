import { Fire, MagnifyingGlass } from './PlumpIcons';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLearningStore } from '../store/useLearningStore';
import { FONTS, SPACING } from '../theme/tokens';
import {
  useThemeColors,
  useThemedStyles,
  type ThemeColors,
  type ThemeShadow,
} from '../theme/useTheme';
import { Tap } from './Tap';

export type BaroTabName = 'index' | 'shorts' | 'symbols' | 'bookmarks';

interface BaroHeaderProps {
  activeRouteName: string;
  onNavigateTab: (tabName: BaroTabName) => void;
}

export function BaroHeader({ activeRouteName, onNavigateTab }: BaroHeaderProps) {
  const insets = useSafeAreaInsets();
  const hasHydrated = useLearningStore((state) => state.hasHydrated);
  const rawStreakDays = useLearningStore((state) => state.currentStreakDays);
  const currentStreakDays =
    typeof rawStreakDays === 'number' && Number.isFinite(rawStreakDays) && rawStreakDays > 0
      ? Math.floor(rawStreakDays)
      : 0;

  const c = useThemeColors();
  const styles = useThemedStyles(makeStyles);

  const isIndexTab = activeRouteName === 'index' || !activeRouteName;
  const hasStreak = currentStreakDays > 0;

  return (
    <View style={[styles.wrapper, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        {/* 좌측: baro 브랜드 워드마크 로고 */}
        <Tap
          feel="snappy"
          style={styles.brandButton}
          onPress={() => onNavigateTab('index')}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="baro 홈으로 이동"
        >
          <Text style={styles.brandText} maxFontSizeMultiplier={1.2}>
            baro
          </Text>
        </Tap>

        {/* 우측: 빠른 검색 + 연속 학습 일수 */}
        <View style={styles.rightGroup}>
          {!isIndexTab ? (
            <Tap
              feel="snappy"
              style={styles.iconActionBtn}
              onPress={() => onNavigateTab('index')}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel="단어 검색으로 이동"
            >
              <MagnifyingGlass size={19} color={c.text} />
            </Tap>
          ) : null}

          <View
            style={[styles.streakBadge, !hasHydrated && styles.streakBadgeHidden]}
            accessible={hasHydrated}
            accessibilityLabel={`연속 학습 ${currentStreakDays}일`}
          >
            <Fire
              size={16}
              color={hasStreak ? c.primary : c.textMuted}
              weight={hasStreak ? 'fill' : 'regular'}
            />
            <Text
              style={[
                styles.streakText,
                !hasStreak && styles.streakTextMuted,
              ]}
              numberOfLines={1}
              maxFontSizeMultiplier={1.15}
            >
              {`${currentStreakDays}일`}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const makeStyles = (c: ThemeColors, shadow: ThemeShadow) =>
  StyleSheet.create({
  wrapper: {
    backgroundColor: c.card,
    zIndex: 10,
    ...shadow.header,
  },
  inner: {
    height: 60,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  brandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 40,
    paddingHorizontal: 2,
  },
  brandText: {
    fontFamily: FONTS.family,
    fontSize: 23,
    lineHeight: 27,
    fontWeight: '700',
    color: c.primary,
    letterSpacing: -0.8,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  iconActionBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakBadge: {
    height: 36,
    paddingHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  streakBadgeHidden: {
    opacity: 0,
  },
  streakText: {
    fontFamily: FONTS.family,
    fontSize: 14,
    fontWeight: '700',
    color: c.text,
  },
  streakTextMuted: {
    fontWeight: '500',
    color: c.textMuted,
  },
  });
