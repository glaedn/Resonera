import { describe, expect, it } from 'vitest';
import { allowsInsecureStaticToken } from './runtime';

describe('static API token guard', () => {
  it('fails closed for production bundles', () => {
    expect(allowsInsecureStaticToken('production', undefined)).toBe(false);
    expect(allowsInsecureStaticToken('production', 'false')).toBe(false);
  });

  it('permits only development or an explicit disposable E2E opt-in', () => {
    expect(allowsInsecureStaticToken('development', undefined)).toBe(true);
    expect(allowsInsecureStaticToken('production', 'true')).toBe(true);
  });
});
