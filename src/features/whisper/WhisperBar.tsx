import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { tokens } from '../../ui/tokens';
import { Icon } from '../../ui/Icons';

export function WhisperBar() {
  const router = useRouter();
  return (
    <Pressable
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel="Open Kamiya Whisper Console"
      onPress={() => router.push('/whisper')}
    >
      <View style={styles.sigel}><Text style={styles.sigelText}>✦</Text></View>
      <View style={styles.copy}>
        <Text style={styles.role}>Kamiya · Lorekeeper</Text>
        <Text style={styles.prompt} numberOfLines={1}>Ask privately, or call the party into council…</Text>
      </View>
      <Icon name="resonera.resonance" size="sm" tone="resonance" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', left: 12, right: 12, bottom: 68, zIndex: 20,
    flexDirection: 'row', alignItems: 'center', padding: 10,
    backgroundColor: 'rgba(18, 13, 29, 0.96)', borderRadius: tokens.radii.xl,
    borderWidth: 1, borderColor: 'rgba(113, 236, 226, 0.35)',
    shadowColor: '#05020b', shadowOpacity: 0.55, shadowRadius: 12, elevation: 10,
  },
  sigel: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(168,85,247,.2)', marginRight: 10 },
  sigelText: { color: '#9ff7ec', fontSize: 21 },
  copy: { flex: 1 },
  role: { color: tokens.colors.text.primary, fontWeight: '700', fontSize: 12 },
  prompt: { color: tokens.colors.text.secondary, fontSize: 11, marginTop: 2 },
});
