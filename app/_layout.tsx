import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#3C3C3C',
          headerShadowVisible: false,
          contentStyle: { backgroundColor: '#F7F7F7' },
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="word-list/[level]"
          options={({ route }) => {
            const level = (route.params as { level?: string } | undefined)?.level;
            return {
              title:
                level === 'basic'
                  ? 'Basic Vocabulary'
                  : level === 'intermediate'
                    ? 'Intermediate Vocabulary'
                    : level === 'advanced'
                      ? 'Advanced Vocabulary'
                      : 'Vocabulary',
            };
          }}
        />
        <Stack.Screen
          name="word-detail"
          options={{ title: 'Word Detail' }}
        />
        <Stack.Screen
          name="daily-words"
          options={{ title: 'Daily Words' }}
        />
        <Stack.Screen
          name="read-words"
          options={{ title: 'Read Words' }}
        />
      </Stack>
    </>
  );
}
