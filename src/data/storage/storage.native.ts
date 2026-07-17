import * as SQLite from 'expo-sqlite';
import type { EvidenceDraft, WorldState } from '../../contracts/cerbanimo';

let database: Promise<SQLite.SQLiteDatabase> | null = null;

async function db(): Promise<SQLite.SQLiteDatabase> {
  database ??= SQLite.openDatabaseAsync('resonera-safe-cache.db').then(async connection => {
    await connection.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS safe_cache (
        cache_key TEXT PRIMARY KEY NOT NULL,
        value_json TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `);
    return connection;
  });
  return database;
}

async function read<T>(key: string): Promise<T | null> {
  const row = await (await db()).getFirstAsync<{ value_json: string }>(
    'SELECT value_json FROM safe_cache WHERE cache_key = ?', key,
  );
  return row ? (JSON.parse(row.value_json) as T) : null;
}

async function write(key: string, value: unknown): Promise<void> {
  await (await db()).runAsync(
    `INSERT INTO safe_cache (cache_key, value_json, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(cache_key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`,
    key, JSON.stringify(value), new Date().toISOString(),
  );
}

export const safeStorage = {
  getDraft: (taskId: string) => read<EvidenceDraft>(`draft:${taskId}`),
  saveDraft: (draft: EvidenceDraft) => write(`draft:${draft.taskId}`, draft),
  clearDraft: async (taskId: string) => { await (await db()).runAsync('DELETE FROM safe_cache WHERE cache_key = ?', `draft:${taskId}`); },
  getWorld: (projectId: string) => read<WorldState>(`world:${projectId}`),
  saveWorld: (projectId: string, world: WorldState) => write(`world:${projectId}`, world),
  getEventCursor: (projectId: string) => read<string | number>(`cursor:${projectId}`),
  saveEventCursor: (projectId: string, cursor: string | number | null) => write(`cursor:${projectId}`, cursor),
};
