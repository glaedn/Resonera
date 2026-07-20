import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCerbanimoAuth } from '../../auth/CerbanimoAuthProvider';

function initials(name: string | null): string {
  if (!name) return 'CR';
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || 'CR'
  );
}

export function CerbanimoAccountCard() {
  const auth = useCerbanimoAuth();
  const accountName = auth.displayName || 'Cerbanimo Attuner';

  return (
    <View style={styles.card} accessibilityRole="summary">
      <View style={[styles.sigil, auth.isAuthenticated && styles.sigilLive]}>
        <Text style={styles.sigilText}>{initials(auth.displayName)}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.kicker}>
          {auth.isAuthenticated
            ? 'ACCOUNT ATTUNED'
            : auth.tokenSource === 'development'
              ? 'LOCAL REALM LINK'
              : 'ACCOUNT REQUIRED'}
        </Text>
        <Text style={styles.name}>{auth.isAuthenticated ? accountName : 'Connect your Cerbanimo account'}</Text>
        <Text style={styles.copy}>
          {auth.isAuthenticated
            ? 'Projects, skills, balances, communities, and rewards are scoped to this account.'
            : auth.tokenSource === 'development'
              ? 'A disposable development token is active. Sign in to use your personal world state.'
              : 'Sign in to load your personal projects, communities, skills, and rewards.'}
        </Text>
        {auth.error ? (
          <Text style={styles.error} accessibilityRole="alert">
            {auth.error}
          </Text>
        ) : null}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={auth.isAuthenticated ? 'Disconnect Cerbanimo account' : 'Connect Cerbanimo account'}
        onPress={auth.isAuthenticated ? auth.logout : () => void auth.login()}
        disabled={auth.isLoggingIn}
        style={[styles.action, auth.isAuthenticated && styles.actionQuiet]}
      >
        {auth.isLoggingIn ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={styles.actionText}>{auth.isAuthenticated ? 'Disconnect' : 'Sign in'}</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#151020',
    borderWidth: 1,
    borderColor: '#3a2c4b',
  },
  sigil: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#352742',
    borderWidth: 1,
    borderColor: '#6a4d88',
  },
  sigilLive: {
    backgroundColor: '#183b39',
    borderColor: '#8ef2df',
    shadowColor: '#8ef2df',
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  sigilText: { color: '#fff', fontWeight: '900', fontSize: 13 },
  body: { flex: 1 },
  kicker: { color: '#8ef2df', fontSize: 8, fontWeight: '900', letterSpacing: 1.2 },
  name: { color: '#f7effb', fontWeight: '900', marginTop: 3, fontSize: 13 },
  copy: { color: '#91869a', fontSize: 10, lineHeight: 14, marginTop: 3 },
  error: { color: '#ffaaa2', fontSize: 10, marginTop: 5 },
  action: {
    minWidth: 68,
    minHeight: 42,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6542a3',
  },
  actionQuiet: { backgroundColor: '#2d2538' },
  actionText: { color: '#fff', fontWeight: '900', fontSize: 11 },
});
