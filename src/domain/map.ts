export type WorldNodeKind = 'sanctuary' | 'gateway' | 'encounter' | 'resource' | 'landmark';
export type WorldNodeStatus = 'hidden' | 'revealed' | 'active' | 'blocked' | 'attuned' | 'locked' | 'unlocked' | 'completed';

export interface WorldNode {
  id: string;
  threadId?: string;
  taskId?: string;
  kind: WorldNodeKind;
  status: WorldNodeStatus;
  title: string;
  plainTitle: string;
  description: string;
  lockReason?: string;
  x: number;
  y: number;
}

export interface WorldPath {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  status: 'locked' | 'unlocked' | 'completed';
}
