import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, FlatList, Platform } from 'react-native';
import { useChronicle, useKamiyaSession } from '../../state/hooks';
import { tokens } from '../../ui/tokens';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { Icon } from '../../ui/Icons';

export default function JournalScreen() {
  const { chronicle } = useChronicle();
  const { sendWhisper } = useKamiyaSession();
  const [reflectionText, setReflectionText] = useState('');
  const [localChronicle, setLocalChronicle] = useState(chronicle);

  const handleAddReflection = () => {
    if (!reflectionText.trim()) return;

    const newEntry = {
      id: `chr_usr_${Date.now()}`,
      title: 'Personal Reflection Captured',
      text: reflectionText,
      timestamp: 'Just now',
      tone: 'insight',
    };

    setLocalChronicle([newEntry, ...localChronicle]);
    setReflectionText('');

    // Trigger guidance from Kamiya about this reflection
    sendWhisper(`I wrote a personal reflection: "${reflectionText}"`);
  };

  return (
    <View style={styles.root}>
      <ScreenScaffold scrollable={true}>
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Capture Reflection Draft</Text>

          {/* Reflection Input Form */}
          <View style={styles.inputCard}>
            <Text style={styles.inputHelp}>
              Capture learning discoveries, career insights, or decision rationales.
            </Text>
            <TextInput
              style={styles.textInput}
              value={reflectionText}
              onChangeText={setReflectionText}
              placeholder="What did you learn today, or what decisions did you make?"
              placeholderTextColor={tokens.colors.text.tertiary}
              multiline={true}
              numberOfLines={4}
            />
            <Pressable
              style={styles.submitBtn}
              accessibilityLabel="Seal Reflection in Chronicle"
              accessibilityRole="button"
              onPress={handleAddReflection}
            >
              <Icon name="world.archive" size="sm" tone="resonance" />
              <Text style={styles.submitBtnText}>Seal Reflection in Chronicle</Text>
            </Pressable>
          </View>

          {/* Chronicle Stream */}
          <Text style={styles.sectionTitle}>The Resonance Chronicle</Text>
          <View style={styles.streamContainer}>
            {localChronicle.map((item) => {
              let toneColor = tokens.colors.tone.resonance;
              if (item.tone === 'growth') toneColor = tokens.colors.tone.growth;
              if (item.tone === 'essence') toneColor = tokens.colors.tone.essence;
              if (item.tone === 'insight') toneColor = tokens.colors.tone.insight;

              return (
                <View key={item.id} style={styles.entryCard}>
                  <View style={styles.entryHeader}>
                    <View style={styles.entryTitleRow}>
                      <View style={[styles.toneIndicator, { backgroundColor: toneColor }]} />
                      <Text style={styles.entryTitle}>{item.title}</Text>
                    </View>
                    <Text style={styles.entryTime}>{item.timestamp}</Text>
                  </View>
                  <Text style={styles.entryText}>{item.text}</Text>
                  <View style={styles.entryFooter}>
                    <Icon name="utility.check" size="xs" tone="muted" />
                    <Text style={styles.provenance}>Verified provenance • Cerbanimo event store</Text>
                  </View>
                </View>
              );
            })}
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
  sectionTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.h2,
    fontWeight: 'bold',
    marginVertical: tokens.spacing.md,
  },
  inputCard: {
    backgroundColor: tokens.colors.surface.panelStrong,
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  inputHelp: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.caption,
    lineHeight: 16,
    marginBottom: tokens.spacing.md,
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
    marginBottom: tokens.spacing.md,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      },
    }),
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
  streamContainer: {
    gap: tokens.spacing.md,
  },
  entryCard: {
    backgroundColor: 'rgba(30, 24, 42, 0.6)',
    borderRadius: tokens.radii.xl,
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.02)',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: tokens.spacing.sm,
  },
  entryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.xs,
  },
  toneIndicator: {
    width: 6,
    height: 6,
    borderRadius: tokens.radii.full,
  },
  entryTitle: {
    color: tokens.colors.text.primary,
    fontSize: tokens.typography.sizes.body,
    fontWeight: 'bold',
  },
  entryTime: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
  },
  entryText: {
    color: tokens.colors.text.secondary,
    fontSize: tokens.typography.sizes.body,
    lineHeight: 18,
    marginBottom: tokens.spacing.md,
  },
  entryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.03)',
    paddingTop: tokens.spacing.sm,
  },
  provenance: {
    color: tokens.colors.text.tertiary,
    fontSize: tokens.typography.sizes.caption,
  },
});
