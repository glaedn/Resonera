import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { runtimeConfig } from '../config/runtime';
import type { AtlasState, WorldState } from '../contracts/cerbanimo';
import { ApiProblem, cerbanimoRepository } from './remote/CerbanimoRepository';
import { useStore } from '../state/store';
import { useCerbanimoAuth } from '../auth/CerbanimoAuthProvider';

export const atlasQueryKey = (actorKey = 'anonymous') => ['cerbanimo', 'atlas', actorKey] as const;
export const worldQueryKey = (projectId: string | number, actorKey = 'anonymous') => ['cerbanimo', 'world', actorKey, String(projectId)] as const;

function useActorCacheKey(): string {
  const auth = useCerbanimoAuth();
  return auth.user?.sub || auth.tokenSource;
}

export function useWorldState(): UseQueryResult<WorldState, ApiProblem> {
  const projectId = useStore(state => state.activeProjectId) || runtimeConfig.projectId;
  const actorKey = useActorCacheKey();
  return useQuery({
    queryKey: worldQueryKey(projectId, actorKey),
    queryFn: () => cerbanimoRepository.getWorld(projectId),
    enabled: Boolean(projectId),
    refetchInterval: runtimeConfig.pollMs,
    staleTime: 1500,
    retry: (count, error) => error.status !== 401 && count < 2,
  });
}

export function useAtlasState(): UseQueryResult<AtlasState, ApiProblem> {
  const actorKey = useActorCacheKey();
  return useQuery({
    queryKey: atlasQueryKey(actorKey),
    queryFn: () => cerbanimoRepository.getAtlas(),
    staleTime: 30_000,
    retry: (count, error) => error.status !== 401 && count < 2,
  });
}
