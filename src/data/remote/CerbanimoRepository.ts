import { currentCerbanimoAccessToken } from '../../auth/cerbanimoAuth';
import { runtimeConfig } from '../../config/runtime';
import { checkCerbanimoContractIdentity } from '../../contracts/cerbanimo';
import type {
  AcceptanceSettlement,
  AtlasState,
  CommandActionPreview,
  EvidenceBundle,
  EvidenceDraft,
  PartyMessage,
  PartyMessageChannel,
  ProjectInvitePreview,
  ProjectInviteRedemption,
  WorldState,
} from '../../contracts/cerbanimo';
import { safeStorage } from '../storage/storage';

interface ApiEnvelope<T> { ok: boolean; data: T; error?: { code?: string; message?: string; details?: unknown } | null }

export class ApiProblem extends Error {
  constructor(message: string, readonly status: number, readonly code?: string, readonly details?: unknown) {
    super(message);
  }
}

function isOfflineFailure(error: unknown): boolean {
  return error instanceof TypeError || (error instanceof Error && /network|fetch|offline/i.test(error.message));
}

export class CerbanimoRepository {
  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const accessToken = currentCerbanimoAccessToken();
    if (!accessToken) throw new ApiProblem('Connect your Cerbanimo account to enter a live realm.', 401, 'CLIENT_TOKEN_MISSING');
    let response: Response;
    try {
      response = await fetch(`${runtimeConfig.apiBaseUrl}${path}`, {
        ...init,
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...init.headers,
        },
      });
    } catch (error) {
      throw new ApiProblem(isOfflineFailure(error) ? 'The realm is offline. Drafts remain available; submissions and rewards require the server.' : String(error), 0, 'OFFLINE');
    }
    const compatibility = checkCerbanimoContractIdentity(
      response.headers.get('x-cerbanimo-contract-version'),
      response.headers.get('x-cerbanimo-contract-digest'),
    );
    if (!compatibility.compatible) {
      throw new ApiProblem(compatibility.reason || 'Cerbanimo contract is incompatible.', response.status, 'CONTRACT_INCOMPATIBLE');
    }
    const envelope = (await response.json()) as ApiEnvelope<T>;
    if (!response.ok || !envelope.ok) {
      throw new ApiProblem(envelope.error?.message || `Cerbanimo request failed (${response.status})`, response.status, envelope.error?.code, envelope.error?.details);
    }
    return envelope.data;
  }

  async getWorld(projectId = runtimeConfig.projectId): Promise<WorldState> {
    if (!projectId) throw new ApiProblem('Set EXPO_PUBLIC_CERBANIMO_PROJECT_ID to select a live realm.', 400, 'PROJECT_ID_MISSING');
    try {
      const cursor = await safeStorage.getEventCursor(projectId);
      const query = cursor == null ? '' : `?after=${encodeURIComponent(String(cursor))}`;
      const world = await this.request<WorldState>(`/projects/${encodeURIComponent(projectId)}/world-state${query}`);
      await safeStorage.saveWorld(projectId, world);
      await safeStorage.saveEventCursor(projectId, world.eventCursor);
      return world;
    } catch (error) {
      if (error instanceof ApiProblem && (error.status === 0 || error.code === 'OFFLINE')) {
        const cached = await safeStorage.getWorld(projectId);
        if (cached) return { ...cached, featureFlags: { ...cached.featureFlags, offlineSnapshot: true } };
      }
      throw error;
    }
  }

  getAtlas(): Promise<AtlasState> {
    return this.request<AtlasState>('/me/atlas');
  }

  getPartyMessages(projectId: string | number): Promise<PartyMessageChannel> {
    return this.request(`/projects/${encodeURIComponent(String(projectId))}/messages?limit=200`);
  }

  postPartyMessage(
    projectId: string | number,
    input: { content: string; authorKind: PartyMessage['authorKind']; clientMessageId: string },
  ): Promise<{ message: PartyMessage }> {
    return this.request(`/projects/${encodeURIComponent(String(projectId))}/messages`, {
      method: 'POST',
      body: JSON.stringify({ ...input, sourceClient: 'resonera' }),
    });
  }

  previewProjectInvite(token: string): Promise<ProjectInvitePreview> {
    return this.request(`/project-invites/${encodeURIComponent(token)}/preview`);
  }

  redeemProjectInvite(token: string): Promise<ProjectInviteRedemption> {
    return this.request(`/project-invites/${encodeURIComponent(token)}/redeem`, {
      method: 'POST',
      body: '{}',
    });
  }

  createEvidenceBundle(taskId: string, draft: EvidenceDraft): Promise<{ bundle: EvidenceBundle } | EvidenceBundle> {
    return this.request(`/tasks/${encodeURIComponent(taskId)}/evidence/bundles`, {
      method: 'POST',
      body: JSON.stringify({
        summary: draft.summary,
        reflection: draft.reflection,
        sourceKind: 'human',
        encounterContext: {
          mode: draft.encounterMode,
          npc: draft.encounterMode === 'off' ? 'off' : 'kamiya',
          rewardPolicy: draft.rewardPolicy,
          partyLeaderUserId: draft.partyLeaderUserId || null,
        },
      }),
    });
  }

  addTextEvidence(taskId: string, bundleId: string, draft: EvidenceDraft): Promise<unknown> {
    return this.request(`/tasks/${encodeURIComponent(taskId)}/evidence/bundles/${encodeURIComponent(bundleId)}/items`, {
      method: 'POST',
      body: JSON.stringify({ evidenceType: 'text', title: 'Attuner field report', textContent: draft.reflection || draft.summary }),
    });
  }

  fetchUrlEvidence(taskId: string, bundleId: string, draft: EvidenceDraft): Promise<unknown> {
    return this.request(`/tasks/${encodeURIComponent(taskId)}/evidence/bundles/${encodeURIComponent(bundleId)}/fetch-url`, {
      method: 'POST',
      body: JSON.stringify({ url: draft.sourceUrl, title: draft.summary || 'Luminous artifact' }),
    });
  }

  previewEvidence(taskId: string, bundleId: string): Promise<{ action: CommandActionPreview; bundle: EvidenceBundle }> {
    return this.request(`/tasks/${encodeURIComponent(taskId)}/evidence/bundles/${encodeURIComponent(bundleId)}/preview`, {
      method: 'POST', body: JSON.stringify({ sourceClient: 'resonera' }),
    });
  }

  confirmAction(actionId: string): Promise<unknown> {
    return this.request(`/actions/${encodeURIComponent(actionId)}/confirm`, { method: 'POST', body: '{}' });
  }

  getReview(taskId: string): Promise<Record<string, unknown>> {
    return this.request(`/tasks/${encodeURIComponent(taskId)}/review-status`);
  }

  getSettlement(taskId: string): Promise<AcceptanceSettlement> {
    return this.request(`/tasks/${encodeURIComponent(taskId)}/settlement`);
  }
}

export const cerbanimoRepository = new CerbanimoRepository();
