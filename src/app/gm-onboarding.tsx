import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore, MapNode, ThreadStep } from '../state/store';
import { tokens } from '../ui/tokens';
import { ScreenScaffold } from '../ui/ScreenScaffold';
import { Icon } from '../ui/Icons';

interface QuestPreview {
  realm: string;
  narrativeTitle: string;
  plainObjective: string;
  whyItMatters: string;
  steps: ThreadStep[];
  partyRoles: string[];
  nodes: MapNode[];
}

export default function GameMasterOnboardingScreen() {
  const router = useRouter();
  const [goalText, setGoalText] = useState('');
  const [preview, setPreview] = useState<QuestPreview | null>(null);
  const [viewMode, setViewMode] = useState<'quest' | 'project'>('quest'); // Quest vs Project View

  const handleGenerate = () => {
    if (!goalText.trim()) {
      if (Platform.OS === 'web') {
        window.alert('Please enter a real-world project goal first.');
      } else {
        Alert.alert('Empty Goal', 'Please enter a real-world project goal first.');
      }
      return;
    }

    // Generate the canonical "The Satchel of Forethought" quest preview aligning with their goal
    const generatedPreview: QuestPreview = {
      realm: 'The Satchel of Forethought',
      narrativeTitle: 'Teach the Satchel the Law of Reach',
      plainObjective: `Write the inventory interaction specification for: "${goalText}"`,
      whyItMatters: 'Establishes the fundamental grid and handoff protocols for items in the backpack game.',
      steps: [
        { id: 'satchel_step_1', label: 'Define standard backpack grid coordinates and volume restrictions', completed: false },
        { id: 'satchel_step_2', label: 'Map drag-and-drop item event handlers for inventory UI', completed: false },
        { id: 'satchel_step_3', label: 'Draft final technical interaction specification document', completed: false },
      ],
      partyRoles: ['Glyphkeeper', 'Runesmith', 'Dungeonwright', 'Echo Binder', 'Oracle Keeper'],
      nodes: [
        { id: 'node_satchel_1', name: 'Chamber of First Reach', type: 'sanctuary', status: 'unlocked', x: 15, y: 80, description: 'Where the inventory interaction rules are first conceived.' },
        { id: 'node_satchel_2', name: 'Brass Lattice', type: 'node', status: 'locked', x: 35, y: 65, description: 'An intricate grid defining dimensions and volume limits.' },
        { id: 'node_satchel_3', name: 'Hand Beyond the Wall', type: 'gateway', status: 'locked', x: 55, y: 50, description: 'Interface gateway coordinating drag-and-drop actions.' },
        { id: 'node_satchel_4', name: 'Oracle Pocket', type: 'node', status: 'locked', x: 70, y: 35, description: 'Deep spatial inventory buffer containing hidden slots.' },
        { id: 'node_satchel_5', name: 'Maw Below', type: 'sanctuary', status: 'locked', x: 90, y: 20, description: 'Locus where unused and discarded items return to raw source.' },
      ],
    };

    setPreview(generatedPreview);
  };

  const handleEnterQuest = () => {
    if (!preview) return;

    // Mutate the Zustand store to load this Quest/Project state!
    useStore.setState({
      activeThread: {
        id: 'thread_satchel_001',
        narrativeTitle: preview.narrativeTitle,
        plainObjective: preview.plainObjective,
        whyItMatters: preview.whyItMatters,
        nextStep: preview.steps[0].label,
        steps: preview.steps,
        completed: false,
        status: 'active',
      },
      mapNodes: preview.nodes,
      // Add onboarding beat to Chronicle
      chronicle: [
        {
          id: `chr_gm_${Date.now()}`,
          title: 'Satchel of Forethought Commenced',
          text: `Game Master Mode initiated. Goal: "${goalText}". Aligned roles: ${preview.partyRoles.join(', ')}.`,
          timestamp: 'Just now',
          tone: 'resonance',
        },
        ...useStore.getState().chronicle,
      ],
    });

    if (Platform.OS === 'web') {
      window.alert('Game Master Quest successfully activated! The vellum scroll has unfurled on your Living Map.');
    } else {
      Alert.alert('Quest Activated', 'Game Master Quest successfully activated! The vellum scroll has unfurled on your Living Map.');
    }
    router.replace('/(tabs)/home');
  };

  const handleRevise = () => {
    setPreview(null);
  };

  return (
    <View style={styles.root}>
      <ScreenScaffold scrollable={true}>
        <View style={styles.content}>
          <Text style={styles.headerTitle}>🧙‍♂️ Game Master Mode</Text>
          <Text style={styles.headerSubtitle}>Vellum-Scroll Campaign Onboarding</Text>

          {!preview ? (
            <View style={styles.formContainer}>
              {/* Empty room state prompt */}
              <View style={styles.emptyPrompt}>
                <Text style={styles.emptyEmoji}>📜</Text>
                <Text style={styles.emptyTitle}>The Vellum Loom is Quiet</Text>
                <Text style={styles.emptyText}>
                  As a Game Master, you guide the narrative and align real-world progress with the mystical instrument's paths.
                </Text>
              </View>

              {/* Goal Entry Form */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Enter your Real-World Goal / Project Spec</Text>
                <TextInput
                  style={styles.textInput}
                  value={goalText}
                  onChangeText={setGoalText}
                  placeholder="e.g., Write the inventory interaction specs for our backpack game..."
                  placeholderTextColor={tokens.colors.text.tertiary}
                  multiline={true}
                  numberOfLines={3}
                  {...Platform.select({
                    web: { outlineStyle: 'none' },
                    default: {},
                  }) as any}
                />
              </View>

              <Pressable
                style={styles.generateBtn}
                accessibilityLabel="Generate Quest Preview"
                accessibilityRole="button"
                onPress={handleGenerate}
              >
                <Icon name="resonera.attune" size="sm" tone="resonance" />
                <Text style={styles.btnText}>Unfurl Quest & Generate Spec</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.previewContainer}>
              {/* GM Out-Of-Character Rule Box */}
              <View style={styles.gmRuleBox}>
                <Text style={styles.gmRuleTitle}>⚠️ THE GAME MASTER RULE (Out-Of-Character)</Text>
                <Text style={styles.gmRuleText}>
                  Remember: As the GM, you are running this quest out-of-character. You translate real technical tasks into mystical threads, assigning roles and tracking alignment while maintaining high developer velocity.
                </Text>
              </View>

              {/* Toggle Plain vs Narrative View */}
              <View style={styles.toggleRow}>
                <Pressable
                  style={[styles.toggleTab, viewMode === 'quest' && styles.toggleTabActive]}
                  onPress={() => setViewMode('quest')}
                >
                  <Icon name="world.companion" size="xs" tone={viewMode === 'quest' ? 'resonance' : 'muted'} />
                  <Text style={[styles.toggleTabText, viewMode === 'quest' && styles.toggleTabTextActive]}>
                    Quest View (Narrative)
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.toggleTab, viewMode === 'project' && styles.toggleTabActive]}
                  onPress={() => setViewMode('project')}
                >
                  <Icon name="utility.info" size="xs" tone={viewMode === 'project' ? 'resonance' : 'muted'} />
                  <Text style={[styles.toggleTabText, viewMode === 'project' && styles.toggleTabTextActive]}>
                    Project View (Plain Spec)
                  </Text>
                </Pressable>
              </View>

              {viewMode === 'quest' ? (
                /* Quest View (Narrative & Immersive Lore) */
                <View style={styles.card}>
                  <Text style={styles.sectionLabel}>LORE REALM</Text>
                  <Text style={styles.realmName}>{preview.realm}</Text>

                  <Text style={styles.sectionLabel}>NARRATIVE ENDEAVOR</Text>
                  <Text style={styles.questTitle}>{preview.narrativeTitle}</Text>

                  <View style={styles.rolesSection}>
                    <Text style={styles.sectionLabel}>PARTY ROLES ASSIGNED</Text>
                    <View style={styles.rolesRow}>
                      {preview.partyRoles.map((role, idx) => (
                        <View key={idx} style={styles.roleChip}>
                          <Text style={styles.roleText}>{role}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <Text style={styles.sectionLabel}>NARRATIVE MAP PATH</Text>
                  <View style={styles.pathFlow}>
                    {preview.nodes.map((n, idx) => (
                      <React.Fragment key={n.id}>
                        <View style={styles.pathNode}>
                          <Text style={styles.pathNodeName}>{n.name}</Text>
                          <Text style={styles.pathNodeDesc} numberOfLines={1}>{n.description}</Text>
                        </View>
                        {idx < preview.nodes.length - 1 && (
                          <View style={styles.pathArrow}>
                            <Text style={styles.arrowChar}>↓</Text>
                          </View>
                        )}
                      </React.Fragment>
                    ))}
                  </View>
                </View>
              ) : (
                /* Project View (Plain specs and Technical nodes) */
                <View style={styles.card}>
                  <Text style={styles.sectionLabel}>TECHNICAL SPECIFICATION</Text>
                  <Text style={styles.projectObjective}>{preview.plainObjective}</Text>
                  <Text style={styles.projectWhy}>Why: {preview.whyItMatters}</Text>

                  <Text style={styles.sectionLabel}>CHECKLIST REQUIREMENTS</Text>
                  <View style={styles.specSteps}>
                    {preview.steps.map((step, idx) => (
                      <View key={step.id} style={styles.specStepRow}>
                        <Text style={styles.specStepIdx}>0{idx + 1}.</Text>
                        <Text style={styles.specStepLabel}>{step.label}</Text>
                      </View>
                    ))}
                  </View>

                  <Text style={styles.sectionLabel}>TECHNICAL NODES GRAPH</Text>
                  <View style={styles.techNodesGrid}>
                    {preview.nodes.map((n) => (
                      <View key={n.id} style={styles.techNodeRow}>
                        <Text style={styles.techNodeTitle}>{n.name} ({n.type.toUpperCase()})</Text>
                        <Text style={styles.techNodeDesc}>{n.description}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {/* Action buttons */}
              <View style={styles.actionBlock}>
                <Pressable
                  style={styles.submitBtn}
                  accessibilityLabel="Confirm and Enter Quest"
                  accessibilityRole="button"
                  onPress={handleEnterQuest}
                >
                  <Icon name="utility.check" size="sm" tone="resonance" />
                  <Text style={styles.submitBtnText}>Enter Quest</Text>
                </Pressable>

                <View style={styles.dualRow}>
                  <Pressable
                    style={styles.secondaryBtn}
                    accessibilityLabel="Revise Quest inputs"
                    accessibilityRole="button"
                    onPress={handleRevise}
                  >
                    <Icon name="utility.close" size="sm" tone="danger" />
                    <Text style={styles.secondaryBtnText}>Revise Quest</Text>
                  </Pressable>
                  <Pressable
                    style={styles.secondaryBtn}
                    accessibilityLabel="Toggle Plain View"
                    accessibilityRole="button"
                    onPress={() => setViewMode(viewMode === 'quest' ? 'project' : 'quest')}
                  >
                    <Icon name="utility.info" size="sm" tone="muted" />
                    <Text style={styles.secondaryBtnText}>Plain View</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScreenScaffold>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: tokens.colors.surface.night,
  },
  content: {
    padding: tokens.spacing.md,
  },
  headerTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.display,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.body,
    marginTop: 4,
    marginBottom: tokens.spacing.lg,
  },
  formContainer: {
    gap: tokens.spacing.md,
  },
  emptyPrompt: {
    alignItems: 'center',
    backgroundColor: tokens.colors.surface.panel,
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
    marginVertical: tokens.spacing.md,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginTop: tokens.spacing.sm,
  },
  emptyText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: tokens.spacing.xs,
  },
  inputGroup: {
    marginBottom: tokens.spacing.md,
  },
  label: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: '600',
    marginBottom: tokens.spacing.xs,
  },
  textInput: {
    backgroundColor: tokens.colors.surface.void,
    color: tokens.colors.text.primary,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    fontSize: tokens.typography.sizes.body,
    height: 100,
    textAlignVertical: 'top',
  },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.tone.resonance,
    borderRadius: tokens.radii.lg,
    paddingVertical: tokens.spacing.md,
    gap: tokens.spacing.sm,
  },
  btnText: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  previewContainer: {
    gap: tokens.spacing.md,
  },
  gmRuleBox: {
    backgroundColor: 'rgba(251, 191, 36, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.25)',
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
  },
  gmRuleTitle: {
    color: tokens.colors.tone.warning,
    fontSize: tokens.typography.sizes.label,
    fontWeight: 'bold',
  },
  gmRuleText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    lineHeight: 16,
    marginTop: 4,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: tokens.colors.surface.void,
    borderRadius: tokens.radii.lg,
    padding: 4,
    gap: 4,
  },
  toggleTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: tokens.spacing.sm,
    gap: tokens.spacing.xs,
    borderRadius: tokens.radii.md,
  },
  toggleTabActive: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  toggleTabText: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  toggleTabTextActive: {
    color: tokens.colors.text.primary,
  },
  card: {
    backgroundColor: 'rgba(30, 24, 42, 0.5)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.15)',
  },
  sectionLabel: {
    color: tokens.colors.text.tertiary,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginTop: tokens.spacing.md,
    marginBottom: 4,
  },
  realmName: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
  },
  questTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.display,
    fontWeight: 'bold',
  },
  rolesSection: {
    marginTop: tokens.spacing.sm,
  },
  rolesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.xs,
    marginTop: 4,
  },
  roleChip: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    borderRadius: tokens.radii.md,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 4,
  },
  roleText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: '500',
  },
  pathFlow: {
    gap: 4,
    marginTop: 8,
  },
  pathNode: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.02)',
  },
  pathNodeName: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  pathNodeDesc: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  pathArrow: {
    alignItems: 'center',
    marginVertical: 2,
  },
  arrowChar: {
    color: tokens.colors.tone.resonance,
    fontWeight: 'bold',
    fontSize: 14,
  },
  projectObjective: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h1,
    fontWeight: 'bold',
  },
  projectWhy: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    fontStyle: 'italic',
    marginTop: 4,
  },
  specSteps: {
    gap: tokens.spacing.sm,
    backgroundColor: tokens.colors.surface.void,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.02)',
  },
  specStepRow: {
    flexDirection: 'row',
    gap: tokens.spacing.sm,
  },
  specStepIdx: {
    color: tokens.colors.tone.resonance,
    fontWeight: 'bold',
    fontSize: tokens.typography.sizes.body,
  },
  specStepLabel: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    flex: 1,
  },
  techNodesGrid: {
    gap: tokens.spacing.sm,
  },
  techNodeRow: {
    borderLeftWidth: 2,
    borderColor: tokens.colors.tone.resonance,
    paddingLeft: tokens.spacing.md,
    marginVertical: 2,
  },
  techNodeTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: '600',
  },
  techNodeDesc: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  actionBlock: {
    gap: tokens.spacing.md,
    marginTop: tokens.spacing.md,
    paddingBottom: 40,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.tone.resonance,
    borderRadius: tokens.radii.lg,
    paddingVertical: tokens.spacing.md,
    gap: tokens.spacing.sm,
  },
  submitBtnText: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  dualRow: {
    flexDirection: 'row',
    gap: tokens.spacing.md,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.surface.panelStrong,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: tokens.radii.lg,
    paddingVertical: tokens.spacing.md,
    gap: tokens.spacing.sm,
  },
  secondaryBtnText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
});
