import { create } from 'zustand';

export interface AppState {
  quietHome: boolean;
  showPlainGraph: boolean;
  selectedTaskId: string | null;
  whisperDraft: string;
  toggleQuietHome: () => void;
  togglePlainGraph: () => void;
  selectTask: (taskId: string | number | null) => void;
  setWhisperDraft: (value: string) => void;
}

// Transient presentation state only. Task status, rewards, XP and unlocks are server-owned.
export const useStore = create<AppState>()(set => ({
  quietHome: false,
  showPlainGraph: false,
  selectedTaskId: null,
  whisperDraft: '',
  toggleQuietHome: () => set(state => ({ quietHome: !state.quietHome })),
  togglePlainGraph: () => set(state => ({ showPlainGraph: !state.showPlainGraph })),
  selectTask: taskId => set({ selectedTaskId: taskId == null ? null : String(taskId) }),
  setWhisperDraft: whisperDraft => set({ whisperDraft }),
}));
