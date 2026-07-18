# Resonera

> An Android-first React Native app that turns real projects into a living world of resonance, exploration, and shared progress.

Resonera is the player-facing experience for the Cerbanimo ecosystem. Real intentions become **Threads**, project dependencies become **luminous paths**, meaningful work becomes **attunement**, and completed outcomes visibly change the world.

> Current audited status: a server-backed vertical slice is functional on web and a native API 34 emulator build. Resonera web supports Cerbanimo account sign-in and a three-level Living Atlas; multiplayer channels, full venue screens, avatars, combat/quizzes, audio, photo upload, native offline replay, and native production authentication remain future work. See [docs/core-world-v1-audit.md](docs/core-world-v1-audit.md).

Kamiya, the Lorekeeper, acts as the persistent Game Master and executive companion. She helps the player interpret goals, choose next steps, prepare for real-world work, reflect on results, and coordinate with other people without replacing deterministic controls.

## Product Direction

Resonera is not a task manager wearing a fantasy costume. It is intended to become a coherent game whose world state is generated from real projects, relationships, skills, artifacts, and outcomes.

The visual direction is **mystical instrument**, not battle HUD:

- resonance, harmony, memory, echoes, luminous threads, botanical sigils, and crystalline attunement
- calm exploration instead of combat-first framing
- meaningful progression instead of casino-style stimulation
- clear controls and readable information beneath the atmosphere
- AI where interpretation is useful, deterministic systems where correctness matters

## Platform Strategy

Resonera is being built **Android first** with React Native and TypeScript.

The initial release target is Android phones in portrait orientation. The architecture should avoid unnecessary Android-only coupling so that iOS, tablets, desktop companions, and web views can follow later, but Android usability and release quality are the first acceptance bar.

### Recommended foundation

- **React Native** with the New Architecture
- **Expo** with development builds and Continuous Native Generation
- **Expo Router** for file-based navigation and deep links
- **TypeScript** in strict mode
- **EAS Build / Submit / Update** for Android delivery
- **TanStack Query** for server state
- **Zustand** for small, local application state
- **Zod** for runtime validation
- **React Hook Form** for structured input
- **Expo SQLite** for offline cache and queued mutations
- **Expo SecureStore** for session credentials
- **React Native Reanimated** and **Gesture Handler** for motion and touch interaction
- **react-native-svg** for custom sigils and map markers
- **React Native Skia**, used selectively for map rendering or effects only when profiling justifies the added binary weight

Use latest stable, mutually compatible versions. Do not pin versions in architecture documents; the lockfile is the source of truth.

## Key Experiences (product direction)

### Home HUD

The Home screen answers four questions quickly:

1. What am I becoming?
2. What am I trying to accomplish?
3. What should happen next?
4. What changed because I acted?

It contains the persistent minimap, active Thread, current resonance, a small set of Today’s Threads, recent attunements, and the collapsed Kamiya whisper bar.

### Whisper Console

The Whisper Console expands Kamiya into an in-world conversation and lore interface. It supports:

- project and career guidance
- structured planning
- reflection and interpretation
- NPC dialogue
- narrative choices
- explanation of gates and dependencies
- deterministic actions such as inviting allies or opening a Thread

Chat is never the only route to a critical action.

### Living Map

Cerbanimo dependency graphs become explorable regions:

- project or endeavor → region or story arc
- dependency → path or gate
- task → encounter, node, or stop
- milestone → sanctuary, landmark, or chapter
- stakeholder → NPC, ally, patron, or party member
- artifact → echo, ledger, relic, or proof
- completion → harmonization and visible world change

### Attunement

The character interface displays growth derived from real behavior and verified outcomes:

- resonance and harmony
- skills and traits
- titles and specializations
- companions and bonds
- attunement paths
- badges and chronicle entries

Growth should be explainable. The app must show what evidence caused a stat or skill to change.

### Thread Completion

The intended completion encounter may eventually accept the following. The audited slice currently supports notes/reflection, criteria acknowledgement, text evidence, and URL snapshots only:

- notes or a reflection
- a source link
- a photo or screenshot
- a checklist
- a linked Cerbanimo artifact
- approval from another participant

The completion scene explains why the real action matters to the story, previews rewards, and updates the map, chronicle, and character state.

## Icon Strategy

Resonera uses a layered icon system rather than one giant mixed library.

### 1. Resonera Sigils, primary identity

Create a small custom SVG family for concepts that belong uniquely to the product:

- Resonance
- Harmonics
- Insight
- Essence
- Attunement
- Thread
- Echo
- Sanctuary
- Gateway
- Chronicle
- Kamiya / Whisper

These icons define the brand and should appear in navigation, major progression components, and key state changes.

### 2. RPG Awesome, world semantics

Use a curated subset of **RPG Awesome** for fantasy-world objects and map semantics such as books, gates, crystals, plants, potions, companions, locations, and artifacts.

Preferred integration:

- vendor only approved SVGs from the official raw set
- convert them to `react-native-svg` components
- wrap them in a semantic `WorldIcon` component
- record source and license in `THIRD_PARTY_NOTICES.md`
- avoid combat symbols unless a specific world or campaign calls for them

Do not import the entire icon font by default.

### 3. Phosphor, utility controls

Use `phosphor-react-native` for ordinary interface actions such as:

- back
- close
- search
- share
- camera
- microphone
- attachment
- notifications
- settings
- overflow menu

Use one weight consistently per context. Utility icons should not compete with Resonera sigils.

### Icon rules

- Never mix more than two icon families in one small component.
- Use semantic names in code, not library names.
- Every icon-only button requires an accessibility label.
- Important states must not rely on color alone.
- The icon registry is the only place feature code may select an icon provider.

Example:

```tsx
<Icon name="thread.active" size="md" tone="resonance" />
<Icon name="utility.search" size="sm" />
<Icon name="world.archive" size="lg" />
```

## Repository Layout

```text
resonera/
├── src/
│   ├── app/                    # Expo Router routes and layouts
│   ├── features/
│   │   ├── home/
│   │   ├── map/
│   │   ├── threads/
│   │   ├── whisper/
│   │   ├── attunement/
│   │   ├── journal/
│   │   ├── onboarding/
│   │   └── profile/
│   ├── domain/                 # Entities, value objects, use cases
│   ├── data/                   # Repositories, API client, SQLite, sync
│   ├── services/               # Auth, telemetry, uploads, notifications
│   ├── state/                  # Small cross-feature client state
│   ├── ui/                     # Design system and shared components
│   ├── assets/
│   │   ├── icons/
│   │   ├── illustrations/
│   │   ├── fonts/
│   │   └── audio/
│   ├── config/
│   └── test/
├── android/                    # Generated/native Android project
├── docs/
├── app.config.ts
├── eas.json
├── package.json
├── tsconfig.json
├── README.md
├── Jules.md
├── ARCHITECTURE.md
├── DESIGN_SYSTEM.md
├── LORE.md
├── GAME_MECHANICS.md
├── AI.md
└── CONTRIBUTING.md
```

## Getting Started

### Prerequisites

- Node.js version specified by the repository
- pnpm
- Android Studio
- Android SDK and an emulator or physical Android device
- Expo account for EAS workflows
- access to the Resonera/Cerbanimo development environment

### Install

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The project should use an Expo development build rather than relying on Expo Go once custom native dependencies are introduced.

### Common commands

```bash
pnpm dev                 # Start Metro for the development build
pnpm android             # Run locally on Android
pnpm test                # Unit and component tests
pnpm test:e2e            # Maestro smoke tests
pnpm lint                # ESLint
pnpm typecheck           # TypeScript
pnpm format              # Prettier
pnpm build:android:dev   # Development APK
pnpm build:android:qa    # Internal QA build
pnpm build:android:prod  # Production AAB
```

Scripts are contractual. Keep this section synchronized with `package.json`.

## Environment Variables

The mobile app may contain public configuration, but never secrets.

```dotenv
EXPO_PUBLIC_CERBANIMO_API_URL=http://localhost:4000/api/v1
EXPO_PUBLIC_CERBANIMO_WEB_URL=http://localhost:3000
EXPO_PUBLIC_CERBANIMO_PROJECT_ID=1
EXPO_PUBLIC_KAMIYA_API_URL=http://localhost:4177
EXPO_PUBLIC_WORLD_POLL_MS=4000
```

On web, **Sign in** opens Cerbanimo's nonce-bound Auth0 bridge and keeps the user-scoped access token in browser session storage. `EXPO_PUBLIC_CERBANIMO_API_TOKEN` is an optional disposable development/E2E fallback only; never ship a privileged token in an Expo bundle.

LLM provider keys, Cerbanimo service credentials, signing secrets, and privileged tokens must remain on the backend.

## Documentation

| File | Purpose |
|---|---|
| `Jules.md` | Feature roadmap and implementation checklists |
| `ARCHITECTURE.md` | Application boundaries, modules, data flow, offline sync, and Android delivery |
| `DESIGN_SYSTEM.md` | Visual language, tokens, icons, components, motion, and accessibility |
| `LORE.md` | Canonical world language, entities, tone, and narrative constraints |
| `GAME_MECHANICS.md` | Progression, currencies, Threads, maps, parties, rewards, and balancing |
| `AI.md` | Kamiya architecture, prompts, tools, memory, structured output, and evaluation |
| `CONTRIBUTING.md` | Setup, workflow, testing, pull requests, assets, and definition of done |
| `docs/android-validation-20260718.md` | Audited API 34 APK build, install, launch, and screenshot evidence |

## Architecture Boundary

- **Cerbanimo** owns structured truth, project graphs, people, roles, skills, artifacts, permissions, events, and deterministic progression rules.
- **Resonera** owns the Android player experience, world rendering, interaction, moment-to-moment game loop, and local offline experience.
- **Kamiya** owns interpretation, narration, planning assistance, adaptive framing, and orchestration through approved backend tools.

The mobile app never treats model output as authoritative state. Authoritative changes pass through validated backend commands.

## Android Definition of Done

A feature is not done until it:

- works on a small Android phone and a modern large Android phone
- supports hardware back behavior
- handles edge-to-edge system bars and the on-screen keyboard
- has TalkBack labels and sensible focus order
- respects system font scaling
- respects Reduce Motion
- has loading, empty, offline, retry, and error states
- avoids visible jank on target hardware
- has analytics events only where product-approved
- has tests appropriate to its risk

## Project Status

Pre-production. The first server-backed single-player read/submit/settlement slice and an API 34 debug-emulator pass exist; creation, Android release signing and physical-device coverage, production identity, multiplayer communication, richer evidence, and the broader game overlay remain future work.

## Official Technology References

- React Native: https://reactnative.dev/
- React Native New Architecture: https://reactnative.dev/architecture/landing-page
- Expo: https://docs.expo.dev/
- Expo Router: https://docs.expo.dev/router/introduction/
- EAS Build: https://docs.expo.dev/build/setup/
- EAS Update: https://docs.expo.dev/eas-update/introduction/
- React Native Reanimated: https://docs.swmansion.com/react-native-reanimated/
- React Native Skia: https://shopify.github.io/react-native-skia/
- React Native Vector Icons migration: https://github.com/oblador/react-native-vector-icons/blob/master/MIGRATION.md
- RPG Awesome: https://github.com/nagoshiashumari/Rpg-Awesome
- RPG Awesome raw SVGs: https://github.com/nagoshiashumari/rpg-awesome-raw
- Phosphor React Native: https://github.com/duongdev/phosphor-react-native

## License

Private project unless and until a separate license is added. Third-party assets retain their original licenses.
