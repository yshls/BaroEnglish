import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Platform,
  StyleSheet,
  UIManager,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WebAnalytics } from '../components/WebAnalytics';
import { useStudyTracker } from '../hooks/useStudyTracker';
import { LAYOUT, SPACING } from '../theme/tokens';
import { useAppFonts } from '../theme/useAppFonts';
import {
  useIsDark,
  useThemeColors,
  useThemedStyles,
  type ThemeColors,
  type ThemeShadow,
} from '../theme/useTheme';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useAppFonts();
  const { width } = useWindowDimensions();
  useStudyTracker();
  const c = useThemeColors();
  const isDark = useIsDark();
  const styles = useThemedStyles(makeStyles);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const isDesktopWeb =
    Platform.OS === 'web' && width > LAYOUT.mobileFrameMaxWidth + 24;

  const stackContent = (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: c.background },
      }}
    >
      <Stack.Screen name="(tabs)" />
    </Stack>
  );

  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {Platform.OS === 'web' ? (
        <View
          style={[
            styles.webStage,
            isDesktopWeb && styles.webStageDesktop,
          ]}
        >
          <View
            style={[
              styles.webPhoneFrame,
              isDesktopWeb && styles.webPhoneFrameDesktop,
            ]}
          >
            {stackContent}
          </View>
        </View>
      ) : (
        stackContent
      )}
      <WebAnalytics />
    </SafeAreaProvider>
  );
}

const makeStyles = (c: ThemeColors, shadow: ThemeShadow) =>
  StyleSheet.create({
    webStage: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      backgroundColor: c.surface,
    },
    webStageDesktop: {
      paddingHorizontal: SPACING.lg,
    },
    webPhoneFrame: {
      flex: 1,
      width: '100%',
      maxWidth: LAYOUT.mobileFrameMaxWidth,
      backgroundColor: c.background,
      overflow: 'hidden',
    },
    webPhoneFrameDesktop: {
      ...shadow.floating,
    },
  });
