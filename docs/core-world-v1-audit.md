# Resonera Core World v1 audited slice

Resonera currently delivers a single-player, server-backed vertical slice. Cerbanimo supplies project/task truth, settlement, rewards, XP, dependencies, chronicle, and events; Kamiya supplies guidance. See Kamiya's `docs/core-world-v1-audit.md` for the cross-repository matrix.

## Functional now

- Home, Threads, Map, Attunement, Journal, completion, onboarding, and Whisper routes render live Cerbanimo/Kamiya data.
- A static fantasy atlas is overlaid with real task/dependency nodes and committed state changes.
- Evidence drafts support summary, reflection, criteria acknowledgement, text evidence, and URL snapshot requests.
- Review/settlement status and exact server-authored reward entries are shown without client-side minting.
- World snapshot, cursor, and draft caching provide read/draft continuity; a real web reload under network failure is integration-tested.
- Contract version/digest is fail-closed on every Cerbanimo request.
- A clean native debug APK build, install, cold launch, and rendered UI pass is recorded in [android-validation-20260718.md](android-validation-20260718.md).

## Prototype or unimplemented

- Encounter scopes are stored labels, not private/shared communication channels.
- The party roster/invite backend is not a Resonera multiplayer, presence, or leader-management experience.
- The atlas is not a community-region generator. Venues, markets, dungeon chains, avatars, animated NPCs, combat/quizzes, spatial audio, photo/file upload, and live group chat are not implemented.
- Offline submissions are not queued or authoritative. The current web adapter uses local storage; native SQLite replay is future work.
- `EXPO_PUBLIC_CERBANIMO_API_TOKEN` is permitted only for development or disposable E2E builds. Production requires real login/session exchange and secure platform storage.
- Expo Android export and an API 34 emulator debug-APK pass are complete. Release signing, Play Store packaging, performance/accessibility certification, and physical-device coverage remain separate release gates.

Future flags remain off and must not be described as shipped behavior.
