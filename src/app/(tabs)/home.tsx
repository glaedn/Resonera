import React from 'react';
import { ActivityIndicator, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useWorldState } from '../../data/queries';
import { useStore } from '../../state/store';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';
import { CerbanimoAccountCard } from '../../features/auth/CerbanimoAccountCard';

function statusLabel(status?: string) {
  if (status === 'completed') return 'Harmonized';
  if (status === 'accepted_pending_settlement') return 'Rewards resolving';
  if (status === 'under_review' || status === 'submitted') return 'Council review';
  if (status === 'blocked' || status === 'pending') return 'Veiled';
  return 'Open thread';
}

export default function HomeScreen() {
  const router = useRouter();
  const world = useWorldState();
  const quietHome = useStore(state => state.quietHome);
  const toggleQuietHome = useStore(state => state.toggleQuietHome);
  const data = world.data;
  const activeTask = data?.tasks.find(task => String(task.id) === String(data.activeTaskId))
    || data?.tasks.find(task => task.allowedActions.submitEvidence)
    || data?.tasks[0];
  const isOffline = Boolean(data?.featureFlags.offlineSnapshot);

  return (
    <View style={styles.root}>
      <ScreenScaffold>
        {/* Metro's static asset loader requires a literal CommonJS require. */}
        {/* eslint-disable-next-line @typescript-eslint/no-require-imports */}
        <ImageBackground source={require('../../../assets/world-atlas.png')} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroShade}>
            <View style={styles.eyebrowRow}>
              <Text style={styles.eyebrow}>{isOffline ? 'OFFLINE CHRONICLE' : 'LIVE FEDERATION LINK'}</Text>
              <Pressable accessibilityRole="button" onPress={toggleQuietHome} style={styles.quiet}>
                <Text style={styles.quietText}>{quietHome ? 'Open HUD' : 'Quiet HUD'}</Text>
              </Pressable>
            </View>
            <Text style={styles.realm}>{data?.region.title || 'Unbound Realm'}</Text>
            <Text style={styles.subtitle}>Real work becomes shared legend. Rewards remain sealed until Cerbanimo settles them.</Text>
          </View>
        </ImageBackground>

        <View style={styles.content}>
          <CerbanimoAccountCard />
          {world.isLoading && <ActivityIndicator color={tokens.colors.tone.resonance} />}
          {world.error && !data && (
            <View style={styles.notice} accessibilityRole="alert">
              <Text style={styles.noticeTitle}>The realm gate needs attunement</Text>
              <Text style={styles.noticeText}>{(world.error as Error).message}</Text>
              <Text style={styles.noticeHint}>Connect your Cerbanimo account above. Local development may use a disposable scoped token.</Text>
            </View>
          )}

          {data && !quietHome && (
            <View style={styles.currencyRow}>
              <View><Text style={styles.metric}>{data.resources.balance}</Text><Text style={styles.metricLabel}>{data.resources.tokenType}</Text></View>
              <View><Text style={styles.metric}>{data.tasks.filter(task => task.status === 'completed').length}/{data.tasks.length}</Text><Text style={styles.metricLabel}>Threads harmonized</Text></View>
              <View><Text style={styles.metric}>{data.events.length}</Text><Text style={styles.metricLabel}>Recent world beats</Text></View>
            </View>
          )}

          {activeTask && (
            <View style={styles.questCard}>
              <View style={styles.cardTop}><Text style={styles.rune}>✦</Text><Text style={styles.badge}>ACTIVE LUMINOUS THREAD</Text><Text style={styles.status}>{statusLabel(activeTask.status)}</Text></View>
              <Text style={styles.taskTitle}>{activeTask.title}</Text>
              <Text style={styles.objective}>{activeTask.objective || 'Open the thread to inspect its acceptance criteria.'}</Text>
              <View style={styles.divider} />
              <Text style={styles.rewardTitle}>Server-authored boon</Text>
              <Text style={styles.reward}>
                {activeTask.rewardPreview?.tokenAmount == null
                  ? 'Reward policy must be set before settlement.'
                  : `${activeTask.rewardPreview.tokenAmount} ${activeTask.rewardPreview.tokenType || data?.resources.tokenType}${activeTask.rewardPreview.xp ? ` · ${activeTask.rewardPreview.xp} XP` : ''}`}
              </Text>
              <Pressable
                accessibilityRole="button"
                style={[styles.primary, !activeTask.allowedActions.submitEvidence && styles.primaryMuted]}
                onPress={() => router.push(`/completion/${activeTask.id}`)}
              >
                <Text style={styles.primaryText}>{activeTask.allowedActions.submitEvidence ? 'Enter Encounter / Offer Evidence' : 'Inspect Thread Chronicle'}</Text>
              </Pressable>
            </View>
          )}

          {data && !quietHome && (
            <View style={styles.section}>
              <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Party Field Kit</Text><Text style={styles.sectionKicker}>SHARED BY DEFAULT</Text></View>
              <View style={styles.toolGrid}>
                {[
                  ['Split the Party', 'Private or small-group NPC work without losing the shared quest spine.'],
                  ['Council Ledger', 'Review evidence, decisions, settlement status, and exact reward allocation.'],
                  ['Technical Sight', 'Switch the mystical atlas to its dependency graph at any time.'],
                  ['Leader’s Standard', 'Nominate a primary contributor before submission when policy allows.'],
                ].map(([title, body]) => <View key={title} style={styles.tool}><Text style={styles.toolTitle}>{title}</Text><Text style={styles.toolBody}>{body}</Text></View>)}
              </View>
            </View>
          )}
        </View>
      </ScreenScaffold>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  hero: { minHeight: 280, justifyContent: 'flex-end' },
  heroImage: { opacity: 0.8 },
  heroShade: { padding: 20, paddingTop: 90, backgroundColor: 'rgba(6,4,12,.32)' },
  eyebrowRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: '#8ef2df', fontWeight: '800', fontSize: 10, letterSpacing: 1.4 },
  quiet: { backgroundColor: 'rgba(8,6,16,.72)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  quietText: { color: '#dcd4ef', fontSize: 11 },
  realm: { color: '#fffaf0', fontWeight: '900', fontSize: 30, marginTop: 10, textShadowColor: '#000', textShadowRadius: 8 },
  subtitle: { color: '#e6deef', maxWidth: 470, lineHeight: 20, marginTop: 6 },
  content: { padding: 16, gap: 16 },
  notice: { padding: 16, borderRadius: 16, backgroundColor: '#21172c', borderWidth: 1, borderColor: '#6f4d82' },
  noticeTitle: { color: '#fff', fontSize: 17, fontWeight: '800' },
  noticeText: { color: '#e4cfea', marginTop: 7 },
  noticeHint: { color: '#aa99b5', marginTop: 9, fontSize: 12 },
  currencyRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 14, borderRadius: 16, backgroundColor: '#15101f', borderWidth: 1, borderColor: '#2e253c' },
  metric: { color: '#f6e7ad', fontSize: 18, fontWeight: '900' },
  metricLabel: { color: '#8e819d', fontSize: 10, maxWidth: 100, marginTop: 3 },
  questCard: { padding: 18, borderRadius: 22, backgroundColor: 'rgba(30,21,45,.98)', borderWidth: 1, borderColor: 'rgba(159,247,236,.26)' },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  rune: { color: '#9ff7ec', fontSize: 18, marginRight: 7 },
  badge: { color: '#bcaaf1', fontSize: 10, fontWeight: '800', letterSpacing: 1, flex: 1 },
  status: { color: '#f0ce7e', fontSize: 11 },
  taskTitle: { color: '#fff', fontSize: 23, fontWeight: '900', marginTop: 15 },
  objective: { color: '#c4b9d0', lineHeight: 20, marginTop: 7 },
  divider: { height: 1, backgroundColor: '#3a2d49', marginVertical: 15 },
  rewardTitle: { color: '#8f7da0', textTransform: 'uppercase', letterSpacing: 1, fontSize: 9 },
  reward: { color: '#f6e7ad', marginTop: 4, fontWeight: '700' },
  primary: { marginTop: 16, padding: 14, borderRadius: 14, backgroundColor: '#6542a3', alignItems: 'center' },
  primaryMuted: { backgroundColor: '#332943' },
  primaryText: { color: '#fff', fontWeight: '800' },
  section: { paddingBottom: 20 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '900' },
  sectionKicker: { color: '#8ef2df', fontSize: 9, letterSpacing: 1 },
  toolGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tool: { width: '48%', padding: 12, backgroundColor: '#15101f', borderRadius: 14, borderWidth: 1, borderColor: '#2d233b' },
  toolTitle: { color: '#efe6fa', fontWeight: '800', fontSize: 12 },
  toolBody: { color: '#93879f', fontSize: 11, lineHeight: 15, marginTop: 5 },
});
