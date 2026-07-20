import { create } from 'zustand';
import { runtimeConfig } from '../config/runtime';

export interface AppState {
  quietHome: boolean;
  showPlainGraph: boolean;
  selectedTaskId: string | null;
  activeProjectId: string;
  whisperDraft: string;
  toggleQuietHome: () => void;
  togglePlainGraph: () => void;
  selectTask: (taskId: string | number | null) => void;
  selectProject: (projectId: string | number) => void;
  setWhisperDraft: (value: string) => void;
}

// Transient presentation state only. Task status, rewards, XP and unlocks are server-owned.
export const useStore = create<AppState>()(set => ({
  quietHome: false,
  showPlainGraph: false,
  selectedTaskId: null,
  activeProjectId: runtimeConfig.projectId,
  whisperDraft: '',
  toggleQuietHome: () => set(state => ({ quietHome: !state.quietHome })),
  togglePlainGraph: () => set(state => ({ showPlainGraph: !state.showPlainGraph })),
  selectTask: taskId => set({ selectedTaskId: taskId == null ? null : String(taskId) }),
  selectProject: projectId => set({ activeProjectId: String(projectId), selectedTaskId: null }),
  setWhisperDraft: whisperDraft => set({ whisperDraft }),
}));
