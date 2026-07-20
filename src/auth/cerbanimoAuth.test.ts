import { describe, expect, it } from 'vitest';
import { cerbanimoSessionDisplayName, isBridgeMessage, isSessionExpired, normalizeOrigin } from './cerbanimoAuth';

describe('Cerbanimo account bridge', () => {
  it('normalizes trusted origins without retaining paths', () => {
    expect(normalizeOrigin('http://localhost:3000/auth/bridge/start')).toBe('http://localhost:3000');
  });

  it('accepts only nonce-bound bearer success messages', () => {
    expect(
      isBridgeMessage({
        type: 'CERBANIMO_AUTH_BRIDGE_SUCCESS',
        tokenType: 'Bearer',
        accessToken: 'user-token',
        nonce: 'one',
      })
    ).toBe(true);
    expect(
      isBridgeMessage({
        type: 'CERBANIMO_AUTH_BRIDGE_SUCCESS',
        tokenType: 'Basic',
        accessToken: 'user-token',
        nonce: 'one',
      })
    ).toBe(false);
    expect(
      isBridgeMessage({ type: 'CERBANIMO_AUTH_BRIDGE_SUCCESS', tokenType: 'Bearer', accessToken: '', nonce: 'one' })
    ).toBe(false);
  });

  it('normalizes second and millisecond expirations', () => {
    expect(isSessionExpired(2_000, 1_999_999)).toBe(false);
    expect(isSessionExpired(2_000, 2_000_001_000)).toBe(true);
    expect(isSessionExpired(2_000_000_000_000, 2_000_000_000_001)).toBe(true);
  });

  it('uses the best available account display name', () => {
    expect(
      cerbanimoSessionDisplayName({
        tokenType: 'Bearer',
        accessToken: 'token',
        user: { name: 'Cami Ryn', email: 'cami@example.test' },
      })
    ).toBe('Cami Ryn');
  });
});
