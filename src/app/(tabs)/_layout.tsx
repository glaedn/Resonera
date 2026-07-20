import React from 'react';
import { Tabs } from 'expo-router';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../../ui/tokens';
import { Icon } from '../../ui/Icons';
import { WhisperBar } from '../../features/whisper/WhisperBar';

// Metro's static asset loader requires a literal CommonJS import.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const resoneraLogo = require('../../../assets/resonera-logo.png');

function ResoneraHeaderTitle() {
  return (
    <View style={styles.brandLockup}>
      <Image
        accessibilityLabel="Resonera"
        resizeMode="contain"
        source={resoneraLogo}
        style={styles.brandMark}
      />
      <Text style={styles.brandName}>Resonera</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <>
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: tokens.colors.surface.void,
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255, 255, 255, 0.05)',
        },
        headerTintColor: tokens.colors.text.primary,
        tabBarStyle: {
          backgroundColor: tokens.colors.surface.void,
          borderTopWidth: 1,
          borderTopColor: 'rgba(255, 255, 255, 0.05)',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          ...Platform.select({
            web: {
              maxWidth: 600,
              alignSelf: 'center',
            },
          }),
        },
        tabBarActiveTintColor: tokens.colors.tone.resonance,
        tabBarInactiveTintColor: tokens.colors.text.tertiary,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Resonera',
          headerTitle: () => <ResoneraHeaderTitle />,
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }: { color: string; focused: boolean }) => (
            <Icon
              name="world.companion"
              size="md"
              tone={focused ? 'resonance' : 'muted'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Living Map',
          tabBarLabel: 'Map',
          tabBarIcon: ({ focused }: { color: string; focused: boolean }) => (
            <Icon
              name="world.gateway"
              size="md"
              tone={focused ? 'resonance' : 'muted'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="threads"
        options={{
          title: 'Your Threads',
          tabBarLabel: 'Threads',
          tabBarIcon: ({ focused }: { color: string; focused: boolean }) => (
            <Icon
              name="resonera.thread"
              size="md"
              tone={focused ? 'resonance' : 'muted'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="attune"
        options={{
          title: 'Attunement',
          tabBarLabel: 'Attune',
          tabBarIcon: ({ focused }: { color: string; focused: boolean }) => (
            <Icon
              name="resonera.attune"
              size="md"
              tone={focused ? 'resonance' : 'muted'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Chronicle Journal',
          tabBarLabel: 'Journal',
          tabBarIcon: ({ focused }: { color: string; focused: boolean }) => (
            <Icon
              name="world.archive"
              size="md"
              tone={focused ? 'resonance' : 'muted'}
            />
          ),
        }}
      />
    </Tabs>
    <WhisperBar />
    </>
  );
}

const styles = StyleSheet.create({
  brandLockup: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  brandMark: {
    height: 34,
    width: 34,
  },
  brandName: {
    color: tokens.colors.text.primary,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginLeft: 9,
  },
});
