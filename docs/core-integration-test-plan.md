# Core world integration test plan

This plan is built alongside Packets 0–5 and runs as one integration after all three applications are assembled.

## Fixture

- Start PostgreSQL, Redis, Cerbanimo, its workers, Kamiya, and Resonera.
- Enable Cerbanimo's local-only dev auth bypass with one matching random token.
- Seed one project with a root task, two dependent tasks, an evidence policy, three peer reviewers, one project manager, a contributor reward, peer/PM rewards, and skill XP.
- Point Resonera at the seeded project ID; point Kamiya at the same Cerbanimo API and actor.

## Golden journey

1. Sign in through the Cerbanimo bridge, load `/me/atlas`, and assert the actor, active projects, member communities, and adjacent communities belong to that account.
2. Load the project region in Resonera and assert real task IDs, dependencies, skill labels, balance, and allowed actions. Back out to the Community Center and regional atlas, then return to the project.
3. Open the active task; write a draft; restart; assert the draft survives.
4. Toggle offline; assert cached reads and editing remain, but Present Evidence and every reward/currency action fail closed.
5. Restore connectivity; create the bundle with shared-party encounter context; attach text and a URL artifact.
6. Request the server action preview and confirm it once.
7. Let validation pass; submit all peer blessings and the PM seal through Kamiya's structured review cards.
8. Race three settlement workers and repeat the preview/confirm request.
9. Assert exactly one settlement, completion record, contributor reward, each reviewer reward, skill XP event, task completion, and each domain-event key.
10. Assert dependent tasks activate once and the same settlement appears in Kamiya and Resonera.
11. Restart all clients; assert Cerbanimo remains authoritative and no local reward or unlock is replayed.

## Failure journeys

- Missing task reward policy blocks settlement without partial effects.
- Reviewer quorum rejection leaves the task unsettled.
- URL fetch failure leaves an editable draft/bundle and no submitted task.
- Expired token yields an authentication gate, never mock world state.
- Outbox delivery retry does not repeat ledger effects.

## Client gates

`pnpm verify` checks generated-file drift, TypeScript, lint, unit tests, and Expo web/Android bundles. The retired static prototype is not an acceptance target.
