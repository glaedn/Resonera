import identity from './cerbanimo.identity.json';

/**
 * Generated contract snapshot from @cerbanimo/api-contract 1.0.0.
 * Refresh with `pnpm contract:sync`; do not add client-only authoritative fields.
 */
export const CERBANIMO_CONTRACT_VERSION = identity.contractVersion;
export const CERBANIMO_CONTRACT_DIGEST = identity.digest;
export const CERBANIMO_CONTRACT_SCHEMAS = Object.freeze([...identity.schemas]);

export function checkCerbanimoContractIdentity(
  version: string | null | undefined,
  digest: string | null | undefined,
): { compatible: boolean; reason?: string } {
  if (!version || !digest) {
    return { compatible: false, reason: 'Cerbanimo did not provide its contract version and digest.' };
  }
  if (version !== CERBANIMO_CONTRACT_VERSION) {
    return {
      compatible: false,
      reason: `Unsupported Cerbanimo contract version ${version}; expected ${CERBANIMO_CONTRACT_VERSION}.`,
    };
  }
  if (digest !== CERBANIMO_CONTRACT_DIGEST) {
    return {
      compatible: false,
      reason: `Cerbanimo contract digest ${digest} does not match ${CERBANIMO_CONTRACT_DIGEST}.`,
    };
  }
  return { compatible: true };
}

export type TaskStatus =
  | 'pending'
  | 'active'
  | 'in_progress'
  | 'submitted'
  | 'under_review'
  | 'accepted_pending_settlement'
  | 'completed'
  | 'blocked';

export interface CommandActionPreview {
  id: string;
  status: string;
  preview_payload?: {
    title?: string;
    summary?: string;
    effects?: string[];
    confirmationRequired?: boolean;
  };
}

export interface AcceptanceSettlement {
  settlementId: string;
  status: 'queued' | 'processing' | 'completed' | 'blocked' | 'failed' | 'cancelled';
  task?: { id: string | number; title?: string; status?: string };
  project?: {
    id: string | number;
    title?: string;
    name?: string;
    status?: string;
    completed?: boolean;
    completedAt?: string | null;
    remainingRequiredTasks?: number;
  };
  rewards?: {
    contributor?: Array<{ amount: number; tokenType: string; postedAt?: string | null }>;
    peerReviewers?: Array<{ amount: number; tokenType: string; postedAt?: string | null }>;
    pmReviewer?: Array<{ amount: number; tokenType: string; postedAt?: string | null }>;
  };
  skillChanges?: Array<{ skillId: string | number; xpDelta: number; previousXp: number; newXp: number; previousLevel: number; newLevel: number; levelChanged: boolean }>;
  activatedTasks?: Array<{ id: string | number; name?: string; status?: string }>;
  storyEvent?: { created?: boolean; eventId?: string | null } | null;
  lastError?: { code?: string; message?: string; retryable?: boolean } | null;
  effectSummary?: Record<string, number>;
  allowedActions?: { confirm?: boolean; retry?: boolean; cancel?: boolean };
}

export interface CanonicalTask {
  id: string | number;
  projectId: string | number;
  title: string;
  objective?: string;
  status: TaskStatus | string;
  dependencies: Array<string | number>;
  rewardPreview?: { amount?: number; tokenAmount?: number; tokenType?: string; xp?: number } | null;
  skill?: { id?: string | number; name?: string } | null;
  automation?: {
    classification?: 'human_driven' | 'assisted_automation' | 'fully_automatable' | string;
    rationale?: string;
    requiredHumanInputs?: Array<{ key?: string; label?: string; description?: string; required?: boolean }>;
    validationRequirements?: Array<{ requirementId?: string; description?: string; proofTypes?: string[]; checks?: string[] }>;
  } | null;
  settlement?: AcceptanceSettlement | null;
  allowedActions: {
    view?: boolean;
    submitEvidence?: boolean;
    viewEvidence?: boolean;
    settle?: boolean;
    retrySettlement?: boolean;
  };
}

export interface QuestProfile {
  title?: string;
  premise?: string;
  desiredOutcome?: string | null;
  stakes?: string | null;
  openingScene?: string | null;
  keyThemes?: string[];
}

export interface PartyMessage {
  id: string | number;
  uuid?: string;
  projectId: string | number;
  actorUserId?: string | number | null;
  actorName: string;
  authorKind: 'player' | 'kamiya';
  content: string;
  clientMessageId?: string | null;
  createdAt: string;
}

export interface PartyMessageChannel {
  project?: { id: string | number; name?: string } | null;
  messages: PartyMessage[];
  nextCursor: number;
  allowedActions: { send: boolean };
}

export interface ProjectInvitePreview {
  invite: { id: string | number; projectId?: string | number; status: string; expiresAt?: string | null };
  project?: { id: string | number; name?: string; description?: string; visibility?: string };
  allowedActions?: { redeem?: boolean };
  status: string;
  unavailableReason?: string | null;
}

export interface ProjectInviteRedemption {
  projectId: string | number;
  calling?: { callingTitle?: string | null; roleArchetype?: string; status?: string };
}

export interface DomainEventEnvelope {
  id: string | number;
  eventType: string;
  projectId?: string | number;
  taskId?: string | number;
  timestamp?: string;
  payload: Record<string, unknown>;
}

export interface WorldState {
  contractVersion: string;
  region: { id: string; projectId: number; title: string; realmType: string; status: string; communityId?: number | null };
  project?: Record<string, unknown>;
  questProfile?: QuestProfile;
  party?: unknown;
  tasks: CanonicalTask[];
  activeTaskId: string | number | null;
  chronicle: Array<Record<string, unknown>>;
  resources: {
    tokenType: string;
    balance: number;
    experience?: Array<{
      id?: string | number;
      name?: string;
      skillName?: string;
      level?: number;
      exp?: number;
      xp?: number;
    }>;
  };
  events: DomainEventEnvelope[];
  eventCursor: string | number | null;
  featureFlags: Record<string, boolean>;
}

export interface AtlasProject {
  id: string | number;
  name: string;
  description: string;
  status: string;
  visibility: string;
  communityId: string | number | null;
  communityName: string | null;
  taskCount: number;
  completedTaskCount: number;
}

export interface AtlasCommunity {
  id: string | number;
  name: string;
  description: string;
  relationship: 'member' | 'adjacent';
  location: {
    city: string | null;
    state: string | null;
    country: string | null;
    formattedAddress: string | null;
  };
  memberCount: number;
  distanceKm: number | null;
  adjacencyReason: 'membership' | 'nearby' | 'same_state' | 'same_country' | 'federation' | string;
}

export interface AtlasState {
  actor: {
    id: string | number;
    username: string;
    profilePicture: string | null;
    location: AtlasCommunity['location'];
  };
  projects: AtlasProject[];
  communities: {
    active: AtlasCommunity[];
    adjacent: AtlasCommunity[];
  };
}

export interface EvidenceDraft {
  taskId: string;
  summary: string;
  reflection: string;
  sourceUrl: string;
  criteriaChecked: boolean;
  encounterMode: 'off' | 'private' | 'split_party' | 'shared_party';
  rewardPolicy: 'equal' | 'leader_weighted';
  partyLeaderUserId?: string;
  updatedAt: string;
}

export interface EvidenceBundle {
  id: string | number;
  task_id: string | number;
  status: string;
  summary?: string;
  reflection?: string;
  encounter_context?: Record<string, unknown>;
  items?: Array<Record<string, unknown>>;
  actionId?: string | number;
}
