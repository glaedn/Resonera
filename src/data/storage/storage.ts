import type { EvidenceDraft, WorldState } from '../../contracts/cerbanimo';

const memory = new Map<string, string>();

async function read(key: string): Promise<string | null> {
  if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
  return memory.get(key) ?? null;
}

async function write(key: string, value: string): Promise<void> {
  if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  else memory.set(key, value);
}

async function remove(key: string): Promise<void> {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  memory.delete(key);
}

export const safeStorage = {
  async getDraft(taskId: string): Promise<EvidenceDraft | null> {
    const value = await read(`draft:${taskId}`);
    return value ? (JSON.parse(value) as EvidenceDraft) : null;
  },
  saveDraft(draft: EvidenceDraft): Promise<void> {
    return write(`draft:${draft.taskId}`, JSON.stringify(draft));
  },
  clearDraft(taskId: string): Promise<void> {
    return remove(`draft:${taskId}`);
  },
  async getWorld(projectId: string): Promise<WorldState | null> {
    const value = await read(`world:${projectId}`);
    return value ? (JSON.parse(value) as WorldState) : null;
  },
  saveWorld(projectId: string, world: WorldState): Promise<void> {
    return write(`world:${projectId}`, JSON.stringify(world));
  },
  async getEventCursor(projectId: string): Promise<string | number | null> {
    const value = await read(`cursor:${projectId}`);
    return value ? JSON.parse(value) : null;
  },
  saveEventCursor(projectId: string, cursor: string | number | null): Promise<void> {
    return write(`cursor:${projectId}`, JSON.stringify(cursor));
  },
};
