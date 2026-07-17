import { ResoneraRepository } from '../repositories/ResoneraRepository';
import { PlayerProfile } from '../../domain/player';
import { Thread, DailyThread } from '../../domain/thread';
import { WorldNode } from '../../domain/map';
import { ChronicleEntry } from '../../domain/chronicle';
import { WhisperMessage } from '../../domain/kamiya';
import { useStore, MapNode } from '../../state/store';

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
    // Map internal MapNode format to WorldNode domain format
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
    useStore.getState().attuneThread(notes, link);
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

// Singleton instance for easy consumption
export const mockResoneraRepository = new MockResoneraRepository();
