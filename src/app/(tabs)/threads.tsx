import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useWorldState } from '../../data/queries';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

const language: Record<string, string> = {
  completed: 'Harmonized',
  accepted_pending_settlement: 'Settlement ritual',
  submitted: 'Validation',
  under_review: 'Council review',
  active: 'Open',
  'active-unassigned': 'Open to party',
  'inactive-unassigned': 'Awaiting prerequisites',
  in_progress: 'In progress',
  pending: 'Veiled',
  blocked: 'Blocked',
};

export default function ThreadsScreen() {
  const router = useRouter();
  const world = useWorldState();
  return (
    <View style={styles.root}>
      <ScreenScaffold>
        <View style={styles.content}>
          <Text style={styles.kicker}>THE LIVING PROJECT PLAN</Text>
          <Text style={styles.title}>Luminous Threads</Text>
          <Text style={styles.intro}>
            Every card below is a real Cerbanimo task. Its gates, evidence rights, reviews, and rewards come from the
            server.
          </Text>
          {world.isLoading && <ActivityIndicator color={tokens.colors.tone.resonance} />}
          {world.error && !world.data && <Text style={styles.error}>{(world.error as Error).message}</Text>}
          {world.data?.tasks.map((task, index) => (
            <Pressable
              key={String(task.id)}
              accessibilityRole="button"
              accessibilityLabel={`${task.title}, ${language[task.status] || task.status}`}
              style={[styles.card, task.status === 'completed' && styles.completeCard]}
              onPress={() => router.push(`/completion/${task.id}`)}
            >
              <View style={styles.index}>
                <Text style={styles.indexText}>{String(index + 1).padStart(2, '0')}</Text>
              </View>
              <View style={styles.body}>
                <View style={styles.row}>
                  <Text style={styles.status}>{language[task.status] || task.status}</Text>
                  <Text style={styles.id}>TASK {task.id}</Text>
                </View>
                <Text style={styles.taskTitle}>{task.title}</Text>
                {!!task.objective && (
                  <Text style={styles.objective} numberOfLines={3}>
                    {task.objective}
                  </Text>
                )}
                <View style={styles.meta}>
                  <Text style={styles.metaText}>
                    {task.dependencies.length
                      ? `${task.dependencies.length} gate${task.dependencies.length === 1 ? '' : 's'}`
                      : 'Root thread'}
                  </Text>
                  <Text style={styles.metaText}>{task.skill?.name || 'General craft'}</Text>
                  <Text style={styles.reward}>
                    {(task.rewardPreview?.amount ?? task.rewardPreview?.tokenAmount) == null
                      ? 'Reward unset'
                      : `${task.rewardPreview?.amount ?? task.rewardPreview?.tokenAmount} coin`}
                  </Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScreenScaffold>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  content: { padding: 16, gap: 12 },
  kicker: { color: '#8ef2df', fontSize: 10, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#fff', fontSize: 28, fontWeight: '900' },
  intro: { color: '#a99cb6', lineHeight: 19, marginBottom: 7 },
  error: { color: '#f0a0a0', padding: 12, backgroundColor: '#301d28', borderRadius: 12 },
  card: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#181121',
    borderWidth: 1,
    borderColor: '#332640',
  },
  completeCard: { borderColor: 'rgba(113,236,226,.3)' },
  index: {
    width: 37,
    height: 37,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2c2040',
    marginRight: 12,
  },
  indexText: { color: '#c7afe8', fontWeight: '900' },
  body: { flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  status: { color: '#d1b0f6', fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.8 },
  id: { color: '#6f6578', fontSize: 9 },
  taskTitle: { color: '#fff', fontWeight: '800', fontSize: 17, marginTop: 5 },
  objective: { color: '#a99eaf', fontSize: 12, lineHeight: 17, marginTop: 5 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 11 },
  metaText: {
    color: '#8e8199',
    fontSize: 10,
    backgroundColor: '#21172d',
    borderRadius: 9,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  reward: {
    color: '#f0d184',
    fontSize: 10,
    backgroundColor: '#2a241b',
    borderRadius: 9,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
});
