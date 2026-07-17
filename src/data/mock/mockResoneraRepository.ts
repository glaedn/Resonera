import { ResoneraRepository } from '../repositories/ResoneraRepository';
import { PlayerProfile } from '../../domain/player';
import { Thread, DailyThread } from '../../domain/thread';
import { WorldNode } from '../../domain/map';
import { ChronicleEntry } from '../../domain/chronicle';
import { WhisperMessage } from '../../domain/kamiya';
import { useStore, MapNode } from '../../state/store';
import { syncEngine } from '../sync';
import { CommandProposal } from '../../domain/command';

export class MockResoneraRepository implements ResoneraRepository {
  getPlayerProfile(): PlayerProfile {
    const player = useStore.getState().player;
    return player;
  }

  getActiveThread(): Thread {
    const activeThread = useStore.getState().activeThread;
    return activeThread;
  }

  getDailyThreads(): DailyThread[] {
    const todayThreads = useStore.getState().todayThreads;
    return todayThreads;
  }

  getWorldNodes(): WorldNode[] {
    const nodes = useStore.getState().mapNodes;
    return nodes.map((node: MapNode) => ({
      id: node.id,
      kind: node.type as any,
      status: node.status as any,
      title: node.name,
      plainTitle: node.name,
      description: node.description,
      x: node.x,
      y: node.y,
    }));
  }

  getChronicleStream(): ChronicleEntry[] {
    const chronicle = useStore.getState().chronicle;
    return chronicle;
  }

  getWhisperHistory(): WhisperMessage[] {
    const history = useStore.getState().whisperHistory;
    return history;
  }

  completeActiveThreadStep(stepId: string): void {
    useStore.getState().completeActiveThreadStep(stepId);
  }

  attuneThread(notes: string, link: string): void {
    const activeThread = this.getActiveThread();
    if (activeThread.completed) return;

    // Command Proposal outbox abstraction
    const cmdProposal: CommandProposal = {
      commandType: 'proof.submit',
      targetId: activeThread.id,
      summary: `Attune and Harmonize active Thread: ${activeThread.narrativeTitle}`,
      requiresConfirmation: false,
      changes: ['activeThread.status -> under_review'],
    };

    console.log('Dispatching Command Proposal:', cmdProposal);

    // Enqueue command proposal in our offline-first outbox abstraction
    syncEngine.enqueueCommand('proof.submit', activeThread.id, { notes, link });
  }

  sendWhisper(text: string): void {
    useStore.getState().sendWhisper(text);
  }

  selectChoice(choiceId: string, action: string): void {
    useStore.getState().selectChoice(choiceId, action);
  }

  resetAll(): void {
    useStore.getState().resetAll();
  }
}

export const mockResoneraRepository = new MockResoneraRepository();
