# Resonera Game Mechanics

## 1. Design Goal

Resonera must be genuinely playable while remaining anchored to real projects.

The game loop is:

```text
Choose an intention
→ enter a Thread
→ explore context and dependencies
→ prepare
→ perform real action
→ return with Echoes
→ verify
→ change the world
→ grow capabilities
→ discover the next path
```

Game systems should increase agency, not merely increase engagement time.

## 2. Core Objects

### Realm

A large shared endeavor or long-running domain.

### Region

A major project area or coherent dependency cluster.

### Thread

A playable chain of purpose. Threads may be personal, shared, generated, or imported.

### Step

A unit of action. A Step may be:

- deterministic
- automated
- human-required
- hybrid
- approval-required
- reflective
- exploratory

### Gate

A dependency that prevents a later state from becoming available.

Every Gate must explain:

- what is missing
- why it matters
- who can clear it
- what alternative routes exist

### Echo

Evidence, learning, or artifact returned from action.

### Encounter

A moment in which the player interacts with an NPC, choice, dependency, opportunity, or completion state.

## 3. Thread Lifecycle

States:

- Seeded
- Listening
- Active
- Waiting
- Blocked
- Ready to return
- Under review
- Harmonized
- Paused
- Released
- Archived

Transitions are server-authoritative.

A Thread may be completed, changed, divided, merged, or intentionally released. Releasing a Thread should preserve lessons without framing the decision as defeat.

## 4. Step Types

### Instrument step

A deterministic action performed in the interface.

Examples:

- choose role
- invite collaborator
- set due date
- select a path
- approve a proposal

### Field step

Real-world work requiring human action.

Examples:

- interview someone
- create a draft
- practice a skill
- visit a location
- make a decision

### Bound step

An automated action performed by a tool or agent.

Examples:

- generate a report
- synchronize records
- create a document scaffold
- notify a participant

### Guided step

A hybrid action where Kamiya prepares options and the user supplies judgment.

### Witness step

Another person reviews, confirms, or responds.

### Reflection step

The user interprets what happened and records an Echo.

## 5. Map Mechanics

The map is a projection of the dependency graph.

Node states:

- hidden
- sensed
- revealed
- active
- waiting
- blocked
- attuned
- altered
- archived

Edge states:

- unknown
- available
- active
- blocked
- optional
- automated
- shared
- completed

### Fog of relevance

Do not show the entire project graph by default.

Reveal:

- immediate neighborhood
- one or two steps beyond
- meaningful side paths
- major landmarks
- known blockers

This keeps the map playable and prevents project complexity from becoming visual soup.

## 6. Daily Threads

Daily Threads are small actions generated from active goals, current capacity, deadlines, and recent behavior.

Rules:

- default maximum: three
- at least one may be reflective, relational, or restorative
- users can reroll, defer, edit, or reject
- rejection teaches preferences but does not reduce rewards
- avoid generating a daily task merely to sustain a streak
- no shame language for incomplete days
- unfinished Threads return to the planning system with context

A “complete all” bonus should be modest and optional. It must not create pressure to accept low-value tasks.

## 7. Progression

Progression has separate tracks.

### Character level

A broad narrative marker of accumulated meaningful participation.

It should not imply professional seniority.

### Attunements

Domain-specific growth derived from evidence.

Examples:

- Voice
- Insight
- Heart
- Roots
- Craft
- Stewardship
- Coordination
- Inquiry
- Imagination

### Titles

Descriptive recognition unlocked by patterns of action.

Examples:

- Verdant Archivist
- Patient Cartographer
- Circle Builder
- Listener of Crossroads

### Skills

Cerbanimo skills linked to evidence and practice. Skill change requires an explainable source.

### Relationships

Companion bonds and party trust grow through interaction, reliability, feedback, and shared outcomes.

## 8. Attributes

Initial visible attributes:

- Courage
- Wisdom
- Focus
- Empathy
- Ingenuity

These are game-facing summaries, not psychological diagnoses.

Each attribute:

- has a transparent evidence model
- changes slowly
- may be corrected by the user
- does not rank users publicly
- should not be used for employment or civic eligibility without explicit separate governance

## 9. Attunement Tree

The attunement tree gives the player meaningful choices.

Unlocks may grant:

- new dialogue approaches
- alternative narrative routes
- planning templates
- companion interactions
- map interpretation tools
- cosmetic sigils
- reflection prompts
- additional automation capacity
- better visibility into dependencies
- new collaboration tools

Avoid pure percentage buffs with no experiential meaning.

### Example branches

- **Voice**: communication, persuasion, clarity
- **Insight**: research, analysis, synthesis
- **Heart**: care, mediation, support
- **Roots**: habits, systems, foundations
- **Craft**: making, iteration, quality
- **Path**: planning, sequencing, adaptation
- **Legacy**: mentoring, reusable knowledge, collective capacity

## 10. Resources and Economy

### Harmonics

Earned from verified contribution, shared milestones, and world play.

Spent on:

- cosmetics
- world personalization
- optional companion content
- non-power narrative variations
- community-created world packs, if a marketplace exists

### Insight

Earned from meaningful reflection, research, and learning.

Spent on:

- advanced planning lenses
- optional map reveals
- special questions for Kamiya
- unlocking learning paths

Insight spending must not paywall access to essential help.

### Essence

Earned through discovery, expression, and campaign-specific actions.

Spent on:

- visual customization
- environment restoration
- companion spaces
- ceremonial effects

### Resonance

Not spendable. It reflects alignment and momentum across current Threads.

Resonance factors may include:

- recent meaningful progress
- clarity of next steps
- unresolved blockers
- overload
- collaboration health
- reflection and course correction

Resonance can decline without punishment and should include an explanation.

## 11. Rewards

Reward categories:

- world change
- new path
- title progress
- skill evidence
- companion bond
- resource
- chronicle entry
- cosmetic
- new capability
- community recognition

The strongest reward should be a changed world and increased capability, not currency.

## 12. Proof and Verification

Proof types:

- self-attested note
- checklist
- uploaded image
- source link
- linked artifact
- external integration event
- peer confirmation
- reviewer approval
- automated validation

Every Step defines its proof policy.

Example:

```ts
type ProofPolicy = {
  acceptedTypes: ProofType[];
  requiredCount: number;
  reviewerRole?: string;
  automaticRules?: ValidationRule[];
  visibility: "private" | "party" | "reviewers";
};
```

Do not pretend all work can be objectively verified.

## 13. NPC Encounters

NPCs are interfaces to dependencies and people.

Encounter stages:

1. arrival or request
2. context
3. preparation
4. real action Gate
5. return
6. validation
7. consequence

NPC dialogue should update when project state changes.

## 14. Companions

Companions provide:

- tutorial guidance
- emotional texture
- different planning lenses
- reminders of values
- optional mini-stories
- interface shortcuts

Companions do not:

- punish absence
- become ill because the user missed work
- guilt the player into returning
- replace actual human relationships

## 15. Party and Co-op

A party is a group working toward an endeavor.

Features:

- invite link
- role selection
- shared map
- personal routes
- shared milestones
- party chronicle
- presence indicators
- handoff requests
- celebrations
- permissions
- conflict and decision tools

### Couch co-op feeling

Even when participants act asynchronously, the interface should produce shared scenes:

- role selection reveal
- region opening
- group decision
- milestone restoration
- party return
- world-state montage

## 16. Decisions and Civic Mechanics

Cerbanimo decision models may become:

- councils
- crossroads
- assemblies
- proposals
- oaths
- resource allocations

The fantasy layer must show:

- who may decide
- voting or consent rule
- deadline
- consequences
- dissent
- revision process

Never hide governance rules inside narrative prose.

## 17. Failure, Pausing, and Change

There is no generic “you failed” state for ordinary unfinished work.

Possible outcomes:

- path waits
- route changes
- Thread enters silence
- party requests help
- scope reduces
- goal is revised
- artifact is archived
- lesson becomes an Echo

Use failure language only when a real system condition warrants it.

## 18. Anti-Exploitation Rules

- no purchasable real-world reputation
- no rewards for spam activity
- no infinite currency loops from trivial actions
- server-authoritative balances
- idempotent completion
- suspicious repetition detection
- rate limits on generated Daily Threads
- peer approval conflict safeguards
- no public leaderboard by default
- no loss of paid cosmetics due to project changes

## 19. External Game Integration

Long-term, Cerbanimo may expose a progression API to other games.

Capabilities:

- subscribe to verified events
- map external quests to Cerbanimo Steps
- issue game rewards from confirmed events
- define per-game conversion rules
- preserve user consent
- revoke access
- prevent a game from writing authoritative completion without validation

Resonera is the reference game built specifically for this progression layer.

## 20. Balancing Metrics

Track quality, not only activity.

Useful metrics:

- percentage of suggested Threads accepted, edited, deferred, and rejected
- meaningful completion rate
- time from blockage to clarity
- frequency of goal revision
- proof rejection reasons
- party handoff latency
- return after intentional rest
- user-reported agency
- user understanding of why a reward occurred
- number of actions completed without opening chat
- perceived calm versus pressure

Avoid optimizing solely for daily active use or streak length.

## 21. MVP Mechanics

The first playable vertical slice includes:

- one user
- one endeavor
- one region
- one main Thread with branches
- one NPC
- one automated Step
- one hybrid Step
- one real-world Gate
- one proof submission
- one completion scene
- one small attunement tree
- one companion
- one chronicle
- one world-state change
