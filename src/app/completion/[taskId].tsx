import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type {
  AcceptanceSettlement,
  CommandActionPreview,
  EvidenceBundle,
  EvidenceDraft,
} from '../../contracts/cerbanimo';
import { cerbanimoRepository } from '../../data/remote/CerbanimoRepository';
import { useWorldState } from '../../data/queries';
import { safeStorage } from '../../data/storage/storage';
import { ScreenScaffold } from '../../ui/ScreenScaffold';
import { tokens } from '../../ui/tokens';

type Beat = 'prepare' | 'preview' | 'resolution';
const blankDraft = (taskId: string): EvidenceDraft => ({
  taskId,
  summary: '',
  reflection: '',
  sourceUrl: '',
  criteriaChecked: false,
  encounterMode: 'shared_party',
  rewardPolicy: 'equal',
  updatedAt: new Date().toISOString(),
});

function asBundle(value: { bundle: EvidenceBundle } | EvidenceBundle): EvidenceBundle {
  return 'bundle' in value ? value.bundle : value;
}

type RewardAllocation = NonNullable<NonNullable<AcceptanceSettlement['rewards']>['contributor']>[number];

function rewardEntries(settlement?: AcceptanceSettlement): Array<[string, RewardAllocation[]]> {
  return Object.entries(settlement?.rewards || {}).map(([role, rewards]): [string, RewardAllocation[]] => [
    role,
    rewards || [],
  ]);
}

export default function TaskEncounterScreen() {
  const params = useLocalSearchParams<{ taskId: string }>();
  const taskId = String(params.taskId || '');
  const world = useWorldState();
  const queryClient = useQueryClient();
  const task = world.data?.tasks.find((item) => String(item.id) === taskId);
  const questProfile = world.data?.questProfile;
  const validationGuidance = task?.automation?.validationRequirements || [];
  const requiredInputs = task?.automation?.requiredHumanInputs?.filter((input) => input.required !== false) || [];
  const [draft, setDraft] = useState<EvidenceDraft>(() => blankDraft(taskId));
  const [beat, setBeat] = useState<Beat>('prepare');
  const [action, setAction] = useState<CommandActionPreview | null>(null);
  const [bundleId, setBundleId] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    safeStorage.getDraft(taskId).then((saved) => saved && setDraft(saved));
  }, [taskId]);
  const currentBeat: Beat = task?.status === 'completed' ? 'resolution' : beat;
  useEffect(() => {
    const handle = setTimeout(
      () => safeStorage.saveDraft({ ...draft, taskId, updatedAt: new Date().toISOString() }),
      250
    );
    return () => clearTimeout(handle);
  }, [draft, taskId]);

  const prepare = useMutation({
    mutationFn: async () => {
      if (!draft.summary.trim() || !draft.reflection.trim() || !draft.criteriaChecked)
        throw new Error('Complete the summary, reflection, and criteria oath first.');
      const created = asBundle(await cerbanimoRepository.createEvidenceBundle(taskId, draft));
      const id = String(created.id);
      await cerbanimoRepository.addTextEvidence(taskId, id, draft);
      if (draft.sourceUrl.trim()) await cerbanimoRepository.fetchUrlEvidence(taskId, id, draft);
      const preview = await cerbanimoRepository.previewEvidence(taskId, id);
      return { preview, id };
    },
    onSuccess: ({ preview, id }) => {
      setBundleId(id);
      setAction(preview.action);
      setBeat('preview');
      setMessage('');
    },
    onError: (error) => setMessage((error as Error).message),
  });

  const confirm = useMutation({
    mutationFn: () => cerbanimoRepository.confirmAction(String(action?.id || '')),
    onSuccess: async () => {
      setBeat('resolution');
      setMessage('The offering is frozen and has entered validation.');
      await safeStorage.clearDraft(taskId);
    },
    onError: (error) => setMessage((error as Error).message),
  });

  const review = useQuery({
    queryKey: ['cerbanimo', 'review', taskId],
    queryFn: () => cerbanimoRepository.getReview(taskId),
    enabled: currentBeat === 'resolution',
    refetchInterval: 2500,
    retry: 1,
  });
  const settlement = useQuery({
    queryKey: ['cerbanimo', 'settlement', taskId],
    queryFn: () => cerbanimoRepository.getSettlement(taskId),
    enabled: currentBeat === 'resolution',
    refetchInterval: (query) => (query.state.data?.status === 'completed' ? false : 2500),
    retry: false,
  });
  useEffect(() => {
    if (settlement.data?.status === 'completed') {
      queryClient.invalidateQueries({ queryKey: ['cerbanimo', 'world'] });
    }
  }, [settlement.data?.status, queryClient, task?.projectId]);

  const stage = useMemo(
    () =>
      currentBeat === 'prepare'
        ? 1
        : currentBeat === 'preview'
          ? 3
          : settlement.data?.status === 'completed'
            ? 4
            : 3,
    [currentBeat, settlement.data?.status]
  );

  return (
    <View style={styles.root}>
      <ScreenScaffold>
        <View style={styles.content}>
          <View style={styles.steps}>
            {['Prepare', 'Present', 'Confirm', 'Resolve'].map((label, i) => (
              <View key={label} style={styles.step}>
                <View style={[styles.orb, i + 1 <= stage && styles.orbLit]}>
                  <Text style={styles.orbText}>{i + 1}</Text>
                </View>
                <Text style={styles.stepLabel}>{label}</Text>
              </View>
            ))}
          </View>
          <View style={styles.npc}>
            <Text style={styles.npcSigil}>✦</Text>
            <View style={styles.npcCopy}>
              <Text style={styles.npcName}>Kamiya · Encounter Guide</Text>
              <Text style={styles.npcText}>
                {draft.encounterMode === 'off'
                  ? 'I will remain outside this encounter. Your task flow still continues.'
                  : draft.encounterMode === 'private'
                    ? 'This chamber is private to you and the guide.'
                    : draft.encounterMode === 'split_party'
                      ? 'A smaller expedition will carry this thread.'
                      : 'The party shares this encounter and its chronicle.'}
              </Text>
            </View>
          </View>
          <Text style={styles.taskTitle}>{task?.title || `Task ${taskId}`}</Text>
          <Text style={styles.objective}>{task?.objective || 'Loading the server-authored objective…'}</Text>
          {!!questProfile && (
            <View style={styles.lorePanel}>
              <Text style={styles.loreKicker}>THE QUEST THREAD</Text>
              <Text style={styles.loreTitle}>{questProfile.title || world.data?.region.title}</Text>
              {!!questProfile.openingScene && <Text style={styles.loreOpening}>{questProfile.openingScene}</Text>}
              {!!questProfile.premise && <Text style={styles.loreText}>{questProfile.premise}</Text>}
              {!!questProfile.stakes && <Text style={styles.loreStakes}>What hangs in the balance: {questProfile.stakes}</Text>}
              {!!validationGuidance.length && (
                <View style={styles.guidanceList}>
                  <Text style={styles.guidanceTitle}>Signs the council will seek</Text>
                  {validationGuidance.map((requirement, index) => (
                    <Text key={requirement.requirementId || String(index)} style={styles.guidanceItem}>
                      ✦ {requirement.description || requirement.requirementId || 'Evidence that the objective is complete'}
                    </Text>
                  ))}
                </View>
              )}
              {!!requiredInputs.length && (
                <View style={styles.guidanceList}>
                  <Text style={styles.guidanceTitle}>Context Kamiya still needs</Text>
                  {requiredInputs.map((input, index) => (
                    <Text key={input.key || String(index)} style={styles.guidanceItem}>
                      ✦ {input.label || input.key}: {input.description || 'Supply this before assisted work begins.'}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          )}

          {currentBeat === 'prepare' && world.isLoading && !task && <ActivityIndicator color="#9ff7ec" />}
          {currentBeat === 'prepare' && !world.isLoading && !task && (
            <View style={styles.locked}>
              <Text style={styles.lockedKicker}>THREAD UNAVAILABLE</Text>
              <Text style={styles.lockedTitle}>This encounter cannot be found in the active realm.</Text>
              <Text style={styles.lockedText}>
                Return to the Living Atlas and choose a thread from the current Cerbanimo project.
              </Text>
            </View>
          )}
          {currentBeat === 'prepare' && task && !task.allowedActions.submitEvidence && (
            <View style={styles.locked}>
              <Text style={styles.lockedKicker}>READ-ONLY ENCOUNTER</Text>
              <Text style={styles.lockedTitle}>
                {task.status === 'completed'
                  ? 'This thread is already harmonized.'
                  : 'This thread cannot accept evidence from this account yet.'}
              </Text>
              <Text style={styles.lockedText}>
                {task.status === 'completed'
                  ? 'Its settlement is preserved as a completed chapter, so the evidence offering is no longer editable.'
                  : 'Assignment, prerequisites, or Cerbanimo policy must open the thread before an evidence offering can begin.'}
              </Text>
              <Text style={styles.lockedStatus}>{task.status.replaceAll('_', ' ')}</Text>
            </View>
          )}

          {currentBeat === 'prepare' && task?.allowedActions.submitEvidence && (
            <>
              <Text style={styles.sectionTitle}>Choose the encounter circle</Text>
              <View style={styles.choices}>
                {(['off', 'private', 'split_party', 'shared_party'] as const).map((mode) => (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: draft.encounterMode === mode }}
                    key={mode}
                    onPress={() => setDraft((value) => ({ ...value, encounterMode: mode }))}
                    style={[styles.choice, draft.encounterMode === mode && styles.choiceActive]}
                  >
                    <Text style={styles.choiceText}>{mode.replaceAll('_', ' ')}</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.sectionTitle}>Contribution covenant</Text>
              <View style={styles.choices}>
                {(['equal', 'leader_weighted'] as const).map((policy) => (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: draft.rewardPolicy === policy }}
                    key={policy}
                    onPress={() => setDraft((value) => ({ ...value, rewardPolicy: policy }))}
                    style={[styles.choice, draft.rewardPolicy === policy && styles.choiceActive]}
                  >
                    <Text style={styles.choiceText}>{policy === 'equal' ? 'Split evenly' : 'Leader’s share'}</Text>
                  </Pressable>
                ))}
              </View>
              {draft.rewardPolicy === 'leader_weighted' && (
                <TextInput
                  accessibilityLabel="Party leader user ID"
                  style={styles.input}
                  value={draft.partyLeaderUserId || ''}
                  onChangeText={(partyLeaderUserId) => setDraft((value) => ({ ...value, partyLeaderUserId }))}
                  placeholder="Nominated leader user ID"
                  placeholderTextColor="#70657a"
                />
              )}
              <Text style={styles.sectionTitle}>Offer the evidence</Text>
              <TextInput
                accessibilityLabel="Evidence summary"
                style={styles.input}
                value={draft.summary}
                onChangeText={(summary) => setDraft((value) => ({ ...value, summary }))}
                placeholder="Short outcome summary"
                placeholderTextColor="#70657a"
              />
              <TextInput
                accessibilityLabel="Evidence reflection"
                style={[styles.input, styles.multiline]}
                multiline
                value={draft.reflection}
                onChangeText={(reflection) => setDraft((value) => ({ ...value, reflection }))}
                placeholder="What changed, what you learned, and how the acceptance criteria were met"
                placeholderTextColor="#70657a"
              />
              <TextInput
                accessibilityLabel="Source artifact URL"
                style={styles.input}
                autoCapitalize="none"
                value={draft.sourceUrl}
                onChangeText={(sourceUrl) => setDraft((value) => ({ ...value, sourceUrl }))}
                placeholder="Optional: https://… pull request, document, or artifact"
                placeholderTextColor="#70657a"
              />
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: draft.criteriaChecked }}
                onPress={() => setDraft((value) => ({ ...value, criteriaChecked: !value.criteriaChecked }))}
                style={styles.oath}
              >
                <View style={[styles.check, draft.criteriaChecked && styles.checkOn]}>
                  <Text style={styles.checkText}>{draft.criteriaChecked ? '✓' : ''}</Text>
                </View>
                <Text style={styles.oathText}>I checked this offering against the task’s acceptance criteria.</Text>
              </Pressable>
              <View style={styles.safeNote}>
                <Text style={styles.safeTitle}>Offline-safe boundary</Text>
                <Text style={styles.safeText}>
                  This draft is stored locally. Presenting evidence, validation, review, XP, currency, and settlement
                  always require the live Cerbanimo server.
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: prepare.isPending }}
                disabled={prepare.isPending}
                style={[styles.primary, prepare.isPending && styles.disabled]}
                onPress={() => prepare.mutate()}
              >
                <Text style={styles.primaryText}>
                  {prepare.isPending ? 'Presenting to the gateway…' : 'Present Evidence / Build Preview'}
                </Text>
              </Pressable>
            </>
          )}

          {currentBeat === 'preview' && action && (
            <View style={styles.preview}>
              <Text style={styles.previewKicker}>IRREVERSIBLE ACTION PREVIEW</Text>
              <Text style={styles.previewTitle}>{action.preview_payload?.title || 'Submit this evidence bundle'}</Text>
              <Text style={styles.previewText}>{action.preview_payload?.summary}</Text>
              {action.preview_payload?.effects?.map((effect) => (
                <Text key={effect} style={styles.effect}>
                  ✦ {effect}
                </Text>
              ))}
              <Text style={styles.bundle}>
                Bundle {bundleId} · Action {action.id}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: confirm.isPending }}
                disabled={confirm.isPending}
                style={[styles.primary, confirm.isPending && styles.disabled]}
                onPress={() => confirm.mutate()}
              >
                <Text style={styles.primaryText}>
                  {confirm.isPending ? 'Binding the offering…' : 'Confirm Submission'}
                </Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={styles.secondary} onPress={() => setBeat('prepare')}>
                <Text style={styles.secondaryText}>Return to draft</Text>
              </Pressable>
            </View>
          )}

          {currentBeat === 'resolution' && (
            <View style={styles.preview}>
              <Text style={styles.previewKicker}>LIVE RESOLUTION</Text>
              <Text style={styles.previewTitle}>
                {settlement.data?.status === 'completed'
                  ? 'The thread is harmonized'
                  : 'The council is resolving your offering'}
              </Text>
              <Text style={styles.previewText}>
                {message ||
                  (task?.status === 'completed'
                    ? 'Cerbanimo has already committed this encounter’s completion.'
                    : 'The offering is awaiting the council’s decision.')}
              </Text>
              {review.isFetching && <ActivityIndicator color="#9ff7ec" />}
              {(Object.entries(settlement.data?.effectSummary || {}) as Array<[string, number]>).map(
                ([effect, count]) => (
                  <Text key={effect} style={styles.effect}>
                    ✦ {effect.replaceAll(/([A-Z])/g, ' $1')}: {count}
                  </Text>
                )
              )}
              {rewardEntries(settlement.data).flatMap(([role, rewards]) =>
                rewards.map((reward, index) => (
                  <Text key={`${role}:${index}`} style={styles.reward}>
                    +{reward.amount} {reward.tokenType} · {role}
                  </Text>
                ))
              )}
              {settlement.data?.lastError && <Text style={styles.error}>{settlement.data.lastError.message}</Text>}
              <Text style={styles.bundle}>
                Review: {review.data ? 'linked' : 'awaiting'} · Settlement:{' '}
                {settlement.data?.status || 'not yet created'}
              </Text>
              {settlement.data?.project?.completed && (
                <View style={styles.epilogue}>
                  <Text style={styles.epilogueKicker}>QUEST COMPLETE</Text>
                  <Text style={styles.epilogueTitle}>The final thread joins the Chronicle</Text>
                  <Text style={styles.epilogueText}>
                    Cerbanimo confirms every required encounter is complete. This ending is shared with the party and preserved in the project chronicle.
                  </Text>
                </View>
              )}
            </View>
          )}
          {!!message && currentBeat !== 'resolution' && (
            <Text accessibilityRole="alert" style={styles.error}>
              {message}
            </Text>
          )}
        </View>
      </ScreenScaffold>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  content: { padding: 16, gap: 12 },
  steps: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  step: { alignItems: 'center', flex: 1 },
  orb: {
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#241a30',
    borderWidth: 1,
    borderColor: '#443452',
  },
  orbLit: { borderColor: '#8ef2df', backgroundColor: '#23443f' },
  orbText: { color: '#fff', fontSize: 11, fontWeight: '900' },
  stepLabel: { color: '#82768d', fontSize: 9, marginTop: 4 },
  npc: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: '#171020',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#49345e',
  },
  npcSigil: { color: '#9ff7ec', fontSize: 28, marginRight: 12 },
  npcCopy: { flex: 1 },
  npcName: { color: '#fff', fontWeight: '800' },
  npcText: { color: '#a99daf', fontSize: 12, lineHeight: 17, marginTop: 4 },
  taskTitle: { color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 5 },
  objective: { color: '#b2a5bb', lineHeight: 19 },
  lorePanel: { padding: 16, borderRadius: 18, backgroundColor: '#151426', borderWidth: 1, borderColor: '#3f4e72' },
  loreKicker: { color: '#9dbbff', fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  loreTitle: { color: '#fff', fontSize: 18, fontWeight: '900', marginTop: 6 },
  loreOpening: { color: '#e7dcf4', fontStyle: 'italic', lineHeight: 19, marginTop: 8 },
  loreText: { color: '#aaa8bd', lineHeight: 18, marginTop: 8 },
  loreStakes: { color: '#e6c97e', fontSize: 11, lineHeight: 16, marginTop: 9 },
  guidanceList: { gap: 6, marginTop: 12, paddingTop: 11, borderTopWidth: 1, borderTopColor: '#333850' },
  guidanceTitle: { color: '#b8cdfd', fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.7 },
  guidanceItem: { color: '#c7bdd0', fontSize: 11, lineHeight: 17 },
  sectionTitle: { color: '#e9ddf5', fontWeight: '800', marginTop: 8 },
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  choice: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 11,
    backgroundColor: '#211729',
    borderWidth: 1,
    borderColor: '#33263d',
  },
  choiceActive: { borderColor: '#8ef2df', backgroundColor: '#213a39' },
  choiceText: { color: '#d8cbdf', fontSize: 11, textTransform: 'capitalize' },
  input: {
    color: '#fff',
    backgroundColor: '#140e1c',
    borderWidth: 1,
    borderColor: '#3a2b47',
    borderRadius: 13,
    padding: 12,
  },
  multiline: { minHeight: 105, textAlignVertical: 'top' },
  oath: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, backgroundColor: '#191220', borderRadius: 13 },
  check: {
    width: 21,
    height: 21,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#75667e',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },
  checkOn: { backgroundColor: '#43635d', borderColor: '#8ef2df' },
  checkText: { color: '#fff' },
  oathText: { color: '#b9adbf', flex: 1, lineHeight: 18 },
  safeNote: { padding: 12, borderLeftWidth: 3, borderLeftColor: '#e0be6a', backgroundColor: '#211e1a' },
  safeTitle: { color: '#f3d98e', fontWeight: '800', fontSize: 11 },
  safeText: { color: '#a89e8a', fontSize: 10, lineHeight: 15, marginTop: 3 },
  primary: { padding: 14, borderRadius: 13, alignItems: 'center', backgroundColor: '#604091', marginTop: 5 },
  disabled: { backgroundColor: '#30283a' },
  primaryText: { color: '#fff', fontWeight: '900' },
  secondary: { padding: 12, alignItems: 'center' },
  secondaryText: { color: '#ac9bb9' },
  locked: { padding: 18, borderRadius: 18, backgroundColor: '#191421', borderWidth: 1, borderColor: '#4b3b58' },
  lockedKicker: { color: '#d3b1f4', fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  lockedTitle: { color: '#fff', fontSize: 19, lineHeight: 24, fontWeight: '900', marginTop: 8 },
  lockedText: { color: '#aa9eaf', lineHeight: 18, marginTop: 7 },
  lockedStatus: {
    color: '#8ef2df',
    fontSize: 10,
    textTransform: 'uppercase',
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 13,
  },
  preview: { padding: 17, borderRadius: 19, backgroundColor: '#1b1324', borderWidth: 1, borderColor: '#4d3860' },
  previewKicker: { color: '#8ef2df', fontSize: 9, letterSpacing: 1.2, fontWeight: '900' },
  previewTitle: { color: '#fff', fontSize: 21, fontWeight: '900', marginTop: 8 },
  previewText: { color: '#b3a6bc', lineHeight: 18, marginVertical: 9 },
  effect: { color: '#d7c9e1', marginTop: 6 },
  reward: { color: '#f0d184', fontWeight: '800', marginTop: 7 },
  bundle: { color: '#74687d', fontSize: 9, marginTop: 13 },
  epilogue: { marginTop: 16, padding: 15, borderRadius: 15, backgroundColor: '#18332f', borderWidth: 1, borderColor: '#77d8ca' },
  epilogueKicker: { color: '#8ef2df', fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  epilogueTitle: { color: '#fff', fontSize: 17, fontWeight: '900', marginTop: 5 },
  epilogueText: { color: '#b6d8d1', fontSize: 11, lineHeight: 17, marginTop: 6 },
  error: { color: '#f1a1aa', padding: 11, backgroundColor: '#321d29', borderRadius: 11 },
});
