import React from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tokens } from './tokens';

type ScreenScaffoldProps = {
  children: React.ReactNode;
  scrollable?: boolean;
  style?: any;
};

export const ScreenScaffold: React.FC<ScreenScaffoldProps> = ({ children, scrollable = true, style }) => {
  const Container = scrollable ? ScrollView : View;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Container
        style={[styles.container, style]}
        contentContainerStyle={scrollable ? styles.scrollContent : undefined}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </Container>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: tokens.colors.surface.void,
  },
  container: {
    flex: 1,
    backgroundColor: tokens.colors.surface.night,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 156, // Keep final content above bottom tabs and the persistent whisper bar.
    maxWidth: Platform.OS === 'web' ? 600 : undefined,
    width: Platform.OS === 'web' ? '100%' : undefined,
    alignSelf: Platform.OS === 'web' ? 'center' : undefined,
  },
});
