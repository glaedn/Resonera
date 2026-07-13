# Resonera Architecture

## 1. Purpose

This document defines the technical direction for Resonera as an **Android-first React Native application** connected to Cerbanimo and Kamiya.

The design optimizes for:

- reliable Android delivery
- fast iteration
- offline resilience
- deterministic state changes
- explainable AI behavior
- a highly visual, animated game interface
- future iOS and web expansion without making them initial release blockers

## 2. System Boundary

### Cerbanimo

Cerbanimo is the authoritative platform layer.

It owns:

- users, identities, profiles, roles, permissions, teams, and invitations
- endeavors, projects, Threads, tasks, dependencies, milestones, and artifacts
- skills, interests, values, evidence, approvals, and outcomes
- event history and audit records
- deterministic progression and reward calculations
- integration APIs and webhook/event delivery
- AI tool endpoints and approval rules

### Resonera

Resonera is the Android player client.

It owns:

- navigation and local presentation state
- world, map, character, Thread, journal, and NPC interfaces
- local caching and queued mutations
- motion, audio, haptics, and accessibility behavior
- optimistic UI where safe
- interaction telemetry approved by product policy
- secure storage of short-lived session material

Resonera does not own authoritative project state or currency calculations.

### Kamiya

Kamiya is a backend-mediated AI orchestration layer.

She may:

- interpret ambiguous intent
- summarize project state
- propose plans
- generate narrative framing
- select approved tools
- prepare structured command proposals
- explain gates, dependencies, and tradeoffs
- adapt tone, pacing, and level of detail

She may not directly write authoritative state without passing through a validated command and required user confirmation.

## 3. Recommended Stack

### Application

- React Native
- Expo development builds
- Expo Router
- TypeScript strict mode
- React Native New Architecture

### UI and interaction

- React Native core primitives
- React Native Reanimated
- React Native Gesture Handler
- react-native-svg
- React Native Skia only for profiled rendering needs
- Expo Haptics
- Expo AV or the current Expo audio package for ambient sound, subject to product approval

### Data

- generated OpenAPI client for Cerbanimo
- TanStack Query for remote/server state
- Zustand for small cross-screen UI state
- Expo SQLite for offline cache, event inbox, and mutation outbox
- Zod schemas at network, storage, and AI boundaries
- SecureStore for refresh tokens or equivalent secrets

### Quality

- Jest
- React Native Testing Library
- Maestro for critical Android journeys
- ESLint
- Prettier
- TypeScript
- dependency and license scanning in CI

## 4. Application Shape

Use a feature-first structure with clear dependency direction.

```text
Route / Screen
    ↓
Feature View Model or Hook
    ↓
Use Case
    ↓
Repository Interface
    ↓
Remote API / SQLite / Device Service
```

Feature UI may depend on domain types and shared UI. Domain code must not import React Native, Expo, navigation, or rendering libraries.

### Suggested directories

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── (auth)/
│   ├── (tabs)/
│   │   ├── home.tsx
│   │   ├── map.tsx
│   │   ├── threads.tsx
│   │   ├── attune.tsx
│   │   └── journal.tsx
│   ├── thread/[threadId].tsx
│   ├── encounter/[encounterId].tsx
│   └── whisper.tsx
├── features/
├── domain/
├── data/
├── services/
├── state/
├── ui/
└── assets/
```

Routes should be thin. A route composes a feature screen and supplies route parameters; it does not implement business logic.

## 5. Data Model

The client consumes canonical IDs and revision information from Cerbanimo.

Core client entities:

- `PlayerProfile`
- `Party`
- `Endeavor`
- `Thread`
- `ThreadStep`
- `Dependency`
- `WorldRegion`
- `WorldNode`
- `NPC`
- `Artifact`
- `ProofSubmission`
- `Attunement`
- `Skill`
- `CurrencyBalance`
- `ChronicleEntry`
- `NarrativeBeat`
- `CommandProposal`
- `DomainEvent`

All data received from the network is parsed through Zod before entering repositories.

### Mapping layer

Do not leak Cerbanimo transport objects into screens.

```text
Cerbanimo DTO → parser → domain model → presentation model
```

The world mapping layer converts structured project state into Resonera presentation:

```text
Endeavor       → Realm or campaign
Project        → Region or major Thread
Task           → Step, encounter, or node
Dependency     → Path, prerequisite, or gate
Milestone      → Landmark, sanctuary, or chapter
Person         → Party member, NPC, patron, or collaborator
Artifact       → Echo, ledger, relic, offering, or proof
Completion     → Harmonization or world-state transition
```

The mapping must be deterministic by default. AI may propose names, descriptions, and flavor, but not alter graph truth.

## 6. Navigation

Use Expo Router with typed routes.

Top-level tabs:

- Home
- Map
- Threads
- Attune
- Journal

Global routes:

- Whisper Console
- Thread Detail
- NPC Encounter
- Thread Completion
- Party
- Profile
- Settings
- Notifications
- Artifact Viewer

### Navigation rules

- The persistent whisper bar opens Kamiya without discarding the current route.
- Back returns to the previous context, not always Home.
- Deep links can open invitations, Threads, maps, and encounters.
- Android hardware back is explicitly tested for overlays, modals, nested routes, and text input.
- A destructive or incomplete flow must not be silently dismissed by a back gesture.

## 7. State Ownership

### TanStack Query

Use for:

- profile and party data
- Threads and maps
- chronicle
- rewards and progression
- server-side commands
- proof submission status
- invitations
- AI session responses returned from the backend

### Zustand

Use for small transient state:

- selected map filters
- currently focused node
- tutorial progress
- audio and motion preferences
- temporary draft choice state
- debug flags

Do not mirror server entities in Zustand.

### SQLite

Use for:

- normalized read cache needed offline
- event inbox
- pending mutation outbox
- draft reflections
- cached map tiles or vector world descriptions
- recent Kamiya transcript summaries
- sync metadata

### SecureStore

Use only for sensitive small values such as session credentials. Do not store domain records or large conversation history in SecureStore.

## 8. Offline-First Sync

The app must remain useful during intermittent connectivity.

### Read behavior

- load local cache immediately
- indicate staleness when relevant
- refresh in background
- keep the active Thread, immediate map neighborhood, and recent chronicle available offline

### Write behavior

Safe commands may be queued:

- mark step started
- save local reflection draft
- record a checklist update
- choose a non-destructive dialogue option
- add a note

Commands requiring current server truth should block or require reconnection:

- spend scarce currency
- approve another person’s proof
- change permissions
- complete a contested shared milestone
- accept an AI-proposed destructive plan
- resolve conflicting graph edits

### Outbox record

```ts
type PendingCommand = {
  localId: string;
  commandType: string;
  entityId: string;
  baseRevision?: string;
  payload: unknown;
  createdAt: string;
  retryCount: number;
  status: "queued" | "sending" | "blocked" | "failed";
};
```

### Conflict policy

- Prefer explicit conflict screens over silent last-write-wins.
- Preserve the user’s local draft.
- Show which state changed and by whom.
- Let the server remain authoritative.
- Record resolution as an event.

## 9. Event-Driven Updates

Cerbanimo emits domain events such as:

- `endeavor.created`
- `member.invited`
- `role.selected`
- `thread.unlocked`
- `step.completed`
- `proof.submitted`
- `proof.approved`
- `dependency.cleared`
- `thread.harmonized`
- `skill.gained`
- `attunement.increased`
- `region.unlocked`
- `npc.state_changed`

The mobile client stores the last processed event cursor. Events update cache and trigger presentation effects.

An animation is a reaction to a confirmed event, never the confirmation itself.

## 10. Command Flow

Example: completing a real-world step.

```text
Player taps “Attune Thread”
→ client validates local input
→ client uploads selected artifacts
→ client sends CompleteThread command
→ Cerbanimo validates permissions, graph state, proof rules, and idempotency key
→ Cerbanimo writes state and emits events
→ Resonera receives confirmed result
→ map, chronicle, rewards, NPC dialogue, and character state update
→ Kamiya may narrate the confirmed transition
```

Every mutation uses an idempotency key.

## 11. AI Integration

The app talks to a Resonera backend, never directly to an LLM provider.

```text
Mobile
→ Resonera AI Gateway
→ context assembly
→ model and tool policy
→ structured response
→ validated commands or narrative
→ mobile rendering
```

The mobile client renders structured blocks:

- narrative text
- choice
- suggested action
- command proposal
- warning
- citation or source
- NPC message
- chronicle beat
- clarification request

Do not parse model prose to discover actions.

## 12. Map Rendering

Start simple.

### Phase 1

- data-driven world graph
- `react-native-svg` paths and nodes
- Reanimated for glow, selection, and path reveal
- Gesture Handler for pan, pinch, and tap
- virtualize labels outside the viewport
- limit ambient particles

### Phase 2

Move selected layers to Skia only if profiling shows SVG is insufficient:

- large graph rendering
- animated thread fields
- fog, particles, masks, and shaders
- path morphing
- map snapshots

Keep UI panels and accessibility semantics in React Native views even when the canvas is Skia.

## 13. Design System Architecture

Shared components live under `src/ui`.

```text
ui/
├── tokens/
├── primitives/
├── components/
├── icons/
├── motion/
├── illustration/
└── accessibility/
```

Important components:

- `ResonanceMeter`
- `ResourceChip`
- `MiniMap`
- `ThreadCard`
- `ChronicleEntry`
- `WorldNode`
- `NPCPortrait`
- `ChoiceCard`
- `EchoSubmissionCard`
- `RewardPreview`
- `WhisperBar`
- `ScreenScaffold`
- `BottomTabs`

Feature code must use semantic tokens, not raw colors.

## 14. Icon Registry

```ts
type IconName =
  | "resonera.resonance"
  | "resonera.thread"
  | "resonera.echo"
  | "world.archive"
  | "world.gateway"
  | "world.companion"
  | "utility.search"
  | "utility.close"
  | "utility.camera";

type IconProps = {
  name: IconName;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: "default" | "muted" | "resonance" | "success" | "warning";
  accessibilityLabel?: string;
};
```

Providers:

- Resonera custom SVGs
- curated RPG Awesome SVGs
- Phosphor React Native

The registry prevents library-specific imports from spreading across features.

## 15. Authentication and Security

- Use browser-based OAuth or approved Cerbanimo authentication.
- Store session secrets in SecureStore.
- Rotate refresh tokens.
- Apply certificate and network hardening appropriate to risk.
- Do not log tokens, private project text, raw model prompts, or uploaded proof.
- Strip EXIF metadata from images when product policy requires it.
- Provide upload consent and deletion controls.
- Treat party and civic data as potentially sensitive.
- Never include model provider secrets in `EXPO_PUBLIC_*` variables.

## 16. Android Requirements

### Device behavior

- portrait is the primary layout, but rotation must not corrupt state
- support edge-to-edge system UI
- support dynamic font scaling
- support TalkBack
- support dark theme from launch
- keyboard-safe layouts
- hardware back and predictive-back testing
- low-memory restoration
- process-death recovery for important drafts
- foreground/background sync behavior
- battery-conscious animations

### Build profiles

`eas.json` should define:

- `development`: internal development APK with dev client
- `preview`: signed internal APK/AAB against staging
- `production`: Play Store AAB against production

Native changes require a new build. Compatible JavaScript and asset changes may use EAS Update under a controlled rollout policy.

## 17. Observability

Capture:

- screen and flow errors
- sync failures
- API latency
- map render performance
- dropped frames in key animations
- command rejection categories
- offline queue health
- AI response schema failures
- user corrections to AI suggestions
- accessibility mode usage

Do not capture private task contents by default.

## 18. Testing Strategy

### Unit

- domain mapping
- reward calculations mirrored for display
- parser validation
- sync conflict logic
- icon registry
- prompt block rendering

### Component

- Thread cards
- completion cards
- map node states
- reduced motion
- large text
- offline and error states

### Integration

- repository plus SQLite
- queued command replay
- event application
- authentication refresh
- artifact upload

### E2E on Android

Minimum journeys:

1. sign in
2. open active Thread
3. navigate map
4. ask Kamiya for guidance
5. submit proof
6. receive confirmed progression
7. go offline and save a draft
8. reconnect and sync
9. join an invited endeavor
10. use TalkBack through the primary completion flow

## 19. Performance Budgets

Initial targets, refined after profiling:

- interactive Home after warm start without a blocking network request
- no continuous animation on every panel
- map pan and zoom remain responsive on mid-range Android hardware
- image assets sized for device density
- particles pause when screen is backgrounded
- expensive canvases render only while visible
- list rows use stable keys and memoized presentation models
- no unbounded conversation or chronicle rendering

## 20. Architectural Decisions

Document major decisions under `docs/adr/`.

Suggested first ADRs:

- ADR-001: Expo development builds and EAS
- ADR-002: Expo Router
- ADR-003: server-authoritative progression
- ADR-004: SQLite outbox sync
- ADR-005: structured AI response blocks
- ADR-006: SVG-first map rendering
- ADR-007: semantic icon registry
- ADR-008: Android-first acceptance criteria
