# Resonera Design System

## 1. Design North Star

Resonera should feel like a **magical instrument for navigating real life**.

It is not a generic fantasy dashboard, a medieval inventory screen, or a combat HUD. Its identity comes from:

- resonance and attunement
- luminous threads
- memory and echoes
- musical geometry
- botanical growth
- crystals as tuned instruments, not loot
- cartography and exploration
- warmth, quiet, and legibility

The interface may be beautiful and immersive, but it must remain usable every day.

## 2. Experience Principles

### Calm first

Use visual reward to mark meaning, not to continuously demand attention.

### One dominant action

A screen should have one clearly dominant action. Secondary actions remain available without competing.

### World and utility coexist

Narrative vocabulary belongs in the world layer. Plain-language explanations and standard controls must remain accessible.

### State is visible

The player should understand:

- what is active
- what is complete
- what is blocked
- why it is blocked
- what action is available
- whether a change is confirmed or pending

### Progressive disclosure

Dense information is revealed through drill-down, expandable panels, or alternate Plain Mode. The mobile HUD is not the database.

## 3. Visual Language

### Shape

- rounded panels with moderate radii
- thin luminous edge or soft tonal separation
- limited decorative corners
- circular sigils and attunement rings
- flowing paths rather than hard flowchart arrows
- minimal use of parchment; reserve it for archival or historical content

### Material

Primary materials:

- deep translucent glass
- star-dark lacquer
- warm mineral gold
- moonlit ink
- quiet crystal light
- botanical silhouettes
- woven luminous filaments

Avoid:

- thick carved-metal frames on every component
- embossed leather everywhere
- excessive gold filigree
- skulls and weapon motifs as default semantics
- red notification dots for ordinary progress
- visual noise behind body text

## 4. Color Tokens

These are semantic roles, not final hex values. Final values should be tuned in Figma and tested on Android displays.

### Foundations

- `surface.void`: deepest application background
- `surface.night`: primary screen surface
- `surface.panel`: elevated translucent panel
- `surface.panelStrong`: high-contrast content surface
- `surface.archive`: warm reading surface
- `surface.scrim`: modal/background scrim

### Text

- `text.primary`: high-emphasis warm white
- `text.secondary`: muted moon-gray
- `text.tertiary`: low-emphasis metadata
- `text.inverse`: text over light archival surfaces
- `text.link`: interactive resonance tint

### Resonera tones

- `tone.resonance`: violet
- `tone.harmonics`: pale amethyst
- `tone.insight`: warm amber
- `tone.essence`: moon-blue
- `tone.growth`: verdant green
- `tone.memory`: soft teal
- `tone.gateway`: subdued indigo
- `tone.success`: green-gold
- `tone.warning`: amber
- `tone.danger`: restrained coral, used only for real risk

### State

- active: brighter outline plus subtle glow
- selected: filled tonal surface plus focus ring
- complete: attuned mark and calmer stable light
- pending sync: breathing dotted outline
- blocked: reduced saturation plus explicit lock reason
- error: icon, text, and outline; never color alone

## 5. Typography

Use two families at most in the primary app.

### Display and world headings

Choose a warm, literary serif with excellent mobile legibility. Recommended direction:

- Cormorant Garamond
- Fraunces
- Source Serif 4

Do not use all-caps fantasy display fonts for body copy.

### Interface and body

Choose a neutral humanist sans:

- Inter
- Manrope
- Source Sans 3

### Scale

- Display: major region or encounter title
- H1: screen title
- H2: section title
- H3: card title
- Body: primary reading text
- Label: controls and metadata
- Caption: timestamp and secondary state

### Rules

- honor Android font scaling
- do not truncate critical actions
- maintain comfortable line height
- cap long AI paragraphs and offer expansion
- use sentence case for buttons
- use small caps sparingly for world labels

## 6. Spacing and Layout

Base spacing unit: 4 dp.

Recommended scale:

- 4, 8, 12, 16, 20, 24, 32, 40, 48

Mobile gutters:

- compact: 16 dp
- standard: 20 dp
- large phone: 24 dp

Touch targets:

- minimum 48 × 48 dp for primary touch controls

Home hierarchy:

1. identity and immediate state
2. minimap anchor
3. active Thread
4. Today’s Threads
5. chronicle
6. persistent whisper bar
7. bottom navigation

## 7. Icon System

### Provider A: Resonera Sigils

Custom product-owned SVG icons.

Required initial set:

- resonance
- harmonics
- insight
- essence
- thread
- echo
- attune
- chronicle
- sanctuary
- gateway
- world
- whisper
- party
- companion
- decision
- proof
- memory
- opportunity

Design them on a shared grid with consistent stroke and optical weight.

### Provider B: RPG Awesome

Use a curated subset for world nouns.

Appropriate categories:

- archive and book
- crystal
- leaf and seed
- gate and tower
- map and compass
- camp and sanctuary
- potion or essence vessel
- companion creature
- relic and artifact
- star, moon, and sun
- crafting and tool symbols when relevant

Avoid default use of:

- swords
- gore
- skulls
- guns
- violent status effects
- dungeon clichés that contradict the calm tone

Integration guidance:

- source approved icons from the official raw SVG repository
- clean SVG metadata
- normalize view boxes
- convert fills to `currentColor`
- wrap in `WorldIcon`
- record original names and license
- do not modify the font files and redistribute them casually

RPG Awesome font assets use the SIL Open Font License 1.1; its CSS/SASS uses MIT. Confirm the exact source file license before shipping.

### Provider C: Phosphor React Native

Use for utility actions:

- arrow/back
- close
- check
- search
- camera
- image
- link
- paperclip
- microphone
- speaker
- bell
- settings
- share
- edit
- delete
- info
- warning

Choose `regular` or `duotone` as the default application weight. Reserve filled icons for selection or critical state.

### Semantic registry

Feature code uses semantic names:

```ts
<Icon name="world.gateway" />
<Icon name="utility.camera" />
<Icon name="resonera.attune" />
```

Do not import public icon libraries directly inside feature screens.

## 8. Illustration

### Character art

- calm, capable, approachable
- practical fantasy clothing rather than combat armor
- visible tools of interpretation, travel, making, or care
- varied bodies, ages, skin tones, hair, assistive devices, and presentation
- no default sexualization

### Environments

- dense living ecosystems
- resonant architecture
- illuminated paths
- ruins interpreted as memory rather than decay alone
- visible consequences of player action

### Kamiya

Kamiya should feel:

- observant
- composed
- intellectually alive
- never omnipotent
- part lorekeeper, part executive partner, part game master

She should not visually resemble a generic chatbot avatar or a divine authority.

## 9. Core Components

### ResourceChip

Shows:

- semantic icon
- amount
- optional label
- tooltip on press/long press

Do not make every resource pulse.

### ResonanceMeter

Variants:

- compact line
- circular attunement
- crystal tuning
- party harmony

Must show a numeric or textual interpretation in accessibility output.

### MiniMap

Persistent anchor with:

- current position
- nearby nodes
- active path
- blocked edge
- next destination
- expand action

The minimap should not become a tiny unreadable full map.

### ThreadCard

Required content:

- narrative title
- plain-language objective
- reason or context
- next step
- current status
- one primary action

### TodayThreadRow

Maximum three on Home. Use a clear completion state and no decorative prose longer than one line.

### ChronicleEntry

Shows:

- event
- consequence
- time
- source or participant when relevant
- progression delta only when meaningful

### NPCEncounter

Contains:

- NPC portrait or presence
- one concise narrative beat
- objective or request
- action choices
- optional plain-language expansion

### EchoSubmissionCard

Types:

- note
- link
- photo
- checklist
- artifact
- approval

Show upload state and privacy scope.

### WhisperBar

Collapsed state:

- Kamiya identity
- short invitation
- voice affordance
- keyboard affordance

Expanded state opens the Whisper Console without destroying the underlying route.

## 10. Motion

Motion communicates causality.

### Durations

- micro feedback: 100–180 ms
- component transition: 180–280 ms
- map reveal or world transition: 350–700 ms
- ceremonial attunement: up to 1400 ms, skippable

### Allowed ambient motion

- very slow particle drift
- faint thread shimmer
- subtle breathing glow on one active target
- occasional leaf or echo movement
- restrained parallax

### Avoid

- all cards animating at once
- permanent pulsing badges
- large looping effects behind text
- screen shake
- random sparkle storms
- animation that delays a real action

### Reduce Motion

When enabled:

- replace path drawing with fade
- remove parallax
- stop ambient particles
- eliminate pulsing
- shorten ceremonial transitions
- keep state changes explicit

## 11. Haptics and Audio

### Haptics

Use sparingly:

- soft selection
- confirmed completion
- blocked action
- major attunement

Do not vibrate for every tap.

### Audio

Optional and off by user preference.

Potential layers:

- quiet ambient region bed
- crystal tuning cue
- Thread completion chord
- subtle NPC arrival cue
- no autoplay speech

Audio must not be required to understand state.

## 12. Accessibility

- TalkBack labels for every icon-only control
- logical reading and focus order
- text alternatives for maps and visual progression
- color-independent states
- large text layouts
- minimum target sizes
- captions/transcripts for audio
- reduced motion
- reduced transparency mode where needed
- plain-language mode
- high-contrast theme
- no timed choices without user control

Map accessibility should expose a list view of nodes and paths.

## 13. Screen Guidance

### Home

Keep one hero Thread and one visual anchor. Reduce secondary chrome.

### Whisper Console

Conversation is the main content. Keep side summaries collapsible on smaller devices.

### Map

Use the world as content. Labels appear based on zoom and focus.

### Attunement

Avoid presenting every stat at once. Use tabs or expandable paths.

### Completion

Prioritize the NPC, objective, evidence, privacy, and primary completion action.

## 14. Content Density Modes

- Immersive: full world language and illustration
- Balanced: default
- Plain: minimal animation, plain labels, compact data

All modes share the same state and actions.

## 15. Design Review Checklist

- Is the next action obvious?
- Is there only one dominant CTA?
- Is any critical meaning hidden in lore?
- Can this screen be used at 200% font size?
- Does it work without animation?
- Does it work without color?
- Are icon families used consistently?
- Is the minimap useful rather than decorative?
- Does the screen feel like Resonera without the logo?
- Is the atmosphere supporting the task, or sitting on top of it?
