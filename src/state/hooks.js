import { useStore } from './store';
import { mockResoneraRepository } from '../data/mock/mockResoneraRepository';
export function useActiveThread() {
    const activeThread = useStore((state) => state.activeThread);
    const todayThreads = useStore((state) => state.todayThreads);
    return {
        activeThread,
        todayThreads,
        completeActiveThreadStep: (stepId) => mockResoneraRepository.completeActiveThreadStep(stepId),
        attuneThread: (notes, link) => mockResoneraRepository.attuneThread(notes, link),
    };
}
export function useWorldNeighborhood() {
    const showPlainGraph = useStore((state) => state.showPlainGraph);
    const togglePlainGraph = useStore((state) => state.togglePlainGraph);
    const mapNodes = useStore((state) => state.mapNodes);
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
    const chronicle = useStore((state) => state.chronicle);
    return {
        chronicle,
    };
}
export function usePlayerAttunement() {
    const player = useStore((state) => state.player);
    const resources = useStore((state) => state.resources);
    return {
        player,
        resources,
        resetAll: () => mockResoneraRepository.resetAll(),
    };
}
export function useKamiyaSession() {
    const whisperHistory = useStore((state) => state.whisperHistory);
    return {
        whisperHistory,
        sendWhisper: (text) => mockResoneraRepository.sendWhisper(text),
        selectChoice: (choiceId, action) => mockResoneraRepository.selectChoice(choiceId, action),
    };
}
