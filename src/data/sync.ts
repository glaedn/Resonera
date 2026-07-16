import { useStore } from '../state/store';

export type CommandStatus = 'queued' | 'sending' | 'blocked' | 'failed';

export interface PendingCommand {
  localId: string;
  commandType: string;
  entityId: string;
  baseRevision?: string;
  payload: unknown;
  createdAt: string;
  retryCount: number;
  status: CommandStatus;
}

export interface SyncConflict {
  commandId: string;
  serverVersion: number;
  localVersion: number;
  fieldName: string;
  localValue: unknown;
  serverValue: unknown;
}

class SyncEngine {
  private outbox: PendingCommand[] = [];
  private isOnlineStatus: boolean = true;
  private listeners: Set<(status: boolean) => void> = new Set();

  constructor() {
    // Attempt to load from storage if in browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('resonera_sync_outbox');
      if (saved) {
        try {
          this.outbox = JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved outbox queue', e);
        }
      }
    }
  }

  // Check current network status
  public isOnline(): boolean {
    return this.isOnlineStatus;
  }

  // Set network status and trigger sync if going online
  public setOnlineStatus(online: boolean): void {
    if (this.isOnlineStatus !== online) {
      this.isOnlineStatus = online;
      console.log(`Network status changed: ${online ? 'ONLINE' : 'OFFLINE'}`);
      this.listeners.forEach((listener) => listener(online));
      if (online) {
        this.processOutbox();
      }
    }
  }

  // Subscribe to connectivity changes
  public subscribeToConnection(listener: (status: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  // Get current queued commands
  public getOutbox(): PendingCommand[] {
    return [...this.outbox];
  }

  // Enqueue command for execution or sync
  public enqueueCommand(commandType: string, entityId: string, payload: unknown, baseRevision?: string): void {
    const newCommand: PendingCommand = {
      localId: `cmd_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      commandType,
      entityId,
      baseRevision,
      payload,
      createdAt: new Date().toISOString(),
      retryCount: 0,
      status: 'queued',
    };

    this.outbox.push(newCommand);
    this.saveOutboxToLocalStorage();

    // If online, attempt immediate execution, otherwise keep queued optimistically
    if (this.isOnlineStatus) {
      this.processOutbox();
    } else {
      console.log(`Command enqueued offline: ${commandType} on ${entityId}`);
    }
  }

  // Process and replay all pending commands in order
  public async processOutbox(): Promise<void> {
    if (!this.isOnlineStatus || this.outbox.length === 0) return;

    console.log(`Processing outbox queue. Total pending: ${this.outbox.length}`);
    const queue = [...this.outbox];

    for (const cmd of queue) {
      if (cmd.status === 'blocked' || cmd.status === 'failed') continue;

      cmd.status = 'sending';
      this.saveOutboxToLocalStorage();

      try {
        await this.replayCommand(cmd);
        // On success, remove from outbox queue
        this.outbox = this.outbox.filter((c) => c.localId !== cmd.localId);
        this.saveOutboxToLocalStorage();
        console.log(`Successfully synced command: ${cmd.commandType}`);
      } catch (error: any) {
        cmd.retryCount += 1;
        if (error.status === 409) {
          // Conflict status code
          cmd.status = 'blocked';
          this.handleConflict(cmd, error.conflict);
        } else {
          cmd.status = cmd.retryCount >= 3 ? 'failed' : 'queued';
        }
        this.saveOutboxToLocalStorage();
        console.error(`Failed to sync command ${cmd.commandType}:`, error);
        break; // Stop queue processing on network/server error to preserve sequential order
      }
    }
  }

  // Simulate command replay to Cerbanimo Backend
  private async replayCommand(cmd: PendingCommand): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate potential conflicts for demonstrative purpose
        if (cmd.commandType === 'thread.complete' && cmd.baseRevision === 'outdated') {
          reject({
            status: 409,
            conflict: {
              commandId: cmd.localId,
              serverVersion: 3,
              localVersion: 2,
              fieldName: 'completedSteps',
              localValue: cmd.payload,
              serverValue: ['step_1', 'step_2', 'step_3_remote'],
            },
          });
        } else {
          resolve();
        }
      }, 800);
    });
  }

  // Resolve conflict using client or server authoritative strategy
  public resolveConflict(conflict: SyncConflict, strategy: 'server-authoritative' | 'client-authoritative' | 'merge'): void {
    console.log(`Resolving conflict for ${conflict.commandId} with strategy: ${strategy}`);
    this.outbox = this.outbox.filter((c) => c.localId !== conflict.commandId);
    this.saveOutboxToLocalStorage();

    if (strategy === 'client-authoritative') {
      // Re-queue with latest server version as base revision
      const cmd = this.outbox.find((c) => c.localId === conflict.commandId);
      if (cmd) {
        this.enqueueCommand(cmd.commandType, cmd.entityId, cmd.payload, `rev_${conflict.serverVersion}`);
      }
    } else {
      // Server authoritative: accept server value and notify UI
      console.log(`Accepted server authoritative value for field ${conflict.fieldName}`);
    }
  }

  private handleConflict(cmd: PendingCommand, conflict: SyncConflict): void {
    console.warn(`Sync Conflict detected in field "${conflict.fieldName}":`, conflict);
  }

  private saveOutboxToLocalStorage(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('resonera_sync_outbox', JSON.stringify(this.outbox));
    }
  }
}

export const syncEngine = new SyncEngine();
