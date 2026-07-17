import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useActiveThread } from '../../state/hooks';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { Icon } from '../../ui/Icons';

export default function ThreadsScreen() {
  const router = useRouter();
  const { activeThread, todayThreads, completeActiveThreadStep } = useActiveThread();

  return (
    <View style={styles.root}>
      <ScreenScaffold scrollable={true}>
        <View style={styles.content}>
          {/* Active Thread Detailed View */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Current Campaign Thread</Text>

            <View style={styles.activeDetailsCard}>
              <View style={styles.headerRow}>
                <View style={styles.genreBadge}>
                  <Icon name="resonera.thread" size="sm" tone="resonance" />
                  <Text style={styles.genreText}>Civic & Technical Alignment</Text>
                </View>
                <Text style={styles.statusLabel}>
                  {activeThread.status === 'completed' ? 'Harmonized' : activeThread.status === 'under_review' ? 'Under review' : 'In Alignment'}
                </Text>
              </View>

              <Text style={styles.threadTitle}>{activeThread.narrativeTitle}</Text>
              <Text style={styles.threadDesc}>{activeThread.plainObjective}</Text>
              <Text style={styles.whyText}>Why this matters: {activeThread.whyItMatters}</Text>

              {/* Sub-steps Checklist */}
              <View style={styles.stepsContainer}>
                <Text style={styles.stepsTitle}>Preparation Steps Required:</Text>
                {activeThread.steps.map((step) => (
                  <Pressable
                    key={step.id}
                    style={styles.stepRow}
                    accessibilityLabel={`Step: ${step.label}. ${step.completed ? 'Completed' : 'Tap to complete'}`}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: step.completed }}
                    onPress={() => {
                      if (!step.completed) {
                        completeActiveThreadStep(step.id);
                      }
                    }}
                  >
                    <Icon
                      name={step.completed ? 'utility.check' : 'resonera.thread'}
                      size="sm"
                      tone={step.completed ? 'success' : 'muted'}
                    />
                    <Text style={[styles.stepText, step.completed && styles.lineThrough]}>
                      {step.label}
                    </Text>
                    {!step.completed && (
                      <View style={styles.tapToComplete}>
                        <Text style={styles.tapToCompleteText}>Tap to Complete</Text>
                      </View>
                    )}
                  </Pressable>
                ))}
              </View>

              {/* Expected Proof Card */}
              <View style={styles.proofCard}>
                <Icon name="resonera.echo" size="sm" tone="muted" />
                <View style={styles.proofInfo}>
                  <Text style={styles.proofTitle}>Expected Echo Offering (Proof):</Text>
                  <Text style={styles.proofText}>
                    Markdown synthesis of findings + source codebase repository link.
                  </Text>
                </View>
              </View>

              {/* Reward Preview */}
              <View style={styles.rewardsBox}>
                <Text style={styles.rewardsTitle}>Reward Payoffs upon Harmonization:</Text>
                <View style={styles.rewardsRow}>
                  <View style={styles.rewardItem}>
                    <Text style={styles.rewardVal}>+150</Text>
                    <Text style={styles.rewardLabel}>Harmonics</Text>
                  </View>
                  <View style={styles.rewardItem}>
                    <Text style={styles.rewardVal}>+25</Text>
                    <Text style={styles.rewardLabel}>Insight</Text>
                  </View>
                  <View style={styles.rewardItem}>
                    <Text style={styles.rewardVal}>+15</Text>
                    <Text style={styles.rewardLabel}>Resonance</Text>
                  </View>
                </View>
              </View>

              {/* Action CTA */}
              <Pressable
                style={[
                  styles.ctaButton,
                  activeThread.completed && { backgroundColor: tokens.colors.surface.panelStrong },
                ]}
                accessibilityLabel={activeThread.completed ? 'View Character Attunement' : 'Prepare and Submit Echoes'}
                accessibilityRole="button"
                onPress={() => {
                  if (activeThread.completed) {
                    router.push('/(tabs)/attune');
                  } else {
                    router.push(`/completion/${activeThread.id}`);
                  }
                }}
              >
                <Text style={styles.ctaText}>
                  {activeThread.completed ? 'Harmonized! View Growth Tree' : 'Prepare and Submit Echoes'}
                </Text>
                <Icon
                  name={activeThread.completed ? 'resonera.attune' : 'utility.check'}
                  size="sm"
                  tone={activeThread.completed ? 'success' : 'resonance'}
                />
              </Pressable>
            </View>
          </View>

          {/* Today's Threads Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Daily Personal Threads</Text>
            {todayThreads.map((thread) => (
              <View key={thread.id} style={styles.todayCard}>
                <View style={styles.todayCardHeader}>
                  <View style={styles.todayTitleRow}>
                    <Icon
                      name={thread.completed ? 'utility.check' : 'resonera.thread'}
                      size="sm"
                      tone={thread.completed ? 'success' : 'muted'}
                    />
                    <Text style={[styles.todayTitle, thread.completed && styles.lineThrough]}>
                      {thread.title}
                    </Text>
                  </View>
                  <View style={[styles.badgeTiny, thread.completed ? styles.badgeSuccess : styles.badgeActive]}>
                    <Text style={styles.badgeTinyText}>{thread.completed ? 'Done' : 'Active'}</Text>
                  </View>
                </View>
                <Text style={styles.todayDesc}>{thread.objective}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScreenScaffold>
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
  section: {
    marginBottom: tokens.spacing.lg,
  },
  sectionTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.md,
  },
  activeDetailsCard: {
    backgroundColor: 'rgba(30, 24, 42, 0.7)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.25)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.md,
  },
  genreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
    gap: 4,
  },
  genreText: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  statusLabel: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  threadTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h1,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.xs,
  },
  threadDesc: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    lineHeight: 20,
    marginBottom: tokens.spacing.sm,
  },
  whyText: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontStyle: 'italic',
    lineHeight: 16,
    marginBottom: tokens.spacing.md,
  },
  stepsContainer: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
  },
  stepsTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: tokens.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.03)',
  },
  stepText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    marginLeft: tokens.spacing.md,
    flex: 1,
  },
  lineThrough: {
    textDecorationLine: 'line-through',
    color: tokens.colors.text.tertiary,
  },
  tapToComplete: {
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
  },
  tapToCompleteText: {
    color: tokens.colors.tone.resonance,
    fontSize: 10,
    fontWeight: 'bold',
  },
  proofCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: tokens.colors.surface.archive,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.md,
    gap: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  proofInfo: {
    flex: 1,
  },
  proofTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.label,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  proofText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    lineHeight: 16,
  },
  rewardsBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  rewardsTitle: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.sm,
  },
  rewardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  rewardItem: {
    alignItems: 'center',
  },
  rewardVal: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
  },
  rewardLabel: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.tone.resonance,
    borderRadius: tokens.radii.lg,
    paddingVertical: tokens.spacing.md,
    gap: tokens.spacing.md,
  },
  ctaText: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  todayCard: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  todayCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  todayTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
  },
  todayTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: '600',
  },
  badgeTiny: {
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 1,
  },
  badgeSuccess: {
    backgroundColor: 'rgba(132, 204, 22, 0.1)',
  },
  badgeActive: {
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
  },
  badgeTinyText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: tokens.colors.text.primary,
  },
  todayDesc: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    marginLeft: tokens.spacing.xl,
  },
});
