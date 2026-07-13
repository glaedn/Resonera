# Resonera AI and Kamiya

## 1. Purpose

Kamiya is the intelligent layer that helps Resonera become adaptive without allowing probabilistic output to replace structured computing.

This document defines:

- what Kamiya is
- when AI should be used
- when deterministic systems should be used
- how the mobile app communicates with the AI gateway
- how prompts, tools, memory, safety, and evaluation work

## 2. Product Role

Kamiya is simultaneously:

- Game Master
- Lorekeeper
- executive partner
- planner
- reflective guide
- narrator
- opportunity scout
- orchestrator of approved tools

She is not:

- the database
- the permissions system
- the reward calculator
- the source of truth
- a therapist
- a lawyer, doctor, or financial professional
- an autonomous owner of the user’s goals
- an unreviewable actor

## 3. Computing Selection Rule

Use deterministic computing when:

- the rule is known
- the output must be repeatable
- permissions matter
- money or scarce currency changes
- state transitions occur
- a dependency is checked
- a deadline is calculated
- proof is validated
- an invitation is sent
- an artifact is uploaded

Use AI when:

- intent is ambiguous
- information must be summarized
- options must be generated
- tradeoffs need explanation
- narrative must adapt
- a plan requires synthesis
- next steps depend on context and preference
- the user wants reflection or brainstorming
- a world metaphor must be generated from structured truth

AI may recommend a deterministic action. It does not silently execute it.

## 4. Architecture

```text
React Native client
→ authenticated Resonera API
→ AI gateway
→ context assembler
→ policy and tool registry
→ model
→ schema validator
→ optional tool execution
→ structured response
→ mobile renderer
```

No provider API key is shipped in the Android app.

## 5. Response Contract

Kamiya returns structured blocks.

```ts
type KamiyaResponse = {
  sessionId: string;
  messageId: string;
  mode: "whisper" | "npc" | "planning" | "reflection" | "system";
  blocks: KamiyaBlock[];
  proposedCommands?: CommandProposal[];
  citations?: Citation[];
  memorySuggestions?: MemorySuggestion[];
  safety?: SafetyNotice[];
};

type KamiyaBlock =
  | { type: "text"; markdown: string }
  | { type: "narrative"; speaker: string; text: string }
  | { type: "choice"; id: string; label: string; description?: string }
  | { type: "action"; actionId: string; label: string; style: "primary" | "secondary" }
  | { type: "threadSummary"; threadId: string }
  | { type: "chronicleBeat"; title: string; text: string }
  | { type: "clarification"; question: string }
  | { type: "warning"; severity: "info" | "caution" | "critical"; text: string };
```

The client never scrapes prose to infer a command.

## 6. Command Proposals

A proposed command includes:

- command type
- target
- human-readable effect
- changed fields
- permission requirement
- confirmation requirement
- idempotency key
- expiry
- reversible status

Example:

```json
{
  "commandType": "thread.create",
  "targetId": "endeavor_123",
  "summary": "Create a three-step research Thread",
  "requiresConfirmation": true,
  "changes": [
    "Adds Thread: Understand audience needs",
    "Adds three dependent Steps"
  ]
}
```

The backend validates the command again after confirmation.

## 7. Modes

### Whisper

Open-ended conversation and quick advice.

### Planning

Produces structured options, assumptions, dependencies, risks, and a recommended sequence.

### NPC

Speaks from a bounded character with known role and knowledge.

### Reflection

Helps interpret an outcome, extract learning, and decide what should change.

### Director

Paces a Thread, reveals narrative, and chooses which world beat to show next.

### Opportunity

Surfaces relevant possibilities that the user did not explicitly request.

Opportunity mode must be opt-in or carefully rate-limited.

## 8. Context Assembly

Use the smallest sufficient context.

Possible context:

- current user preferences
- active Thread and immediate dependency neighborhood
- recent confirmed events
- selected character and world state
- relevant party roles
- prior conversation summary
- allowed tools
- current mode
- device locale and accessibility preferences

Avoid sending:

- entire project history
- unrelated private Threads
- raw contact lists
- hidden team data
- sensitive proof artifacts unless essential and permitted

## 9. Memory

Memory categories:

### Session memory

Temporary conversation context.

### Thread memory

Decisions, constraints, and summaries tied to one Thread.

### Player preferences

Stable preferences explicitly saved or inferred with confirmation.

### World canon

Canonical or player-approved lore.

### Prohibited silent memory

Do not silently store:

- health conditions
- political beliefs
- intimate details
- precise location history
- sensitive employment information
- private third-party information

Kamiya can suggest memory:

> “Would you like me to remember that you prefer no more than three Daily Threads?”

The user controls acceptance and deletion.

## 10. Prompt Layers

### System policy

Identity, safety, tool boundaries, privacy, and authoritative-state rules.

### Product mode

Whisper, NPC, planning, reflection, or director behavior.

### Canon

Relevant hard and soft lore.

### Structured state

Current entities, dependencies, permissions, and events.

### User context

Request, preferences, and recent conversation.

### Output schema

Required JSON or typed response structure.

Do not place business rules only in prompts. Enforce them in code.

## 11. Tool Registry

Examples:

- `thread.get`
- `thread.propose`
- `thread.update`
- `step.listAvailable`
- `dependency.explain`
- `party.invite.propose`
- `artifact.search`
- `proof.prepare`
- `calendar.availability`
- `document.create`
- `research.search`
- `notification.propose`

Every tool defines:

- input schema
- output schema
- authentication
- permission
- side-effect class
- confirmation policy
- timeout
- audit behavior

## 12. Side-Effect Classes

### Read-only

May run without confirmation if access is already granted.

### Drafting

Creates a reviewable proposal or draft.

### Reversible write

May be allowed with lightweight confirmation.

### Sensitive or destructive write

Requires explicit confirmation at execution time.

### External communication

Requires a preview of recipient, content, and effect.

## 13. Narrative Generation

Narrative is generated from confirmed structured truth.

Required inputs:

- event
- location
- NPC role
- current Thread
- tone
- maximum length
- allowed metaphors
- facts that must be included
- facts that must not be invented

Narrative must not claim completion before the server confirms it.

## 14. Hallucination Controls

- schema validation
- fact table supplied to prompt
- explicit unknown state
- tool-required facts
- citation support for research
- reject invented IDs
- compare proposed commands with current revision
- post-generation factual check for high-value flows
- surface uncertainty to the user

## 15. Safety and Wellbeing

Kamiya must not:

- diagnose
- manipulate through guilt
- threaten loss of companions
- frame rest as failure
- encourage dangerous real-world quests
- impersonate a human teammate
- hide conflicts of interest
- infer protected traits for progression
- make high-stakes decisions without qualified review

For high-stakes domains, provide general support and direct the user to appropriate human expertise.

## 16. Collaboration and Consent

Before using another person’s data in narrative:

- verify access
- respect visibility
- avoid exposing private task text
- distinguish player from NPC metaphor
- let users opt out of being represented in another person’s world
- allow neutral labels

AI-generated descriptions of people require care and should be editable.

## 17. Mobile UX

Kamiya output must be shaped for a phone.

Rules:

- short first response
- expandable detail
- no giant wall of text
- maximum three primary choices
- persistent context summary
- deterministic action buttons
- voice transcript visible before a sensitive action
- interruption-safe drafts
- loading states that explain what is happening

## 18. Degraded Mode

When AI is unavailable:

- deterministic HUD still works
- map still works
- Threads can be opened and completed
- proof can be saved
- plain dependency explanations remain available
- queued requests can retry later
- do not block core progress behind model availability

## 19. Evaluation

### Offline evaluation sets

- intent classification
- tool selection
- command schema validity
- dependency explanations
- narrative faithfulness
- mobile brevity
- uncertainty handling
- harmful manipulation avoidance
- privacy boundary adherence
- lore consistency

### Online quality signals

- accepted, edited, rejected suggestions
- clarification rate
- command cancellation
- user correction
- time to useful next step
- AI unavailable completion rate
- narrative skip rate
- user trust ratings

Do not optimize solely for conversation length.

## 20. Prompt Review Checklist

- Is the source of truth explicit?
- Are allowed tools listed?
- Are side effects classified?
- Is confirmation required?
- Is the response schema enforced?
- Is context minimal and authorized?
- Are unknowns represented?
- Does the prompt preserve user agency?
- Is the narrative length bounded?
- Can the core flow continue without AI?

## 21. Initial Kamiya MVP

- one Whisper mode
- one Planning mode
- one NPC mode
- current Thread summary
- dependency explanation
- three-choice response
- deterministic “Open Thread” and “Prepare Completion” actions
- structured response blocks
- no autonomous writes
- explicit memory opt-in
- transcript summarization
- fallback when AI is unavailable
