const environmentProjectId = process.env.EXPO_PUBLIC_CERBANIMO_PROJECT_ID || '';

export const runtimeConfig = Object.freeze({
  apiBaseUrl: (process.env.EXPO_PUBLIC_CERBANIMO_API_URL || 'http://localhost:4000/api/v1').replace(/\/$/, ''),
  apiToken: process.env.EXPO_PUBLIC_CERBANIMO_API_TOKEN || process.env.EXPO_PUBLIC_CERBANIMO_DEV_AUTH_TOKEN || '',
  get projectId() {
    const queryProjectId = typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('projectId') || ''
      : '';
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
