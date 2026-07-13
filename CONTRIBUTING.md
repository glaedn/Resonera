# Contributing to Resonera

## 1. Welcome

Resonera is an Android-first React Native project combining project coordination, game design, narrative systems, and AI-assisted interaction.

Contributions should preserve both halves of the product:

- a dependable tool for real work
- a coherent, calm, playable world

## 2. Read Before Contributing

Required reading:

1. `README.md`
2. `Jules.md`
3. `ARCHITECTURE.md`
4. `DESIGN_SYSTEM.md`
5. the relevant section of `LORE.md`, `GAME_MECHANICS.md`, or `AI.md`

Do not implement a visual mockup literally when it conflicts with accessibility, Android behavior, or the current design system.

## 3. Development Setup

### Requirements

- Node.js version defined in `.nvmrc` or `mise.toml`
- pnpm
- Android Studio
- Android SDK
- emulator or physical Android device
- Java version required by the current Expo/React Native toolchain
- Expo and EAS access when building signed artifacts

### Install

```bash
pnpm install
cp .env.example .env.local
pnpm android
```

Use the project’s Expo development build when native dependencies are present.

## 4. Branches

Recommended branch names:

```text
feat/home-active-thread
fix/map-node-focus
docs/ai-tool-policy
chore/update-expo
refactor/thread-repository
test/completion-offline
```

Keep branches focused.

## 5. Commits

Use Conventional Commits:

```text
feat(map): add blocked path explanation
fix(whisper): preserve draft after app background
docs(lore): clarify Silence state
test(thread): cover duplicate completion command
```

A commit should describe one coherent change.

## 6. Pull Requests

Every PR includes:

- problem statement
- product behavior
- screenshots or recording for UI changes
- Android device/emulator tested
- accessibility notes
- test evidence
- offline behavior
- analytics changes
- migration or rollout notes
- linked feature request from `Jules.md`

### PR checklist

- [ ] TypeScript passes
- [ ] lint passes
- [ ] tests pass
- [ ] new code follows architecture boundaries
- [ ] loading, empty, error, and offline states exist
- [ ] TalkBack labels exist
- [ ] large font behavior checked
- [ ] Reduce Motion checked
- [ ] hardware back behavior checked
- [ ] no secrets or private data logged
- [ ] third-party asset license recorded
- [ ] copy follows lore and tone rules
- [ ] no critical action exists only in AI chat

## 7. Coding Standards

### TypeScript

- strict mode
- avoid `any`
- parse external data with Zod
- prefer discriminated unions for state
- use exhaustive switches
- use domain IDs rather than bare strings where practical

### React

- functional components
- small composable hooks
- avoid business logic in route files
- avoid global state for feature-local concerns
- avoid effects when derived state is sufficient
- stable keys and memoization where measured

### Naming

- domain language in domain code
- Resonera language in presentation models
- plain language in accessibility labels
- no abbreviated component names

## 8. State Rules

- remote data belongs in TanStack Query
- small transient cross-screen state may use Zustand
- offline records belong in repositories and SQLite
- authoritative state comes from Cerbanimo
- AI output is never authoritative state
- do not duplicate the same entity in multiple stores

## 9. UI Contributions

Use components and tokens from `src/ui`.

Do not:

- add raw hex colors in feature code
- import public icon libraries directly in screens
- create a new card style for one feature
- add permanent pulsing animation
- use red badges for ordinary progress
- hide required information in decorative art
- assume a fixed font scale

## 10. Icon Contributions

The icon registry has three providers:

1. Resonera custom sigils
2. curated RPG Awesome SVGs
3. Phosphor utility icons

### Adding an RPG Awesome icon

- verify the icon exists in the official source
- copy only the approved SVG
- preserve source attribution in metadata
- normalize its view box
- convert static color to semantic color
- add it to `THIRD_PARTY_NOTICES.md`
- register it under a semantic name
- add a visual snapshot or Storybook example
- confirm it is not combat-coded unless the feature requires that meaning

### Adding a custom sigil

- provide source SVG
- use the shared grid and stroke rules
- include light/dark tests
- include 16, 20, 24, 32, and 48 dp previews
- add accessibility meaning
- receive design approval

## 11. Copy and Lore

UI copy should be concise and understandable without fantasy vocabulary.

Good:

> Attune Thread  
> Confirm completion and update the shared world.

Not enough:

> Complete the ancient convergence.

When a fantasy label is unfamiliar, pair it with a plain explanation.

Generated lore must not be committed as canon without review.

## 12. AI-Assisted Contributions

AI coding tools may be used, but the contributor remains responsible.

Before merging AI-generated code:

- understand it
- remove invented APIs
- verify package compatibility
- add tests
- check security and privacy
- confirm licenses
- keep prompts and secrets out of the repository
- compare behavior with architecture documents

Do not ask an agent to “build the whole screen” without giving it acceptance criteria from `Jules.md`.

## 13. Testing

### Unit

Required for domain rules, mappers, parsers, and sync logic.

### Component

Required for reusable components and non-trivial state combinations.

### E2E

Required for critical Android journeys.

### Visual

Use screenshots or visual regression for:

- Home HUD
- Whisper Console
- Map
- Attunement
- Completion encounter
- large text
- reduced motion
- offline state

## 14. Android Test Matrix

At minimum test:

- a small phone
- a current mid-size phone
- a large phone
- API level supported by minimum target
- latest target API
- light and dark system themes where supported
- gesture and three-button navigation
- keyboard open/closed
- TalkBack
- 200% font size
- low network and offline
- background and process restart

## 15. Performance

Profile before adding Skia or complex ambient effects.

Review:

- startup
- Home render
- map pan/zoom
- long chronicle list
- Whisper Console transcript
- image upload
- offline replay
- memory use after repeated navigation

Ambient effects must pause offscreen.

## 16. Dependencies

Before adding a package:

- confirm active maintenance
- confirm New Architecture compatibility
- confirm Expo compatibility
- check Android method count and binary cost
- review license
- review security posture
- explain why existing dependencies are insufficient

Avoid overlapping libraries.

Use per-family React Native Vector Icons packages if needed; do not add the deprecated monolithic package.

## 17. Security and Privacy

Never commit:

- tokens
- `.env.local`
- signing credentials
- keystores
- private project data
- production screenshots containing user content
- raw AI transcripts from real users

Use synthetic fixtures.

## 18. Documentation

Update documentation when changing:

- terminology
- resource rules
- state ownership
- AI capabilities
- navigation
- architecture boundaries
- icon strategy
- Android build process
- third-party licenses

A feature PR is incomplete when its behavior contradicts the docs.

## 19. Definition of Done

A change is done when:

- acceptance criteria are met
- Android behavior is correct
- state is authoritative and auditable
- offline behavior is defined
- AI failure does not break core flow
- accessibility is tested
- performance is acceptable
- tests exist
- documentation is current
- rollout and migration are safe

## 20. Code of Conduct

Be direct, respectful, and collaborative. Critique the work, not the person. Preserve user dignity in both code and product design.
