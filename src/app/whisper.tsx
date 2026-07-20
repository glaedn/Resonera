import React, { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { runtimeConfig } from '../config/runtime';
import { partyMessagesQueryKey, usePartyMessages, useWorldState } from '../data/queries';
import { cerbanimoRepository } from '../data/remote/CerbanimoRepository';
import { useStore } from '../state/store';
import { tokens } from '../ui/tokens';
import { currentCerbanimoAccessToken } from '../auth/cerbanimoAuth';
import { useCerbanimoAuth } from '../auth/CerbanimoAuthProvider';

type Card = {
  id: string;
  kind: string;
  title: string;
  subtitle?: string;
  body?: string;
  actions?: Array<{ id: string; label: string; command?: string }>;
};
type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: string;
  cards?: Card[];
  senderName?: string;
};
type Scope = 'private' | 'split_party' | 'shared_party';

export default function WhisperConsole() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const world = useWorldState();
  const auth = useCerbanimoAuth();
  const activeProjectId = useStore((state) => state.activeProjectId);
  const input = useStore((state) => state.whisperDraft);
  const setInput = useStore((state) => state.setWhisperDraft);
  const [scope, setScope] = useState<Scope>('private');
  const [busy, setBusy] = useState(false);
  const [sharedError, setSharedError] = useState('');
  const [session, setSession] = useState<Record<string, unknown>>({ currentQuestProjectId: activeProjectId });
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'I am listening. We can inspect the active task, prepare evidence, or read the settlement ledger. I will preview consequential actions before asking you to confirm.',
      createdAt: new Date().toISOString(),
    },
  ]);
  const partyChannel = usePartyMessages(activeProjectId, scope === 'shared_party');
  const sharedMessages = useMemo<Message[]>(
    () =>
      (partyChannel.data?.messages || []).map((message) => ({
        id: String(message.uuid || message.id),
        role: message.authorKind === 'kamiya' ? 'assistant' : 'user',
        content: message.content,
        createdAt: message.createdAt,
        senderName: message.authorKind === 'kamiya' ? 'KAMIYA · SHARED GUIDE' : message.actorName,
      })),
    [partyChannel.data?.messages],
  );
  const visibleMessages = scope === 'shared_party' ? sharedMessages : messages;
  const scroll = useRef<ScrollView>(null);
  const cerbanimoOrigin = runtimeConfig.apiBaseUrl.replace(/\/api\/v1\/?$/, '');
  async function send(command?: string) {
    const text = (command || input).trim();
    if (!text || busy) return;
    const turnId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const user: Message = {
      id: `user-${turnId}`,
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
      senderName: auth.displayName || 'PARTY MEMBER',
    };
    const history = scope === 'shared_party' ? [...sharedMessages, user] : [...messages, user];
    if (scope !== 'shared_party') setMessages(history);
    setInput('');
    setBusy(true);
    setSharedError('');
    try {
      const accessToken = currentCerbanimoAccessToken();
      if (scope === 'shared_party') {
        if (!activeProjectId) throw new Error('Choose an active project before speaking to the party.');
        await cerbanimoRepository.postPartyMessage(activeProjectId, {
          content: text,
          authorKind: 'player',
          clientMessageId: `player-${turnId}`,
        });
        await queryClient.invalidateQueries({ queryKey: partyMessagesQueryKey(activeProjectId, auth.user?.sub || auth.tokenSource) });
      }
      const response = await fetch(`${runtimeConfig.kamiyaApiUrl}/api/chat/turn`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history,
          session: { ...session, currentQuestProjectId: activeProjectId },
          channel: 'sdk',
          auth: {
            isLoggedIn: Boolean(accessToken),
            displayName: auth.displayName || 'Resonera Attuner',
            cerbanimoApiUrl: cerbanimoOrigin,
            cerbanimoToken: accessToken,
            permissions: ['projects:read', 'tasks:read', 'tasks:submit', 'actions:write'],
            channel: 'sdk',
            workspaceId: scope === 'shared_party' ? `project:${activeProjectId}` : undefined,
          },
        }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Kamiya could not answer.');
      setSession(body.session || session);
      if (scope === 'shared_party') {
        await cerbanimoRepository.postPartyMessage(activeProjectId, {
          content: body.message.content,
          authorKind: 'kamiya',
          clientMessageId: `kamiya-${turnId}`,
        });
        await partyChannel.refetch();
      } else {
        setMessages((current) => [...current, body.message]);
      }
    } catch (error) {
      if (scope === 'shared_party') {
        setSharedError((error as Error).message);
        await partyChannel.refetch();
      } else {
        setMessages((current) => [
          ...current,
          {
            id: `e-${Date.now()}`,
            role: 'system',
            content: (error as Error).message,
            createdAt: new Date().toISOString(),
          },
        ]);
      }
    } finally {
      setBusy(false);
      setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 40);
    }
  }
  return (
    <View style={s.root}>
      <View style={s.header}>
        <View style={{ flex: 1 }}>
          <Text style={s.kicker}>ACTIVE CONTEXT · {world.data?.region.title || 'UNBOUND'}</Text>
          <Text style={s.title}>Whisper Console</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Close Whisper Console" onPress={() => router.back()}>
          <Text style={s.close}>×</Text>
        </Pressable>
      </View>
      <View accessibilityRole="radiogroup" style={s.scopeRow}>
        {(['private', 'split_party', 'shared_party'] as const).map((value) => (
          <Pressable
            accessibilityRole="radio"
            accessibilityLabel={`${value.replaceAll('_', ' ')} encounter scope`}
            accessibilityState={{ checked: scope === value }}
            key={value}
            onPress={() => setScope(value)}
            style={[s.scope, scope === value && s.scopeOn]}
          >
            <Text style={s.scopeText}>{value.replaceAll('_', ' ')}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={s.scopeNote}>
        {scope === 'private'
          ? 'Only you and Kamiya; the saved Cerbanimo chat belongs to your account.'
          : scope === 'split_party'
            ? 'Encounter context is labeled for a smaller expedition; participant invitations are a flagged next slice.'
            : 'The whole party sees this durable channel. Your message and Kamiya’s guided reply are shared from Cerbanimo.'}
      </Text>
      <ScrollView ref={scroll} style={s.stream} contentContainerStyle={s.streamContent}>
        {scope === 'shared_party' && partyChannel.isLoading && <ActivityIndicator color="#8ef2df" />}
        {scope === 'shared_party' && partyChannel.error && (
          <Text accessibilityRole="alert" style={s.channelError}>{partyChannel.error.message}</Text>
        )}
        {scope === 'shared_party' && !!sharedError && (
          <Text accessibilityRole="alert" style={s.channelError}>{sharedError}</Text>
        )}
        {scope === 'shared_party' && !partyChannel.isLoading && !partyChannel.error && visibleMessages.length === 0 && (
          <View style={[s.bubble, s.kamiya]}>
            <Text style={s.role}>KAMIYA · SHARED GUIDE</Text>
            <Text style={s.message}>The party channel is quiet. Speak, and every companion in this quest will receive the thread.</Text>
          </View>
        )}
        {visibleMessages.map((msg) => (
          <View
            key={msg.id}
            style={[s.bubble, msg.role === 'user' ? s.user : msg.role === 'system' ? s.system : s.kamiya]}
          >
            <Text style={s.role}>{msg.senderName || (msg.role === 'assistant' ? 'KAMIYA' : msg.role.toUpperCase())}</Text>
            <Text style={s.message}>{msg.content}</Text>
            {msg.cards?.map((card) => (
              <View key={card.id} style={s.card}>
                <Text style={s.cardKind}>{card.kind.replaceAll('_', ' ')}</Text>
                <Text style={s.cardTitle}>{card.title}</Text>
                {card.subtitle && <Text style={s.cardText}>{card.subtitle}</Text>}
                {card.body && <Text style={s.cardText}>{card.body}</Text>}
                {card.actions?.map((action) => (
                  <Pressable
                    accessibilityRole="button"
                    key={action.id}
                    style={s.cardAction}
                    onPress={() => action.command && send(action.command)}
                  >
                    <Text style={s.cardActionText}>{action.label}</Text>
                  </Pressable>
                ))}
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
      <View style={s.compose}>
        <TextInput
          accessibilityLabel="Message Kamiya"
          value={input}
          onChangeText={setInput}
          style={s.input}
          placeholder="Ask about this quest…"
          placeholderTextColor="#75697e"
          onSubmitEditing={() => send()}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Send message to Kamiya"
          accessibilityState={{ disabled: busy }}
          disabled={busy}
          style={s.send}
          onPress={() => send()}
        >
          {busy ? <ActivityIndicator color="#fff" /> : <Text style={s.sendText}>Send</Text>}
        </Pressable>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.colors.surface.void },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2d2337',
  },
  kicker: { color: '#8ef2df', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  title: { color: '#fff', fontSize: 22, fontWeight: '900', marginTop: 3 },
  close: { color: '#b4a5bd', fontSize: 32, padding: 6 },
  scopeRow: { flexDirection: 'row', gap: 6, paddingHorizontal: 14, paddingTop: 10 },
  scope: { flex: 1, alignItems: 'center', padding: 8, borderRadius: 10, backgroundColor: '#1d1525' },
  scopeOn: { backgroundColor: '#31504b', borderWidth: 1, borderColor: '#8ef2df' },
  scopeText: { color: '#d6c8de', fontSize: 10, textTransform: 'capitalize' },
  scopeNote: { color: '#756b7b', fontSize: 9, lineHeight: 13, paddingHorizontal: 16, paddingTop: 7 },
  channelError: { color: '#f1a1aa', padding: 11, backgroundColor: '#321d29', borderRadius: 11 },
  stream: { flex: 1 },
  streamContent: { padding: 14, gap: 10 },
  bubble: { padding: 13, borderRadius: 15, maxWidth: '92%' },
  kamiya: { backgroundColor: '#1c1425', alignSelf: 'flex-start', borderWidth: 1, borderColor: '#3e2c4d' },
  user: { backgroundColor: '#40305c', alignSelf: 'flex-end' },
  system: { backgroundColor: '#34202b', alignSelf: 'center' },
  role: { color: '#a98bd1', fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  message: { color: '#eee5f2', lineHeight: 18, marginTop: 4 },
  card: {
    padding: 12,
    backgroundColor: '#110c17',
    borderRadius: 12,
    marginTop: 9,
    borderLeftWidth: 2,
    borderLeftColor: '#8ef2df',
  },
  cardKind: { color: '#8ef2df', fontSize: 8, textTransform: 'uppercase' },
  cardTitle: { color: '#fff', fontWeight: '900', marginTop: 4 },
  cardText: { color: '#a89dad', fontSize: 11, lineHeight: 16, marginTop: 4 },
  cardAction: { padding: 9, backgroundColor: '#53387a', borderRadius: 9, marginTop: 8, alignItems: 'center' },
  cardActionText: { color: '#fff', fontWeight: '800', fontSize: 11 },
  compose: { flexDirection: 'row', padding: 12, gap: 8, borderTopWidth: 1, borderTopColor: '#2c2236' },
  input: { flex: 1, color: '#fff', backgroundColor: '#17101f', borderRadius: 13, paddingHorizontal: 12 },
  send: { width: 65, alignItems: 'center', justifyContent: 'center', backgroundColor: '#604091', borderRadius: 13 },
  sendText: { color: '#fff', fontWeight: '900' },
});
