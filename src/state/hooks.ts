import { useStore, AppState } from './store';
import { mockResoneraRepository } from '../data/mock/mockResoneraRepository';

export function useActiveThread() {
  const activeThread = useStore((state: AppState) => state.activeThread);
  const todayThreads = useStore((state: AppState) => state.todayThreads);

  return {
    activeThread,
    todayThreads,
    completeActiveThreadStep: (stepId: string) => mockResoneraRepository.completeActiveThreadStep(stepId),
    attuneThread: (notes: string, link: string) => mockResoneraRepository.attuneThread(notes, link),
  };
}

export function useWorldNeighborhood() {
  const showPlainGraph = useStore((state: AppState) => state.showPlainGraph);
  const togglePlainGraph = useStore((state: AppState) => state.togglePlainGraph);
  const mapNodes = useStore((state: AppState) => state.mapNodes);

  // Map to domain structures if necessary or return domain mapped structures
  const nodes = mockResoneraRepository.getWorldNodes();

  return {
    showPlainGraph,
    togglePlainGraph,
    mapNodes,
    domainNodes: nodes,
  };
}

export function useChronicle() {
  const chronicle = useStore((state: AppState) => state.chronicle);

  return {
    chronicle,
  };
}

export function usePlayerAttunement() {
  const player = useStore((state: AppState) => state.player);
  const resources = useStore((state: AppState) => state.resources);

  return {
    player,
    resources,
    resetAll: () => mockResoneraRepository.resetAll(),
  };
}

export function useKamiyaSession() {
  const whisperHistory = useStore((state: AppState) => state.whisperHistory);

  return {
    whisperHistory,
    sendWhisper: (text: string) => mockResoneraRepository.sendWhisper(text),
    selectChoice: (choiceId: string, action: string) => mockResoneraRepository.selectChoice(choiceId, action),
  };
}
