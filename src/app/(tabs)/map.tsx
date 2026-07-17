import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import Svg, { Path, Circle, G, Line, Rect } from 'react-native-svg';
import { useStore } from '../../state/store';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { Icon } from '../../ui/Icons';

export default function MapScreen() {
  const { mapNodes, activeThread, showPlainGraph, togglePlainGraph } = useStore();
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('node_2');

  const selectedNode = mapNodes.find((n) => n.id === selectedNodeId) || mapNodes[0];

  // Calculate region progress
  const completedCount = mapNodes.filter((n) => n.status === 'completed').length;
  const progressPercent = Math.round((completedCount / mapNodes.length) * 100);

  return (
    <View style={styles.root}>
      <ScreenScaffold scrollable={true}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.regionTitle}>Realm: Whispering Woods</Text>
              <Text style={styles.regionDesc}>The primary workstream region of Cami's alignment journey.</Text>
            </View>
            <Pressable style={styles.toggleBtn} onPress={togglePlainGraph}>
              <Icon
                name={showPlainGraph ? 'world.companion' : 'world.archive'}
                size="sm"
                tone="resonance"
              />
              <Text style={styles.toggleText}>
                {showPlainGraph ? 'Resonera View' : 'Technical Graph'}
              </Text>
            </Pressable>
          </View>

          {/* Region Progress */}
          <View style={styles.progressBox}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Region Harmonization Progress</Text>
              <Text style={styles.progressVal}>{progressPercent}%</Text>
            </View>
            <View style={styles.progressBarTrack}>
              <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
            </View>
          </View>

          {/* Map Area */}
          <View style={styles.mapContainer}>
            <Text style={styles.canvasHelp}>Pannable World Canvas (SVG Grid)</Text>
            <View style={styles.svgWrapper}>
              <Svg width="100%" height="220" viewBox="0 0 100 100" style={styles.svg}>
                {/* Connectors / Paths */}
                {!showPlainGraph ? (
                  <>
                    {/* Living paths (curly filaments) */}
                    <Path
                      d="M20 70 Q 32 50, 45 50"
                      stroke={mapNodes[1]?.status === 'completed' ? tokens.colors.tone.success : tokens.colors.tone.resonance}
                      strokeWidth="1.5"
                      fill="none"
                      strokeDasharray={mapNodes[1]?.status === 'locked' ? '2 2' : undefined}
                    />
                    <Path
                      d="M45 50 Q 60 40, 75 35"
                      stroke={tokens.colors.tone.danger} // locked red path
                      strokeWidth="1.5"
                      fill="none"
                      strokeDasharray="2 2"
                    />
                    <Path
                      d="M20 70 Q 25 50, 30 30"
                      stroke={tokens.colors.tone.essence}
                      strokeWidth="1"
                      fill="none"
                    />
                  </>
                ) : (
                  <>
                    {/* Plain/Technical flowchart connections (straight arrows) */}
                    <Line
                      x1="20"
                      y1="70"
                      x2="45"
                      y2="50"
                      stroke={tokens.colors.text.secondary}
                      strokeWidth="1"
                    />
                    <Line
                      x1="45"
                      y1="50"
                      x2="75"
                      y2="35"
                      stroke={tokens.colors.text.tertiary}
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                    <Line
                      x1="20"
                      y1="70"
                      x2="30"
                      y2="30"
                      stroke={tokens.colors.text.secondary}
                      strokeWidth="0.8"
                    />
                  </>
                )}

                {/* Nodes rendering */}
                {mapNodes.map((node) => {
                  const isSelected = node.id === selectedNodeId;

                  // Define node color
                  let strokeColor = tokens.colors.text.secondary;
                  let fillColor = tokens.colors.surface.panelStrong;

                  if (node.status === 'completed') {
                    strokeColor = tokens.colors.tone.success;
                    fillColor = 'rgba(132, 204, 22, 0.2)';
                  } else if (node.status === 'unlocked') {
                    strokeColor = tokens.colors.tone.resonance;
                    fillColor = 'rgba(168, 85, 247, 0.2)';
                  } else {
                    strokeColor = tokens.colors.text.tertiary;
                    fillColor = '#15101a';
                  }

                  if (isSelected) {
                    strokeColor = '#ffffff';
                  }

                  return (
                    <G key={node.id} onPress={() => setSelectedNodeId(node.id)}>
                      {/* Interactive click overlay for Svg on Web and Native */}
                      <Circle
                        cx={node.x}
                        cy={node.y}
                        r="8"
                        fill="transparent"
                      />
                      {/* Visual Node */}
                      {showPlainGraph ? (
                        // Sleek tech box for Technical Graph Mode
                        <Rect
                          x={node.x - 6}
                          y={node.y - 4}
                          width="12"
                          height="8"
                          rx="1"
                          fill={fillColor}
                          stroke={strokeColor}
                          strokeWidth={isSelected ? '1.5' : '0.8'}
                        />
                      ) : (
                        // Magical instrument circular node
                        <Circle
                          cx={node.x}
                          cy={node.y}
                          r={isSelected ? '6' : '5'}
                          fill={fillColor}
                          stroke={strokeColor}
                          strokeWidth={isSelected ? '2' : '1.2'}
                        />
                      )}
                      {/* Node Text Indicator */}
                      <Circle
                        cx={node.x}
                        cy={node.y}
                        r="2"
                        fill={node.status === 'completed' ? tokens.colors.tone.success : tokens.colors.text.secondary}
                        opacity={0.8}
                      />
                    </G>
                  );
                })}
              </Svg>
            </View>

            {/* Legend & Filter Controls */}
            <View style={styles.legendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: tokens.colors.tone.success }]} />
                <Text style={styles.legendLabel}>Harmonized</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: tokens.colors.tone.resonance }]} />
                <Text style={styles.legendLabel}>Unlocked</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: tokens.colors.text.tertiary }]} />
                <Text style={styles.legendLabel}>Silent (Locked)</Text>
              </View>
            </View>
          </View>

          {/* Selected Node Details */}
          {selectedNode && (
            <View style={styles.detailsCard}>
              <View style={styles.cardHeader}>
                <View style={styles.nodeTypeRow}>
                  <Icon
                    name={
                      selectedNode.type === 'gateway'
                        ? 'world.gateway'
                        : selectedNode.type === 'sanctuary'
                        ? 'resonera.resonance'
                        : 'world.companion'
                    }
                    size="sm"
                    tone={
                      selectedNode.status === 'completed'
                        ? 'success'
                        : selectedNode.status === 'unlocked'
                        ? 'resonance'
                        : 'muted'
                    }
                  />
                  <Text style={styles.nodeType}>
                    {selectedNode.type.toUpperCase()} • {selectedNode.status.toUpperCase()}
                  </Text>
                </View>
                {selectedNode.status === 'locked' && (
                  <View style={styles.lockBadge}>
                    <Icon name="utility.info" size="xs" tone="danger" />
                    <Text style={styles.lockBadgeText}>Blocked</Text>
                  </View>
                )}
              </View>

              <Text style={styles.nodeName}>{selectedNode.name}</Text>
              <Text style={styles.nodeDesc}>{selectedNode.description}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaTitle}>TECHNICAL ID</Text>
                  <Text style={styles.metaValue}>{selectedNode.id}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaTitle}>COORDINATES</Text>
                  <Text style={styles.metaValue}>X: {selectedNode.x}, Y: {selectedNode.y}</Text>
                </View>
              </View>

              {/* Node Actions */}
              {selectedNode.status === 'unlocked' && selectedNode.id === 'node_2' && (
                <View style={styles.actionBlock}>
                  <View style={styles.activeThreadSummary}>
                    <Icon name="resonera.thread" size="sm" tone="resonance" />
                    <Text style={styles.summaryText}>
                      Bound to Thread: "{activeThread.narrativeTitle}"
                    </Text>
                  </View>
                  <Text style={styles.blockerExplanation}>
                    *Gate Block Rule: Synthesizing interviews clears this gateway, opening the Whispering Sanctum.
                  </Text>
                </View>
              )}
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
    backgroundColor: tokens.colors.surface.void,
  },
  content: {
    padding: tokens.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.md,
  },
  regionTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h1,
    fontWeight: 'bold',
  },
  regionDesc: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    marginTop: 2,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.colors.surface.panelStrong,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: tokens.radii.md,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    gap: tokens.spacing.xs,
  },
  toggleText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: '600',
  },
  progressBox: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.md,
    marginBottom: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  progressLabel: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.label,
  },
  progressVal: {
    color: tokens.colors.tone.success,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: tokens.radii.full,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: tokens.colors.tone.success,
    borderRadius: tokens.radii.full,
  },
  mapContainer: {
    backgroundColor: '#07050a',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.1)',
    marginBottom: tokens.spacing.md,
    justifyContent: 'center',
  },
  canvasHelp: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    textAlign: 'center',
    marginBottom: tokens.spacing.sm,
    textTransform: 'uppercase',
  },
  svgWrapper: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: tokens.radii.lg,
    backgroundColor: '#0a0812',
    overflow: 'hidden',
  },
  svg: {
    alignSelf: 'center',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: tokens.spacing.md,
    marginTop: tokens.spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: tokens.radii.full,
    marginRight: 4,
  },
  legendLabel: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
  },
  detailsCard: {
    backgroundColor: 'rgba(30, 24, 42, 0.6)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  nodeTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.xs,
  },
  nodeType: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  lockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: tokens.radii.sm,
    paddingHorizontal: tokens.spacing.xs,
    paddingVertical: 2,
    gap: 4,
  },
  lockBadgeText: {
    color: tokens.colors.tone.danger,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
  },
  nodeName: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginBottom: tokens.spacing.xs,
  },
  nodeDesc: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    lineHeight: 18,
    marginBottom: tokens.spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    gap: tokens.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.03)',
    paddingTop: tokens.spacing.sm,
    marginBottom: tokens.spacing.sm,
  },
  metaItem: {
    flex: 1,
  },
  metaTitle: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  metaValue: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.caption,
  },
  actionBlock: {
    backgroundColor: 'rgba(168, 85, 247, 0.05)',
    borderRadius: tokens.radii.lg,
    padding: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.1)',
    marginTop: tokens.spacing.sm,
  },
  activeThreadSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.xs,
    marginBottom: 4,
  },
  summaryText: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.caption,
    fontWeight: '600',
  },
  blockerExplanation: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    fontStyle: 'italic',
  },
});
