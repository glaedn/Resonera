import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { tokens } from './tokens';
import { Icon } from './Icons';

type ResonanceMeterProps = {
  value: number;
  max: number;
  title?: string;
};

export const ResonanceMeter: React.FC<ResonanceMeterProps> = ({
  value,
  max,
  title = 'Alignment Resonance',
}) => {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Icon name="resonera.resonance" size="sm" tone="resonance" />
          <Text style={styles.title}>{title}</Text>
        </View>
        <Text style={styles.values}>
          {value} / {max}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.bar, { width: `${percent}%` }]}>
          <View style={styles.glow} />
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Harmony Flow: Steady Alignment</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.colors.surface.panel,
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.15)', // semi-transparent resonance violet
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: '600',
    marginLeft: tokens.spacing.xs,
  },
  values: {
    color: tokens.colors.tone.resonance,
    fontSize: tokens.typography.sizes.label,
    fontWeight: 'bold',
  },
  track: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: tokens.radii.full,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    backgroundColor: tokens.colors.tone.resonance,
    borderRadius: tokens.radii.full,
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 15,
    backgroundColor: '#fff',
    opacity: 0.5,
  },
  footer: {
    marginTop: tokens.spacing.xs,
  },
  footerText: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
    fontStyle: 'italic',
  },
});
