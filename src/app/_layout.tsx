import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { tokens } from '../ui/tokens';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={styles.webContainer}>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: tokens.colors.surface.void,
            },
            headerTintColor: tokens.colors.text.primary,
            headerTitleStyle: {
              fontWeight: '600',
            },
            contentStyle: {
              backgroundColor: tokens.colors.surface.night,
            },
            headerShadowVisible: false,
          }}
        >
          {/* Hide header for main tabs container */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="whisper"
            options={{
              title: 'Whisper Console',
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="completion/[threadId]"
            options={{
              title: 'Harmonize Thread',
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="gm-onboarding"
            options={{
              title: 'Game Master Onboarding',
              presentation: 'modal',
            }}
          />
        </Stack>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    backgroundColor: tokens.colors.surface.void,
    ...Platform.select({
      web: {
        maxWidth: 600,
        width: '100%',
        alignSelf: 'center',
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: '#1e182a',
        boxShadow: '0 0 40px rgba(0,0,0,0.8)',
      },
    }),
  },
});
