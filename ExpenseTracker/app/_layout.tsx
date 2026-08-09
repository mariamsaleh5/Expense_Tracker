import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useEffect, useRef } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from '@/src/store/authStore';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutInner() {
  const colorScheme = useColorScheme();
  const { isLoggedIn, isLoading, hasFaceRegistered } = useAuth();
  // Track whether we've done the initial navigation so we don't
  // fight with page-level router.replace() calls (e.g. register / login flow).
  const hasNavigated = useRef(false);

  useEffect(() => {
    // When isLoading becomes true again (e.g. after logout), reset the guard
    // so the next session's initial redirect fires correctly.
    if (isLoading) {
      hasNavigated.current = false;
      return;
    }

    // Only redirect once per session load.
    if (hasNavigated.current) return;
    hasNavigated.current = true;

    if (!isLoggedIn) {
      router.replace('/login');
      return;
    }

    // Logged in but no face registered → force registration first.
    if (!hasFaceRegistered) {
      router.replace('/register-face');
      return;
    }

    // Logged in + face registered → home.
    router.replace('/(tabs)');
  }, [isLoading, isLoggedIn, hasFaceRegistered]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="register-face" options={{ headerShown: false }} />
        <Stack.Screen name="verify-face" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutInner />
    </AuthProvider>
  );
}
