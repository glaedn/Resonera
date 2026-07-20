const environmentProjectId = process.env.EXPO_PUBLIC_CERBANIMO_PROJECT_ID || '';
const publicApiToken = process.env.EXPO_PUBLIC_CERBANIMO_API_TOKEN || process.env.EXPO_PUBLIC_CERBANIMO_DEV_AUTH_TOKEN || '';
export function allowsInsecureStaticToken(nodeEnv?: string, explicitTestOptIn?: string): boolean {
  return nodeEnv !== 'production' || explicitTestOptIn === 'true';
}

export function projectIdFromLocation(location?: { search?: string } | null): string {
  if (!location?.search) return '';
  return new URLSearchParams(location.search).get('projectId') || '';
}

const allowInsecureStaticToken = allowsInsecureStaticToken(
  process.env.NODE_ENV,
  process.env.EXPO_PUBLIC_ALLOW_INSECURE_TEST_TOKEN,
);

export const runtimeConfig = Object.freeze({
  apiBaseUrl: (process.env.EXPO_PUBLIC_CERBANIMO_API_URL || 'http://localhost:4000/api/v1').replace(/\/$/, ''),
  cerbanimoWebUrl: (process.env.EXPO_PUBLIC_CERBANIMO_WEB_URL || 'http://localhost:3000').replace(/\/$/, ''),
  // EXPO_PUBLIC values are compiled into the client bundle. Production auth must
  // replace this test-only bridge with a user session kept in platform storage.
  apiToken: allowInsecureStaticToken ? publicApiToken : '',
  insecureStaticTokenEnabled: Boolean(publicApiToken && allowInsecureStaticToken),
  get projectId() {
    // React Native defines `window` but not the browser-only `window.location`.
    const queryProjectId = projectIdFromLocation(
      typeof window !== 'undefined' ? window.location : undefined,
    );
    return queryProjectId || environmentProjectId;
  },
  kamiyaApiUrl: (process.env.EXPO_PUBLIC_KAMIYA_API_URL || 'http://localhost:4177').replace(/\/$/, ''),
  pollMs: Number(process.env.EXPO_PUBLIC_WORLD_POLL_MS || 4000),
});

export const futureFeatureFlags = Object.freeze({
  communityRegions: process.env.EXPO_PUBLIC_FEATURE_COMMUNITY_REGIONS === 'true',
  communityMarket: process.env.EXPO_PUBLIC_FEATURE_COMMUNITY_MARKET === 'true',
  dungeonChains: process.env.EXPO_PUBLIC_FEATURE_DUNGEON_CHAINS === 'true',
  animatedNpcs: process.env.EXPO_PUBLIC_FEATURE_ANIMATED_NPCS === 'true',
  spatialAudio: process.env.EXPO_PUBLIC_FEATURE_SPATIAL_AUDIO === 'true',
});
