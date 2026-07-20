import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useWorldState } from '../../data/queries';
import { safeStorage } from '../../data/storage/storage';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

export default function JournalScreen() {
  const world = useWorldState();
  const [reflection, setReflection] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  useEffect(() => {
    safeStorage.getDraft('__journal__').then((draft) => draft && setReflection(draft.reflection));
  }, []);
  const save = async () => {
    if (!reflection.trim()) {
      await safeStorage.clearDraft('__journal__');
      setSaveMessage('The private field notes are clear on this device.');
      return;
    }
    await safeStorage.saveDraft({
      taskId: '__journal__',
      summary: 'Private chronicle draft',
      reflection,
      sourceUrl: '',
      criteriaChecked: false,
      encounterMode: 'private',
      rewardPolicy: 'equal',
      updatedAt: new Date().toISOString(),
    });
    setSaveMessage('Private draft sealed on this device.');
  };
  return (
    <View style={styles.root}>
      <ScreenScaffold>
        <View style={styles.content}>
          <Text style={styles.kicker}>THE SHARED RECORD</Text>
          <Text style={styles.title}>Chronicle Library</Text>
          <Text style={styles.intro}>
            World beats below are server events visible to the party. Your reflection remains a private local draft
            until you deliberately attach it to evidence.
          </Text>
          <View style={styles.draft}>
            <Text style={styles.draftTitle}>Private field notes</Text>
            <TextInput
              accessibilityLabel="Private reflection draft"
              multiline
              value={reflection}
              onChangeText={(value) => {
                setReflection(value);
                setSaveMessage('');
              }}
              style={styles.input}
              placeholder="What changed? What should the party remember?"
              placeholderTextColor="#74677d"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Seal private draft on this device"
              style={styles.save}
              onPress={save}
            >
              <Text style={styles.saveText}>Seal draft on this device</Text>
            </Pressable>
            {!!saveMessage && (
              <Text accessibilityLiveRegion="polite" style={styles.saved}>
                {saveMessage}
              </Text>
            )}
          </View>
          {[...(world.data?.events || [])].reverse().map((event) => (
            <View key={String(event.id)} style={styles.entry}>
              <Text style={styles.eventType}>{event.eventType.replaceAll('.', ' · ')}</Text>
              <Text style={styles.eventTitle}>
                {String(
                  (event.payload.title as string) || (event.payload.text as string) || `Task ${event.taskId || ''}`
                )}
              </Text>
              <Text style={styles.time}>
                {event.timestamp ? new Date(event.timestamp).toLocaleString() : `Event ${event.id}`}
              </Text>
            </View>
          ))}
          {!world.data?.events.length && (
            <Text style={styles.empty}>No shared settlement beats have reached this chronicle yet.</Text>
          )}
        </View>
      </ScreenScaffold>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  content: { padding: 16, gap: 12 },
  kicker: { color: '#8ef2df', fontSize: 9, fontWeight: '900', letterSpacing: 1.4 },
  title: { color: '#fff', fontSize: 27, fontWeight: '900' },
  intro: { color: '#aa9eb2', lineHeight: 19 },
  draft: { padding: 14, borderRadius: 16, backgroundColor: '#191221', borderWidth: 1, borderColor: '#392a47' },
  draftTitle: { color: '#eadff2', fontWeight: '800' },
  input: {
    minHeight: 90,
    color: '#fff',
    backgroundColor: '#110c18',
    borderRadius: 12,
    padding: 11,
    marginTop: 9,
    textAlignVertical: 'top',
  },
  save: { padding: 10, alignItems: 'center', backgroundColor: '#4f3874', borderRadius: 11, marginTop: 8 },
  saveText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  saved: { color: '#8ef2df', fontSize: 11, marginTop: 8, textAlign: 'center' },
  entry: { padding: 14, backgroundColor: '#15101d', borderRadius: 15, borderLeftWidth: 3, borderLeftColor: '#8ef2df' },
  eventType: { color: '#aa86d8', fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
  eventTitle: { color: '#e9e0ee', marginTop: 5, lineHeight: 18 },
  time: { color: '#706677', fontSize: 9, marginTop: 7 },
  empty: { color: '#776d80', fontStyle: 'italic', padding: 14 },
});
