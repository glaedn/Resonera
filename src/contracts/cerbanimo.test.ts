import { describe, expect, it } from 'vitest';
import { CERBANIMO_CONTRACT_VERSION } from './cerbanimo';

describe('Cerbanimo contract snapshot', () => {
  it('pins the reviewed cross-app contract version', () => {
    expect(CERBANIMO_CONTRACT_VERSION).toBe('1.0.0');
  });
});
