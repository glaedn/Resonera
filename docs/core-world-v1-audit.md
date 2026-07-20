# Resonera Core World v1 audited slice

Resonera currently delivers a single-player, server-backed vertical slice. Cerbanimo supplies project/task truth, settlement, rewards, XP, dependencies, chronicle, and events; Kamiya supplies guidance. See Kamiya's `docs/core-world-v1-audit.md` for the cross-repository matrix.

## Functional now

- Home, Threads, Map, Attunement, Journal, completion, onboarding, and Whisper routes render live Cerbanimo/Kamiya data.
- The Living Atlas has project, community, and regional levels. Project tasks tile diagonally in six-anchor chunks; Community Center venues use canonical landmark positions; the regional level reads the signed-in actor's active and adjacent communities.
- Resonera web can sign in through Cerbanimo's nonce-bound Auth0 popup bridge. User-scoped tokens take precedence over the disposable local development token.
- Evidence drafts support summary, reflection, criteria acknowledgement, text evidence, and URL snapshot requests.
- Review/settlement status and exact server-authored reward entries are shown without client-side minting.
- World snapshot, cursor, and draft caching provide read/draft continuity; a real web reload under network failure is integration-tested.
- Contract version/digest is fail-closed on every Cerbanimo request.
- A clean native debug APK build, install, cold launch, and rendered UI pass is recorded in [android-validation-20260718.md](android-validation-20260718.md).

## Prototype or unimplemented

- Encounter scopes are stored labels, not private/shared communication channels.
- The party roster/invite backend is not a Resonera multiplayer, presence, or leader-management experience.
- Community venues are navigable atlas landmarks, but venue detail screens, market transactions, dungeon encounter gameplay, avatars, animated NPCs, combat/quizzes, spatial audio, photo/file upload, and live group chat are not implemented.
- Offline submissions are not queued or authoritative. The current web adapter uses local storage; native SQLite replay is future work.
- `EXPO_PUBLIC_CERBANIMO_API_TOKEN` is permitted only for development or disposable E2E builds. Web account sessions use the Cerbanimo Auth0 bridge and browser session storage; production native login and SecureStore persistence remain release work.
- Expo Android export and an API 34 emulator debug-APK pass are complete. Release signing, Play Store packaging, performance/accessibility certification, and physical-device coverage remain separate release gates.

Future flags remain off and must not be described as shipped behavior.
