import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { runtimeConfig } from '../config/runtime';
import type { WorldState } from '../contracts/cerbanimo';
import { ApiProblem, cerbanimoRepository } from './remote/CerbanimoRepository';

export const worldQueryKey = ['cerbanimo', 'world', runtimeConfig.projectId] as const;

export function useWorldState(): UseQueryResult<WorldState, ApiProblem> {
  return useQuery({
    queryKey: worldQueryKey,
    queryFn: () => cerbanimoRepository.getWorld(),
    refetchInterval: runtimeConfig.pollMs,
    staleTime: 1500,
    retry: (count, error) => error.status !== 401 && count < 2,
  });
}
