import { describe, expect, it } from 'vitest';
import { allowsInsecureStaticToken, projectIdFromLocation } from './runtime';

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

describe('project query selection', () => {
  it('treats a native window without location as having no query override', () => {
    expect(projectIdFromLocation(undefined)).toBe('');
    expect(projectIdFromLocation(null)).toBe('');
    expect(projectIdFromLocation({})).toBe('');
  });

  it('reads a browser project override when present', () => {
    expect(projectIdFromLocation({ search: '?projectId=realm-42' })).toBe('realm-42');
  });
});
