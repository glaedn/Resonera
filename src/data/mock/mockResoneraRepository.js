import { useStore } from '../../state/store';
export class MockResoneraRepository {
    getPlayerProfile() {
        const player = useStore.getState().player;
        return player;
    }
    getActiveThread() {
        const activeThread = useStore.getState().activeThread;
        return activeThread;
    }
    getDailyThreads() {
        const todayThreads = useStore.getState().todayThreads;
        return todayThreads;
    }
    getWorldNodes() {
        const nodes = useStore.getState().mapNodes;
        // Map internal MapNode format to WorldNode domain format
        return nodes.map((node) => ({
            id: node.id,
            kind: node.type,
            status: node.status,
            title: node.name,
            plainTitle: node.name,
            description: node.description,
            x: node.x,
            y: node.y,
        }));
    }
    getChronicleStream() {
        const chronicle = useStore.getState().chronicle;
        return chronicle;
    }
    getWhisperHistory() {
        const history = useStore.getState().whisperHistory;
        return history;
    }
    completeActiveThreadStep(stepId) {
        useStore.getState().completeActiveThreadStep(stepId);
    }
    attuneThread(notes, link) {
        useStore.getState().attuneThread(notes, link);
    }
    sendWhisper(text) {
        useStore.getState().sendWhisper(text);
    }
    selectChoice(choiceId, action) {
        useStore.getState().selectChoice(choiceId, action);
    }
    resetAll() {
        useStore.getState().resetAll();
    }
}
// Singleton instance for easy consumption
export const mockResoneraRepository = new MockResoneraRepository();
