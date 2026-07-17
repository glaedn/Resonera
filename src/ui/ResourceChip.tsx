import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { tokens } from './tokens';
import { Icon, IconName } from './Icons';

type ResourceChipProps = {
  name: IconName;
  amount: number;
  label: string;
  tone: 'resonance' | 'harmonics' | 'insight' | 'essence' | 'success' | 'warning' | 'default';
  onPress?: () => void;
};

export const ResourceChip: React.FC<ResourceChipProps> = ({
  name,
  amount,
  label,
  tone,
  onPress,
}) => {
  // Safe helper to get color token safely avoiding indexing error on 'default' which is not in tokens.colors.tone
  const getToneColor = (t: ResourceChipProps['tone']) => {
    if (t === 'default') return tokens.colors.text.primary;
    return tokens.colors.tone[t];
  };

  const getIconTone = (t: ResourceChipProps['tone']) => {
    if (t === 'harmonics') return 'resonance'; // Use resonance color as icon tone fallback for harmonics
    return t;
  };

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={[styles.iconWrapper, { backgroundColor: `${getToneColor(tone)}20` }]}>
        <Icon name={name} size="sm" tone={getIconTone(tone)} />
      </View>
      <View style={styles.textWrapper}>
        <Text style={styles.amount}>{amount}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.lg,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconWrapper: {
    borderRadius: tokens.radii.md,
    padding: tokens.spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrapper: {
    marginLeft: tokens.spacing.sm,
  },
  amount: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  label: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
  },
});
