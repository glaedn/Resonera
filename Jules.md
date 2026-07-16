# Resonera / Kamiya / Cerbanimo Product Roadmap

> **Purpose:** Convert the product discussion and concept screens into implementation-ready feature requests for Jules or another engineering agent.
>
> **Working model:**
> - **Cerbanimo** is the structured backend, power-user environment, project graph, people/skills/interests model, civic/decision layer, and API surface.
> - **Resonera** is the immersive, player-facing game world and mobile-first interface.
> - **Kamiya** is the persistent game master, lorekeeper, advisor, narrator, and orchestration layer that moves between Resonera and Cerbanimo.
>
> **North star:** Real collaboration becomes a playable world. The user should not merely receive game-like rewards for work. They should literally play a coherent game whose world, quests, characters, progression, and narrative are generated from real intentions, dependencies, relationships, and outcomes.

---

## 1. Product Principles

### FR-001: Treat Resonera as a real game, not a gamified task manager

**Goal:** The game experience must stand on its own while remaining meaningfully connected to real work.

#### Requirements
- [ ] Build a coherent fantasy exploration game loop with its own world logic, progression, narrative, choices, companions, locations, and unlocks.
- [ ] Ensure real-world actions affect the game world in visible and meaningful ways.
- [ ] Ensure in-game actions prepare the user for real-world tasks rather than merely decorate them.
- [ ] Avoid simple “complete task, receive points” loops as the primary experience.
- [ ] Make narrative, world state, progression, and collaboration respond to real project state.
- [ ] Preserve user agency. Kamiya should advise, prepare, and orchestrate, not silently take control.

#### Acceptance criteria
- [ ] A new user can describe Resonera as a game without needing to mention productivity software.
- [ ] A project can be played through as an adventure with a beginning, branching middle, gates, setbacks, discoveries, and payoff.
- [ ] At least one real-world completion causes a visible state change in the world, map, NPC dialogue, and character progression.

---

### FR-002: Use “mystical instrument” art direction instead of generic high fantasy combat UI

**Goal:** Establish an ownable Resonera visual identity centered on resonance, attunement, luminous threads, magical acoustics, memory, exploration, and living systems.

#### Requirements
- [ ] Use resonance, harmony, attunement, echoes, threads, sigils, crystalline tuning, living maps, and luminous pathways as core visual metaphors.
- [ ] Prefer exploration, discovery, care, repair, memory, and collaboration over combat language.
- [ ] Remove or minimize swords, armor-heavy framing, skulls, aggressive challenge icons, and battle-HUD conventions.
- [ ] Use fewer borders, less filigree, and more breathing room than the first concept set.
- [ ] Use soft glows, slow particle drift, gentle ambient motion, and calm transitions.
- [ ] Define a reusable design token system for:
  - [ ] Harmonics
  - [ ] Insight
  - [ ] Essence
  - [ ] Resonance
  - [ ] Attunement
  - [ ] Active threads
  - [ ] Completed/harmonized threads
  - [ ] Locked/silent paths
  - [ ] NPCs, sanctuaries, resources, gateways, and discoveries
- [ ] Preserve a plain, low-animation accessibility mode.

#### Acceptance criteria
- [ ] The interface remains recognizable as Resonera when all product names are removed.
- [ ] Screens feel calm enough for sustained daily use.
- [ ] The visual language communicates progress without relying on confetti, red badges, or casino-like stimulation.

---

### FR-003: Maintain one underlying truth with multiple presentation modes

**Goal:** Let the same project and user data appear as an immersive game, a professional dashboard, or a plain deterministic interface.

#### Requirements
- [ ] Define one canonical data model for project state, user progression, rewards, dependencies, and proof.
- [ ] Support at least three presentation modes:
  - [ ] **Resonera Mode:** immersive fantasy game interface
  - [ ] **Professional Mode:** clear project and collaboration dashboard
  - [ ] **Plain Mode:** minimal text, tables, forms, and deterministic controls
- [ ] Allow users to switch views without changing underlying data.
- [ ] Remember the user’s preferred mode per device.
- [ ] Allow individual screens to temporarily drop into plain mode for complex editing.

#### Acceptance criteria
- [ ] Completing a task in any mode updates every other mode immediately.
- [ ] No feature is accessible only through chat.
- [ ] No critical action is accessible only through a decorative game interaction.

---

## 2. Platform Architecture and Boundaries

### FR-010: Separate Cerbanimo, Resonera, and Kamiya responsibilities

#### Cerbanimo responsibilities
- [ ] Store projects, endeavors, quests, tasks, dependency graphs, people, teams, roles, skills, interests, values, decisions, civic models, artifacts, and outcomes.
- [ ] Provide power-user authoring and administration.
- [ ] Expose stable APIs for state, actions, events, rewards, and integrations.
- [ ] Maintain auditable deterministic rules for progression, completion, permissions, and currencies.
- [ ] Support external games and clients through a progression API.

#### Resonera responsibilities
- [ ] Render the playable world.
- [ ] Turn project graphs into regions, paths, NPCs, gates, sanctuaries, and story beats.
- [ ] Provide the home HUD, map, thread views, character growth, social party experience, and turn-in encounters.
- [ ] Own visual and interactive game mechanics.

#### Kamiya responsibilities
- [ ] Interpret user intent.
- [ ] Generate and adapt quest framing.
- [ ] Narrate state transitions.
- [ ] Offer coaching, planning, research, and next-step guidance.
- [ ] Orchestrate deterministic tools and external agents.
- [ ] Escalate to project creation only when complexity warrants it.
- [ ] Explain why a gate exists and what is needed to clear it.

#### Acceptance criteria
- [ ] Resonera can be replaced or reskinned without rewriting Cerbanimo’s core data model.
- [ ] Cerbanimo can be used without Resonera.
- [ ] Kamiya can operate across both interfaces.

---

### FR-011: Define platform scope using the intention-to-impact loop

**Core scope:** Identity and memory, intention capture, planning, coordination, execution, verification, learning, progression, and opportunity discovery.

#### Requirements
- [ ] Mark a capability as **core** when removing it would reduce a user’s ability to turn intention into outcome.
- [ ] Mark a capability as an **integration** when another specialized tool performs it better without losing core state.
- [ ] Do not attempt to become a full image editor, IDE, spreadsheet, or document suite.
- [ ] Build handoff and return loops so external work still affects Resonera.

---

### FR-012: Event-driven game state architecture

#### Requirements
- [ ] Define canonical events such as:
  - [ ] `endeavor.created`
  - [ ] `member.invited`
  - [ ] `role.selected`
  - [ ] `quest.unlocked`
  - [ ] `task.started`
  - [ ] `task.completed`
  - [ ] `proof.submitted`
  - [ ] `proof.approved`
  - [ ] `dependency.cleared`
  - [ ] `thread.harmonized`
  - [ ] `skill.gained`
  - [ ] `attunement.increased`
  - [ ] `badge.unlocked`
  - [ ] `npc.state_changed`
  - [ ] `region.unlocked`
  - [ ] `agent.action_completed`
- [ ] Let Resonera subscribe to Cerbanimo events.
- [ ] Let narrative, map, character, and reward systems react to the same event stream.
- [ ] Record event provenance and timestamps.
- [ ] Support replay/rebuild of game state from events.

---

## 3. Mobile Shell and Global Navigation

### FR-020: Build a mobile-first Resonera application shell

#### Requirements
- [ ] Implement as an Android-first React Native application using TypeScript.
- [ ] Use Expo development builds, Expo Router, and the React Native New Architecture.
- [ ] Produce development APKs, internal QA builds, and production Android App Bundles.
- [ ] Treat iOS and web as later compatible targets, not MVP acceptance requirements.
- [ ] Design for one-handed portrait use.
- [ ] Support desktop/tablet layouts without merely stretching the phone UI.
- [ ] Add offline caching for recently viewed maps, thread summaries, chronicle entries, and queued turn-ins.

#### Global navigation
- [ ] Home
- [ ] Map
- [ ] Threads
- [ ] Attune
- [ ] Journal
- [ ] Persistent Kamiya whisper affordance
- [ ] Notifications
- [ ] Profile/settings

#### Acceptance criteria
- [ ] Primary actions are reachable within two taps from Home.
- [ ] The persistent whisper console is available on every major screen.
- [ ] The user never loses context when opening Kamiya.

---

### FR-021: Create Resonera design system

#### Requirements
- [ ] Define typography scale for display, headings, labels, body, metadata, and microcopy.
- [ ] Define dark and light themes.
- [ ] Define accessible contrast targets.
- [ ] Define spacing, radii, elevation, glow, border, and panel rules.
- [ ] Define animation durations and reduce-motion behavior.
- [ ] Define reusable components:
  - [ ] Resource chip
  - [ ] Resonance meter
  - [ ] Thread card
  - [ ] Attunement node
  - [ ] NPC portrait
  - [ ] Mini-map
  - [ ] Chronicle entry
  - [ ] Choice card
  - [ ] Proof/echo card
  - [ ] Reward preview
  - [ ] Gateway panel
  - [ ] Whisper bar
  - [ ] Bottom navigation
- [ ] Build iconography around musical, botanical, crystalline, celestial, and cartographic motifs.

---


### FR-022: Android-first React Native technology baseline

#### Requirements
- [ ] Use React Native with TypeScript strict mode.
- [ ] Use Expo development builds and Continuous Native Generation.
- [ ] Use Expo Router for route structure, deep links, and navigation.
- [ ] Use the React Native New Architecture.
- [ ] Use EAS Build for Android APK/AAB generation and EAS Update only for compatible non-native updates.
- [ ] Use a semantic icon registry with:
  - [ ] Custom Resonera sigils
  - [ ] A curated RPG Awesome SVG subset for world semantics
  - [ ] Phosphor React Native for utility controls
- [ ] Use `react-native-svg` for map nodes and custom icons.
- [ ] Use Reanimated and Gesture Handler for touch and motion.
- [ ] Add React Native Skia only after profiling demonstrates a rendering need.
- [ ] Use SQLite for offline cache and mutation outbox.
- [ ] Keep model provider keys and privileged Cerbanimo credentials off-device.
- [ ] Test hardware back, TalkBack, large text, Reduce Motion, process death, offline mode, and edge-to-edge Android layouts.

#### Acceptance criteria
- [ ] A signed internal Android build can complete the full MVP flow on a physical device.
- [ ] The core Thread flow continues when Kamiya is unavailable.
- [ ] No feature code imports an icon vendor directly; all icons use semantic names.
- [ ] A user can complete the primary flow using TalkBack.

## 4. Home HUD

### FR-030: Main Resonera Home screen

**Source concept:** The latest Resonera home mockup with character identity, top-right mini-map, active thread, today’s threads, recent attunements, and whisper bar.

#### Requirements
- [ ] Show player identity:
  - [ ] Display name
  - [ ] Traveler/Attuner title
  - [ ] Current role or class-equivalent
  - [ ] Character portrait
- [ ] Show top resources:
  - [ ] Harmonics
  - [ ] Insight
  - [ ] Essence
  - [ ] Resonance or another scarce progression resource
- [ ] Show a calm resonance/harmony meter instead of a conventional XP bar.
- [ ] Show the active thread with:
  - [ ] Narrative title
  - [ ] Plain-language real objective
  - [ ] Why it matters
  - [ ] Next step
  - [ ] Open Thread action
- [ ] Show “Today’s Threads” with a maximum of three visible items.
- [ ] Show recent attunements/chronicle entries.
- [ ] Show small reward or badge readiness without intrusive red notification styling.
- [ ] Keep the persistent mini-map in the top-right.
- [ ] Keep the whisper bar near the bottom.
- [ ] Support a compact “quiet home” mode showing only the active thread, next action, mini-map, and whisper bar.

#### Acceptance criteria
- [ ] The user can answer “What am I doing next?” within three seconds.
- [ ] The user can answer “How am I progressing?” within five seconds.
- [ ] No more than one primary CTA is visually dominant.

---

### FR-031: Resource system labels and semantics

#### Requirements
- [ ] Define the precise meaning and earning/spending rules for:
  - [ ] **Harmonics:** broad earned currency from real contribution and game play
  - [ ] **Insight:** reflective, strategic, learning, or discovery currency
  - [ ] **Essence:** world-building, customization, or narrative resource
  - [ ] **Resonance:** alignment/momentum measure rather than freely spendable currency
- [ ] Distinguish spendable balances from progress meters.
- [ ] Display tooltips and plain-language explanations.
- [ ] Prevent users from confusing real-world reputation with fictional currency.

---

## 5. Persistent Mini-Map and World Map

### FR-040: Persistent mini-map

#### Requirements
- [ ] Display in the top-right of major screens.
- [ ] Show the user’s immediate quest neighborhood, not the entire world.
- [ ] Display:
  - [ ] Current position or active node
  - [ ] Next unlocked node
  - [ ] Blocked paths
  - [ ] Nearby NPC
  - [ ] Nearby sanctuary or resource
  - [ ] Active thread destination
- [ ] Animate newly opened paths with a slow luminous thread effect.
- [ ] Tap to expand into the full map.
- [ ] Allow hide/minimize in accessibility and low-distraction modes.

#### Acceptance criteria
- [ ] The mini-map is useful at a glance and does not become a miniature flowchart.
- [ ] The mini-map state matches the expanded map.

---

### FR-041: Dependency graph to living world map compiler

**Goal:** Convert Cerbanimo project dependency trees into explorable Resonera regions.

#### Requirements
- [ ] Map project graph concepts to world concepts:
  - [ ] Project/endeavor → world, campaign, or realm
  - [ ] Workstream → region or questline
  - [ ] Dependency chain → path
  - [ ] Task → location, encounter, ritual, discovery, or gateway action
  - [ ] Milestone → landmark or sanctum
  - [ ] Stakeholder → NPC
  - [ ] Blocker → locked path, silence, fog, sealed door, or missing resonance
  - [ ] Automated action → ambient world event or invisible companion action
  - [ ] Human-required action → gateway encounter
  - [ ] Artifact → relic, ledger, echo, map fragment, or offering
- [ ] Generate a stable node identity so map positions do not reshuffle unnecessarily.
- [ ] Preserve graph meaning when using narrative metaphors.
- [ ] Allow designers or project owners to override generated metaphors.
- [ ] Support branches, optional side paths, loops, parallel work, and merge points.
- [ ] Visually distinguish main paths, side paths, attuned nodes, NPCs, sanctuaries, resources, locks, and gateways.

#### Acceptance criteria
- [ ] A user can trace the main dependency path without reading project-management terminology.
- [ ] Power users can inspect the original graph behind any world node.
- [ ] Changes in Cerbanimo update the map predictably.

---

### FR-042: Expanded World Map screen

#### Requirements
- [ ] Show the selected region name and narrative description.
- [ ] Show luminous paths and animated attunement state.
- [ ] Include compact filters.
- [ ] Include a selected active thread card.
- [ ] Show region progress.
- [ ] Show gateways to deeper regions.
- [ ] Show NPC and party presence.
- [ ] Support pan, zoom, recenter, and search.
- [ ] Support “show real graph” toggle for power users.
- [ ] Avoid overcrowding on small screens through clustering and progressive disclosure.

---

## 6. Threads, Quests, and Intentions

### FR-050: Thread model

**Definition:** A thread is the player-facing form of a meaningful intention, task sequence, learning path, creative objective, or collaborative contribution.

#### Requirements
- [ ] Support thread types:
  - [ ] Project thread
  - [ ] Daily thread
  - [ ] Personal growth thread
  - [ ] Learning thread
  - [ ] Creative thread
  - [ ] Social/helping thread
  - [ ] Research thread
  - [ ] Decision thread
  - [ ] Civic thread
  - [ ] Opportunity thread
- [ ] Store both narrative framing and plain-language objective.
- [ ] Store dependency and completion logic deterministically.
- [ ] Allow a small request to remain a standalone thread rather than forcing project creation.
- [ ] Escalate into a full project only when complexity, duration, dependencies, or collaboration require it.

---

### FR-051: Active Thread screen

#### Requirements
- [ ] Show narrative setup.
- [ ] Show real objective.
- [ ] Show next step.
- [ ] Show progress and dependencies.
- [ ] Show why the thread matters.
- [ ] Show expected proof or completion conditions.
- [ ] Show reward preview.
- [ ] Show related threads.
- [ ] Allow:
  - [ ] Start
  - [ ] Pause
  - [ ] Ask Kamiya
  - [ ] Generate plan
  - [ ] Invite allies
  - [ ] Open real work tool
  - [ ] Submit proof
  - [ ] View plain project data

---

### FR-052: Daily thread generation

#### Requirements
- [ ] Let users define what they care about, who they are becoming, skills they want to build, and constraints.
- [ ] Use Cerbanimo interests, skills, values, active projects, and deadlines as inputs.
- [ ] Generate a small number of daily threads a few steps ahead of the user.
- [ ] Adapt based on prior completion, energy, available time, and changed priorities.
- [ ] Avoid regenerating the entire plan daily.
- [ ] Let the user dismiss, swap, postpone, or reinterpret a thread.
- [ ] Allow daily completion bonuses without punishing missed days.
- [ ] Offer a reflective end-of-day recap.

#### Acceptance criteria
- [ ] Daily threads are explainable and traceable to user goals.
- [ ] No more than three default daily threads are presented at once.
- [ ] The system does not manufacture urgency where none exists.

---

### FR-053: Continuous personal progression project

#### Requirements
- [ ] Create an always-on personal progression container.
- [ ] Track desired future identity, values, skills, habits, relationships, and long-term intentions.
- [ ] Convert goals into stepping-stone threads.
- [ ] Let users choose focus areas at level-up or milestone moments.
- [ ] Let Kamiya propose opportunities based on current growth direction.
- [ ] Allow the progression plan to coexist with collaborative endeavors.

---

## 7. Whisper Console and Kamiya

### FR-060: Persistent whisper bar

#### Requirements
- [ ] Keep a collapsed whisper bar on all major screens.
- [ ] Support text and voice input.
- [ ] Display current Kamiya role, such as Lorekeeper, Game Master, Strategist, or Guide.
- [ ] Expand without losing current screen context.
- [ ] Allow the user to reference visible map nodes, NPCs, threads, and stats.
- [ ] Show status when Kamiya is acting through deterministic tools or agents.

---

### FR-061: Expanded Whisper Console / Lore View

#### Requirements
- [ ] Show the current thread summary in a side panel or header.
- [ ] Show a readable conversation history.
- [ ] Support narrative messages, system chronicle messages, and direct user messages.
- [ ] Provide structured choice cards.
- [ ] Provide contextual actions:
  - [ ] Ask for advice
  - [ ] Generate a plan
  - [ ] Explain a gate
  - [ ] Reframe a quest
  - [ ] Invite allies
  - [ ] Research options
  - [ ] Simulate outcomes
  - [ ] Open Cerbanimo details
  - [ ] Continue thread
- [ ] Keep chat subordinate to the world, not the entire product.
- [ ] Allow the user to minimize back to the whisper bar.

#### Acceptance criteria
- [ ] Users can understand the history needed to make a choice.
- [ ] Choice cards clearly state practical consequences.
- [ ] Kamiya never pretends a nondeterministic suggestion is a completed action.

---

### FR-062: Kamiya as executive partner

#### Requirements
- [ ] Surface relevant opportunities without waiting for a direct prompt.
- [ ] Prepare likely next actions.
- [ ] Detect dependency risks.
- [ ] Suggest pivots.
- [ ] Coordinate agents and automations.
- [ ] Summarize what changed and why.
- [ ] Keep user approval gates for consequential changes.
- [ ] Provide explanations and undo paths.

---

### FR-063: Kamiya realm extensions

**Goal:** Let Kamiya handle discrete categories of work without forcing everything into project management.

#### Initial extensions
- [ ] How-to guide generator
- [ ] Documentation builder
- [ ] Creative brief generator
- [ ] Research synthesis
- [ ] Learning plan builder
- [ ] Decision facilitator
- [ ] Business model explorer
- [ ] Career and skill coach
- [ ] Opportunity finder
- [ ] Scenario/world simulator
- [ ] Meeting or collaboration facilitator

#### Extension contract
- [ ] Define required inputs.
- [ ] Define deterministic tools used.
- [ ] Define AI reasoning boundary.
- [ ] Define outputs and artifacts.
- [ ] Define when to create a project.
- [ ] Define handoff to Cerbanimo.
- [ ] Define completion and verification.

---

## 8. Narrative Compilation Engine

### FR-070: Compile project state into narrative state

**Goal:** Do not manually write every quest. Generate a coherent playable narrative from structured project data.

#### Requirements
- [ ] Convert graph state into:
  - [ ] World location
  - [ ] Narrative setup
  - [ ] NPC context
  - [ ] Preparation sequence
  - [ ] Real-world gateway
  - [ ] Consequence
  - [ ] Reward
  - [ ] Chronicle update
- [ ] Preserve continuity across sessions.
- [ ] Track named entities, locations, relationships, unresolved threads, and player choices.
- [ ] Support per-campaign themes and tone.
- [ ] Avoid inventing false claims about real work or collaborators.
- [ ] Let project owners edit generated lore.

---

### FR-071: Four-beat gateway structure

Every real-world action gateway should use four beats:

- [ ] **Narrative setup:** Why this action matters in the world.
- [ ] **In-game preparation:** Teach, rehearse, gather context, make a decision, or choose an approach.
- [ ] **Real-world action:** Open the actual work, collect input, submit proof, or complete the task.
- [ ] **Consequence and payoff:** Update world state, NPC response, map, chronicle, rewards, and future branches.

#### Acceptance criteria
- [ ] The real-world action feels like the climax of the encounter, not an interruption.
- [ ] The user understands why they are being gated.
- [ ] The result affects more than a numeric score.

---

### FR-072: Campaign and skin system

#### Requirements
- [ ] Support a Resonera default fantasy setting.
- [ ] Allow future campaign skins such as sci-fi, cyberpunk, spaceship crew, pirates, civic commons, or cozy village.
- [ ] Keep progression and project state independent of skin.
- [ ] Let each endeavor have a campaign name and local world identity.
- [ ] Let users choose or generate campaign tone.

---

## 9. NPCs, Roles, and Collaboration

### FR-080: NPC representation of people, roles, and systems

#### Requirements
- [ ] Represent real collaborators carefully and transparently.
- [ ] Distinguish:
  - [ ] Real person avatar
  - [ ] AI-controlled character
  - [ ] System role
  - [ ] Fictional narrative NPC
- [ ] Map stakeholders to NPC quest-givers only with understandable labeling.
- [ ] Let project dependencies appear as NPC requests where appropriate.
- [ ] Let “parts of self” or internal goals appear as symbolic NPCs only when users opt in.
- [ ] Prevent misleading impersonation of real people.

---

### FR-081: Endeavor creation and invite flow

**First target use case:** A user creates an endeavor, invites a group, lets each person choose a role, and collaborates through a shared playable world.

#### Requirements
- [ ] Create endeavor from a plain-language idea.
- [ ] Generate an initial dependency graph.
- [ ] Generate campaign/world framing.
- [ ] Create invite link.
- [ ] Let invitees preview the endeavor before joining.
- [ ] Let invitees choose or accept roles.
- [ ] Explain responsibilities in both narrative and plain language.
- [ ] Create a party view.
- [ ] Generate initial party introduction scene.
- [ ] Let members see personal quests and shared milestones.
- [ ] Support permission roles and admin controls.

#### Acceptance criteria
- [ ] A creator can go from idea to shareable invite in under ten minutes.
- [ ] A new member understands their first contribution without reading the full project plan.

---

### FR-082: Party and couch co-op feeling

#### Requirements
- [ ] Show party members and current roles.
- [ ] Show shared resonance or synergy without encouraging coercive comparison.
- [ ] Show who is waiting on whom in a respectful, non-shaming way.
- [ ] Support shared choices and votes.
- [ ] Support party scenes when milestones unlock.
- [ ] Show automated actions as companion contributions where appropriate.
- [ ] Support synchronous and asynchronous play.

---

### FR-083: Social and communication actions

- [ ] Invite ally
- [ ] Ask for help
- [ ] Offer help
- [ ] Hand off a thread
- [ ] Pair on a gateway
- [ ] React to a chronicle event
- [ ] Leave an in-world note
- [ ] Request a decision
- [ ] Propose a new side thread
- [ ] Schedule a group session through integration

---

## 10. Character Growth and Attunement

### FR-090: Character sheet

#### Requirements
- [ ] Show identity, portrait, title, role, current endeavor, and companion.
- [ ] Show resonance/harmony meter.
- [ ] Show core attributes such as:
  - [ ] Wisdom
  - [ ] Empathy
  - [ ] Courage
  - [ ] Focus
  - [ ] Ingenuity
  - [ ] Voice
  - [ ] Insight
  - [ ] Roots
  - [ ] Heart
- [ ] Keep attributes grounded in observed actions, self-report, endorsements, or learning evidence.
- [ ] Explain what increased an attribute.
- [ ] Let users hide or rename attributes.
- [ ] Avoid making psychological or moral claims from sparse data.

---

### FR-091: Attunement tree

#### Requirements
- [ ] Use luminous, musical, branching pathways rather than a combat skill tree.
- [ ] Show unlocked, available, and silent nodes.
- [ ] Tie nodes to meaningful capabilities, game perks, content, or opportunities.
- [ ] Allow points to be allocated at milestones.
- [ ] Show prerequisites and consequences.
- [ ] Allow respec with reasonable limits.
- [ ] Distinguish:
  - [ ] Real skill evidence
  - [ ] Game mechanic unlock
  - [ ] Narrative perk
  - [ ] Cosmetic unlock
- [ ] Support specialization paths.

---

### FR-092: Progression rewards

#### Requirements
- [ ] Level or milestone animation.
- [ ] Resonance bar increase animation.
- [ ] Badge unlock.
- [ ] Title unlock.
- [ ] New map path.
- [ ] New NPC relationship state.
- [ ] New companion ability.
- [ ] New dialogue option.
- [ ] New customization item.
- [ ] New realm extension or tool capability.
- [ ] New opportunity recommendation.

#### Guardrails
- [ ] Avoid pay-to-win mechanics.
- [ ] Avoid streak punishment.
- [ ] Avoid variable-ratio reward loops designed to maximize compulsive use.
- [ ] Let users disable celebratory animations.

---

## 11. Currencies and Economy

### FR-100: Multi-layer economy

**Three linked economies:**
1. Cerbanimo tracks real progress and verified contribution.
2. Resonera tracks narrative/world progress.
3. Character build tracks player choice and expression.

#### Requirements
- [ ] Define conversion rules between verified contribution and game rewards.
- [ ] Prefer expressive, strategic, narrative, and customization rewards over raw power.
- [ ] Add currency sinks:
  - [ ] Cosmetic customization
  - [ ] Companion customization
  - [ ] World decoration
  - [ ] Alternate dialogue paths
  - [ ] Optional lore
  - [ ] Region aesthetics
  - [ ] Campaign tools
  - [ ] Respecs
  - [ ] Shared party upgrades
- [ ] Limit daily conversion when needed to avoid grinding.
- [ ] Explain the story reason for purchases.
- [ ] Keep currencies non-transferable until abuse, legal, and economic implications are fully designed.

---

### FR-101: Reward preview and claim flow

#### Requirements
- [ ] Show expected rewards before a thread is started.
- [ ] Show which rewards are guaranteed vs conditional.
- [ ] Show reward origin.
- [ ] Let users claim rewards through a calm in-world interaction.
- [ ] Update all relevant meters and unlocks atomically.
- [ ] Prevent duplicate claims.

---

## 12. Turn-In, Proof, and Verification

### FR-110: NPC-based thread completion encounter

**Source concept:** The Resonera Thread Completion screen featuring Kamiya and “Submit Your Echoes.”

#### Requirements
- [ ] Open as an NPC encounter.
- [ ] Show thread title, purpose, and completion state.
- [ ] Show narrative acknowledgment of what the user did.
- [ ] Present proof methods as “echoes” or offerings:
  - [ ] Notes and summary
  - [ ] Source link
  - [ ] Photo or screenshot
  - [ ] Checklist
  - [ ] File upload
  - [ ] External integration result
  - [ ] Collaborator confirmation
- [ ] Provide plain labels under metaphorical labels.
- [ ] Show reward preview.
- [ ] Show badge/attunement progress.
- [ ] Provide actions:
  - [ ] Attune/complete thread
  - [ ] Ask Kamiya
  - [ ] Return later
  - [ ] Edit evidence
  - [ ] Open original task

---

### FR-111: Verification policies

#### Requirements
- [ ] Support completion policies:
  - [ ] Self-attested
  - [ ] Artifact required
  - [ ] Checklist required
  - [ ] Peer approval
  - [ ] Owner approval
  - [ ] Automated verification
  - [ ] Multi-step verification
- [ ] Make policy visible before the user begins.
- [ ] Keep AI assessment advisory unless policy explicitly allows it.
- [ ] Log verification decisions.
- [ ] Support disputes and correction.

---

## 13. Chronicle, Journal, and Portfolio

### FR-120: Chronicle

#### Requirements
- [ ] Record major state changes as narrative entries.
- [ ] Include the corresponding plain event data.
- [ ] Show completed threads, discoveries, unlocked paths, decisions, collaborations, and setbacks.
- [ ] Let users filter by endeavor, date, skill, person, and artifact.
- [ ] Let users add reflections.
- [ ] Let Kamiya summarize a period.
- [ ] Allow private, party-only, and public visibility.

---

### FR-121: Verifiable contribution portfolio

#### Requirements
- [ ] Convert completed work into a portfolio of outcomes rather than a conventional résumé.
- [ ] Include role, contribution, artifact, collaborators, skills demonstrated, outcome, and verification source.
- [ ] Let users export or share selected entries.
- [ ] Keep private details redacted by default.
- [ ] Preserve provenance.

---

### FR-122: Journal

#### Requirements
- [ ] Personal reflections.
- [ ] Campaign lore.
- [ ] Saved Kamiya guidance.
- [ ] Decisions and rationale.
- [ ] Learning notes.
- [ ] Draft ideas.
- [ ] Search and tagging.
- [ ] Convert an entry into a thread or project.

---

## 14. Automated and Agentic Work

### FR-130: Three-category execution model

Every project node should declare one execution category:

- [ ] **Automated:** The system or agent can complete it deterministically or through approved tools.
- [ ] **Hybrid:** The system prepares work and requires user input, judgment, or approval.
- [ ] **Human:** A person must perform the action in the real world or another external context.

#### Requirements
- [ ] Show category in plain mode.
- [ ] Represent category narratively in Resonera.
- [ ] Auto-complete automated nodes only after actual tool confirmation.
- [ ] Route hybrid nodes into Kamiya interactions.
- [ ] Route human nodes into gateways.

---

### FR-131: Agent action transparency

#### Requirements
- [ ] Show what Kamiya plans to do.
- [ ] Show tools and data involved.
- [ ] Ask approval for consequential actions.
- [ ] Show progress and completion evidence.
- [ ] Support cancellation.
- [ ] Record action log.
- [ ] Never narrate success before the deterministic tool reports success.

---

## 15. Cerbanimo Authoring and Power-User Tools

### FR-140: Project-to-world authoring panel

#### Requirements
- [ ] Preview generated world map from project graph.
- [ ] Override node names, NPC mappings, region names, and narrative tone.
- [ ] Mark nodes as automated, hybrid, or human.
- [ ] Set verification policy.
- [ ] Set rewards and progression mapping.
- [ ] Set party visibility and permissions.
- [ ] Preview user experience before publishing.
- [ ] Version narrative changes.

---

### FR-141: Manual graph and world synchronization

#### Requirements
- [ ] Updating Cerbanimo graph updates Resonera.
- [ ] Reordering or renaming does not destroy player history.
- [ ] Removed tasks become archived or narratively resolved.
- [ ] Newly inserted dependencies appear as newly revealed paths.
- [ ] Merge conflicts are surfaced to project owners.

---

### FR-142: Plain administrative controls

- [ ] Project settings
- [ ] Member permissions
- [ ] Reward rules
- [ ] Currency rules
- [ ] Verification policies
- [ ] Narrative moderation
- [ ] Generated content review
- [ ] Analytics
- [ ] Export/import
- [ ] API keys and integrations

---

## 16. External Game and App Integrations

### FR-150: Cerbanimo Progression API

**Goal:** Let external games and apps reward real-world progress using Cerbanimo state.

#### Requirements
- [ ] Read user-authorized completion events.
- [ ] Read skills, badges, or attunement claims with privacy controls.
- [ ] Subscribe to project milestones.
- [ ] Submit game reward claims.
- [ ] Verify claim idempotency.
- [ ] Support webhooks.
- [ ] Support OAuth/scoped permissions.
- [ ] Provide sandbox environment.
- [ ] Provide SDKs for common engines.

---

### FR-151: External game quest binding

#### Requirements
- [ ] Map a Cerbanimo task or thread to an external game quest.
- [ ] Lock or reveal in-game content based on verified progress.
- [ ] Return the user to the external game after completion.
- [ ] Allow each game to define its own reward rules.
- [ ] Prevent external games from writing false real-world completion state.
- [ ] Keep intellectual-property and modding constraints explicit.

---

### FR-152: First integration prototype

- [ ] Build a small open-source demo game or mod-friendly prototype.
- [ ] Bind three external quests to Cerbanimo tasks.
- [ ] Demonstrate a main quest, side quest, and optional growth quest.
- [ ] Demonstrate reward unlock after verified completion.
- [ ] Document the integration contract.

---

## 17. Opportunity, Learning, and Capability Building

### FR-160: Opportunity engine

#### Requirements
- [ ] Detect relevant collaborators, projects, grants, learning paths, contribution opportunities, or unanswered needs.
- [ ] Explain why an opportunity matches the user.
- [ ] Allow dismiss, save, pursue, or ask Kamiya.
- [ ] Avoid exposing private user data to other users without consent.
- [ ] Let accepted opportunities become side threads.

---

### FR-161: Capability builder

#### Requirements
- [ ] Identify capabilities needed for a desired future state.
- [ ] Recommend progressive practice, learning, collaboration, and real contribution.
- [ ] Track evidence of growth.
- [ ] Update opportunities and thread difficulty as capability grows.
- [ ] Avoid reducing capability to a single score.

---

### FR-162: World simulator / scenario planning

#### Requirements
- [ ] Let users explore alternate project paths.
- [ ] Model dependencies, risks, resource constraints, and likely outcomes.
- [ ] Clearly label simulations as projections.
- [ ] Save chosen scenarios as plan variants.
- [ ] Represent variants as possible paths in Resonera.

---

## 18. Accessibility, Ethics, and User Control

### FR-170: Accessibility

- [ ] Screen reader support.
- [ ] High-contrast mode.
- [ ] Reduced motion.
- [ ] Plain-language labels.
- [ ] Scalable text.
- [ ] Keyboard navigation.
- [ ] Color-independent state indicators.
- [ ] Captions/transcripts for voice features.
- [ ] Avoid essential information embedded only in artwork.

---

### FR-171: Healthy engagement

- [ ] No loss aversion for missed days.
- [ ] No punitive streak resets by default.
- [ ] No hidden variable reward schedules.
- [ ] No manipulative scarcity countdowns unless tied to real deadlines.
- [ ] Allow quiet mode and notification limits.
- [ ] Let users disable currencies and progression displays.
- [ ] Keep shared progress from becoming workplace surveillance.

---

### FR-172: Privacy and permissions

- [ ] Granular controls for profile, skills, chronicle, project activity, proof artifacts, and party status.
- [ ] Clear distinction between private journal content and shared project content.
- [ ] Consent before using personal data in generated narratives.
- [ ] Redaction controls for exported portfolios.
- [ ] Audit log for access and agent actions.

---

## 19. Analytics and Success Metrics

### FR-180: Product metrics

Track without optimizing for compulsion:

- [ ] Time from idea to created endeavor
- [ ] Time from invite to first meaningful contribution
- [ ] Percentage of users who understand their next action
- [ ] Thread completion rate
- [ ] Gateway abandonment rate
- [ ] Number of successful handoffs between game and real-world tools
- [ ] Party retention across an endeavor
- [ ] Self-reported clarity and agency
- [ ] Percentage of AI suggestions accepted, edited, or rejected
- [ ] Number of generated narratives manually corrected
- [ ] Accessibility mode usage
- [ ] User trust and control ratings

---

## 20. MVP Delivery Plan

### Phase 0: Product and data foundations

- [x] Finalize Cerbanimo/Resonera/Kamiya responsibility boundaries.
- [x] Define canonical data model.
- [x] Define event schema.
- [x] Define thread model.
- [x] Define progression and currency semantics.
- [x] Define visual design system.
- [x] Build static interactive prototype of five key screens.

### Phase 1: Single-player first test

**Target:** Cami creates and plays one real endeavor from a phone.

- [x] Android-first React Native application shell.
- [x] Expo Router tab and stack navigation.
- [x] Development APK and internal QA build pipeline.
- [x] Home HUD.
- [x] Persistent mini-map.
- [x] One expanded region map.
- [x] One active thread flow.
- [x] Collapsed and expanded Kamiya whisper console.
- [x] One four-beat gateway.
- [x] Proof submission and completion.
- [x] Character resonance and one small attunement tree.
- [x] Chronicle updates.
- [x] Cerbanimo sync.

### Phase 2: Small-group endeavor

- [ ] Invite links.
- [ ] Role selection.
- [ ] Party view.
- [ ] Personal and shared threads.
- [ ] NPC/stakeholder mapping.
- [ ] Shared milestone scenes.
- [ ] Permissions and approvals.
- [ ] Party chronicle.

### Phase 3: Narrative compiler and agentic work

- [ ] Dependency graph compiler.
- [ ] Automated/hybrid/human execution categories.
- [ ] Kamiya extension framework.
- [ ] Agent action transparency.
- [ ] Scenario planning.
- [ ] Opportunity engine alpha.

### Phase 4: Platform ecosystem

- [ ] Progression API.
- [ ] Webhooks and SDK.
- [ ] External game prototype.
- [ ] Campaign skin framework.
- [ ] Creator/authoring tools.
- [ ] Public contribution portfolio.

---

## 21. Screen-by-Screen Implementation Checklist

### Screen A: Resonera Home HUD

- [ ] Top resource chips
- [ ] Character/profile summary
- [ ] Resonance meter
- [ ] Persistent mini-map
- [ ] Active thread card
- [ ] Today’s threads
- [ ] Recent attunements
- [ ] Badge/reward readiness
- [ ] Whisper bar
- [ ] Bottom navigation
- [ ] Quiet home mode
- [ ] Loading, empty, error, and offline states

### Screen B: Whisper Console

- [ ] Current thread panel
- [ ] Kamiya identity and role
- [ ] Conversation history
- [ ] Chronicle/system messages
- [ ] Structured choice cards
- [ ] Text input
- [ ] Voice input
- [ ] Contextual actions
- [ ] Mini-map
- [ ] Collapse to whisper bar
- [ ] Tool/agent execution status

### Screen C: Expanded Map

- [ ] Region title and description
- [ ] Pannable/zoomable living map
- [ ] Main and side paths
- [ ] Attuned nodes
- [ ] NPC markers
- [ ] Sanctuaries/resources
- [ ] Locked gateways
- [ ] Legend and filters
- [ ] Active thread card
- [ ] Region progress
- [ ] Plain graph toggle
- [ ] Cluster behavior for dense maps

### Screen D: Attunement / Character Growth

- [ ] Character art
- [ ] Role/title
- [ ] Resonance/harmony meter
- [ ] Core attributes
- [ ] Current title
- [ ] Companion
- [ ] Attunement points
- [ ] Attunement tree
- [ ] Node detail panel
- [ ] Earned harmonies/badges
- [ ] Respec flow
- [ ] Evidence/explanation for stat changes

### Screen E: Thread Completion

- [ ] NPC encounter header
- [ ] Narrative acknowledgment
- [ ] Thread progress
- [ ] Submit echoes cards
- [ ] Notes
- [ ] Link
- [ ] Photo/screenshot
- [ ] Checklist
- [ ] File/integration evidence
- [ ] Reward preview
- [ ] Attunement progress
- [ ] Attune/complete CTA
- [ ] Ask Kamiya
- [ ] Return later
- [ ] Approval pending and rejected states

---

## 22. Open Product Decisions

- [ ] Confirm final spelling and naming: Resonera vs Resinera.
- [ ] Decide whether “level” remains visible or is fully replaced by resonance milestones.
- [ ] Decide whether XP remains internally but is hidden in Resonera.
- [ ] Define whether the player character represents the user directly or a chosen avatar.
- [ ] Define whether Kamiya is always the lorekeeper or can adopt campaign-specific forms.
- [ ] Decide which attributes are universal vs user-defined.
- [ ] Define reward conversion rules from Cerbanimo tokens.
- [ ] Decide whether collaborators can see one another’s skill/progression data.
- [ ] Define moderation and ownership of generated narrative involving real people.
- [ ] Decide how much of the first version is procedural vs curated.
- [ ] Choose the first real endeavor to use as the end-to-end test case.

---

## 23. Definition of Done for the First Playable Vertical Slice

- [ ] A user enters one real endeavor in plain language.
- [ ] Cerbanimo stores the endeavor and creates a dependency graph.
- [ ] Resonera renders the endeavor as a named region with a coherent path.
- [ ] Kamiya introduces the adventure and explains the first thread.
- [ ] The user completes an in-game preparation step.
- [ ] The user reaches a real-world gateway.
- [ ] The user submits valid proof.
- [ ] Cerbanimo verifies completion according to policy.
- [ ] Resonera updates the map, NPC dialogue, chronicle, resonance, and reward state.
- [ ] The next dependency unlocks.
- [ ] The user can invite at least one collaborator.
- [ ] The collaborator can choose a role and receive a first personal thread.
- [ ] Both users can see the shared world respond to their contributions.

---

## 24. Guiding Product Test

Before accepting any feature, ask:

> Does this make the user’s intention more playable, understandable, achievable, verifiable, or shareable?

If not, it probably belongs in an integration, a later phase, or nowhere at all.
