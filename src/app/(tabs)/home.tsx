import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { usePlayerAttunement, useActiveThread, useChronicle } from '../../state/hooks';
import { useStore } from '../../state/store';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { ResourceChip } from '../../ui/ResourceChip';
import { ResonanceMeter } from '../../ui/ResonanceMeter';
import { Icon } from '../../ui/Icons';
import { WhisperBar } from '../../features/whisper/WhisperBar';

export default function HomeScreen() {
  const router = useRouter();
  const { player, resources } = usePlayerAttunement();
  const { activeThread, todayThreads } = useActiveThread();
  const { chronicle } = useChronicle();
  const quietHome = useStore((state) => state.quietHome);
  const toggleQuietHome = useStore((state) => state.toggleQuietHome);

  return (
    <View style={styles.root}>
      <ScreenScaffold scrollable={true}>
        <View style={styles.content}>
          {/* Header & Mode Selector */}
          <View style={styles.header}>
            <View style={styles.profileRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarEmoji}>{player.avatar}</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.name}>{player.name}</Text>
                <Text style={styles.title}>{player.title}</Text>
                <Text style={styles.role}>{player.role}</Text>
              </View>
            </View>
            <Pressable
              onPress={toggleQuietHome}
              accessibilityLabel="Quiet mode toggle"
              accessibilityRole="button"
              style={[
                styles.quietToggle,
                quietHome && { backgroundColor: tokens.colors.tone.resonance + '30' },
              ]}
            >
              <Icon
                name="utility.info"
                size="sm"
                tone={quietHome ? 'resonance' : 'muted'}
              />
              <Text style={[styles.quietText, quietHome && { color: tokens.colors.text.primary }]}>
                {quietHome ? 'Focused' : 'Quiet Mode'}
              </Text>
            </Pressable>
          </View>

          {/* Game Master Onboarding Banner */}
          <Pressable
            style={styles.gmBanner}
            accessibilityLabel="Enter Game Master Mode Onboarding"
            accessibilityRole="button"
            onPress={() => router.push('/gm-onboarding')}
          >
            <View style={styles.gmBannerLeft}>
              <Text style={styles.gmBannerEmoji}>🧙‍♂️</Text>
              <View>
                <Text style={styles.gmBannerTitle}>Game Master Mode</Text>
                <Text style={styles.gmBannerSubtitle}>Onboard new quest with vellum scrolls</Text>
              </View>
            </View>
            <Icon name="world.companion" size="sm" tone="resonance" />
          </Pressable>

          {/* Resources Panel */}
          {!quietHome && (
            <View style={styles.resourcesRow}>
              <ResourceChip
                name="resonera.resonance"
                amount={resources.resonance}
                label="Resonance"
                tone="resonance"
              />
              <ResourceChip
                name="resonera.echo"
                amount={resources.harmonics}
                label="Harmonics"
                tone="harmonics"
              />
              <ResourceChip
                name="resonera.attune"
                amount={resources.insight}
                label="Insight"
                tone="insight"
              />
              <ResourceChip
                name="world.companion"
                amount={resources.essence}
                label="Essence"
                tone="essence"
              />
            </View>
          )}

          {/* Resonance/Harmony Meter */}
          {!quietHome && (
            <View style={styles.section}>
              <ResonanceMeter value={resources.resonance} max={100} />
            </View>
          )}

          {/* Active Thread Card */}
          <View style={[styles.section, styles.activeThreadCard]}>
            <View style={styles.cardHeader}>
              <View style={styles.badge}>
                <Icon name="resonera.thread" size="sm" tone="resonance" />
                <Text style={styles.badgeText}>Active Luminous Thread</Text>
              </View>
              {activeThread.status === 'completed' ? (
                <View style={styles.completeLabel}>
                  <Icon name="utility.check" size="xs" tone="success" />
                  <Text style={styles.completeLabelText}>Harmonized</Text>
                </View>
              ) : activeThread.status === 'under_review' ? (
                <View style={styles.reviewLabel}>
                  <Text style={styles.reviewLabelText}>Under review</Text>
                </View>
              ) : (
                <View style={styles.pendingLabel}>
                  <Text style={styles.pendingLabelText}>Attuning</Text>
                </View>
              )}
            </View>

            <Text style={styles.threadTitle}>{activeThread.narrativeTitle}</Text>
            <Text style={styles.threadObjective}>{activeThread.plainObjective}</Text>
            <Text style={styles.threadWhy}>Why: {activeThread.whyItMatters}</Text>

            <View style={styles.divider} />

            <Text style={styles.nextStepTitle}>Next Step Alignment:</Text>
            <Text style={styles.nextStepText}>{activeThread.nextStep}</Text>

            <Pressable
              style={[
                styles.actionBtn,
                activeThread.completed && { backgroundColor: tokens.colors.surface.panelStrong },
              ]}
              accessibilityLabel={activeThread.completed ? 'View Character Attunement' : 'Attune Thread and Submit Echoes'}
              accessibilityRole="button"
              onPress={() => {
                if (activeThread.completed) {
                  router.push('/(tabs)/attune');
                } else {
                  router.push(`/completion/${activeThread.id}`);
                }
              }}
            >
              <Text style={styles.actionBtnText}>
                {activeThread.completed ? 'View Character Attunement' : 'Attune Thread / Submit Echoes'}
              </Text>
              <Icon
                name={activeThread.completed ? 'resonera.attune' : 'resonera.echo'}
                size="sm"
                tone={activeThread.completed ? 'success' : 'resonance'}
              />
            </Pressable>
          </View>

          {/* MiniMap Block */}
          <View style={[styles.section, styles.miniMapSection]}>
            <View style={styles.miniMapHeader}>
              <View style={styles.titleRow}>
                <Icon name="world.gateway" size="sm" tone="gateway" />
                <Text style={styles.sectionTitle}>Neighborhood Mini-Map</Text>
              </View>
              <Pressable
                onPress={() => router.push('/(tabs)/map')}
                accessibilityLabel="Expand World Map"
                accessibilityRole="button"
              >
                <Text style={styles.expandText}>Expand Map →</Text>
              </Pressable>
            </View>
            <View style={styles.miniMapVisual}>
              <View style={styles.mapGrid}>
                {/* Simulated Nodes on Mini-map */}
                <View style={[styles.miniNode, styles.nodeActive, { top: '30%', left: '20%' }]}>
                  <Text style={styles.miniEmoji}>🏡</Text>
                </View>
                <View style={styles.miniPath} />
                <View style={[styles.miniNode, styles.nodeBlocked, { top: '50%', left: '60%' }]}>
                  <Text style={styles.miniEmoji}>🗝️</Text>
                </View>
              </View>
              <View style={styles.miniMapLegend}>
                <Text style={styles.legendText}>Active: Valley of Intention</Text>
                <Text style={styles.legendText}>Blocked: Echo Gateway (Requires Synthesis)</Text>
              </View>
            </View>
          </View>

          {/* Today's Threads Section */}
          {!quietHome && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Today's Side Threads</Text>
              {todayThreads.map((thread) => (
                <View key={thread.id} style={styles.threadRow}>
                  <View style={styles.threadRowLeft}>
                    <Icon
                      name={thread.completed ? 'utility.check' : 'resonera.thread'}
                      size="sm"
                      tone={thread.completed ? 'success' : 'muted'}
                    />
                    <View style={styles.threadRowInfo}>
                      <Text style={[styles.threadRowTitle, thread.completed && styles.lineThrough]}>
                        {thread.title}
                      </Text>
                      <Text style={styles.threadRowObjective}>{thread.objective}</Text>
                    </View>
                  </View>
                  <View style={[styles.threadStatusChip, thread.completed ? styles.statusSuccess : styles.statusPending]}>
                    <Text style={styles.statusText}>{thread.completed ? 'Harmonized' : 'Active'}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Recent Chronicle Entries */}
          {!quietHome && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Chronicle Beats</Text>
              {chronicle.slice(0, 2).map((item) => (
                <View key={item.id} style={styles.chronicleBeat}>
                  <View style={styles.beatHeader}>
                    <Text style={styles.beatTitle}>{item.title}</Text>
                    <Text style={styles.beatTime}>{item.timestamp}</Text>
                  </View>
                  <Text style={styles.beatText}>{item.text}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScreenScaffold>

      {/* Persistent Whisper Console Access */}
      <WhisperBar />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: tokens.colors.surface.void,
  },
  content: {
    padding: tokens.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: tokens.spacing.lg,
  },
  gmBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.25)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
  },
  gmBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.md,
  },
  gmBannerEmoji: {
    fontSize: 28,
  },
  gmBannerTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  gmBannerSubtitle: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarCircle: {
    width: 54,
    height: 54,
    borderRadius: tokens.radii.full,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderWidth: 1.5,
    borderColor: tokens.colors.tone.resonance,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 28,
  },
  profileInfo: {
    marginLeft: tokens.spacing.md,
    flex: 1,
  },
  name: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h1,
    fontWeight: 'bold',
  },
  title: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.label,
    fontWeight: '600',
    marginTop: 2,
  },
  role: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  quietToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.colors.surface.panelStrong,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: tokens.radii.md,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
  },
  quietText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    marginLeft: tokens.spacing.xs,
    fontWeight: '500',
  },
  resourcesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: tokens.spacing.md,
    gap: tokens.spacing.xs,
  },
  section: {
    marginBottom: tokens.spacing.lg,
  },
  sectionTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.md,
  },
  activeThreadCard: {
    backgroundColor: 'rgba(30, 24, 42, 0.7)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.25)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
  },
  badgeText: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
    marginLeft: tokens.spacing.xs,
  },
  completeLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(132, 204, 22, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
  },
  completeLabelText: {
    color: tokens.colors.tone.success,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
    marginLeft: tokens.spacing.xs,
  },
  pendingLabel: {
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
  },
  pendingLabelText: {
    color: tokens.colors.tone.warning,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  reviewLabel: {
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
  },
  reviewLabelText: {
    color: tokens.colors.tone.essence,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  threadTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.xs,
  },
  threadObjective: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    marginBottom: tokens.spacing.sm,
  },
  threadWhy: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: tokens.spacing.md,
  },
  nextStepTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.label,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  nextStepText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    marginBottom: tokens.spacing.md,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.tone.resonance,
    borderRadius: tokens.radii.lg,
    paddingVertical: tokens.spacing.sm,
    gap: tokens.spacing.sm,
  },
  actionBtnText: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  miniMapSection: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  miniMapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expandText: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.label,
    fontWeight: '600',
  },
  miniMapVisual: {
    backgroundColor: tokens.colors.surface.void,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
  },
  mapGrid: {
    height: 120,
    position: 'relative',
    backgroundColor: '#0a0812',
    borderRadius: tokens.radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    marginBottom: tokens.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniNode: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: tokens.radii.full,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  nodeActive: {
    backgroundColor: '#1e1b4b',
    borderColor: tokens.colors.tone.growth,
  },
  nodeBlocked: {
    backgroundColor: '#31102f',
    borderColor: tokens.colors.tone.danger,
  },
  miniEmoji: {
    fontSize: 16,
  },
  miniPath: {
    position: 'absolute',
    width: '40%',
    height: 2,
    backgroundColor: 'rgba(239, 68, 68, 0.4)', // blocked red line
    top: '40%',
    left: '30%',
    transform: [{ rotate: '15deg' }],
  },
  miniMapLegend: {
    gap: 4,
  },
  legendText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  threadRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  threadRowInfo: {
    marginLeft: tokens.spacing.md,
    flex: 1,
  },
  threadRowTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: '600',
  },
  threadRowObjective: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  lineThrough: {
    textDecorationLine: 'line-through',
    color: tokens.colors.text.tertiary,
  },
  threadStatusChip: {
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 2,
  },
  statusSuccess: {
    backgroundColor: 'rgba(132, 204, 22, 0.1)',
  },
  statusPending: {
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
  },
  statusText: {
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
    color: tokens.colors.text.primary,
  },
  chronicleBeat: {
    backgroundColor: tokens.colors.surface.panel,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
  },
  beatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  beatTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  beatTime: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
  },
  beatText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    lineHeight: 16,
  },
});
