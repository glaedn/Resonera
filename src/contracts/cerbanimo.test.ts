import { describe, expect, it } from 'vitest';
import {
  CERBANIMO_CONTRACT_DIGEST,
  CERBANIMO_CONTRACT_VERSION,
  checkCerbanimoContractIdentity,
} from './cerbanimo';

describe('Cerbanimo contract snapshot', () => {
  it('pins the reviewed cross-app contract version', () => {
    expect(CERBANIMO_CONTRACT_VERSION).toBe('1.0.0');
    expect(CERBANIMO_CONTRACT_DIGEST).toMatch(/^sha256:[a-f0-9]{64}$/);
    expect(checkCerbanimoContractIdentity(CERBANIMO_CONTRACT_VERSION, CERBANIMO_CONTRACT_DIGEST)).toEqual({ compatible: true });
  });

  it.each([
    [null, CERBANIMO_CONTRACT_DIGEST],
    [CERBANIMO_CONTRACT_VERSION, null],
    ['0.9.0', CERBANIMO_CONTRACT_DIGEST],
    [CERBANIMO_CONTRACT_VERSION, 'sha256:stale'],
  ])('rejects a missing or incompatible identity (%s, %s)', (version, digest) => {
    expect(checkCerbanimoContractIdentity(version, digest).compatible).toBe(false);
  });
});
