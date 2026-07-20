import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCerbanimoAuth } from '../../auth/CerbanimoAuthProvider';
import { cerbanimoRepository } from '../../data/remote/CerbanimoRepository';
import { useStore } from '../../state/store';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

export default function ProjectInviteScreen() {
  const { token: rawToken } = useLocalSearchParams<{ token?: string | string[] }>();
  const token = Array.isArray(rawToken) ? rawToken[0] || '' : rawToken || '';
  const router = useRouter();
  const auth = useCerbanimoAuth();
  const selectProject = useStore((state) => state.selectProject);
  const queryClient = useQueryClient();
  const preview = useQuery({
    queryKey: ['cerbanimo', 'project-invite', token, auth.user?.sub || auth.tokenSource],
    queryFn: () => cerbanimoRepository.previewProjectInvite(token),
    enabled: Boolean(token && auth.hasApiAccess),
    retry: false,
  });
  const redeem = useMutation({
    mutationFn: () => cerbanimoRepository.redeemProjectInvite(token),
    onSuccess: async (result) => {
      selectProject(result.projectId);
      await queryClient.invalidateQueries({ queryKey: ['cerbanimo'] });
      router.replace({ pathname: '/(tabs)/home', params: { projectId: String(result.projectId) } });
    },
  });

  return (
    <View style={styles.root}>
      <ScreenScaffold>
        <View style={styles.content}>
          <Text style={styles.kicker}>PARTY SUMMONS</Text>
          <Text style={styles.title}>A quest is calling</Text>
          {!auth.hasApiAccess ? (
            <View style={styles.panel}>
              <Text style={styles.panelTitle}>Attune your Cerbanimo account</Text>
              <Text style={styles.copy}>Sign in as the companion who received this invitation. The token stays in this browser session until redemption.</Text>
              <Pressable accessibilityRole="button" style={styles.primary} onPress={() => void auth.login()}>
                <Text style={styles.primaryText}>Connect Cerbanimo</Text>
              </Pressable>
            </View>
          ) : preview.isLoading ? (
            <View style={styles.panel}>
              <ActivityIndicator color={tokens.colors.tone.resonance} />
              <Text style={styles.copy}>Reading the sealed invitation…</Text>
            </View>
          ) : preview.error ? (
            <Text accessibilityRole="alert" style={styles.error}>{preview.error.message}</Text>
          ) : preview.data ? (
            <View style={styles.panel}>
              <Text style={styles.status}>{preview.data.status.replaceAll('_', ' ')}</Text>
              <Text style={styles.panelTitle}>{preview.data.project?.name || 'Unnamed quest'}</Text>
              <Text style={styles.copy}>{preview.data.project?.description || 'Join this party and help bring its desired outcome into the world.'}</Text>
              {preview.data.unavailableReason ? (
                <Text accessibilityRole="alert" style={styles.error}>This summons is {preview.data.unavailableReason.replaceAll('_', ' ')}.</Text>
              ) : (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ disabled: redeem.isPending || preview.data.allowedActions?.redeem === false }}
                  disabled={redeem.isPending || preview.data.allowedActions?.redeem === false}
                  style={[styles.primary, redeem.isPending && styles.disabled]}
                  onPress={() => redeem.mutate()}
                >
                  {redeem.isPending ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>Accept and enter the realm</Text>}
                </Pressable>
              )}
              {redeem.error ? <Text accessibilityRole="alert" style={styles.error}>{redeem.error.message}</Text> : null}
            </View>
          ) : null}
        </View>
      </ScreenScaffold>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  content: { flex: 1, justifyContent: 'center', padding: 22, gap: 12 },
  kicker: { color: '#8ef2df', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  title: { color: '#fff', fontSize: 32, fontWeight: '900' },
  panel: { gap: 13, padding: 22, borderRadius: 22, backgroundColor: '#191222', borderWidth: 1, borderColor: '#503a64' },
  status: { color: '#d4b3f5', fontSize: 10, fontWeight: '900', letterSpacing: 1, textTransform: 'uppercase' },
  panelTitle: { color: '#fff', fontSize: 23, fontWeight: '900' },
  copy: { color: '#b4a7bc', lineHeight: 20 },
  primary: { minHeight: 50, alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 14, backgroundColor: '#6844a4' },
  disabled: { opacity: 0.55 },
  primaryText: { color: '#fff', fontWeight: '900' },
  error: { color: '#f3a5ad', padding: 12, borderRadius: 12, backgroundColor: '#331d2a' },
});
