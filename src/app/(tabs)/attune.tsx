import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Alert, Platform } from 'react-native';
import { usePlayerAttunement } from '../../state/hooks';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { ResonanceMeter } from '../../ui/ResonanceMeter';
import { Icon } from '../../ui/Icons';

export default function AttuneScreen() {
  const { player, resources } = usePlayerAttunement();
  const [selectedSkill, setSelectedSkill] = useState<string>('focus');
  const [unlockedNodes, setUnlockedNodes] = useState<Record<string, boolean>>({
    root: true,
    emp_1: true,
    foc_1: true,
    wis_1: false,
    crt_1: false,
  });

  const skillInfoMap: Record<string, { title: string; desc: string; source: string; attribute: string }> = {
    root: { title: 'Luminous Weaver', desc: 'Core attunement. Increases affinity with all collaboration flows.', source: 'Unlocked at onboarding', attribute: 'roots' },
    empathy: { title: 'Collective Harmony', desc: 'Senses team bottlenecks and suggests supportive handoffs.', source: 'Acquired by completing "Anchor Daily Intentions"', attribute: 'empathy' },
    focus: { title: 'Deep Crystalline Flow', desc: 'Blocks notification noise and stabilizes momentum during complex coding sessions.', source: 'Acquired by completed steps in "Aligning the Luminous Whispers"', attribute: 'focus' },
    wisdom: { title: 'Pattern Scribing', desc: 'Auto-generates clean technical diagrams from plain language.', source: 'Requires Focus Level 17 (Prerequisite locked)', attribute: 'wisdom' },
    courage: { title: 'Civic Proponent', desc: 'Allows proposing major structural changes to the shared civic common.', source: 'Requires completing 2 gateway encounters', attribute: 'courage' },
  };

  const handleRespec = () => {
    // Platform-safe confirmation helper using React Native Alert
    if (Platform.OS === 'web') {
      const confirmRespec = window.confirm('Are you sure you want to respec your attunement nodes? This returns all allocated harmony points.');
      if (confirmRespec) {
        setUnlockedNodes({
          root: true,
          emp_1: false,
          foc_1: false,
          wis_1: false,
          crt_1: false,
        });
        window.alert('Your attunement nodes have been successfully returned to source essence.');
      }
    } else {
      Alert.alert(
        'Confirm Respec',
        'Are you sure you want to respec your attunement nodes? This returns all allocated harmony points.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Respec',
            onPress: () => {
              setUnlockedNodes({
                root: true,
                emp_1: false,
                foc_1: false,
                wis_1: false,
                crt_1: false,
              });
              Alert.alert('Respec Successful', 'Your attunement nodes have been successfully returned to source essence.');
            },
          },
        ]
      );
    }
  };

  return (
    <View style={styles.root}>
      <ScreenScaffold scrollable={true}>
        <View style={styles.content}>
          {/* Character Sheet Overview */}
          <View style={styles.profileBox}>
            <View style={styles.avatarLarge}>
              <Text style={styles.avatarText}>{player.avatar}</Text>
            </View>
            <Text style={styles.name}>{player.name}</Text>
            <Text style={styles.title}>{player.title}</Text>
            <Text style={styles.endeavor}>Endeavor: "Resonera Technical Foundation"</Text>

            <View style={styles.meterContainer}>
              <ResonanceMeter value={resources.resonance} max={100} title="Harmony Attunement Level" />
            </View>
          </View>

          {/* Core Attributes Panel */}
          <Text style={styles.sectionTitle}>Aligned Core Attributes</Text>
          <View style={styles.attributesGrid}>
            {Object.entries(player.attributes).map(([attr, val]) => (
              <Pressable
                key={attr}
                style={[
                  styles.attributeCard,
                  selectedSkill === attr && { borderColor: tokens.colors.tone.resonance },
                ]}
                accessibilityLabel={`Attribute ${attr.toUpperCase()}: value ${val}`}
                accessibilityRole="button"
                onPress={() => setSelectedSkill(attr)}
              >
                <Text style={styles.attrName}>{attr.toUpperCase()}</Text>
                <Text style={styles.attrVal}>{val}</Text>
              </Pressable>
            ))}
          </View>

          {/* Attunement Tree */}
          <Text style={styles.sectionTitle}>Luminous Attunement Tree</Text>
          <View style={styles.treeContainer}>
            <Text style={styles.treeSub}>Tap nodes to allocate alignment or inspect prerequisites</Text>

            <View style={styles.treeVisual}>
              {/* Branch 1: Empathy path */}
              <View style={styles.treeRow}>
                <Pressable
                  style={[
                    styles.treeNode,
                    unlockedNodes.emp_1 ? styles.nodeUnlocked : styles.nodeLocked,
                    selectedSkill === 'empathy' && styles.nodeSelected,
                  ]}
                  accessibilityLabel="Harmony empathy node"
                  accessibilityRole="button"
                  onPress={() => {
                    setSelectedSkill('empathy');
                    if (!unlockedNodes.emp_1) {
                      setUnlockedNodes({ ...unlockedNodes, emp_1: true });
                    }
                  }}
                >
                  <Icon name="world.companion" size="sm" tone={unlockedNodes.emp_1 ? 'success' : 'muted'} />
                  <Text style={styles.nodeLabel}>Harmony</Text>
                </Pressable>

                <View style={styles.treeConnectorVertical} />

                {/* Branch 2: Center/Root */}
                <Pressable
                  style={[
                    styles.treeNode,
                    styles.nodeUnlocked,
                    selectedSkill === 'root' && styles.nodeSelected,
                  ]}
                  accessibilityLabel="Root Weaver node"
                  accessibilityRole="button"
                  onPress={() => setSelectedSkill('root')}
                >
                  <Icon name="resonera.resonance" size="sm" tone="resonance" />
                  <Text style={styles.nodeLabel}>Weaver (Root)</Text>
                </Pressable>

                <View style={styles.treeConnectorVertical} />

                {/* Branch 3: Focus path */}
                <Pressable
                  style={[
                    styles.treeNode,
                    unlockedNodes.foc_1 ? styles.nodeUnlocked : styles.nodeLocked,
                    selectedSkill === 'focus' && styles.nodeSelected,
                  ]}
                  accessibilityLabel="Deep focus node"
                  accessibilityRole="button"
                  onPress={() => {
                    setSelectedSkill('focus');
                    if (!unlockedNodes.foc_1) {
                      setUnlockedNodes({ ...unlockedNodes, foc_1: true });
                    }
                  }}
                >
                  <Icon name="resonera.thread" size="sm" tone={unlockedNodes.foc_1 ? 'essence' : 'muted'} />
                  <Text style={styles.nodeLabel}>Focus</Text>
                </Pressable>
              </View>

              <View style={styles.treeRowSpacer} />

              {/* Deeper Tier: Locked nodes */}
              <View style={styles.treeRow}>
                <Pressable
                  style={[
                    styles.treeNode,
                    unlockedNodes.wis_1 ? styles.nodeUnlocked : styles.nodeLocked,
                    selectedSkill === 'wisdom' && styles.nodeSelected,
                  ]}
                  onPress={() => {
                    setSelectedSkill('wisdom');
                  }}
                >
                  <Icon name="world.archive" size="sm" tone="muted" />
                  <Text style={styles.nodeLabel}>Scribing</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.treeNode,
                    unlockedNodes.crt_1 ? styles.nodeUnlocked : styles.nodeLocked,
                    selectedSkill === 'courage' && styles.nodeSelected,
                  ]}
                  onPress={() => {
                    setSelectedSkill('courage');
                  }}
                >
                  <Icon name="world.gateway" size="sm" tone="muted" />
                  <Text style={styles.nodeLabel}>Proponent</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Node Detail Inspector */}
          {selectedSkill && skillInfoMap[selectedSkill] && (
            <View style={styles.detailCard}>
              <Text style={styles.detailSkillName}>{skillInfoMap[selectedSkill].title}</Text>
              <Text style={styles.detailSkillAttr}>AFFECTS ATTRIBUTE: {skillInfoMap[selectedSkill].attribute.toUpperCase()}</Text>
              <Text style={styles.detailSkillDesc}>{skillInfoMap[selectedSkill].desc}</Text>
              <View style={styles.divider} />
              <Text style={styles.detailSkillEvidence}>PROVENANCE EVIDENCE: {skillInfoMap[selectedSkill].source}</Text>
            </View>
          )}

          {/* Respec Button */}
          <Pressable
            style={styles.respecBtn}
            accessibilityLabel="Perform Attunement Respec (Reset Nodes)"
            accessibilityRole="button"
            onPress={handleRespec}
          >
            <Icon name="utility.close" size="sm" tone="danger" />
            <Text style={styles.respecText}>Perform Attunement Respec (Reset Nodes)</Text>
          </Pressable>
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
  profileBox: {
    alignItems: 'center',
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    marginBottom: tokens.spacing.lg,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: tokens.radii.full,
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    borderWidth: 2,
    borderColor: tokens.colors.tone.resonance,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: tokens.spacing.md,
  },
  avatarText: {
    fontSize: 40,
  },
  name: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.display,
    fontWeight: 'bold',
  },
  title: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
    marginTop: 4,
  },
  endeavor: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.label,
    marginTop: 2,
  },
  meterContainer: {
    width: '100%',
    marginTop: tokens.spacing.md,
  },
  sectionTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginVertical: tokens.spacing.md,
  },
  attributesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.sm,
    marginBottom: tokens.spacing.md,
  },
  attributeCard: {
    flex: 1,
    minWidth: '28%',
    backgroundColor: tokens.colors.surface.panel,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.sm,
    alignItems: 'center',
  },
  attrName: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  attrVal: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h1,
    fontWeight: 'bold',
    marginTop: 4,
  },
  treeContainer: {
    backgroundColor: '#07050a',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.1)',
    marginBottom: tokens.spacing.md,
  },
  treeSub: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    textAlign: 'center',
    marginBottom: tokens.spacing.lg,
  },
  treeVisual: {
    alignItems: 'center',
    paddingVertical: tokens.spacing.md,
  },
  treeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: tokens.spacing.xl,
    width: '100%',
  },
  treeRowSpacer: {
    height: tokens.spacing.lg,
  },
  treeConnectorVertical: {
    width: 2,
    height: 12,
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
  },
  treeNode: {
    width: 76,
    height: 76,
    borderRadius: tokens.radii.full,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    padding: tokens.spacing.xs,
  },
  nodeUnlocked: {
    backgroundColor: '#1b1429',
    borderColor: tokens.colors.tone.resonance,
  },
  nodeLocked: {
    backgroundColor: '#0a0812',
    borderColor: 'rgba(255,255,255,0.05)',
  },
  nodeSelected: {
    borderColor: '#ffffff',
    borderWidth: 2,
  },
  nodeLabel: {
    color: tokens.colors.text.secondary,
    fontSize: 9,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  detailCard: {
    backgroundColor: 'rgba(30, 24, 42, 0.7)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.25)',
    marginBottom: tokens.spacing.md,
  },
  detailSkillName: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
  },
  detailSkillAttr: {
    color: tokens.colors.tone.resonance,
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 2,
  },
  detailSkillDesc: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    lineHeight: 18,
    marginTop: tokens.spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: tokens.spacing.sm,
  },
  detailSkillEvidence: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontStyle: 'italic',
  },
  respecBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderRadius: tokens.radii.lg,
    paddingVertical: tokens.spacing.md,
    gap: tokens.spacing.sm,
  },
  respecText: {
    color: tokens.colors.tone.danger,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
});
